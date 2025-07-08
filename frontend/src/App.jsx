import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HostDashboard from "./pages/HostDashboard";
import CreateExperiencePage from "./pages/CreateExperiencePage.jsx";

// Inline ProtectedRoute component
const ProtectedRoute = ({ children }) => {
    // Step 1: Grab token from localStorage
    const token = localStorage.getItem("token");

    // If no token, redirect to homepage
    if (!token) return <Navigate to="/" replace />;

    try {
        // Step 2: Decode the token (middle part is the payload)
        const payload = JSON.parse(atob(token.split(".")[1]));

        // Step 3: Check if the user has the right role
        const role = payload?.authorities?.[0];
        if (role !== "ROLE_HOST") return <Navigate to="/" replace />;

        // If everything checks out, render the protected component
        return children;
    } catch (err) {
        // If decoding fails or token is malformed
        console.error("Invalid token:", err);
        return <Navigate to="/" replace />;
    }
};

// Main App component using BrowserRouter for routing
const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                {/* Protected route: only HOSTs can create experiences */}
                <Route
                    path="/host/create-experience"
                    element={
                        // <ProtectedRoute>
                            <CreateExperiencePage />
                        // </ProtectedRoute>
                    }
                />

                {/* Protected route: only HOSTs can view dashboard */}
                <Route
                    path="/host/dashboard"
                    element={
                        // <ProtectedRoute>
                            <HostDashboard />
                        // </ProtectedRoute>
                    }
                />

                {/* Fallback route for any unknown path */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    );
};

export default App;
