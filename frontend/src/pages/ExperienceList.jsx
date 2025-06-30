import React, { useState, useEffect } from 'react';
import ExperienceCard from './ExperienceCard';

export default function ExperienceList() {
    const [experiences, setExperiences] = useState([]);

    useEffect(() => {
        fetch('http://localhost:8080/api/experiences')
            .then(response => response.json())
            .then(data => setExperiences(data))
            .catch(err => console.error('Error fetching experiences:', err));
    }, []);

    return (
        <div className="p-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {experiences.map(exp => (
                <ExperienceCard key={exp.id} experience={exp} />
            ))}
        </div>
    );
}
