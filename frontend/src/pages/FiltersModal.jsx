import React, { useState } from 'react';

export default function FiltersModal({ onApply }) {
    const [show, setShow] = useState(false);
    const [filters, setFilters] = useState({
        keyword: '',
        categoryId: '',
        sessionType: '',
        minDuration: '',
        maxDuration: '',
        minPrice: '',
        maxPrice: '',
    });

    const handleChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const clearFilters = () => {
        setFilters({
            keyword: '',
            categoryId: '',
            sessionType: '',
            minDuration: '',
            maxDuration: '',
            minPrice: '',
            maxPrice: '',
        });
    };

    const applyFilters = () => {
        onApply(filters);
        setShow(false);
    };

    return (
        <>
            <button
                onClick={() => setShow(true)}
                className="border rounded-full px-4 py-2 flex items-center gap-2 hover:bg-gray-100"
            >
                <svg xmlns="http://www.w3.org/2000/svg"
                     fill="none" viewBox="0 0 24 24"
                     strokeWidth={1.5} stroke="currentColor"
                     className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round"
                          d="M3 6h13M3 12h9m-9 6h5" />
                </svg>
                Filters
            </button>

            {show && (
                <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex justify-center items-center p-4">
                    <div className="bg-white rounded-2xl w-[90%] max-w-lg md:max-w-xl p-6 relative">
                        <h2 className="text-xl font-semibold mb-4 text-center">Filters</h2>

                        <div className="space-y-6 max-h-[80vh] overflow-y-auto pr-2">

                            <div>
                                <h3 className="text-md font-semibold mb-3">Explore by Experience</h3>
                                <div className="flex gap-3 flex-wrap">
                                    <button className="flex flex-col items-center justify-center border rounded-xl px-4 py-3 bg-white hover:bg-gray-50 shadow-sm transition">
                                        <span className="text-2xl opacity-50">🧗</span>
                                        <span className="text-xs mt-1 text-gray-700">Adventure</span>
                                    </button>
                                    <button className="flex flex-col items-center justify-center border rounded-xl px-4 py-3 bg-white hover:bg-gray-50 shadow-sm transition">
                                        <span className="text-2xl opacity-50">🍳</span>
                                        <span className="text-xs mt-1 text-gray-700">Cooking</span>
                                    </button>
                                    <button className="flex flex-col items-center justify-center border rounded-xl px-4 py-3 bg-white hover:bg-gray-50 shadow-sm transition">
                                        <span className="text-2xl opacity-50">🎨</span>
                                        <span className="text-xs mt-1 text-gray-700">Arts</span>
                                    </button>
                                    <button className="flex flex-col items-center justify-center border rounded-xl px-4 py-3 bg-white hover:bg-gray-50 shadow-sm transition">
                                        <span className="text-2xl opacity-50">📸</span>
                                        <span className="text-xs mt-1 text-gray-700">Photography</span>
                                    </button>
                                    <button className="flex flex-col items-center justify-center border rounded-xl px-4 py-3 bg-white hover:bg-gray-50 shadow-sm transition">
                                        <span className="text-2xl opacity-50">🐘</span>
                                        <span className="text-xs mt-1 text-gray-700">Wildlife</span>
                                    </button>
                                    <button className="flex flex-col items-center justify-center border rounded-xl px-4 py-3 bg-white hover:bg-gray-50 shadow-sm transition">
                                        <span className="text-2xl opacity-50">🥘</span>
                                        <span className="text-xs mt-1 text-gray-700">Food Tours</span>
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Keyword</label>
                                <input
                                    name="keyword"
                                    placeholder="Search by keyword..."
                                    value={filters.keyword}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Category</label>
                                <select
                                    name="categoryId"
                                    value={filters.categoryId}
                                    onChange={handleChange}
                                    className="w-full border rounded-lg p-3"
                                >
                                    <option value="">Any category</option>
                                    <option value="1">Adventure</option>
                                    <option value="2">Cooking</option>
                                    <option value="3">Arts</option>
                                    <option value="4">Photography</option>
                                    <option value="5">Wildlife</option>
                                    <option value="6">Food Tours</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2">Session Type</label>
                                <div className="flex gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setFilters({ ...filters, sessionType: '' })}
                                        className={`px-4 py-2 rounded-full border ${filters.sessionType === '' ? 'bg-gray-200 font-semibold' : 'hover:bg-gray-100'}`}
                                    >
                                        Any type
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setFilters({ ...filters, sessionType: 'Group' })}
                                        className={`px-4 py-2 rounded-full border ${filters.sessionType === 'Group' ? 'bg-gray-200 font-semibold' : 'hover:bg-gray-100'}`}
                                    >
                                        Group
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setFilters({ ...filters, sessionType: 'Individual' })}
                                        className={`px-4 py-2 rounded-full border ${filters.sessionType === 'Individual' ? 'bg-gray-200 font-semibold' : 'hover:bg-gray-100'}`}
                                    >
                                        Individual
                                    </button>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium mb-1">Min Duration (mins)</label>
                                    <input
                                        type="number"
                                        name="minDuration"
                                        value={filters.minDuration}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium mb-1">Max Duration (mins)</label>
                                    <input
                                        type="number"
                                        name="maxDuration"
                                        value={filters.maxDuration}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium mb-1">Min Price</label>
                                    <input
                                        type="number"
                                        name="minPrice"
                                        value={filters.minPrice}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium mb-1">Max Price</label>
                                    <input
                                        type="number"
                                        name="maxPrice"
                                        value={filters.maxPrice}
                                        onChange={handleChange}
                                        className="w-full border rounded-lg p-3"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mt-6">
                            <button
                                onClick={clearFilters}
                                className="text-gray-600 hover:underline"
                            >
                                Clear all
                            </button>
                            <button
                                onClick={applyFilters}
                                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                            >
                                Apply Filters
                            </button>
                        </div>

                        <button
                            onClick={() => setShow(false)}
                            className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
                        >
                            ✕
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
