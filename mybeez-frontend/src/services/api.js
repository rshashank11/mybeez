import axios from 'axios';
import AuthService from './auth.service';

// Create a new Axios instance with a predefined configuration
const api = axios.create({
  baseURL: "http://localhost:8080", // Your backend's base URL
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const user = AuthService.getCurrentUser();
    if (user && user.token) {
      config.headers['Authorization'] = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;