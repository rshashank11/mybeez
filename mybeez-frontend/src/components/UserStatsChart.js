import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend, ResponsiveContainer } from 'recharts';
import axios from 'axios';

export default function UserStatsChart() {
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get('/api/users/stats')  // your backend API URL
            .then(response => {
                const stats = response.data;
                // Prepare data for Recharts bar chart
                setData([
                    { name: 'Total Users', count: stats.totalUsers },
                    { name: 'Active Users', count: stats.activeUsers }
                ]);
            })
            .catch(error => {
                console.error('Error fetching user stats:', error);
            });
    }, []);

    return (
        <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#3182ce" />
            </BarChart>
        </ResponsiveContainer>
    );
}