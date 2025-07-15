import React from 'react';

export default function SearchBar({ searchTerm, setSearchTerm, handleSearch }) {
    return (
        <div className="w-full">
            <div className="flex items-center w-full border rounded-full shadow-sm px-4 py-2 bg-white">
                <input
                    type="text"
                    placeholder="Search experiences..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSearch();
                    }}
                    className="flex-grow outline-none text-gray-700 text-sm placeholder-gray-400 bg-transparent"
                />
                <button
                    onClick={handleSearch}
                    className="bg-blue-600 hover:bg-blue-700 rounded-full w-10 h-10 flex items-center justify-center text-white cursor-pointer transition ml-2"
                    aria-label="Search"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        stroke="currentColor"
                        className="w-5 h-5 text-white"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                        />
                    </svg>
                </button>
            </div>
        </div>
    );
}
