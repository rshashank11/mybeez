import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    House, Users, Star, CheckCircle, Trash, ChartBar
} from '@phosphor-icons/react';

export default function AdminDashboard() {
    const navigate = useNavigate();

    const menuItems = [
        { label: 'Dashboard', icon: <House size={24} />, route: '/admin-dashboard' },
        { label: 'Users', icon: <Users size={24} />, route: '/admin/users' },
        // { label: 'User Stats', icon: <ChartBar size={24} />, route: '/admin/stats' },
        // { label: 'Reviews', icon: <Star size={24} />, route: '/admin/reviews' },
        // { label: 'Approvals', icon: <CheckCircle size={24} />, route: '/admin/users-actions' },
        // { label: 'Deleted', icon: <Trash size={24} />, route: '/admin/deleted' }
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="group relative bg-white shadow-md transition-all duration-300 ease-in-out hover:w-48 w-16 flex flex-col justify-between py-4">
                <div className="flex flex-col items-center group-hover:items-start gap-4 px-2">
                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => navigate(item.route)}
                            className="flex items-center w-full gap-2 text-gray-700 hover:text-blue-600 hover:bg-gray-100 p-2 rounded transition-colors"
                        >
                            {item.icon}
                            <span className="hidden group-hover:inline text-sm">{item.label}</span>
                        </button>
                    ))}
                </div>
            </aside>

            {/* Main content */}
            <main className="flex-grow p-8">
                <h1 className="text-2xl font-semibold">AdminDashboard</h1>
                <p className="mt-4 text-gray-600">This is your central admin view. Use the sidebar to navigate.</p>
            </main>
        </div>
    );
}
