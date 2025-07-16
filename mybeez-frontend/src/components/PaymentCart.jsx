import React, { useState } from "react";

const PaymentCart = () => {
    const [selected, setSelected] = useState("");

    const handleSelect = (method) => {
        setSelected(method);
    };

    const handleProceed = () => {
        const token = localStorage.getItem("token");
        if (!token) {
            window.location.href = "/login";
        } else {
            window.location.href = "/stripe-checkout";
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
                    <div className="text-gray-700">Creative Workshop (Pottery)</div>
                    <div className="font-semibold text-gray-900 mt-2 sm:mt-0">$150.00</div>
                </div>

                {/* Total */}
                <div className="flex justify-between text-base font-medium text-gray-800 border-t pt-4">
                    <span>Total</span>
                    <span>$150.00</span>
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
                        className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2.5 rounded-md transition"
                    >
                        Proceed to Checkout
                    </button>
                    <p className="text-xs text-center text-gray-400 mt-3">
                        You’ll be redirected to a secure payment page.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PaymentCart;



