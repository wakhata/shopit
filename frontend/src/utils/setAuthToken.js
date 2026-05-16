import axios from 'axios';

export const setAuthToken = (token) => {
    if (token) {
        localStorage.setItem('token', token);
        axios.defaults.headers.common.Authorization = `Bearer ${token}`;
    } else {
        localStorage.removeItem('token');
        delete axios.defaults.headers.common.Authorization;
    }
};

axios.defaults.withCredentials = true;

// Attach token on every request (covers reloads and action modules that import axios)
axios.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

const storedToken = localStorage.getItem('token');
if (storedToken) {
    axios.defaults.headers.common.Authorization = `Bearer ${storedToken}`;
}
