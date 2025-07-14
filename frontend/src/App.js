import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import HostDashboard from "../src/pages/HostDashboard.jsx";
import CreateExperiencePage from "../src/pages/CreateExperiencePage.jsx";
import HostLayout from "./components/HostLayout.jsx";
import CalendarPage from "./pages/CalendarPage.jsx";
import InboxPage from "./pages/InboxPage.jsx";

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
        {/* All host pages will now use the HostLayout */}
        <Route path="/host" element={<HostLayout />}>
          <Route index element={<Navigate to="dashboard" />} />
          
          <Route path="dashboard" element={<HostDashboard />} />
          <Route path="create-experience" element={<CreateExperiencePage />} />
          
          {/* Add your other sidebar page routes here */}
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="inbox" element={<InboxPage />} />
        </Route>

        <Route path="/" element={<h1>Homepage</h1>} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
        </BrowserRouter>
    );
};

export default App;
