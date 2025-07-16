import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom';

// --- Import Components ---
import ExperienceDetail from './components/ExperienceDetail';
import Login from './components/Login';
import SignUp from './components/SignUp';
import ExperienceList from "./components/ExperienceList";
import PaymentCart from "./components/PaymentCart"; // Added from your version
import WishlistPage from "./components/WishlistPage"; // Added from your version

// --- Import Services ---
import AuthService from './services/auth.service';

// A simple Profile Page for demonstration
const ProfilePage = () => {
    const navigate = useNavigate();
    const currentUser = AuthService.getCurrentUser();

    useEffect(() => {
        if (!currentUser) {
            navigate("/login");
        }
    }, [currentUser, navigate]);

    if (!currentUser) {
        // Render nothing or a loading spinner while redirecting
        return null;
    }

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

    const logOut = (e) => {
        e.preventDefault();
        AuthService.logout();
        setCurrentUser(undefined);
        // Consider navigating to home or login page after logout
        // window.location.href = "/login"; // Force reload to clear state
    };

    return (
        <Router>
            <div className="min-h-screen bg-gray-50">
                <nav className="p-4 bg-gray-800 text-white flex justify-between fixed top-0 left-0 right-0 z-20">
                    <Link to={"/"} className="font-bold text-xl">MyBeez</Link>
                    <div className="flex items-center gap-4">
                        <Link to={"/experience"}>Experiences</Link>
                        {currentUser ? (
                            <>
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
                <div className="pt-16 p-4">
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<h1 className="text-center p-8 text-3xl font-bold">Welcome to MyBeez</h1>} />
                        <Route path="/experience" element={<ExperienceList />} />
                        <Route path="/experience/:id" element={<ExperienceDetail />} />

                        {/* Auth Routes */}
                        <Route path="/login" element={currentUser ? <Navigate to="/profile" /> : <Login />} />
                        <Route path="/signup" element={currentUser ? <Navigate to="/profile" /> : <SignUp />} />

                        {/* Protected Routes */}
                        <Route path="/profile" element={<ProfilePage />} />
                        <Route path="/wishlist" element={<WishlistPage />} />
                        <Route path="/cart" element={<PaymentCart />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
}

export default App;