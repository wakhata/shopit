module.exports = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal Server Error';

    if (err.name === 'ValidationError') {
        message = Object.values(err.errors)
            .map((e) => e.message)
            .join(', ');
        statusCode = 400;
    } else if (err.name === 'CastError') {
        message = `Resource not found. Invalid: ${err.path}: ${err.value}`;
        statusCode = 400;
    }

    if (process.env.NODE_ENV === 'PRODUCTION') {
        return res.status(statusCode).json({
            success: false,
            message,
        });
    }

    return res.status(statusCode).json({
        success: false,
        message
    });
};
