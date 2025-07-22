import React, { useState } from 'react';
import axios from 'axios';
import authHeader from '../services/auth-header'; // You'll need this to get the token

const PaymentCart = () => {
    const [selected, setSelected] = useState("Debit card"); // Default selection
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Hardcoded item details as per the current design
    const cartItem = {
        name: "Creative Workshop (Pottery)",
        price: 150.00, // in pounds
        quantity: 1
    };

    const handleSelect = (method) => {
        setSelected(method);
    };

    const handleProceed = async () => {
        setLoading(true);
        setError("");
        const token = localStorage.getItem("user"); // Check for user token
        if (!token) {
            window.location.href = "/login";
            return;
        }

        try {
            // Make a POST request to your backend's checkout endpoint
            const response = await axios.post(
                "http://localhost:8080/api/checkout",
                cartItem,
                { headers: authHeader() } // Send JWT for authentication
            );

            // Redirect the user to the Stripe URL from the response
            if (response.data.url) {
                window.location.href = response.data.url;
            } else {
                setError("Could not retrieve payment URL. Please try again.");
            }

        } catch (err) {
            console.error("Checkout failed:", err);
            setError("An error occurred during checkout. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-8 sm:p-10 space-y-8">
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-indigo-600 mb-1">Mybeez</h1>
                    <h2 className="text-xl font-semibold text-gray-800">Checkout</h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Secure payment for your creative journey
                    </p>
                </div>

                {/* Item summary */}
                <div className="bg-gray-50 border rounded-lg p-5 flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm">
                    <div className="text-gray-700">{cartItem.name}</div>
                    <div className="font-semibold text-gray-900 mt-2 sm:mt-0">£{cartItem.price.toFixed(2)}</div>
                </div>

                {/* Total */}
                <div className="flex justify-between text-base font-medium text-gray-800 border-t pt-4">
                    <span>Total</span>
                    <span>£{cartItem.price.toFixed(2)}</span>
                </div>

                {/* Payment Options */}
                <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Choose payment method</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {["Debit card", "Credit card", "Apple Pay"].map((method) => (
                            <button
                                key={method}
                                onClick={() => handleSelect(method)}
                                className={`w-full border rounded-md px-4 py-2 text-sm transition text-center ${
                                    selected === method
                                        ? "bg-indigo-50 border-indigo-500"
                                        : "hover:bg-gray-50"
                                }`}
                            >
                                {method}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Proceed Button */}
                <div>
                    <button
                        onClick={handleProceed}
                        disabled={loading || !selected}
                        className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-md transition disabled:bg-indigo-400"
                    >
                        {loading ? 'Redirecting...' : `Proceed with ${selected}`}
                    </button>
                    {error && <p className="text-xs text-center text-red-500 mt-3">{error}</p>}
                    <p className="text-xs text-center text-gray-400 mt-3">
                        You’ll be redirected to Stripe, our secure payment partner.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PaymentCart;