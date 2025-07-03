import React from 'react';

export default function SearchBar({ searchTerm, setSearchTerm, handleSearch }) {
    return (
        <div className="flex items-center bg-white border rounded-full shadow-md px-6 py-3 w-full">
            <input
                type="text"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearch();
                }}
                className="flex-grow outline-none text-gray-700 text-sm placeholder-gray-400"
            />
            <div
                className="bg-[#ff385c] rounded-full w-12 h-12 flex items-center justify-center text-white shadow-md hover:scale-110 transition cursor-pointer ml-4"
                onClick={handleSearch}
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                     strokeWidth="2.5" stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round"
                          d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z" />
                </svg>
            </div>
        </div>
    );
}
