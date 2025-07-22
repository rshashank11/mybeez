import React, { useEffect, useState } from 'react';
import { Trash, Eye, X, Check } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';

export default function UserActions() {
    const [users, setUsers] = useState([]);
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
            console.error(err);
            setUsers([]);
        }
        setLoading(false);
    };

    const handleBanUnban = async (id, isActive) => {
        const action = isActive ? 'ban' : 'unban';
        try {
            await fetch(`http://localhost:8080/api/check/${id}/${action}`, {
                method: 'POST'
            });
            fetchUsers();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;
        try {
            await fetch(`http://localhost:8080/api/check/${id}`, {
                method: 'DELETE'
            });
            fetchUsers();
        } catch (err) {
            console.error(err);
        }
    };

    const handleViewProfile = (id) => {
        navigate(`/profile/${id}`);
    };

    return (
        <div className="p-8 bg-white shadow-md rounded">
            <h1 className="text-2xl font-semibold mb-4">Manage Users</h1>

            {loading ? (
                <p>Loading users...</p>
            ) : (
                <table className="min-w-full text-sm border border-gray-300">
                    <thead className="bg-gray-100">
                    <tr>
                        <th className="py-2 px-4 border">ID</th>
                        <th className="py-2 px-4 border">Name</th>
                        <th className="py-2 px-4 border">Email</th>
                        <th className="py-2 px-4 border">Role</th>
                        <th className="py-2 px-4 border">Active</th>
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
                                {user.active ? <Check className="text-green-600" size={16} /> : <X className="text-red-500" size={16} />}
                            </td>
                            <td className="py-2 px-4 border flex gap-2">
                                <button onClick={() => handleViewProfile(user.id)} title="View Profile">
                                    <Eye className="text-blue-600" size={18} />
                                </button>
                                <button onClick={() => handleBanUnban(user.id, user.active)} title={user.active ? "Ban" : "Unban"}>
                                    {user.active ? <X className="text-yellow-500" size={18} /> : <Check className="text-green-500" size={18} />}
                                </button>
                                <button onClick={() => handleDelete(user.id)} title="Delete User">
                                    <Trash className="text-red-600" size={18} />
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
