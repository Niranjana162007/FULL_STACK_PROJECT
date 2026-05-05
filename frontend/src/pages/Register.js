import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import FormInput from '../components/FormInput';
import '../styles/Auth.css';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim())                          errs.name = 'Name is required';
    if (!formData.email)                                errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email))     errs.email = 'Invalid email address';
    if (!formData.phone)                                errs.phone = 'Phone is required';
    else if (!/^\d{10}$/.test(formData.phone))          errs.phone = 'Must be 10 digits';
    if (!formData.password)                             errs.password = 'Password is required';
    else if (formData.password.length < 6)              errs.password = 'Minimum 6 characters';
    if (formData.password !== formData.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    const result = await register(formData.name, formData.email, formData.phone, formData.password);
    setLoading(false);
    if (result.success) {
      navigate('/');
    } else {
      setErrors({ general: result.message });
    }
  };

  return (
    <div className="auth-page">
      <div className="container">
        <div className="auth-container fade-in">
          <div className="auth-card">
            <div className="auth-icon">✍️</div>
            <h2>Create Account</h2>
            <p className="auth-subtitle">Register to lodge and track complaints</p>

            {errors.general && <div className="error-alert">⚠️ {errors.general}</div>}

            <form onSubmit={handleSubmit}>
              <FormInput label="Full Name"     type="text"     name="name"            value={formData.name}            onChange={handleChange} placeholder="Enter your full name"        error={errors.name}            required />
              <FormInput label="Email Address" type="email"    name="email"           value={formData.email}           onChange={handleChange} placeholder="Enter your email"            error={errors.email}           required />
              <FormInput label="Phone Number"  type="tel"      name="phone"           value={formData.phone}           onChange={handleChange} placeholder="10-digit phone number"       error={errors.phone}           required />
              <FormInput label="Password"      type="password" name="password"        value={formData.password}        onChange={handleChange} placeholder="Create a password (min 6)"   error={errors.password}        required />
              <FormInput label="Confirm Password" type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm your password"  error={errors.confirmPassword} required />

              <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
                {loading ? '⏳ Creating account...' : 'Create Account'}
              </button>
            </form>

            <div className="auth-footer">
              <p>Already have an account? <Link to="/login">Sign in here</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
