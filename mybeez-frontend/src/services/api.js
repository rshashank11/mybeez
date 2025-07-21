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
    console.log(user)
    if (user && user.accessToken) {
      config.headers['Authorization'] = `Bearer ${user.accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;