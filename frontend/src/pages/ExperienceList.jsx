import React, { useState, useEffect } from 'react';
import ExperienceCard from './ExperienceCard';
import SearchBar from './SearchBar';
import FiltersModal from './FiltersModal';

export default function ExperienceList() {
    const [experiences, setExperiences] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [position, setPosition] = useState(0);

    useEffect(() => {
        fetchExperiences();
    }, []);

    const fetchExperiences = (filters = {}) => {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
            if (value) params.append(key, value);
        });

        const url = params.toString()
            ? `http://localhost:8080/api/experiences/filter?${params.toString()}`
            : `http://localhost:8080/api/experiences`;

        fetch(url)
            .then(response => response.json())
            .then(data => {
                setExperiences(data);
                setPosition(0);
            })
            .catch(err => console.error('Error fetching experiences:', err));
    };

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
            {/* Header search & filters */}
            <div className="w-full flex justify-center pt-8 pb-12 bg-white">
                <div className="w-full max-w-screen-xl px-4">
                    <div className="flex items-center justify-between gap-4 border border-gray-200 rounded-full shadow-sm px-6 py-4 bg-white">
                        <SearchBar
                            searchTerm={searchTerm}
                            setSearchTerm={setSearchTerm}
                            handleSearch={handleSearch}
                        />
                        <FiltersModal onApply={fetchExperiences} />
                    </div>
                </div>
            </div>

            {/* Title + arrows */}
            <div className="max-w-7xl mx-auto px-6 flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold flex items-center">
                    Available experiences <span className="ml-1 text-2xl leading-none">›</span>
                </h2>
                {experiences.length > visibleCards && (
                    <div className="flex space-x-3">
                        <button
                            onClick={() => setPosition(prev => Math.max(0, prev - cardWidth))}
                            className="bg-white border shadow rounded-full w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-100 transition"
                        >
                            ‹
                        </button>
                        <button
                            onClick={() => setPosition(prev => Math.min(maxPosition, prev + cardWidth))}
                            className="bg-white border shadow rounded-full w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-100 transition"
                        >
                            ›
                        </button>
                    </div>
                )}
            </div>

            {/* Carousel */}
            <div className="max-w-7xl mx-auto px-6 pb-12">
                <div className="overflow-hidden">
                    <div className="flex space-x-4 transition-transform duration-500"
                         style={{ transform: `translateX(-${position}px)` }}>
                        {experiences.length > 0 ? (
                            experiences.map(exp => (
                                <div key={exp.id}
                                     className="flex-shrink-0 w-72 rounded-2xl overflow-hidden shadow hover:shadow-lg transition">
                                    <ExperienceCard experience={exp} />
                                </div>
                            ))
                        ) : (
                            <p className="text-center text-gray-500 mt-8 w-full">No results found.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
