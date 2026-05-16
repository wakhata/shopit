import axios from 'axios';
import { setAuthToken } from '../utils/setAuthToken';
import { 
    LOGIN_REQUEST, 
    LOGIN_SUCCESS, 
    LOGIN_FAIL, 
    LOGOUT_REQUEST, 
    LOGOUT_SUCCESS, 
    LOGOUT_FAIL,
    FORGOT_PASSWORD_REQUEST,
    FORGOT_PASSWORD_SUCCESS,
    FORGOT_PASSWORD_FAIL,
    RESET_PASSWORD_REQUEST,
    RESET_PASSWORD_SUCCESS,
    RESET_PASSWORD_FAIL,
    RESET_PASSWORD_RESET,
    REGISTER_REQUEST,
    REGISTER_SUCCESS,
    REGISTER_FAIL,
    LOAD_USER_REQUEST,
    LOAD_USER_SUCCESS,
    LOAD_USER_FAIL,
    UPDATE_PROFILE_REQUEST,
    UPDATE_PROFILE_SUCCESS,
    UPDATE_PROFILE_FAIL,
    UPDATE_PASSWORD_REQUEST,
    UPDATE_PASSWORD_SUCCESS,
    UPDATE_PASSWORD_FAIL,
    ALL_USERS_REQUEST,
    ALL_USERS_SUCCESS,
    ALL_USERS_FAIL,
    UPDATE_USER_PROFILE_REQUEST,
    UPDATE_USER_PROFILE_SUCCESS,
    UPDATE_USER_PROFILE_FAIL,
    UPDATE_USER_PASSWORD_REQUEST,
    UPDATE_USER_PASSWORD_SUCCESS,
    UPDATE_USER_PASSWORD_FAIL,
    DELETE_USER_REQUEST,
    DELETE_USER_SUCCESS,
    DELETE_USER_FAIL,
    GET_SINGLE_USER_REQUEST,
    GET_SINGLE_USER_SUCCESS,
    GET_SINGLE_USER_FAIL,
    GET_SINGLE_USER_RESET,
    UPDATE_USER_PROFILE_RESET,
    UPDATE_USER_PASSWORD_RESET,
    DELETE_USER_RESET,
    CLEAR_ERRORS,
    NEW_PASSWORD_REQUEST,
    NEW_PASSWORD_SUCCESS,
    NEW_PASSWORD_FAIL,
    NEW_PASSWORD_RESET,
} from '../constants/authConstants';

// Login user
export const login = (email, password) => async (dispatch) => {
    try {
        dispatch({ type: LOGIN_REQUEST });
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }
        const { data } = await axios.post('/api/v1/login', { email, password }, config);
        setAuthToken(data.token);
        dispatch({ 
            type: LOGIN_SUCCESS, 
            payload: data.user
        });
    } catch (error) {
        dispatch({ 
            type: LOGIN_FAIL, 
            payload: error.response.data.message,
            error: error.response.data.error
        });
    }
}

// Logout user
export const logout = () => async (dispatch) => {
    dispatch({ type: LOGOUT_REQUEST });
    try {
        await axios.get('/api/v1/logout');
        setAuthToken(null);
        dispatch({ 
            type: LOGOUT_SUCCESS
        });
    } catch (error) {
        setAuthToken(null);
        dispatch({ 
            type: LOGOUT_FAIL, 
            payload: error.response?.data?.message,
            error: error.response?.data?.error
        });
    }
}

// Forgot password
export const forgotPassword = (email) => async (dispatch) => {
    try {
        dispatch({ type: FORGOT_PASSWORD_REQUEST });
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }
        const { data } = await axios.post('/api/v1/password/forgot', { email }, config);
        dispatch({ 
            type: FORGOT_PASSWORD_SUCCESS, 
            payload: data.message
        });
    } catch (error) {
        dispatch({ 
            type: FORGOT_PASSWORD_FAIL, 
            payload: error.response.data.message,
            error: error.response.data.error
        });
    }
}

// Reset password
export const resetPassword = (token, passwords) => async (dispatch) => {
    try {
        dispatch({ type: RESET_PASSWORD_REQUEST });
        const config = {
            headers: {
                'Content-Type': 'application/json'
            }
        }
        const { data } = await axios.put(`/api/v1/password/reset/${token}`, passwords, config);
        setAuthToken(null);
        dispatch({
            type: RESET_PASSWORD_SUCCESS,
            payload: data.message || 'Password updated successfully'
        });
    } catch (error) {
        dispatch({
            type: RESET_PASSWORD_FAIL,
            payload: error.response?.data?.message,
            error: error.response?.data?.error
        });
    }
}

// Register user
export const register = (userData) => async (dispatch) => {
    try {
        dispatch({ type: REGISTER_REQUEST });
        const { data } = await axios.post('/api/v1/register', userData);
        setAuthToken(data.token);
        dispatch({ 
            type: REGISTER_SUCCESS, 
            payload: data.user
        });
    } catch (error) {
        dispatch({ 
            type: REGISTER_FAIL, 
            payload: error.response.data.message,
            error: error.response.data.error
        });
    }
}

// Load user
export const loadUser = () => async (dispatch) => {
    const token = localStorage.getItem('token');

    if (!token) {
        dispatch({ type: LOAD_USER_FAIL, payload: null });
        return;
    }

    try {
        dispatch({ type: LOAD_USER_REQUEST });
        const { data } = await axios.get('/api/v1/me');
        dispatch({
            type: LOAD_USER_SUCCESS,
            payload: data.user
        });
    } catch (error) {
        if (error.response?.status === 401) {
            setAuthToken(null);
        }
        dispatch({
            type: LOAD_USER_FAIL,
            payload: error.response?.data?.message
        });
    }
}

// Update profile
export const updateProfile = (userData) => async (dispatch) => {
    try {
        dispatch({ type: UPDATE_PROFILE_REQUEST });
        const { data } = await axios.put('/api/v1/me/update', userData);
        dispatch({
            type: UPDATE_PROFILE_SUCCESS,
            payload: { success: data.success, user: data.user }
        });
    } catch (error) {
        dispatch({ 
            type: UPDATE_PROFILE_FAIL, 
            payload: error.response.data.message,
            error: error.response.data.error
        });
    }
}

// Update password
export const updatePassword = (passwordData) => async (dispatch) => {
    try {
        dispatch({ type: UPDATE_PASSWORD_REQUEST });
        const { data } = await axios.put('/api/v1/password/update', passwordData);
        if (data.token) {
            setAuthToken(data.token);
        }
        dispatch({ 
            type: UPDATE_PASSWORD_SUCCESS, 
            payload: data.success
        });
    } catch (error) {
        dispatch({ 
            type: UPDATE_PASSWORD_FAIL, 
            payload: error.response.data.message,
            error: error.response.data.error
        });
    }
}

// Update user profile by admin
export const updateUserProfile = (userId, userData) => async (dispatch) => {
    try {
        dispatch({ type: UPDATE_USER_PROFILE_REQUEST });
        const { data } = await axios.put(`/api/v1/admin/user/${userId}`, userData);
        dispatch({ 
            type: UPDATE_USER_PROFILE_SUCCESS, 
            payload: data.user
        });
    } catch (error) {
        dispatch({ 
            type: UPDATE_USER_PROFILE_FAIL, 
            payload: error.response.data.message,
            error: error.response.data.error
        });
    }
}

// Update user password by admin

export const updateUserPassword = (userId, passwordData) => async (dispatch) => {
    try {
        dispatch({ type: UPDATE_USER_PASSWORD_REQUEST });
        const { data } = await axios.put(`/api/v1/admin/user/${userId}/password`, passwordData);
        dispatch({ 
            type: UPDATE_USER_PASSWORD_SUCCESS, 
            payload: data.user
        });
    } catch (error) {
        dispatch({ 
            type: UPDATE_USER_PASSWORD_FAIL, 
            payload: error.response.data.message,
            error: error.response.data.error
        });
    }
}

// All users
export const getAllUsers = () => async (dispatch) => {
    try {
        dispatch({ type: ALL_USERS_REQUEST });
        const { data } = await axios.get('/api/v1/admin/users');
        dispatch({ 
            type: ALL_USERS_SUCCESS, 
            payload: data.users
        });
    } catch (error) {
        dispatch({ 
            type: ALL_USERS_FAIL, 
            payload: error.response.data.message,
            error: error.response.data.error
        });
    }
}

// Delete user by admin
export const deleteUser = (userId) => async (dispatch) => {
    try {
        dispatch({ type: DELETE_USER_REQUEST });
        const { data } = await axios.delete(`/api/v1/admin/user/${userId}`);
        dispatch({ 
            type: DELETE_USER_SUCCESS, 
            payload: data.user
        });
    } catch (error) {
        dispatch({ 
            type: DELETE_USER_FAIL, 
            payload: error.response.data.message,
            error: error.response.data.error
        });
    }
}

// Get single user by admin
export const getSingleUser = (userId) => async (dispatch) => {
    try {
        dispatch({ type: GET_SINGLE_USER_REQUEST });
        const { data } = await axios.get(`/api/v1/admin/user/${userId}`);
        dispatch({ 
            type: GET_SINGLE_USER_SUCCESS, 
            payload: data.user
        });
    } catch (error) {
        dispatch({ 
            type: GET_SINGLE_USER_FAIL, 
            payload: error.response.data.message,
            error: error.response.data.error
        });
    }
}

// Single user reset
export const singleUserReset = () => async (dispatch) => {
    dispatch({ type: GET_SINGLE_USER_RESET });
}

export const deleteUserReset = () => async (dispatch) => {
    dispatch({ type: DELETE_USER_RESET });
}

// Update user profile reset
export const updateUserProfileReset = () => async (dispatch) => {
    dispatch({ type: UPDATE_USER_PROFILE_RESET });
}

// Update user password reset
export const updateUserPasswordReset = () => async (dispatch) => {
    dispatch({ type: UPDATE_USER_PASSWORD_RESET });
}

// Clear errors (client-side Redux state only)
export const clearErrors = () => (dispatch) => {
    dispatch({ type: CLEAR_ERRORS });
};

// New password
export const newPassword = (passwordData) => async (dispatch) => {
    try {
        dispatch({ type: NEW_PASSWORD_REQUEST });
        const { data } = await axios.put('/api/v1/password/update', passwordData);
        dispatch({ 
            type: NEW_PASSWORD_SUCCESS, 
            payload: data.message
        });
    } catch (error) {
        dispatch({ 
            type: NEW_PASSWORD_FAIL, 
            payload: error.response.data.message,
            error: error.response.data.error
        });
    }
}

// New password reset
export const newPasswordReset = () => async (dispatch) => {
    dispatch({ type: NEW_PASSWORD_RESET });
}

