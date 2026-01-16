
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import ChatInterface from './components/ChatInterface';
import { UserProfile } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('velvet_user');
    return saved ? JSON.parse(saved) : { name: '', isLoggedIn: false };
  });

  useEffect(() => {
    localStorage.setItem('velvet_user', JSON.stringify(user));
  }, [user]);

  const handleLogin = (name: string) => {
    setUser({ name, isLoggedIn: true });
  };

  const handleLogout = () => {
    setUser({ name: '', isLoggedIn: false });
    localStorage.removeItem('velvet_user');
    localStorage.removeItem('velvet_messages_v3'); // Fixed key to match ChatInterface
  };

  return (
    <HashRouter>
      <Routes>
        <Route 
          path="/" 
          element={
            user.isLoggedIn ? (
              <Navigate to="/chat" />
            ) : (
              <LandingPage onLogin={handleLogin} />
            )
          } 
        />
        <Route 
          path="/chat" 
          element={
            user.isLoggedIn ? (
              <ChatInterface user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
