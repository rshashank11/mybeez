import React, { useState, useEffect } from 'react';
import ExperienceCard from './ExperienceCard';
import SearchBar from './SearchBar';

export default function ExperienceList() {
    const [experiences, setExperiences] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [position, setPosition] = useState(0);

    useEffect(() => {
        fetch('http://localhost:8080/api/experiences')
            .then(response => response.json())
            .then(data => setExperiences(data))
            .catch(err => console.error('Error fetching experiences:', err));
    }, []);

    const handleSearch = () => {
        if (!searchTerm.trim()) return;
        fetch(`http://localhost:8080/api/search?keyword=${encodeURIComponent(searchTerm)}`)
            .then(response => response.json())
            .then(data => {
                setExperiences(data);
                setPosition(0);
            })
            .catch(err => console.error('Error searching experiences:', err));
    };

    const cardWidth = 288;
    const visibleCards = 4;
    const maxPosition = Math.max(0, (experiences.length - visibleCards) * cardWidth);

    return (
        <div className="min-h-screen bg-white">
            {/* Full width light gray background with search bar centered */}
            <div className="w-full bg-[#f8f8f8] py-12">
                <div className="max-w-4xl mx-auto px-6">
                    <SearchBar
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        handleSearch={handleSearch}
                    />
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold mb-10 text-center">Available Experiences</h1>

                <div className="relative">
                    <div className="overflow-hidden">
                        <div
                            className="flex transition-transform duration-500"
                            style={{ transform: `translateX(-${position}px)` }}
                        >
                            {experiences.length > 0 ? (
                                experiences.map(exp => (
                                    <div key={exp.id} className="flex-shrink-0 w-72 mr-4">
                                        <ExperienceCard experience={exp} />
                                    </div>
                                ))
                            ) : (
                                <p className="text-center text-gray-500 mt-8 w-full">No results found.</p>
                            )}
                        </div>
                    </div>

                    {experiences.length > visibleCards && (
                        <>
                            <button
                                onClick={() => setPosition(prev => Math.max(0, prev - cardWidth))}
                                className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border shadow rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold hover:scale-110 hover:bg-gray-100 transition"
                                style={{ transform: 'translate(-50%, -50%)' }}
                            >
                                ←
                            </button>
                            <button
                                onClick={() => setPosition(prev => Math.min(maxPosition, prev + cardWidth))}
                                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border shadow rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold hover:scale-110 hover:bg-gray-100 transition"
                                style={{ transform: 'translate(50%, -50%)' }}
                            >
                                →
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
