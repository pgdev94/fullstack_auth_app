import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api.js';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // On initial load, check for token and fetch user data
    const token = localStorage.getItem('token');
    if (token) {
      setToken(token);
      const storedUser = localStorage.getItem('user');
      if(storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      setToken(data.token);
      setUser({ email: data.email, _id: data._id });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({ email: data.email, _id: data._id }));
    } catch (error) {
      console.error('Login failed', error.response.data.message);
      throw new Error(error.response.data.message || 'Login failed');
    }
  };

  const signup = async (email, password) => {
     try {
      const { data } = await api.post('/auth/register', { email, password });
      setToken(data.token);
      setUser({ email: data.email, _id: data._id });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify({ email: data.email, _id: data._id }));
    } catch (error) {
      console.error('Signup failed', error.response.data.message);
      throw new Error(error.response.data.message || 'Signup failed');
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};