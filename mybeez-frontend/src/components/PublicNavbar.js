import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

// --- SVG ICONS ---
const MenuIcon = ({ className = 'w-6 h-6' }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>;
const CloseIcon = ({ className = 'w-6 h-6' }) => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>;


const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);


    const navLinkClasses = ({ isActive }) =>
        `font-semibold text-slate-700 hover:text-indigo-600 transition-colors duration-300 relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:w-full after:h-[2px] after:bg-indigo-500 after:scale-x-0 after:origin-left after:transition-transform after:duration-300 ${
            isActive ? 'text-indigo-600 after:scale-x-100' : 'hover:after:scale-x-100'
        }`;

    const mobileNavLinkClasses = ({ isActive }) =>
        `text-lg font-semibold py-3 w-full text-center ${isActive ? 'bg-indigo-50 text-indigo-700 rounded-lg' : 'text-slate-700'}`;

    return (
        <header className="bg-white/80 backdrop-blur-lg sticky top-0 z-40 shadow-sm">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                <Link to="/">
                    <img src="/images/Mybeez.png" alt="MyBeez Logo" className="h-8 w-auto" />
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-8">
                    <NavLink to="/experience" className={navLinkClasses}>Explore</NavLink>
                    <NavLink to="/become-a-host" className={navLinkClasses}>Host</NavLink>
                    <NavLink to="/about" className={navLinkClasses}>About</NavLink>
                </div>

                <div className="hidden md:flex items-center space-x-4">
                    <NavLink to="/login" className="font-semibold text-slate-700 hover:text-indigo-600 transition-colors duration-300">
                        Login
                    </NavLink>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                        <NavLink to="/signup" className="px-5 py-2.5 text-white font-bold rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 shadow-md">
                            Register
                        </NavLink>
                    </motion.div>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                        {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="md:hidden flex flex-col items-center space-y-4 p-6 bg-white border-t"
                    >
                        <NavLink to="/explore" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>Explore</NavLink>
                        <NavLink to="/become-a-host" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>Host</NavLink>
                        <NavLink to="/about" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>About</NavLink>
                        <hr className="w-full" />
                        <NavLink to="/login" className={mobileNavLinkClasses} onClick={() => setIsMenuOpen(false)}>Login</NavLink>
                        <NavLink
                            to="/signup"
                            className="w-full text-center px-5 py-2.5 text-white font-bold rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 shadow-md"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Register
                        </NavLink>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;