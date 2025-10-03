import React from 'react';
import { User } from '../../types/User';

interface UserCardProps { 
  user: User;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title">{user.name}</h5>
        <p className="card-text">{user.email}</p>
        <p className="card-text">{user.company.name}</p>
      </div>
    </div>
  );
};

export default UserCard;