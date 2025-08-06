import React, { useState} from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route,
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
import BookingConfirmationPage from './components/BookingConfirmationPage';

// --- Import Host Components ---
import HostDashboard from './pages/HostDashboard';
import CreateExperiencePage from './pages/CreateExperiencePage';
import HostLayout from './components/HostLayout';
import CalendarPage from './pages/CalendarPage';
import InboxPage from './components/InboxPage';
import HostExperiencesPage from './pages/HostExperiencesPage';

// --- Import Admin Components ---
import Dashboard from "./components/Dashboard";

import BecomeHostPage from './components/BecomeHostPage';
import HostApplicationForm from './components/HostApplicationForm';

import UserManagement from "./components/UserManagement";
import UserActions from "./components/UserActions";
import UserStatsChartPage from "./components/UserStatsChart";
import ReviewsManagement from "./components/ReviewsManagement";



// --- Import Other Components ---
import AboutPage from './pages/AboutPage';
import ProtectedRoute from "./components/ProtectedRoute";
import AuthService from './services/auth.service';
import PendingReviews from "./components/PendingReviews";
import ApproveReviews from "./components/ApproveReviews";
import RejectedReviews from "./components/RejectedReviews";


function App() {
    const [currentUser, setCurrentUser] = useState(AuthService.getCurrentUser());
    const navigate = useNavigate();
    const location = useLocation();
    console.log('Current user:', currentUser);

    const pathsWithoutFooter = ['/messages', '/host/inbox'];
    const shouldShowFooter = !pathsWithoutFooter.includes(location.pathname);

    const handleAuthChange = () => {
        setCurrentUser(AuthService.getCurrentUser());
    };

    const logOut = (e) => {
        e.preventDefault();
        AuthService.logout();
        setCurrentUser(undefined);
        navigate("/login");
    };

    return (
        <div className="flex flex-col min-h-screen">
            <Header currentUser={currentUser} onLogout={logOut} />

            <main className="flex-grow">
                <Routes>
                    {/* --- Guest, Public, and Auth Routes --- */}
                    <Route path="/" element={<h1 className="text-center p-8 text-3xl font-bold">Welcome to MyBeez</h1>} />
                    <Route path="/experience" element={<ExperienceList />} />
                    <Route path="/experience/:id" element={<ExperienceDetail onAuthChange={handleAuthChange} />} />

                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/about" element={<AboutPage />} />

                    <Route path="/login" element={currentUser ? <Navigate to="/profile" /> : <Login onLoginSuccess={handleAuthChange} />} />
                    <Route path="/signup" element={currentUser ? <Navigate to="/profile" /> : <SignUp onSignupSuccess={handleAuthChange} />} />
                    <Route path="/confirm-booking" element={<BookingConfirmationPage onAuthChange={handleAuthChange} />} />

                    <Route path="/messages" element={<InboxPage />} />

                    {/* --- Temporarily Unprotected Routes --- */}
                    <Route path="/profile" element={<UserProfilePage />} />
                    <Route path="/wishlist" element={<WishlistPage />} />
                    <Route path="/cart" element={<PaymentCart />} />
                    <Route path="/verify-identity" element={<VerifyIdentityPage />} />

                    {/* --- Temporarily Unprotected Admin Routes --- */}
                    <Route path="/admin-dashboard" element={<Dashboard />} />
                    <Route path="/admin/users" element={<UserManagement />} />
                    <Route path="/admin/users-actions" element={<UserActions />} />
                    <Route path="/admin/stats" element={<UserStatsChartPage/>} />
                    <Route path="/admin/reviews" element={<ReviewsManagement/>} />
                    <Route path="/admin/reviews/pending" element={<PendingReviews/>} />
                    <Route path="/admin/reviews/approved" element={<ApproveReviews/>} />
                    <Route path="/admin/reviews/rejected" element={<RejectedReviews/>} />





                    {/* --- "Become a Host" routes are now top-level --- */}
                    <Route path="/become-a-host" element={<BecomeHostPage />} />
                    <Route path="/become-a-host/apply" element={<HostApplicationForm />} />

                    {/* --- Host Routes --- */}
                    <Route path="/host" element={<ProtectedRoute requiredRole="ROLE_HOST" />}>
                        <Route element={<HostLayout />}>
                            <Route index element={<Navigate to="dashboard" replace />} />
                            <Route path="dashboard" element={<HostDashboard />} />
                            <Route path="create-experience" element={<CreateExperiencePage />} />
                            <Route path="edit-experience/:id" element={<CreateExperiencePage />} />
                            <Route path="calendar" element={<CalendarPage />} />
                            <Route path="inbox" element={<InboxPage />} />
                            <Route path="experiences/pending" element={<HostExperiencesPage status="PENDING" />} />
                            <Route path="experiences/approved" element={<HostExperiencesPage status="APPROVED" />} />
                            <Route path="experiences/completed" element={<HostExperiencesPage status="COMPLETED" />} />
                        </Route>
                    </Route>
                    {/* Catch-all route to redirect unknown paths */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </main>

            {shouldShowFooter && <Footer />}
        </div>
    );
}

// App needs to be wrapped in Router to use hooks like useNavigate
const AppWrapper = () => (
    <Router>
        <App />
    </Router>
);

export default AppWrapper;