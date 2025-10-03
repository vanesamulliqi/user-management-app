import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

// Import pages
import UsersListPage from './pages/UsersListPage';
import UserDetailsPage from './pages/UserDetailsPage';
import AddUserPage from './pages/AddUserPage';
import EditUserPage from './pages/EditUserPage';

// Import Layout component
import Layout from './components/Layout/Layout';
import { useAppDispatch } from './store';
import { setLoading, setUsers, setError } from './store/userSlice';
import { fetchUsers } from './services/api';

function App() {
  const dispatch = useAppDispatch();

  // Fetch users on app load
  useEffect(() => {
    const loadUsers = async () => {
      try {
        dispatch(setLoading(true));
        const fetchedUsers = await fetchUsers();
        dispatch(setUsers(fetchedUsers));
      } catch (error) {
        dispatch(setError('Failed to fetch users'));
        console.error('Error fetching users:', error);
      }
    };

    loadUsers();
  }, [dispatch]);

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<UsersListPage />} />
          <Route path="/users/:id" element={<UserDetailsPage />} />
          <Route path="/add-user" element={<AddUserPage />} />
          <Route path="/edit-user/:id" element={<EditUserPage />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;