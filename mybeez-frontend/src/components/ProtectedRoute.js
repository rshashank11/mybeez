import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import AuthService from '../services/auth.service';

const ProtectedRoute = ({ requiredRole }) => {
    const currentUser = AuthService.getCurrentUser();

    if (!currentUser) {
        // If not logged in, redirect to the login page
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && currentUser.role !== requiredRole) {
        // If logged in but doesn't have the required role, redirect to the homepage
        return <Navigate to="/" replace />;
    }

    // If authenticated and authorized, render the child component
    return <Outlet />;
};

export default ProtectedRoute;