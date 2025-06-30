import React from 'react';

export default function ExperienceCard({ experience }) {
    return (
        <div className="border rounded-lg overflow-hidden shadow hover:shadow-xl transition duration-300">
            <img
                src={experience.image_url || 'https://via.placeholder.com/400x250'}
                alt={experience.title}
                className="w-full h-48 object-cover"
            />
            <div className="p-4">
                <h3 className="text-xl font-bold">{experience.title}</h3>
                <p className="text-gray-600 text-sm">{experience.location}</p>
                <p className="mt-2 text-gray-700 text-sm">
                    {experience.description.length > 80
                        ? experience.description.slice(0, 80) + '...'
                        : experience.description}
                </p>
                <div className="flex items-center mt-3">
          <span className="text-yellow-500 font-semibold">
            {experience.rating.toFixed(1)} ★
          </span>
                    <span className="ml-2 text-gray-500 text-sm">
            ({experience.reviews_count} reviews)
          </span>
                </div>
                <p className="mt-2 font-semibold">${experience.groupPricePerPerson} per person</p>
            </div>
        </div>
    );
}
