import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;// This allows any elementtttt to be passed as children
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <div className="min-vh-100 bg-light">
      {/* Navigation Bar */}
      <nav className="navbar navbar-dark bg-primary shadow-sm">
        <div className="container">
          <div className="navbar-content">
            <Link className="navbar-brand fw-bold fs-3" to="/">
              <i className="bi bi-people-fill me-2"></i>
              UserHub
            </Link>
            
            <div className="navbar-nav-inline">
              <Link 
                className={`nav-link ${isActive('/')}`} 
                to="/"
              >
                <i className="bi bi-list-ul me-1"></i>
                Users List
              </Link>
              <Link 
                className={`nav-link ${isActive('/add-user')}`} 
                to="/add-user"
              >
                <i className="bi bi-person-plus me-1"></i>
                Add User
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container-fluid py-4">
        <div className="container">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-light py-3 mt-5">
        <div className="container text-center">
          <small>
            &copy; 2025 UserHub - Built with React, Redux & Bootstrap
          </small>
        </div>
      </footer>
    </div>
  );
};

export default Layout;