import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ExperienceDetail from './components/ExperienceDetail';


function App() {
    return (
        <Router>
            <Routes>
                <Route path="/experience/:id" element={<ExperienceDetail />} />
            </Routes>
        </Router>
    );
}

export default App;
