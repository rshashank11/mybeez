import React, { useState, useEffect } from 'react';
import ExperienceCard from './ExperienceCard';

export default function ExperienceList() {
    const [experiences, setExperiences] = useState([]);
    const [position, setPosition] = useState(0);

    useEffect(() => {
        fetch('http://localhost:8080/api/experiences')
            .then(response => response.json())
            .then(data => setExperiences(data))
            .catch(err => console.error('Error fetching experiences:', err));
    }, []);

    const cardWidth = 288; // ~18rem * 16px (width of card + gap)
    const visibleCards = 4;
    const maxPosition = Math.max(0, (experiences.length - visibleCards) * cardWidth);

    const slideLeft = () => {
        setPosition(prev => Math.max(0, prev - cardWidth));
    };

    const slideRight = () => {
        setPosition(prev => Math.min(maxPosition, prev + cardWidth));
    };

    return (
        <div className="relative max-w-7xl mx-auto px-6 py-12">
            <h1 className="text-3xl font-bold mb-8 text-center">Available Experiences</h1>

            <div className="overflow-hidden">
                <div
                    className="flex transition-transform duration-500"
                    style={{ transform: `translateX(-${position}px)` }}
                >
                    {experiences.map(exp => (
                        <div key={exp.id} className="flex-shrink-0 w-72 mr-4">
                            <ExperienceCard experience={exp} />
                        </div>
                    ))}
                </div>
            </div>

            <button
                onClick={slideLeft}
                className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border shadow rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold hover:scale-110 hover:bg-gray-100 transition"
                style={{ transform: 'translate(-50%, -50%)' }}
            >
                ←
            </button>
            <button
                onClick={slideRight}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border shadow rounded-full w-10 h-10 flex items-center justify-center text-xl font-bold hover:scale-110 hover:bg-gray-100 transition"
                style={{ transform: 'translate(50%, -50%)' }}
            >
                →
            </button>
        </div>
    );
}
