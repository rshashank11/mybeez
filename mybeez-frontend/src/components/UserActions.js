import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    House, Users, Star, CheckCircle, ChartBar, Trash,
    DotsThreeVertical, Eye, X, Check
} from '@phosphor-icons/react';

export default function UserActions() {
    const [users, setUsers] = useState([]);
    const [actionMenuId, setActionMenuId] = useState(null);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:8080/api/check');
            const data = await res.json();
            setUsers(data.content || []);
        } catch (err) {
            console.error('Failed to fetch users:', err);
            setUsers([]);
        }
        setLoading(false);
    };

    const handleBanUnban = async (id, isBanned) => {
        const action = isBanned ? 'unban' : 'ban';
        try {
            await fetch(`http://localhost:8080/api/check/${id}/${action}`, { method: 'POST' });
            fetchUsers();
            setActionMenuId(null);
        } catch (err) {
            console.error(`Failed to ${action} user:`, err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await fetch(`http://localhost:8080/api/check/${id}`, { method: 'DELETE' });
            fetchUsers();
            setActionMenuId(null);
        } catch (err) {
            console.error('Failed to delete user:', err);
        }
    };

    const handleViewProfile = (id) => {
        navigate(`/profile/${id}`);
        setActionMenuId(null);
    };

    const menuItems = [
        { label: 'Dashboard', icon: <House size={24} />, route: '/admin-dashboard' },
        { label: 'Users', icon: <Users size={24} />, route: '/admin/users' },
        { label: 'User Stats', icon: <ChartBar size={24} />, route: '/admin/stats' },
        { label: 'Reviews', icon: <Star size={24} />, route: '/admin/reviews' },
        { label: 'Approvals', icon: <CheckCircle size={24} />, route: '/admin/users-actions' },
        { label: 'Deleted', icon: <Trash size={24} />, route: '/admin/deleted' }
    ];

    return (
        <div className="flex h-screen bg-gray-100">
            {/* Sidebar */}
            <aside className="group relative bg-white shadow-md hover:w-48 w-16 flex flex-col justify-between py-4 transition-all duration-300 ease-in-out">
                <div className="flex flex-col items-center group-hover:items-start gap-4 px-2">
                    {menuItems.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => navigate(item.route)}
                            className="flex items-center w-full gap-2 text-gray-800 hover:text-black hover:bg-gray-100 p-2 rounded transition-colors"
                        >
                            {item.icon}
                            <span className="hidden group-hover:inline text-sm">{item.label}</span>
                        </button>
                    ))}
                </div>
            </aside>

            {/* Main content */}
            <main className="flex-grow p-8 overflow-auto">
                <h1 className="text-2xl font-semibold mb-6">Manage Users</h1>

                {loading ? (
                    <p>Loading users...</p>
                ) : (
                    <table className="min-w-full text-sm border border-gray-300">
                        <thead className="bg-gray-50">
                        <tr>
                            <th className="py-2 px-4 border">ID</th>
                            <th className="py-2 px-4 border">Name</th>
                            <th className="py-2 px-4 border">Email</th>
                            <th className="py-2 px-4 border">Role</th>
                            <th className="py-2 px-4 border">Status</th>
                            <th className="py-2 px-4 border">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {users.map(user => (
                            <tr key={user.id} className="hover:bg-gray-50">
                                <td className="py-2 px-4 border">{user.id}</td>
                                <td className="py-2 px-4 border">{user.firstName} {user.lastName}</td>
                                <td className="py-2 px-4 border">{user.email}</td>
                                <td className="py-2 px-4 border">{user.role}</td>
                                <td className="py-2 px-4 border">
                                    {user.deleted ? 'Deleted' : user.banned ? 'Banned' : user.active ? 'Active' : 'Inactive'}
                                </td>
                                <td className="py-2 px-4 border relative">
                                    <button onClick={() => setActionMenuId(actionMenuId === user.id ? null : user.id)}>
                                        <DotsThreeVertical size={18} weight="bold" />
                                    </button>

                                    {actionMenuId === user.id && (
                                        <div className="absolute z-10 bg-white border border-gray-300 rounded shadow-md mt-2 w-48 p-2 right-0">
                                            <button
                                                onClick={() => handleViewProfile(user.id)}
                                                className="w-full text-left text-sm p-2 hover:bg-gray-100 rounded"
                                            >
                                                <div className="font-medium flex items-center gap-2">
                                                    <Eye size={16} /> View Profile
                                                </div>
                                                <p className="text-xs text-gray-600 ml-6">See user's public details</p>
                                            </button>
                                            {!user.deleted && (
                                                <>
                                                    <button
                                                        onClick={() => handleBanUnban(user.id, user.banned)}
                                                        className="w-full text-left text-sm p-2 hover:bg-gray-100 rounded"
                                                    >
                                                        <div className="font-medium flex items-center gap-2">
                                                            {user.banned ? <Check size={16} /> : <X size={16} />}
                                                            {user.banned ? 'Unban User' : 'Ban User'}
                                                        </div>
                                                        <p className="text-xs text-gray-600 ml-6">
                                                            {user.banned ? 'Reactivate account' : 'Restrict user access'}
                                                        </p>
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(user.id)}
                                                        className="w-full text-left text-sm p-2 hover:bg-gray-100 rounded"
                                                    >
                                                        <div className="font-medium flex items-center gap-2">
                                                            <Trash size={16} /> Delete User
                                                        </div>
                                                        <p className="text-xs text-gray-600 ml-6">Mark user as deleted</p>
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </main>
        </div>
    );
}
