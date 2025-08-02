import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    House, Users, Star, CheckCircle, ChartBar, Calendar, CaretDown
} from '@phosphor-icons/react';

export default function PendingReviews() {
    const [reviews, setReviews] = useState([]);
    const [page, setPage] = useState(0);
    const [size] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(false);
    const [showReviewSubmenu, setShowReviewSubmenu] = useState(true);
    const navigate = useNavigate();

    const fetchPendingReviews = async (pageNumber) => {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:8080/api/admin/reviews/pending?page=${pageNumber}&size=${size}`);
            if (!response.ok) throw new Error('Failed to fetch pending reviews');
            const data = await response.json();
            setReviews(Array.isArray(data.content) ? data.content : []);
            setTotalPages(Number.isInteger(data.totalPages) ? data.totalPages : 1);
        } catch (error) {
            console.error(error);
            setReviews([]);
            setTotalPages(1);
        }
        setLoading(false);
    };

    const handleApprove = async (reviewId) => {
        try {
            const response = await fetch(`http://localhost:8080/api/admin/reviews/${reviewId}/approve`, {
                method: 'PUT',
            });

            if (!response.ok) {
                throw new Error('Failed to approve review');
            }

            fetchPendingReviews(page);
        } catch (error) {
            console.error('Error approving review:', error);
        }
    };

    useEffect(() => {
        fetchPendingReviews(page);
    }, [page]);

    return (
        <div className="flex h-screen bg-white">
            <aside className="group relative bg-white shadow-md transition-all duration-300 hover:w-48 w-16 flex flex-col justify-between py-4">
                <div className="flex flex-col items-center group-hover:items-start gap-4 px-2">
                    <button onClick={() => navigate('/admin-dashboard')} className="flex items-center w-full gap-2 text-gray-700 hover:text-black hover:bg-gray-100 p-2 rounded transition-colors">
                        <House size={24} />
                        <span className="hidden group-hover:inline text-sm">Dashboard</span>
                    </button>
                    <button onClick={() => navigate('/admin/users')} className="flex items-center w-full gap-2 text-gray-700 hover:text-black hover:bg-gray-100 p-2 rounded transition-colors">
                        <Users size={24} />
                        <span className="hidden group-hover:inline text-sm">Users</span>
                    </button>
                    <button onClick={() => navigate('/admin/stats')} className="flex items-center w-full gap-2 text-gray-700 hover:text-black hover:bg-gray-100 p-2 rounded transition-colors">
                        <ChartBar size={24} />
                        <span className="hidden group-hover:inline text-sm">User Stats</span>
                    </button>
                    <button onClick={() => navigate('/admin/users-actions')} className="flex items-center w-full gap-2 text-gray-700 hover:text-black hover:bg-gray-100 p-2 rounded transition-colors">
                        <CheckCircle size={24} />
                        <span className="hidden group-hover:inline text-sm">Approvals</span>
                    </button>
                    <div className="w-full">
                        <button
                            onClick={() => setShowReviewSubmenu(!showReviewSubmenu)}
                            className="flex items-center w-full gap-2 text-gray-700 hover:text-black hover:bg-gray-100 p-2 rounded transition-colors"
                        >
                            <Star size={24} />
                            <span className="hidden group-hover:inline text-sm flex-grow">Reviews</span>
                            <CaretDown size={16} className={`hidden group-hover:inline transition-transform ${showReviewSubmenu ? 'rotate-180' : ''}`} />
                        </button>
                        {showReviewSubmenu && (
                            <div className="pl-10 mt-1">
                                <button
                                    onClick={() => navigate('/admin/reviews')}
                                    className="text-sm text-gray-600 hover:text-black mb-1 block"
                                >
                                    - All Reviews
                                </button>
                                <button
                                    onClick={() => navigate('/admin/reviews/pending')}
                                    className="text-sm text-gray-600 hover:text-black mb-1 block"
                                >
                                    - Pending Reviews
                                </button>
                                <button
                                    onClick={() => navigate('/admin/reviews/approved')}
                                    className="text-sm text-gray-600 hover:text-black block"
                                >
                                    - Approved Reviews
                                </button>
                            </div>

                        )}
                    </div>
                </div>
            </aside>

            <main className="flex-grow p-6 overflow-auto">
                <h2 className="text-2xl font-semibold mb-6">Pending Reviews</h2>

                {loading ? (
                    <p>Loading pending reviews...</p>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="min-w-full border border-gray-300 text-sm">
                                <thead>
                                <tr className="bg-gray-100 text-left text-gray-700">
                                    <th className="py-2 px-4 border-b">Review ID</th>
                                    <th className="py-2 px-4 border-b">Reviewer</th>
                                    <th className="py-2 px-4 border-b">Experience ID</th>
                                    <th className="py-2 px-4 border-b">Rating</th>
                                    <th className="py-2 px-4 border-b">Comment</th>
                                    <th className="py-2 px-4 border-b">
                                        <Calendar size={16} className="inline mr-1" />
                                        Date
                                    </th>
                                    <th className="py-2 px-4 border-b">Action</th>
                                </tr>
                                </thead>
                                <tbody>
                                {(reviews.length === 0) ? (
                                    <tr>
                                        <td colSpan="7" className="text-center py-4">No pending reviews found.</td>
                                    </tr>
                                ) : (
                                    reviews.map((review) => (
                                        <tr key={review.id} className="hover:bg-gray-100">
                                            <td className="py-2 px-4 border-b">{review.id}</td>
                                            <td className="py-2 px-4 border-b">{review.reviewerName}</td>
                                            <td className="py-2 px-4 border-b">{review.experienceId}</td>
                                            <td className="py-2 px-4 border-b">{review.rating} ★</td>
                                            <td className="py-2 px-4 border-b break-words">{review.reviewText}</td>
                                            <td className="py-2 px-4 border-b">{new Date(review.createdAt).toLocaleString()}</td>
                                            <td className="py-2 px-4 border-b">
                                                <button onClick={() => handleApprove(review.id)}>
                                                    Approve
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-4 flex justify-between items-center">
                            <button
                                disabled={page === 0}
                                onClick={() => setPage(prev => Math.max(prev - 1, 0))}
                                className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
                            >
                                ← Previous
                            </button>
                            <span className="text-sm">Page {page + 1} of {totalPages}</span>
                            <button
                                disabled={page + 1 >= totalPages}
                                onClick={() => setPage(prev => Math.min(prev + 1, totalPages - 1))}
                                className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50 hover:bg-gray-300"
                            >
                                Next →
                            </button>
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}
