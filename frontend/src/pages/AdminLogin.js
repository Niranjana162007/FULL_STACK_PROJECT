import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';
import '../styles/Auth.css';

const AdminLogin = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) { setError('Please fill in all fields'); return; }
    setLoading(true);
    const result = await login(formData.email, formData.password);
    setLoading(false);
    if (result.success) {
      if (result.data.role === 'admin') {
        navigate('/admin-dashboard');
      } else {
        setError('Access denied. Admin credentials required.');
      }
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-container fade-in">
          <div className="auth-card admin-card">
            <div className="auth-icon">🛡️</div>
            <h2>Admin Portal</h2>
            <p className="auth-subtitle">Access the administrative dashboard</p>

            {error && <div className="error-alert">⚠️ {error}</div>}

            <form onSubmit={handleSubmit}>
              <FormInput
                label="Admin Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@complaint.com"
                required
              />
              <FormInput
                label="Password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter admin password"
                required
              />
              <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                {loading ? '⏳ Signing in...' : '🛡️ Login as Admin'}
              </button>
            </form>

            <div className="auth-footer">
              <p className="auth-hint">Default: admin@complaint.com / admin123</p>
              <p><Link to="/login">← Back to User Login</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
