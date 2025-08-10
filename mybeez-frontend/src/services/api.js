// src/services/api.js
import axios from "axios";
import AuthService from "./auth.service";

// Axios instance
const api = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: { "Content-Type": "application/json" },
});

// Paths that must NOT include the Authorization header
const NO_AUTH_PATHS = [
    /^\/reviews(?:\/|$)/, // matches "/reviews" and "/reviews/anything"
];

api.interceptors.request.use(
    (config) => {
        // figure out the path relative to /api
        let path = "";
        try {
            const full = new URL(config.url, api.defaults.baseURL);
            path = full.pathname.replace(/^\/api/, ""); // e.g. "/reviews"
        } catch {
            // fallback if URL can't be parsed
            path = (config.url || "").replace(/^\/api/, "");
        }

        // If this request should skip auth, ensure no Authorization header
        if (NO_AUTH_PATHS.some((rx) => rx.test(path))) {
            if (config.headers) delete config.headers.Authorization;
            return config;
        }

        // Otherwise attach JWT if present
        const user = AuthService.getCurrentUser();
        if (user?.accessToken) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${user.accessToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
