import React from "react";
import PaymentCart from "./components/PaymentCart";
import WishlistPage from "./components/WishlistPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css"; // Ensure Tailwind CSS is applied

function App() {
    return (
        <Router>
            <div className="min-h-screen bg-gray-50 p-4">
                <Routes>
                    <Route path="/cart" element={<PaymentCart />} />
                    <Route path="/wishlist" element={<WishlistPage />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;

