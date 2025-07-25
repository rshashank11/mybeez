import React, { useState} from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
    useNavigate,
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
import HostDashboard from "./pages/HostDashboard";
import CreateExperiencePage from "./pages/CreateExperiencePage";
import HostLayout from "./components/HostLayout";
import CalendarPage from "./pages/CalendarPage";
import InboxPage from "./pages/InboxPage";
import HostExperiencesPage from './pages/HostExperiencesPage';
import AuthService from './services/auth.service';
import Dashboard from "./components/Dashboard";
import UserManagement from "./components/UserManagement";
import UserActions from "./components/UserActions";
import UserStatsChartPage from "./components/UserStatsChart";
import AboutPage from './pages/AboutPage';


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
    const navigate = useNavigate();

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
                    <Route path="/experience/:id" element={<ExperienceDetail />} />
                    <Route path="/login" element={currentUser ? <Navigate to="/profile" /> : <Login />} />
                    <Route path="/signup" element={currentUser ? <Navigate to="/profile" /> : <SignUp />} />
                    <Route path="/forgot-password" element={<ForgotPassword />} />
                    <Route path="/reset-password" element={<ResetPassword />} />
                    <Route path="/about" element={<AboutPage />} />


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

                        {/* --- Temporarily Unprotected Host Routes --- */}

                        {/* --- Host Routes --- */}
                        <Route path="/host" element={<HostLayout />}>
                            <Route index element={<Navigate to="dashboard" replace />} />
                            <Route path="dashboard" element={<HostDashboard />} />
                            <Route path="create-experience" element={<CreateExperiencePage />} />
                            <Route path="calendar" element={<CalendarPage />} />
                            <Route path="inbox" element={<InboxPage />} />
                        </Route>

                    {/* --- Temporarily Unprotected Routes --- */}
                    <Route path="/profile" element={<UserProfilePage />} />
                    <Route path="/wishlist" element={<WishlistPage />} />
                    <Route path="/cart" element={<PaymentCart />} />
                    <Route path="/verify-identity" element={<VerifyIdentityPage />} />

                    {/* --- Temporarily Unprotected Admin Routes --- */}
                    <Route path="/admin-dashboard" element={<Dashboard />} />


                    {/* --- Host Routes --- */}
                    <Route path="/host" element={<HostLayout />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<HostDashboard />} />
                        <Route path="create-experience" element={<CreateExperiencePage />} />
                        <Route path="calendar" element={<CalendarPage />} />
                        <Route path="inbox" element={<InboxPage />} />
                        <Route path="experiences/pending" element={<HostExperiencesPage status="PENDING" />} />
                        <Route path="experiences/approved" element={<HostExperiencesPage status="APPROVED" />} />
                        <Route path="experiences/completed" element={<HostExperiencesPage status="COMPLETED" />} />
                    </Route>

                    {/* Catch-all route to redirect unknown paths */}
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </main>

            <Footer />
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