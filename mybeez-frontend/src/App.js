import React, { useState, useEffect } from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Link,
    Navigate,
    useNavigate,
    useLocation,
} from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';


// --- Import Guest & Auth Components ---
import ExperienceDetail from './components/ExperienceDetail';
import Login from './components/Login';
import SignUp from './components/SignUp';
import ExperienceList from "./components/ExperienceList";
import PaymentCart from "./components/PaymentCart";
import WishlistPage from "./components/WishlistPage";
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';
import UserProfilePage from './components/UserProfilePage';
import VerifyIdentityPage from './components/VerifyIdentityPage';


// --- Import Host Components ---
import HostDashboard from './pages/HostDashboard.jsx';
import CreateExperiencePage from './pages/CreateExperiencePage.jsx';
import HostLayout from './components/HostLayout.jsx';
import CalendarPage from './pages/CalendarPage.jsx';
import InboxPage from './pages/InboxPage.jsx';

// --- Import Services ---
import AuthService from './services/auth.service';
import Dashboard from "./components/Dashboard";
import UserManagement from "./components/UserManagement";
import UserActions from "./components/UserActions";

// --- Import Admin Routes ---
import AdminRoute from "./routes/AdminRoutes";


 // A simple Profile Page for demonstration
// const ProfilePage = () => {
//     const navigate = useNavigate();
//     const currentUser = AuthService.getCurrentUser();
//
//     useEffect(() => {
//         if (!currentUser) {
//             navigate("/login");
//         }
//     }, [currentUser, navigate]);
//
//     if (!currentUser) return null; // Render nothing while redirecting
//
//     return (
//         <div className="p-8">
//             <h1 className="text-2xl font-bold">Profile</h1>
//             <p className="mt-4">
//                 <strong>Token:</strong> {currentUser.accessToken.substring(0, 30)}...
//             </p>
//             <p className="mt-2">
//                 <strong>Email:</strong> {currentUser.email}
//             </p>
//             <p className="mt-2">
//                 <strong>Role:</strong> {currentUser.role}
//             </p>
//         </div>
//     );
// }


function App() {
    const [currentUser, setCurrentUser] = useState(AuthService.getCurrentUser());
    const location = useLocation();
    const isHostRoute = location.pathname.startsWith("/host");

    const logOut = (e) => {
        e.preventDefault();
        AuthService.logout();
        setCurrentUser(undefined);
        window.location.href = "/login";
    };

    return (
        <div className="flex flex-col min-h-screen">
            {!isHostRoute && <Header currentUser={currentUser} onLogout={logOut} />}

            <main className="flex-grow">
                <Routes>
                    {/* --- Guest, Public, and Auth Routes --- */}
                    <Route path="/" element={<h1 className="text-center p-8 text-3xl font-bold">Welcome to MyBeez</h1>} />
                    <Route path="/experience" element={<ExperienceList />} />
                    <Route path="/experience/:id" element={<ExperienceDetail />} />
                    <Route path="/login" element={currentUser ? <Navigate to="/profile" /> : <Login />} />
                    <Route path="/signup" element={currentUser ? <Navigate to="/profile" /> : <SignUp />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />


                        {/* --- Temporarily Unprotected Routes --- */}
                        <Route path="/profile" element={<UserProfilePage />} />
                        <Route path="/wishlist" element={<WishlistPage />} />
                        <Route path="/cart" element={<PaymentCart />} />
                        <Route path="/verify-identity" element={<VerifyIdentityPage />} />

                        {/* --- Protected Admin Routes --- */}
                    <Route
                        path="/admin-dashboard"
                        element={
                            <AdminRoute>
                                <Dashboard />
                            </AdminRoute>
                        }
                    />
                    <Route
                        path="/admin/users"
                        element={
                            <AdminRoute>
                                <UserManagement />
                            </AdminRoute>
                        }
                    />
                    <Route
                        path="/admin/users-actions"
                        element={
                            <AdminRoute>
                                <UserActions />
                            </AdminRoute>
                        }
                    />

                        {/* --- Temporarily Unprotected Host Routes --- */}

                        {/* --- Host Routes --- */}
                        <Route path="/host" element={<HostLayout />}>
                            <Route index element={<Navigate to="dashboard" replace />} />
                            <Route path="dashboard" element={<HostDashboard />} />
                            <Route path="create-experience" element={<CreateExperiencePage />} />
                            <Route path="calendar" element={<CalendarPage />} />
                            <Route path="inbox" element={<InboxPage />} />
                        </Route>


                    {/* --- Host Routes --- */}
                    <Route path="/host" element={<HostLayout />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<HostDashboard />} />
                        <Route path="create-experience" element={<CreateExperiencePage />} />
                        <Route path="calendar" element={<CalendarPage />} />
                        <Route path="inbox" element={<InboxPage />} />
                    </Route>

                    {/* Catch-all route */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </main>

            {!isHostRoute && <Footer />}
        </div>
    );
}

const AppWrapper = () => (
    <Router>
        <App />
    </Router>
);

export default AppWrapper;
