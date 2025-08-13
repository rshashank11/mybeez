// src/services/api.js
import axios from "axios";
import AuthService from "./auth.service";

const api = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: { "Content-Type": "application/json" },
});

// Only GET /reviews is public; POST should carry JWT
const NO_AUTH_RULES = [
    { method: "GET", rx: /^\/reviews(?:\/|$)/ },
];

api.interceptors.request.use(
    (config) => {
        const method = (config.method || "get").toUpperCase();

        let path = "";
        try {
            const full = new URL(config.url, api.defaults.baseURL);
            path = full.pathname.replace(/^\/api/, ""); // e.g. "/reviews"
        } catch {
            path = (config.url || "").replace(/^\/api/, "");
        }

        const skipAuth = NO_AUTH_RULES.some(r => r.method === method && r.rx.test(path));
        if (skipAuth && config.headers) delete config.headers.Authorization;

        if (!skipAuth) {
            const user = AuthService.getCurrentUser();
            if (user?.accessToken) {
                config.headers = config.headers || {};
                config.headers.Authorization = `Bearer ${user.accessToken}`;
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
