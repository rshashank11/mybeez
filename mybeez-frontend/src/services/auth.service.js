import axios from "axios";

const API_URL = "http://localhost:8080/api/auth/";

function setAuthHeader(token) {
    axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
}

function clearAuthHeader() {
    delete axios.defaults.headers.common["Authorization"];
}

const signup = (firstName, lastName, email, password) => {
    const normalisedEmail = email.trim().toLowerCase();
    return axios.post(API_URL + "signup", { firstName, lastName, email: normalisedEmail, password });
};

const login = (email, password) => {
    const normalisedEmail = email.trim().toLowerCase();
    return axios.post(API_URL + "login", { email: normalisedEmail, password }).then((response) => {
        const data = response.data; // { accessToken, tokenType, id, email, firstName, role }
        if (data?.accessToken) {
            localStorage.setItem("user", JSON.stringify(data));
            setAuthHeader(data.accessToken);
        }
        return data; // caller can read data.role to route
    });
};

const logout = () => {
    localStorage.removeItem("user");
    clearAuthHeader();
};

const getCurrentUser = () => {
    try {
        const stored = JSON.parse(localStorage.getItem("user"));
        if (stored?.accessToken) {
            setAuthHeader(stored.accessToken); // keep axios primed after refresh
        }
        return stored || null;
    } catch {
        return null;
    }
};

// Convenience: fetch identity from backend (used if you don't trust the login payload)
const me = () => axios.get(API_URL + "me").then((r) => r.data);

// Helpers (optional)
const getToken = () => getCurrentUser()?.accessToken || null;
const isAdmin = () => (getCurrentUser()?.role === "ADMIN");
const isHost = () => (getCurrentUser()?.role === "HOST");

const AuthService = {
    signup,
    login,
    logout,
    getCurrentUser,
    getToken,
    me,
    isAdmin,
    isHost,
};

export default AuthService;
