import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';

// --- Import Guest & Auth Components ---
import ExperienceDetail from './components/ExperienceDetail';
import Login from './components/Login';
import SignUp from './components/SignUp';
import ExperienceList from "./components/ExperienceList";
import PaymentCart from "./components/PaymentCart";
import WishlistPage from "./components/WishlistPage";

// --- Import Host Components ---
import HostDashboard from "../src/pages/HostDashboard.jsx";
import CreateExperiencePage from "../src/pages/CreateExperiencePage.jsx";
import HostLayout from "./components/HostLayout.jsx";
import CalendarPage from "./pages/CalendarPage.jsx";
import InboxPage from "./pages/InboxPage.jsx";

// --- Import Services ---
import AuthService from './services/auth.service';
import HostExperiencesPage from './pages/HostExperiencesPage.jsx';
import ProtectedRoute from './components/ProtectedRoute.js';

// --- Reusable Component for Protecting Routes (Commented Out) ---
/*
const ProtectedRoute = ({ children, requiredRole }) => {
    const currentUser = AuthService.getCurrentUser();

    if (!currentUser) {
        // If not logged in, redirect to the login page
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && currentUser.role !== requiredRole) {
        // If logged in but does not have the required role, redirect to homepage
        return <Navigate to="/" replace />;
    }

    // If authenticated and authorized, render the child components
    return children;
};
*/

// A simple Profile Page for demonstration
const ProfilePage = () => {
    const navigate = useNavigate();
    const currentUser = AuthService.getCurrentUser();

    useEffect(() => {
        if (!currentUser) {
            navigate("/login");
        }
    }, [currentUser, navigate]);

    if (!currentUser) return null; // Render nothing while redirecting

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold">Profile</h1>
            <p className="mt-4">
                <strong>Token:</strong> {currentUser.accessToken.substring(0, 30)}...
            </p>
            <p className="mt-2">
                <strong>Email:</strong> {currentUser.email}
            </p>
            <p className="mt-2">
                <strong>Role:</strong> {currentUser.role}
            </p>
        </div>
    );
}

// The main App component
function App() {
    const [currentUser, setCurrentUser] = useState(AuthService.getCurrentUser());
console.log(currentUser)
    const logOut = (e) => {
        e.preventDefault();
        AuthService.logout();
        setCurrentUser(undefined);
        // This is a simple way to force a re-render and state clean-up across the app
        window.location.href = "/login";
    };

    return (
        <Router>
            <div className="min-h-screen bg-gray-50">
                {/* This main navbar is from the guest-facing version */}
                <nav className="p-4 bg-gray-800 text-white flex justify-between fixed top-0 left-0 right-0 z-20">
                    <Link to={"/"} className="font-bold text-xl">MyBeez</Link>
                    <div className="flex items-center gap-4">
                        <Link to={"/experience"}>Experiences</Link>
                        {currentUser ? (
                            <>
                                {currentUser.role === 'ROLE_HOST' && <Link to={"/host"}>Host Dashboard</Link>}
                                <Link to={"/wishlist"}>Wishlist</Link>
                                <Link to={"/cart"}>Cart</Link>
                                <Link to={"/profile"}>Profile</Link>
                                <a href="/login" className="cursor-pointer" onClick={logOut}>LogOut</a>
                            </>
                        ) : (
                            <>
                                <Link to={"/login"}>Login</Link>
                                <Link to={"/signup"}>Sign Up</Link>
                            </>
                        )}
                    </div>
                </nav>

                {/* Main content area with padding to offset the fixed navbar */}
                <div className="pt-16">
                    <Routes>
                        {/* --- Guest, Public, and Auth Routes --- */}
                        <Route path="/" element={<h1 className="text-center p-8 text-3xl font-bold">Welcome to MyBeez</h1>} />
                        <Route path="/experience" element={<ExperienceList />} />
                        <Route path="/experience/:id" element={<ExperienceDetail />} />
                        <Route path="/login" element={currentUser ? <Navigate to="/profile" /> : <Login />} />
                        <Route path="/signup" element={currentUser ? <Navigate to="/profile" /> : <SignUp />} />

                        {/* --- Temporarily Unprotected Routes --- */}
                        <Route path="/profile" element={<ProfilePage />} />
                        <Route path="/wishlist" element={<WishlistPage />} />
                        <Route path="/cart" element={<PaymentCart />} />

                        <Route path="host" element={<ProtectedRoute requiredRole="ROLE_HOST" />}>
                            <Route element={<HostLayout />}>
                                <Route index element={<Navigate to="dashboard" replace />} />
                                <Route path="dashboard" element={<HostDashboard />} />
                                <Route path="create-experience" element={<CreateExperiencePage />} />
                                <Route path="experiences/pending" element={<HostExperiencesPage status="PENDING" />} />
                                <Route path="experiences/approved" element={<HostExperiencesPage status="APPROVED" />} />
                                <Route path="experiences/completed" element={<HostExperiencesPage status="COMPLETED" />} />
                            </Route>
                        </Route>

                        {/* Catch-all route to redirect unknown paths */}
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;