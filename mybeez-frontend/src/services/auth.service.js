
import axios from "axios";
const API_URL = "http://localhost:8080/api/auth/";
const signup = (firstName, lastName, email, password) => {
    return axios.post(API_URL + "signup", { firstName, lastName, email, password });
};
const login = (email, password) => {
    return axios
        .post(API_URL + "login", { email, password })
        .then((response) => {
            console.log("hello")
            console.log(response.data.accessToken)
            if (response.data.accessToken) {
                localStorage.setItem("user", JSON.stringify(response.data));
            }
            return response.data;
        });
};
const logout = () => {
    localStorage.removeItem("user");
};
const getCurrentUser = () => {
    try {
        return JSON.parse(localStorage.getItem("user"));
    } catch (e) {
        return null;
    }
};
const AuthService = {
    signup,
    login,
    logout,
    getCurrentUser,
};
export default AuthService;