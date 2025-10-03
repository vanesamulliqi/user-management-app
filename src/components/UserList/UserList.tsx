import React, { useEffect, useState } from 'react';
import { User } from '../../types/User';
import { fetchUsers } from '../../services/api';
import SearchBar from '../SearchBar/SearchBar';
import './UserList.module.css';

const UserList: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [searchTerm, setSearchTerm] = useState<string>('');

    useEffect(() => {
        const getUsers = async () => {
            const userData = await fetchUsers();
            setUsers(userData);
        };
        getUsers();
    }, []);

    const filteredUsers = users.filter(user => 

        // Filter by name or email
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
           <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <table className="table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredUsers.map(user => (
                        <tr key={user.id}>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.phone}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default UserList;