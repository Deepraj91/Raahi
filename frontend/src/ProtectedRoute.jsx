import { Navigate, useLocation } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import { onAuthStateChangedListener } from './firebase';

function ProtectedRoute({ children }) {
  const [authChecked, setAuthChecked] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('fbUser') || !!localStorage.getItem('token'));
  const location = useLocation();

  useEffect(() => {
    const unsub = onAuthStateChangedListener((user) => {
      setIsLoggedIn(!!user || !!localStorage.getItem('token'));
      setAuthChecked(true);
    });
    return unsub;
  }, []);

  if (!authChecked) return null;

  if (!isLoggedIn) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />;
  }
  return children;
}

export default ProtectedRoute;