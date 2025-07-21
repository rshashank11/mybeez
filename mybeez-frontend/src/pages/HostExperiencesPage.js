import React, { useEffect, useState } from 'react';
import ExperienceService from '../services/experience.service';

const HostExperiencesPage = ({ status }) => {
    const [experiences, setExperiences] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        setLoading(true);
        ExperienceService.getHostExperiencesByStatus(status)
            .then(response => {
                console.log(response.data)
                setExperiences(response.data);
            })
            .catch(err => {
                console.error(`Failed to fetch ${status} experiences:`, err);
                setError('Could not load experiences. Please try again later.');
            })
            .finally(() => {
                setLoading(false);
            });
    }, [status]);

    if (loading) return <div>Loading experiences...</div>;
    if (error) return <div className="text-red-500">{error}</div>;

    return (
        <div>
            <h1 className="text-2xl font-bold">{status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()} Experiences</h1>
            {experiences.length > 0 ? (
                <ul>
                    {experiences.map(exp => (
                        <li key={exp.id}>
                            <h3>{exp.title}</h3>
                            <p>{exp.location?.city}</p>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>You have no {status.toLowerCase()} experiences.</p>
            )}
        </div>
    );
};

export default HostExperiencesPage;