import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Header = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    // After logout, send user to login page
    navigate('/login');
  };

  // Hide the global header on the home page when not logged in
  if (location.pathname === '/home' && !token) return null;

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl px-4 py-4 mx-auto sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link to="/home" className="text-2xl font-bold text-gray-900">
              My Digital Card
            </Link>
            <Link to="/home" className="text-sm text-gray-600 hover:text-gray-900">
              Home
            </Link>
            {token && (
              <Link to="/card" className="text-sm text-gray-600 hover:text-gray-900">
                My Card
              </Link>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {token ? (
              <>
                <span className="text-sm text-gray-600">{user?.email}</span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200">
                  Login
                </Link>
                <Link to="/signup" className="px-4 py-2 text-sm font-medium text-indigo-600 rounded-md hover:text-indigo-800">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
