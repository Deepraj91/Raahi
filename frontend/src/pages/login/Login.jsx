import React, { useState } from 'react';
import './Login.css'; 
import { useNavigate } from 'react-router-dom';
import { signInWithEmail, signUpWithEmail, updateProfileInfo } from '../../firebase';
function Login() {
  const [isSignup, setIsSignup] = useState(false);
  const [form, setForm] = useState({ email: '', password: '', username: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      if (isSignup) {
        // create user and set displayName, then keep user signed in and store locally
        const userCredential = await signUpWithEmail(form.email, form.password);
        const user = userCredential.user;
        try {
          if (form.username) await updateProfileInfo(user, { displayName: form.username });
        } catch (err) {
          console.warn('Failed to set displayName', err);
        }
        // store fbUser locally so UI updates immediately
        try {
          localStorage.setItem('fbUser', JSON.stringify({ uid: user.uid, email: user.email, displayName: form.username || user.displayName }));
        } catch (err) {
          console.warn('Failed to save firebase user', err);
        }
        setMsg('Signup successful! Redirecting...');
        const paramsS = new URLSearchParams(window.location.search);
        const redirectS = paramsS.get('redirect') || '/';
        navigate(redirectS);
      } else {
        const userCredential = await signInWithEmail(form.email, form.password);
        const user = userCredential.user;
        try {
          localStorage.setItem('fbUser', JSON.stringify({ uid: user.uid, email: user.email, displayName: user.displayName }));
        } catch (err) {
          console.warn('Failed to save firebase user', err);
        }
        setMsg('Login successful!');
        const params = new URLSearchParams(window.location.search);
        const redirect = params.get('redirect') || '/';
        // If redirect contains a hash (e.g. '/#ridewidget'), use full location assignment
        if (redirect.includes('#')) {
          window.location.href = redirect;
        } else {
          navigate(redirect);
        }
      }
    } catch (err) {
      setMsg(err?.message || 'Network error');
    }
    setLoading(false);
  };

  return (
    <div className="login-bg">
      <div className="login-container">
        <h2 className="login-title">
          {isSignup ? 'Sign Up' : 'Login'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 18 }}>
            <label className="login-label">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              value={form.email}
              onChange={handleChange}
              className="login-input"
            />
          </div>
          <div style={{ marginBottom: 18 }}>
            <label className="login-label">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              required
              value={form.password}
              onChange={handleChange}
              className="login-input"
            />
          </div>
          {isSignup && (
            <div style={{ marginBottom: 18 }}>
              <label className="login-label">
                Username
              </label>
              <input
                type="text"
                name="username"
                placeholder="Enter your username"
                required
                value={form.username}
                onChange={handleChange}
                className="login-input"
              />
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="login-btn"
          >
            {loading ? 'Please wait...' : isSignup ? 'Sign Up' : 'Login'}
          </button>
        </form>
        {msg && (
          <div
            className="login-msg"
            style={{ color: msg.includes('success') ? 'green' : 'red' }}
          >
            {msg}
          </div>
        )}
        <div className="login-switch">
          {isSignup ? (
            <span>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setIsSignup(false)}
                className="login-switch-btn"
              >
                Login
              </button>
            </span>
          ) : (
            <span>
              Don&apos;t have an account?{' '}
              <button
                type="button"
                onClick={() => setIsSignup(true)}
                className="login-switch-btn"
              >
                Sign Up
              </button>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;