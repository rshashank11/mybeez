import React from 'react';
import { Link } from 'react-router-dom';

export default function ExperienceCard({ experience }) {
    console.log(experience)
    const linkTo = experience.id ? `/experience/${experience.id}` : '#';

    // Convert the Set<SessionType>
    const sessionTypesArray = experience.sessionTypes
        ? Array.from(experience.sessionTypes)
        : [];

    // Detect whether both types are present
    const hasGroup = sessionTypesArray.includes('GROUP');
    const hasPrivate = sessionTypesArray.includes('PRIVATE');

    // Fallback “primary” session type if you only want one displayed
    const primarySessionType =
        sessionTypesArray[0] || experience.sessionType || 'GROUP';
    return (
        <Link to={linkTo} className="block">
            <div className="bg-white border rounded-xl shadow hover:shadow-xl transform hover:scale-105 transition duration-300 overflow-hidden flex flex-col h-full">
                <img
                    src={
                        experience.images && experience.images.length > 0
                            ? experience.images[0]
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
                        <span className="ml-1 text-gray-500">({experience.reviews.length ?? 0} reviews)</span>
                    </div>
                    <div className="text-sm mt-2 space-y-1">
                        {hasGroup && hasPrivate ? (
                            // Show both prices when you have both session types
                            <>
                                <p>
                                    <strong>£{experience.groupPricePerPerson ?? 'N/A'}</strong> per person
                                </p>
                                <p>
                                    <strong>£{experience.privatePrice ?? 'N/A'}</strong> per session
                                </p>
                            </>
                        ) : (
                            // Otherwise show the single primary price
                            <p>
                                <strong>
                                    £
                                    {primarySessionType === 'GROUP'
                                        ? experience.groupPricePerPerson ?? 'N/A'
                                        : experience.privatePrice ?? 'N/A'}
                                </strong>{' '}
                                {primarySessionType === 'GROUP' ? 'per person' : 'per session'}
                            </p>
                        )}

                        {/* List all session types available */}
                        <p>
                            Session:{' '}
                            {sessionTypesArray.length > 0
                                ? sessionTypesArray.join(', ')
                                : primarySessionType}
                        </p>

                        {/* Other details */}
                        <p>Duration: {experience.durationInMinutes ?? 'N/A'} min</p>
                        <p>
                            Group size:{' '}
                            {experience.groupMinAttendees ?? 'N/A'}–
                            {experience.groupMaxAttendees ?? 'N/A'} people
                        </p>
                    </div>
                </div>
            </div>
        </Link>
    );
}
