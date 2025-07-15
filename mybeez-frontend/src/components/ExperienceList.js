import React, { useState, useEffect } from 'react';
import ExperienceCard from './ExperienceCard';
import FiltersModal from './FiltersModal';
import SearchBar from './SearchBar';

export default function ExperienceList() {
    const [experiences, setExperiences] = useState(null); // null means loading initially
    const [position, setPosition] = useState(0);
    const [filters, setFilters] = useState({
        keyword: '',
        categoryId: '',
        sessionType: '',
        minDuration: '',
        maxDuration: '',
        minGroupPrice: '',
        maxGroupPrice: '',
    });

    const fetchExperiences = () => {
        const queryParams = new URLSearchParams();

        if (filters.keyword) {
            const trimmedKeyword = filters.keyword.trim().toLowerCase();
            if (trimmedKeyword) {
                queryParams.append('keyword', trimmedKeyword);
            }
        }
        if (filters.categoryId) queryParams.append('categoryId', filters.categoryId);
        if (filters.location) queryParams.append('location', filters.location.trim());
        if (filters.sessionType) queryParams.append('sessionType', filters.sessionType);
        if (filters.minDuration && !isNaN(filters.minDuration)) queryParams.append('minDuration', filters.minDuration);
        if (filters.maxDuration && !isNaN(filters.maxDuration)) queryParams.append('maxDuration', filters.maxDuration);
        if (filters.minGroupPrice && !isNaN(filters.minGroupPrice)) queryParams.append('minGroupPrice', filters.minGroupPrice);
        if (filters.maxGroupPrice && !isNaN(filters.maxGroupPrice)) queryParams.append('maxGroupPrice', filters.maxGroupPrice);

        setExperiences(null); // set loading state before fetch
        fetch(`http://localhost:8080/api/experiences/filter-experiences?${queryParams.toString()}`)
            .then(res => {
                if (!res.ok) throw new Error('Filter API not available');
                return res.json();
            })
            .then(data => {
                setExperiences(data);
                setPosition(0);
            })
            .catch(() => {
                const ids = [1, 2, 3];
                Promise.all(
                    ids.map(id => fetch(`http://localhost:8080/api/experiences/${id}`).then(res => res.json()))
                )
                    .then(results => {
                        let filtered = results;
                        if (filters.keyword) {
                            const keywordLower = filters.keyword.trim().toLowerCase();
                            filtered = filtered.filter(exp =>
                                exp.title.toLowerCase().includes(keywordLower) ||
                                exp.description.toLowerCase().includes(keywordLower)
                            );
                        }
                        setExperiences(filtered);
                        setPosition(0);
                    })
                    .catch(err => {
                        console.error('Error fetching experiences:', err);
                        setExperiences([]); // in case of error, show no results
                    });
            });
    };

    useEffect(() => {
        fetchExperiences();
    }, [filters]);

    const cardWidth = 288;
    const visibleCards = 4;
    const maxPosition = Math.max(0, (experiences?.length - visibleCards) * cardWidth);

    const slideLeft = () => setPosition(prev => Math.max(0, prev - cardWidth));
    const slideRight = () => setPosition(prev => Math.min(maxPosition, prev + cardWidth));

    if (experiences === null) {
        return <p className="text-center py-10 text-gray-600">Loading experiences...</p>;
    }

    if (experiences.length === 0) {
        return <p className="text-center py-10 text-gray-600">No results found.</p>;
    }

    return (
        <div className="relative max-w-7xl mx-auto px-6 py-12">
            {/* Flex container for SearchBar and Filter button */}
            <div className="flex items-center gap-4 mb-6">
                <div className="flex-grow">
                    <SearchBar
                        searchTerm={filters.keyword}
                        setSearchTerm={(keyword) => setFilters(prev => ({ ...prev, keyword }))}
                        handleSearch={fetchExperiences}
                    />
                </div>
                <FiltersModal
                    onApply={(newFilters) => setFilters(prev => ({ ...prev, ...newFilters }))}
                />
            </div>

            <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-semibold text-gray-900 tracking-tight flex items-center">
                    Available Experiences <span className="ml-2 text-gray-500 text-2xl font-bold">{'>'}</span>
                </h2>

                <div className="flex items-center gap-4">
                    <button
                        onClick={slideLeft}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition"
                        aria-label="Scroll left"
                    >
                        <svg
                            className="w-4 h-4 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <button
                        onClick={slideRight}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100 transition"
                        aria-label="Scroll right"
                    >
                        <svg
                            className="w-4 h-4 text-gray-600"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="overflow-hidden">
                <div
                    className="flex transition-transform duration-500"
                    style={{ transform: `translateX(-${position}px)` }}
                >
                    {experiences.map(exp => (
                        <div
                            key={exp.id}
                            className="flex-shrink-0 w-72 mr-4 last:mr-0"
                            style={{ minWidth: cardWidth }}
                        >
                            <ExperienceCard experience={exp} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
