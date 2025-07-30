import React, { useState, useEffect } from 'react';
import axios from 'axios';
import authHeader from '../services/auth-header';
import { format } from 'date-fns';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/auth.service'; // 👈 1. IMPORT AuthService

const LoginModal = ({ onLoginClick, onCancel }) => (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
        <div className="bg-white rounded-xl shadow-2xl p-8 m-4 max-w-sm text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Login Required</h2>
            <p className="text-gray-600 mb-6">You need to be logged in to proceed with your booking.</p>
            <div className="flex justify-center gap-4">
                <button
                    onClick={onCancel}
                    className="px-6 py-2 rounded-lg bg-gray-200 text-gray-800 font-semibold hover:bg-gray-300 transition"
                >
                    Cancel
                </button>
                <button
                    onClick={onLoginClick}
                    className="px-6 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
                >
                    Go to Login
                </button>
            </div>
        </div>
    </div>
);


const PaymentCart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("Debit card");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showLoginModal, setShowLoginModal] = useState(false); // 👈 2. ADD STATE FOR MODAL
    const navigate = useNavigate(); // 👈 3. IMPORT useNavigate

    useEffect(() => {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) {
            setCartItems(JSON.parse(storedCart));
        }
    }, []);

    // 👇 4. THIS IS THE MODIFIED FUNCTION
    const handleProceed = async () => {
        const currentUser = AuthService.getCurrentUser();
        if (!currentUser) {
            setShowLoginModal(true); // If not logged in, show the modal
            return;
        }

        setLoading(true);
        setError("");

        const itemToCheckout = cartItems[0];
        if (!itemToCheckout) {
            setError("Your cart is empty.");
            setLoading(false);
            return;
        }

        const payload = {
            name: `${itemToCheckout.title} (${itemToCheckout.sessionType})`,
            price: itemToCheckout.totalPrice,
            quantity: 1
        };

        try {
            const response = await axios.post(
                "http://localhost:8080/api/checkout",
                payload,
                { headers: authHeader() }
            );

            if (response.data.url) {
                localStorage.removeItem('cart');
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

    const handleLoginRedirect = () => {
        // Store the page we want to return to
        sessionStorage.setItem('loginRedirectUrl', '/cart');
        navigate('/login');
    };

    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => total + item.totalPrice, 0);
    };

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center px-4 py-10">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-10 text-center">
                    <h1 className="text-2xl font-bold text-gray-800 mb-4">Your Cart is Empty</h1>
                    <p className="text-gray-600 mb-6">Looks like you haven't added any experiences yet.</p>
                    <Link to="/experience" className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 transition">
                        Start Exploring
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <> {/* 👈 5. WRAP IN A FRAGMENT */}
            <div className="min-h-screen w-full bg-gray-100 flex items-center justify-center px-4 py-10">
                {/* ... The rest of your PaymentCart JSX is the same ... */}
                <div className="w-full max-w-3xl bg-white rounded-2xl shadow-md p-8 sm:p-10 space-y-8">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-indigo-600 mb-1">MyBeez</h1>
                        <h2 className="text-xl font-semibold text-gray-800">Your Cart</h2>
                    </div>

                    <div className="space-y-4">
                        {cartItems.map((item, index) => (
                            <div key={index} className="bg-gray-50 border rounded-lg p-5 flex gap-4">
                                <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-md flex-shrink-0"/>
                                <div className="flex-grow text-sm">
                                    <h3 className="font-bold text-base text-gray-800">{item.title}</h3>
                                    <p className="text-gray-600">{item.sessionType} Session</p>
                                    <p className="text-gray-600">Date: {format(new Date(item.selectedSlot.date), 'EEE, d MMM yyyy')}</p>
                                    <p className="text-gray-600">Time: {item.selectedSlot.startTime}</p>
                                    <p className="text-gray-600">Guests: {item.guestCount}</p>
                                </div>
                                <div className="font-semibold text-gray-900">£{item.totalPrice.toFixed(2)}</div>
                            </div>
                        ))}
                    </div>


                    <div className="flex justify-between text-base font-medium text-gray-800 border-t pt-4">
                        <span>Subtotal</span>
                        <span>£{calculateSubtotal().toFixed(2)}</span>
                    </div>

                    <div>
                        <h4 className="text-sm font-medium text-gray-700 mb-3">Choose payment method</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {["Debit card", "Credit card", "Apple Pay"].map((method) => (
                                <button
                                    key={method}
                                    onClick={() => setSelectedPaymentMethod(method)}
                                    className={`w-full border rounded-md px-4 py-2 text-sm transition text-center ${
                                        selectedPaymentMethod === method
                                            ? "bg-indigo-50 border-indigo-500"
                                            : "hover:bg-gray-50"
                                    }`}
                                >
                                    {method}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <button
                            onClick={handleProceed}
                            disabled={loading || !selectedPaymentMethod}
                            className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-md transition disabled:bg-indigo-400"
                        >
                            {loading ? 'Redirecting...' : `Proceed with ${selectedPaymentMethod}`}
                        </button>
                        {error && <p className="text-xs text-center text-red-500 mt-3">{error}</p>}
                        <p className="text-xs text-center text-gray-400 mt-3">
                            You’ll be redirected to Stripe, our secure payment partner.
                        </p>
                    </div>
                </div>
            </div>

            {/* 👈 6. RENDER THE MODAL CONDITIONALLY */}
            {showLoginModal && (
                <LoginModal
                    onLoginClick={handleLoginRedirect}
                    onCancel={() => setShowLoginModal(false)}
                />
            )}
        </>
    );
};

export default PaymentCart;

