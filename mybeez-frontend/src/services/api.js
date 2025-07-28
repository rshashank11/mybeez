import axios from 'axios';
import AuthService from './auth.service';

// Create a new Axios instance with a predefined configuration
const api = axios.create({
  baseURL: "http://localhost:8080/api", // Your backend's base URL
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
    (config) => {
        const user = AuthService.getCurrentUser();
        console.log('Current user in interceptor:', user); // Debug line
        if (user && user.accessToken) {
            config.headers['Authorization'] = `Bearer ${user.accessToken}`;
            console.log('Added auth header:', config.headers['Authorization']); // Debug line
        } else {
            console.log('No user or accessToken found'); // Debug line
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;