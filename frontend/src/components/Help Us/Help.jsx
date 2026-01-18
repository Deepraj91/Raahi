import React, { useState } from 'react';
import './help.css';
import { submitHelpRequest } from '../../firebase';

const Help = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg('');
    try {
      await submitHelpRequest({ ...form, createdAt: new Date().toISOString() });
      setMsg('Request submitted. Thank you!');
      setForm({ firstName: '', lastName: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error('Help request failed', err);
      setMsg('Failed to submit request. Please try again later.');
    }
    setLoading(false);
  };

  return (
    <div className="help-container">
      <div className="help-wrapper">
        <div className="help-info">
          <h2>Help & Support</h2>
          <p>If you need any assistance or have suggestions, feel free to reach out to us.</p>
          <ul>
            <li><strong>Phone:</strong> +91 7024313357</li>
            <li><strong>Email:</strong> kushwahadeepraj91@gmail.com</li>
            <li><strong>Address:</strong> c-112,Sonagiri,Bhopal,M.P</li>
          </ul>
        </div>

        <div className="help-form">
          <h2>Reach Out to Us</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <input name="firstName" value={form.firstName} onChange={handleChange} type="text" placeholder="First Name" required />
              <input name="lastName" value={form.lastName} onChange={handleChange} type="text" placeholder="Last Name" required />
            </div>
            <input name="email" value={form.email} onChange={handleChange} type="email" placeholder="Email" required />
            <input name="phone" value={form.phone} onChange={handleChange} type="text" placeholder="Phone Number" />
            <textarea name="message" value={form.message} onChange={handleChange} placeholder="How can we help you?" required></textarea>
            <button type="submit" disabled={loading}>{loading ? 'Sending...' : 'Submit Request'}</button>
          </form>
          {msg && <p style={{ marginTop: 12, color: msg.includes('Thank') ? 'green' : 'red' }}>{msg}</p>}
        </div>
      </div>
    </div>
  );
};

export default Help;
