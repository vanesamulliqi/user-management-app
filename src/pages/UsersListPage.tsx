import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User } from '../types/User';
import { useAppSelector, useAppDispatch, deleteUser } from '../store';

type SortField = 'name' | 'email' | 'company';
type SortDirection = 'asc' | 'desc'; 

const UsersListPage: React.FC = () => {
  const { users, loading, error } = useAppSelector((state) => state.users);
  const dispatch = useAppDispatch();
  //state for search, sorting, and filtered users
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');


  const sortUsers = (users: User[], field: SortField, direction: SortDirection): User[] => {
    return [...users].sort((a, b) => {
      let aValue: string;
      let bValue: string;
// Determine values to compare based on sort field
      switch (field) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'email':
          aValue = a.email.toLowerCase();
          bValue = b.email.toLowerCase();
          break;
        case 'company':
          aValue = a.company.name.toLowerCase();
          bValue = b.company.name.toLowerCase();
          break;
        default:
          return 0;
      }
      return direction === 'asc' 
        ? (aValue < bValue ? -1 : aValue > bValue ? 1 : 0)
        : (aValue > bValue ? -1 : aValue < bValue ? 1 : 0);
    });
  };
// Handle sorting when a sort button is clicked
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleDeleteUser = (userId: number, userName: string) => {
    if (window.confirm(`Are you sure you want to delete ${userName}?`)) {
      dispatch(deleteUser(userId));
    }
  };

  useEffect(() => {
    let result = users;

    if (searchTerm !== '') {
      result = result.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    result = sortUsers(result, sortField, sortDirection);
    setFilteredUsers(result);
  }, [searchTerm, users, sortField, sortDirection]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <h3>Loading users...</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div className="loading">
        <h3>Error: {error}</h3>
      </div>
    );
  }

  return (
    <div className="main-container">
      {/* Header */}
      <div className="header">
        <h1>User Management</h1>
        <p>{users.length} users • {filteredUsers.length} showing</p>
      </div>

      {/* Search */}
      <div className="search-box">
        <input
          type="text"
          className="search-input"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Controls */}
      <div className="controls">
        <div className="sort-buttons">
          <button 
            className={`sort-btn ${sortField === 'name' ? 'active' : ''}`}
            onClick={() => handleSort('name')}
          >
            Name {sortField === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
          </button>
          <button 
            className={`sort-btn ${sortField === 'email' ? 'active' : ''}`}
            onClick={() => handleSort('email')}
          >
            Email {sortField === 'email' && (sortDirection === 'asc' ? '↑' : '↓')}
          </button>
          <button 
            className={`sort-btn ${sortField === 'company' ? 'active' : ''}`}
            onClick={() => handleSort('company')}
          >
            Company {sortField === 'company' && (sortDirection === 'asc' ? '↑' : '↓')}
          </button>
        </div>
        
        <Link to="/add-user" className="add-user-btn">
          + Add User
        </Link>
      </div>

      {/* Users Grid */}
      <div className="users-grid">
        {filteredUsers.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            
            <div className="user-name">{user.name}</div>
            <div className="user-username">@{user.username}</div>
            
            <div className="user-details">
              <div className="user-detail">
                <i className="bi bi-envelope"></i>
                {user.email}
              </div>
              <div className="user-detail">
                <i className="bi bi-building"></i>
                {user.company.name}
              </div>
              <div className="user-detail">
                <i className="bi bi-telephone"></i>
                {user.phone}
              </div>
              <div className="user-detail">
                <i className="bi bi-geo-alt"></i>
                {user.address.city}
              </div>
            </div>

            <div className="user-actions">
              <Link to={`/users/${user.id}`} className="action-btn btn-view">
                View
              </Link>
              <Link to={`/edit-user/${user.id}`} className="action-btn btn-edit">
                Edit
              </Link>
              <button
                className="action-btn btn-delete"
                onClick={() => handleDeleteUser(user.id, user.name)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredUsers.length === 0 && searchTerm && (
        <div className="no-results">
          <i className="bi bi-search"></i>
          <h3>No users found</h3>
          <p>No users match "{searchTerm}"</p>
          <button 
            className="clear-btn"
            onClick={() => setSearchTerm('')}
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
};

export default UsersListPage;