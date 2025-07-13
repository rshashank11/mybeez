import React, { useState, useEffect } from 'react';
import {BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate} from 'react-router-dom';
import Header from './components/PublicNavbar';
import Footer from './components/Footer';
import ExperienceDetail from './components/ExperienceDetail';
import Login from './components/Login';
import SignUp from './components/SignUp';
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
        return null;
    }

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold">Profile</h1>
            <p className="mt-4"><strong>Token:</strong> {currentUser.accessToken.substring(0, 30)}...</p>
            <p className="mt-2"><strong>Role:</strong> {currentUser.role}</p>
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
    };

    return (
        <Router>
            <div>
                {/*<nav className="p-4 bg-gray-800 text-white flex justify-between fixed top-0 left-0 right-0 z-20">*/}
                {/*    <Link to={"/"} className="font-bold text-xl">MyBeez</Link>*/}
                {/*    <div className="flex items-center gap-4">*/}
                {/*        {currentUser ? (*/}
                {/*            <>*/}
                {/*                <Link to={"/profile"}>Profile</Link>*/}
                {/*                <a href="/login" className="cursor-pointer" onClick={logOut}>LogOut</a>*/}
                {/*            </>*/}
                {/*        ) : (*/}
                {/*            <>*/}
                {/*                <Link to={"/login"}>Login</Link>*/}
                {/*                <Link to={"/signup"}>Sign Up</Link>*/}
                {/*            </>*/}
                {/*        )}*/}
                {/*    </div>*/}
                {/*</nav>*/}

                <div className="flex flex-col min-h-screen">
                    <Header/>
                    <main className="flex-grow">
                        <Routes>
                            <Route path="/"
                                   element={<h1 className="text-center p-8 text-3xl font-bold">Welcome to Mybeez</h1>}/>
                            {/*<Route path="/" element={<HomePage/>}/>*/}
                            <Route path="/login" element={currentUser ? <Navigate to="/profile"/> : <Login/>}/>
                            <Route path="/signup" element={currentUser ? <Navigate to="/profile"/> : <SignUp/>}/>
                            <Route path="/profile" element={<ProfilePage/>}/>
                            <Route path="/experience/:id" element={<ExperienceDetail/>}/>
                            {/*<Route path="/explore" element={<ExplorePage/>}/>*/}
                            {/*<Route path="/become-a-host" element={<HostPage/>}/>*/}
                            {/*<Route path="/about" element={<AboutPage/>}/>*/}
                            {/* Other routes for privacy, terms, etc. */}
                        </Routes>
                    </main>
                    <Footer/>
                </div>
            </div>
        </Router>
    );
}

export default App;
