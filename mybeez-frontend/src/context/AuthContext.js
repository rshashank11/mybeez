import React, { createContext, useState, useEffect, useContext } from 'react';
import { getUserFromToken } from '../utils/auth';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const decodedUser = getUserFromToken();
        setUser(decodedUser);
    }, []);

    const login = (token) => {
        localStorage.setItem('token', token);
        const decodedUser = getUserFromToken();
        setUser(decodedUser);
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};


export const useAuth = () => {
    return useContext(AuthContext);
};
