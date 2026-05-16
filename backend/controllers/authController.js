const User = require('../models/user');
const catchAsyncErrors = require('../middlewares/catchAsyncErrors');
const ErrorHandler = require('../utils/errorHandler');
const sendToken = require('../utils/jwtToken');
const sendEmail = require('../utils/sendEmail');
const crypto = require('crypto'); // Not installed. Sends the token to the backend to reset the password. Not installed.
const cloudinary = require('cloudinary');
const fs = require('fs/promises');

// Register a user => /api/v1/register
exports.registerUser = catchAsyncErrors(async (req, res, next) => { // Uploading the avatar to Cloudinary and creating the user in the database at the same time.
    const { name, email, password } = req.body;
    if (!req.files || !req.files.avatar) {
        return next(new ErrorHandler('Please upload a profile picture', 400));
    }
    const userAvatar = req.files.avatar;
    if (!userAvatar.tempFilePath) {
        return next(new ErrorHandler('Avatar upload failed. Try again or use a smaller image.', 400));
    }
    const result = await cloudinary.v2.uploader.upload(userAvatar.tempFilePath, {
        folder: 'avatars',
        width: 150,
        height: 150,
        crop: 'scale'
    });
    try {
        await fs.unlink(userAvatar.tempFilePath);
    } catch {
        /* temp file may already be removed */
    }
    const user = await User.create({
        name,
        email,
        password,
        avatar: {
            public_id: result.public_id,
            url: result.secure_url
        }
    });
    sendToken(user, 201, res);
});

// Login user => /api/v1/login
exports.loginUser = catchAsyncErrors(async (req, res, next) => {
    const { email, password } = req.body;
    // Check if email and password are entered by the user
    if (!email || !password) {
        return next(new ErrorHandler('Please enter email and password', 400));
    }
    // Find user in the database
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
        return next(new ErrorHandler('Invalid Email or Password', 401));
    }
    // Check if password is correct
    const isPasswordCorrect = await user.comparePassword(password);
    if (!isPasswordCorrect) {
        return next(new ErrorHandler('Invalid Password', 401));
    }
    sendToken(user, 200, res);
});

// Logout user => /api/v1/logout
exports.logoutUser = catchAsyncErrors(async (req, res, next) => {
    res.cookie('token', null, { expires: new Date(Date.now()), httpOnly: true });
    res.status(200).json({
        success: true,
        message: 'Logged out successfully'
    });
});

// Forgot password => /api/v1/password/forgot
exports.forgotPassword = catchAsyncErrors(async (req, res, next) => {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
        return next(new ErrorHandler('User not found with this email', 404));
    }
    // Get reset token
    const resetToken = user.getResetPasswordToken();
    await user.save({ validateBeforeSave: false });
    // Create reset password url
    const resetUrl = `${process.env.FRONTEND_URL}/password/reset/${resetToken}`;
    const message = `Your password reset token is as follow:\n\n${resetUrl}\n\nIf you have not requested this email, then ignore it.`
    try {
        await sendEmail({
            email: user.email,
            subject: 'ShopIT Password Recovery',
            message
        });
        res.status(200).json({
            success: true,
            message: `Email sent to: ${user.email}`
        })
    } catch (error) {
        user.resetPasswordToken = undefined;
        user.resetPasswordExpire = undefined;
        await user.save({ validateBeforeSave: false });
        return next(new ErrorHandler(error.message, 500))
    }
});

// Reset password => /api/v1/password/reset/:token
exports.resetPassword = catchAsyncErrors(async (req, res, next) => {
    // Hash URL token
    const resetPasswordToken = crypto.createHash('sha256').update(req.params.token).digest('hex')
    const user = await User.findOne({
        resetPasswordToken,
        resetPasswordExpire: { $gt: Date.now() }
    })
    if (!user) {
        return next(new ErrorHandler('Password reset token is invalid or has been expired', 400))
    }
    if (req.body.password !== req.body.confirmPassword) {
        return next(new ErrorHandler('Password does not match', 400))
    }
    // Setup new password
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res.status(200).json({
        success: true,
        message: 'Password updated successfully'
    });
});

// Get user profile => /api/v1/me
exports.getUserProfile = catchAsyncErrors(async (req, res, next) => {
    const user = await User.findById(req.user.id);
    res.status(200).json({
        success: true,
        user
    });
});

// Update password => /api/v1/password/update
exports.updatePassword = catchAsyncErrors(async (req, res, next) => {
    const user = await User.findById(req.user.id).select('+password');
    // Check previous user password
    const isMatched = await user.comparePassword(req.body.oldPassword);
    if (!isMatched) {
        return next(new ErrorHandler('Old password is incorrect', 400));
    }
    // Update user password
    user.password = req.body.password;
    await user.save();
    sendToken(user, 200, res);
});

// Update user profile => /api/v1/me/update
exports.updateProfile = catchAsyncErrors(async (req, res, next) => {
    const newUserData = {
        name: req.body.name,
        email: req.body.email
    };

    // New.avatar file only (same flow as register). Avoid Cloudinary on empty/string fields —
    // the client always sent `avatar` in the body (often ""), which caused "Could not decode base64".
    if (req.files && req.files.avatar) {
        const existingUser = await User.findById(req.user.id);
        const userAvatar = req.files.avatar;
        if (!userAvatar.tempFilePath) {
            return next(new ErrorHandler('Avatar upload failed. Try again or use a smaller image.', 400));
        }
        if (existingUser.avatar && existingUser.avatar.public_id) {
            await cloudinary.v2.uploader.destroy(existingUser.avatar.public_id);
        }
        const result = await cloudinary.v2.uploader.upload(userAvatar.tempFilePath, {
            folder: 'avatars',
            width: 150,
            height: 150,
            crop: 'scale'
        });
        try {
            await fs.unlink(userAvatar.tempFilePath);
        } catch {
            /* temp file may already be removed */
        }
        newUserData.avatar = {
            public_id: result.public_id,
            url: result.secure_url
        };
    }

    const user = await User.findByIdAndUpdate(req.user.id, newUserData, {
        new: true,
        runValidators: true,
        useFindAndModify: false
    });
    res.status(200).json({ success: true, user });
});

// Admin Routes

// Get all users => /api/v1/admin/users
exports.getAllUsers = catchAsyncErrors(async (req, res, next) => {
    const users = await User.find();
    res.status(200).json({
        success: true,
        users
    });
});

// Get single user => /api/v1/admin/user/:id
exports.getSingleUser = catchAsyncErrors(async (req, res, next) => {
    const user = await User.findById(req.params.id);
    if (!user) {
        return next(new ErrorHandler('User not found', 404));
    }
    res.status(200).json({
        success: true,
        user
    });
});

// Update user => /api/v1/admin/user/:id
exports.updateUser = catchAsyncErrors(async (req, res, next) => {
    const newUserData = {
        name: req.body.name,
        email: req.body.email,
        role: req.body.role
    }
    const user = await User.findByIdAndUpdate(req.params.id, newUserData, {
        new: true,
        runValidators: true,
        useFindAndModify: false
    });
    res.status(200).json({
        success: true,
        user
    });
});

// Delete user => /api/v1/admin/user/:id
exports.deleteUser = catchAsyncErrors(async (req, res, next) => {
    const user = await User.findById(req.params.id);
    if (!user) {
        return next(new ErrorHandler('User not found', 404));
    }
    // Delete user avatar from Cloudinary: TODO

    await user.deleteOne();
    res.status(200).json({
        success: true,
        message: 'User deleted successfully'
    });
});