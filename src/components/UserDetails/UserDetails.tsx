import React from 'react';
import { User } from '../../types/User';
import './UserDetails.module.css';

interface UserDetailsProps {
  user: User | null;
}

const UserDetails: React.FC<UserDetailsProps> = ({ user }) => { // user propiii
  if (!user) {
    return <div>No user selected</div>;
  }

  return (
    <div className="user-details">
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>
      <h3>Address</h3>
      <p>{user.address.street}, {user.address.city}, {user.address.zipcode}</p>
    </div>
  );
};

export default UserDetails;