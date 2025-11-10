import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Card from './pages/Card.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import { useAuth } from './context/AuthContext.jsx';
import Header from './components/Header.jsx';

function App() {
  const { token } = useAuth();

  return (
    <>
      <Header />
      <Routes>
        {/* Redirect root to /home so the server landing is /home */}
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route
          path="/login"
          element={token ? <Navigate to="/card" replace /> : <Login />}
        />
        <Route
          path="/signup"
          element={token ? <Navigate to="/card" replace /> : <Signup />}
        />
        {/* Home is now explicitly at /home */}
        <Route path="/home" element={<Home />} />
        <Route
          path="/card"
          element={
            <ProtectedRoute>
              <Card />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </>
  );
}

export default App;