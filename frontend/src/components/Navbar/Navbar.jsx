// src/components/Navbar/Navbar.jsx
import { BellIcon } from '@heroicons/react/24/outline';
import { NavLink, useNavigate } from 'react-router-dom';
import './Navbar.css'; 
import React, { useState, useEffect, useRef } from 'react';
import { signOutUser, onAuthStateChangedListener } from '../../firebase';

function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('fbUser') || !!localStorage.getItem('token'));
  const [showDropdown, setShowDropdown] = useState(false);
  const pillRef = useRef(null);

  useEffect(() => {
    const unsub = onAuthStateChangedListener((user) => {
      setIsLoggedIn(!!user || !!localStorage.getItem('token'));
      if (!user) {
        localStorage.removeItem('fbUser');
      }
    });
    return unsub;
  }, []);

  useEffect(() => {
    const onDocClick = (e) => {
      if (pillRef.current && !pillRef.current.contains(e.target)) setShowDropdown(false);
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  const handleLogout = async () => {
    try {
      await signOutUser();
    } catch (err) {
      console.warn('Firebase signOut failed', err);
    }
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('fbUser');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <NavLink to="/" style={{ textDecoration: 'none' }}>
          <span className="website-name">CabBooking</span>
        </NavLink>
      </div>

      <div className="navbar-center">
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? "active-link" : undefined} end>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "active-link" : undefined}>About</NavLink>
          <NavLink to="/services" className={({ isActive }) => isActive ? "active-link" : undefined}>Services</NavLink>
          <NavLink to="/Help Us" className={({ isActive }) => isActive ? "active-link" : undefined}>Help Us</NavLink>
        </div>
      </div>

      <div className="navbar-right">
        <div className="nav-mini">
          <span className="lang">EN</span>
          <NavLink to="/help" className="help-link">Help</NavLink>
        </div>
        {isLoggedIn ? (
          <div className="user-pill-wrap" ref={pillRef}>
            <button
              className="user-pill"
              onClick={() => setShowDropdown((s) => !s)}
              aria-haspopup="true"
              aria-expanded={showDropdown}
            >
              <span className="user-name">
                {(() => {
                  try {
                    const fb = localStorage.getItem('fbUser');
                    if (fb) {
                      const p = JSON.parse(fb);
                      return p.displayName || p.email || '';
                    }
                    const u = localStorage.getItem('user');
                    if (u) {
                      const pu = JSON.parse(u);
                      return pu.username || pu.displayName || pu.email || '';
                    }
                  } catch (e) {
                    return '';
                  }
                  return '';
                })()}
              </span>
              <span className="caret">▾</span>
            </button>
            {showDropdown && (
              <div className="user-dropdown">
                <NavLink to="/profile" className="dropdown-item">Profile</NavLink>
                <NavLink to="/settings" className="dropdown-item">Settings</NavLink>
                <button className="dropdown-item" onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        ) : (
          <NavLink to="/login" className="cta-btn">Login</NavLink>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
