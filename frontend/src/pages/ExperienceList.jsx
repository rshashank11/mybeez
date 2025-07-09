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

    const imageMap = {
        121: 'https://wallpapers.com/images/hd/kayaking-at-sunset-4w04pf9oqj0rpyf3.jpg',
        122: 'https://tse4.mm.bing.net/th/id/OIP.V0xyGnGjyGQEMZ2al7NfPwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3',
        123: 'https://i0.wp.com/bilykart.gallery/wp-content/uploads/2023/02/night-paris-bilykart-scaled.jpg?fit=1000%2C708&ssl=1',
        124: 'https://images.squarespace-cdn.com/content/v1/5c2e0d0550a54fd25cffd260/9b986d5c-0b91-4ba0-a6f7-b5dbf7ce5354/Loughrigg+Fell+.jpg',
        125: 'https://scottwyden.com/wp-content/uploads/2022/02/The-4-Basic-Elements-of-Photography.jpg',
        126: 'https://www.58starstravel.com/wp-content/uploads/2024/04/AdobeStock_314808299.jpeg',
        127: 'https://www.sailingeurope.com/blog/wp-content/uploads/2013/08/M_Regatta27.jpg',
        128: 'https://tse3.mm.bing.net/th/id/OIP.JKXYSVWuPCwx_ZAVj2hBswHaEc?rs=1&pid=ImgDetMain&o=7&rm=3',
        129: 'https://thumbs.dreamstime.com/b/modern-dance-performance-ballet-dancers-art-house-halle-saale-saxony-anhalt-germany-261533358.jpg',
        130: 'https://travel-buddies.com/wp-content/uploads/2024/07/1_kensington-market-neighborhood-food-tour.jpg'
    };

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

            {/* Title and arrows */}
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between py-4">
                <h2 className="text-xl font-semibold flex items-center">
                    Available experiences <span className="ml-1 text-2xl leading-none">›</span>
                </h2>
                <div className="flex space-x-4">
                    <button
                        onClick={() => setPosition(prev => Math.max(0, prev - cardWidth))}
                        className="bg-white border shadow rounded-full w-8 h-8 flex items-center justify-center text-xl hover:bg-gray-100 transition"
                    >
                        ‹
                    </button>
                    <button
                        onClick={() => setPosition(prev => Math.min(maxPosition, prev + cardWidth))}
                        className="bg-white border shadow rounded-full w-8 h-8 flex items-center justify-center text-xl hover:bg-gray-100 transition"
                    >
                        ›
                    </button>
                </div>
            </div>

            {/* Carousel */}
            <div className="max-w-7xl mx-auto px-6 pb-12">
                <div className="overflow-hidden">
                    <div
                        className="flex space-x-4 px-2 transition-transform duration-500"
                        style={{ transform: `translateX(-${position}px)` }}
                    >
                        {experiences.length > 0 ? (
                            experiences.map(exp => (
                                <div
                                    key={exp.id}
                                    className="flex-shrink-0 w-72 rounded-2xl overflow-hidden shadow hover:shadow-lg transition"
                                >
                                    <ExperienceCard
                                        experience={{ ...exp, image_url: imageMap[exp.id] || 'https://via.placeholder.com/400x250' }}
                                    />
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
