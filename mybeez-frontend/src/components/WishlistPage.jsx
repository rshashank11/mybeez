import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

// JSDoc type definitions remain the same
/**
 * @typedef {object} Experience
 * @property {number} id
 * @property {string} title
 * @property {string} description
 * @property {number} price
 * @property {string} [imageUrl]
 */

/**
 * @typedef {object} WishlistItem
 * @property {number} id
 * @property {object} user
 * @property {Experience} experience
 */

const WishlistPage = () => {
    /** @type {[WishlistItem[], React.Dispatch<React.SetStateAction<WishlistItem[]>>]} */
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const token = "dummy-token"; // Simulated token

    useEffect(() => {
        const fetchWishlist = async () => {
            try {
                const res = await axios.get("http://localhost:8080/api/wishlist", {
                    headers: { Authorization: `Bearer ${token}` },
                    withCredentials: true
                });
                setWishlist(res.data);
            } catch (err) {
                console.error("Failed to fetch wishlist", err);
            } finally {
                setLoading(false);
            }
        };
        void fetchWishlist();
    }, []);

    const removeFromWishlist = async (productId) => {
        try {
            await axios.delete(`http://localhost:8080/api/wishlist/${productId}`, {
                headers: { Authorization: `Bearer ${token}` },
                withCredentials: true
            });
            setWishlist((prev) => prev.filter((item) => item.id !== productId));
        } catch (err) {
            console.error("Failed to remove item", err);
        }
    };

    const handleBookNow = (product) => {
        navigate("/cart", { state: { product } });
    };

    if (loading) return <div className="text-center py-10">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
                Your Wishlist
            </h2>

            {wishlist.length === 0 ? (
                <p className="text-center text-gray-500 text-lg">Your wishlist is empty.</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {wishlist.map((item) => (
                        <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col transition-transform transform hover:-translate-y-1">
                            <img
                                // Style Update: Using a web placeholder for reliability
                                src={item.experience?.imageUrl || `https://placehold.co/600x400/EFEFEF/333?text=${encodeURIComponent(item.experience?.title)}`}
                                alt={item.experience?.title || "Experience Image"}
                                className="w-full h-48 object-cover"
                            />
                            <div className="p-6 flex flex-col flex-grow">
                                <h3 className="text-xl font-bold text-gray-900">{item.experience?.title}</h3>

                                {/* Style Update: Removed 'flex-grow' from this paragraph to make the card compact */}
                                <p className="text-base text-gray-600 my-3">{item.experience?.description}</p>

                                <div className="flex-grow"></div> {/* This empty div now pushes the content below it to the bottom */}

                                <p className="text-2xl font-extrabold text-indigo-600 mt-2">${item.experience?.price || 0}</p>
                                <div className="border-t border-gray-200 my-4"></div>
                                <div className="flex justify-between items-center">
                                    <button
                                        className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-300"
                                        onClick={() => removeFromWishlist(item.id)}
                                    >
                                        Remove
                                    </button>
                                    <button
                                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                                        onClick={() => handleBookNow(item.experience)}
                                    >
                                        Book Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default WishlistPage;