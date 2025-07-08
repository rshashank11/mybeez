import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ExperienceList from './pages/ExperienceList';
import SunsetKayakingPage from './pages/SunsetKayakingPage';

export default function App() {
    return (
        <Router>
            <Routes>
                <Route
                    path="/"
                    element={
                        <div className="max-w-7xl mx-auto">
                            <h1 className="text-4xl font-bold text-center my-8">
                                Explore Experiences
                            </h1>
                            <ExperienceList />
                        </div>
                    }
                />
                <Route path="/sunset-kayaking" element={<SunsetKayakingPage />} />
            </Routes>
        </Router>
    );
}
