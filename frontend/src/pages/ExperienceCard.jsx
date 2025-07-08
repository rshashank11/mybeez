import React from 'react';
import { Link } from 'react-router-dom';

export default function ExperienceCard({ experience }) {
    const linkTo = experience.title === 'Sunset Kayaking'
        ? '/sunset-kayaking'
        : '#';

    return (
        <Link to={linkTo} className="block">
            <div className="bg-white border rounded-xl shadow hover:shadow-xl transform hover:scale-105 transition duration-300 overflow-hidden flex flex-col h-full">
                <img
                    src={experience.image_url || 'https://via.placeholder.com/400x250'}
                    alt={experience.title}
                    className="w-full h-48 object-cover"
                />
                <div className="p-4 flex flex-col flex-grow text-gray-800">
                    <h3 className="text-lg font-semibold mb-1">{experience.title}</h3>
                    <p className="text-sm text-gray-500 mb-2">{experience.location}</p>
                    <p className="text-sm flex-grow">{experience.description}</p>
                    <div className="flex items-center text-sm mt-2">
                        <span className="font-bold text-yellow-500">
                            {experience.rating.toFixed(1)} ★
                        </span>
                        <span className="ml-1 text-gray-500">
                            ({experience.reviewsCount} reviews)
                        </span>
                    </div>
                    <div className="text-sm mt-2 space-y-1">
                        <p><strong>£{experience.groupPricePerPerson}</strong> per person</p>
                        <p>Session: {experience.sessionType}</p>
                        <p>Duration: {experience.durationMinutes} min</p>
                        <p>Group: {experience.groupMinAttendees}–{experience.groupMaxAttendees} people</p>
                    </div>
                </div>
            </div>
        </Link>
    );
}
