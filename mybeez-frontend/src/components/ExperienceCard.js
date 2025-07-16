import React from 'react';
import { Link } from 'react-router-dom';

export default function ExperienceCard({ experience }) {
    const linkTo = experience.id ? `/experience/${experience.id}` : '#';

    return (
        <Link to={linkTo} className="block">
            <div className="bg-white border rounded-xl shadow hover:shadow-xl transform hover:scale-105 transition duration-300 overflow-hidden flex flex-col h-full">
                <img
                    src={
                        experience.imageGallery && experience.imageGallery.length > 0
                            ? experience.imageGallery[0]
                            : 'https://via.placeholder.com/400x250'
                    }
                    alt={experience.title || 'Experience image'}
                    className="w-full h-48 object-cover flex-shrink-0"
                    loading="lazy"
                />
                <div className="p-4 flex flex-col flex-grow text-gray-800 min-h-[220px]">
                    <h3 className="text-lg font-semibold mb-1">{experience.title || 'Untitled Experience'}</h3>
                    <p className="text-sm text-gray-500 mb-2">{experience.location || 'Unknown location'}</p>
                    <p className="text-sm flex-grow overflow-hidden text-ellipsis max-h-16">{experience.description || 'No description available.'}</p>
                    <div className="flex items-center text-sm mt-2">
                        <span className="font-bold text-yellow-500">
                            {typeof experience.rating === 'number' ? experience.rating.toFixed(1) : '0.0'} ★
                        </span>
                        <span className="ml-1 text-gray-500">({experience.reviewsCount ?? 0} reviews)</span>
                    </div>
                    <div className="text-sm mt-2 space-y-1">
                        <p>
                            <strong>
                                £{experience.sessionType === 'Group'
                                ? (experience.groupPricePerPerson ?? 'N/A')
                                : (experience.privatePrice ?? 'N/A')}
                            </strong> per person
                        </p>
                        <p>Session: {experience.sessionType ?? 'N/A'}</p>
                        <p>Duration: {experience.durationMinutes ?? 'N/A'} min</p>
                        <p>Group: {experience.groupMinAttendees ?? 'N/A'}–{experience.groupMaxAttendees ?? 'N/A'} people</p>
                    </div>
                </div>
            </div>
        </Link>
    );
}
