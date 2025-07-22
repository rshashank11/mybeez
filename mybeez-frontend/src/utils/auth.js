import { jwtDecode } from 'jwt-decode';

export const getUserFromToken = () => {
    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
        const decoded = jwtDecode(token);
        return {
            email: decoded.sub || decoded.email,
            role: decoded.role,
            id: decoded.id,
        };
    } catch (error) {
        console.error('Invalid token:', error);
        return null;
    }
};
