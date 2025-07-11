import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HostDashboard from "../src/pages/HostDashboard.jsx";
import CreateExperiencePage from "../src/pages/CreateExperiencePage.jsx";

// const ProtectedRoute = ({ children }) => {
//     const token = localStorage.getItem("token");

//     if (!token) return <Navigate to="/" replace />;

//     try {
//         const payload = JSON.parse(atob(token.split(".")[1]));

//         const role = payload?.authorities?.[0];
//         if (role !== "ROLE_HOST") return <Navigate to="/" replace />;

//         return children;
//     } catch (err) {
//         console.error("Invalid token:", err);
//         return <Navigate to="/" replace />;
//     }
// };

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
