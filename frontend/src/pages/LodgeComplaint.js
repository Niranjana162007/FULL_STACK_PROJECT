import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { complaintAPI } from '../utils/api';
import FormInput from '../components/FormInput';
import Modal from '../components/Modal';
import PriorityBadge from '../components/PriorityBadge';
import { complaintCategories, priorityKeywords } from '../data/mockData';
import '../styles/LodgeComplaint.css';

const LodgeComplaint = () => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', category: '', description: '', location: ''
  });
  const [errors, setErrors]             = useState({});
  const [isModalOpen, setIsModalOpen]   = useState(false);
  const [complaintId, setComplaintId]   = useState('');
  const [suggestedCategory, setSuggested] = useState('');
  const [detectedPriority, setPriority] = useState('Medium');
  const [loading, setLoading]           = useState(false);

  // Pre-fill from logged-in user
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name:  user.name  || '',
        phone: user.phone || '',
        email: user.email || ''
      }));
    }
  }, [user]);

  // AI category suggestion
  useEffect(() => {
    if (formData.description.length > 20) {
      const desc = formData.description.toLowerCase();
      const match = complaintCategories.find(c =>
        c.keywords.some(kw => desc.includes(kw))
      );
      setSuggested(match && match.name !== formData.category ? match.name : '');
    } else {
      setSuggested('');
    }
  }, [formData.description, formData.category]);

  // Priority auto-tag
  useEffect(() => {
    const desc = formData.description.toLowerCase();
    if (priorityKeywords.high.some(kw => desc.includes(kw)))        setPriority('High');
    else if (priorityKeywords.medium.some(kw => desc.includes(kw))) setPriority('Medium');
    else if (priorityKeywords.low.some(kw => desc.includes(kw)))    setPriority('Low');
    else                                                              setPriority('Medium');
  }, [formData.description]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!formData.name.trim())                       errs.name        = 'Name is required';
    if (!formData.phone)                             errs.phone       = 'Phone is required';
    else if (!/^\d{10}$/.test(formData.phone))       errs.phone       = 'Must be 10 digits';
    if (!formData.email)                             errs.email       = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email))  errs.email       = 'Invalid email';
    if (!formData.location.trim())                   errs.location    = 'Location is required';
    if (!formData.description.trim())                errs.description = 'Description is required';
    if (!formData.category)                          errs.category    = 'Category is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res = await complaintAPI.create({
        name: formData.name, phone: formData.phone, email: formData.email,
        category: formData.category, description: formData.description,
        location: formData.location, priority: detectedPriority
      });
      if (res.data.success) {
        setComplaintId(res.data.complaint.complaintId);
        setIsModalOpen(true);
        setFormData({ name: user?.name||'', phone: user?.phone||'', email: user?.email||'', category:'', description:'', location:'' });
        setPriority('Medium');
      }
    } catch (err) {
      setErrors({ general: err.response?.data?.message || 'Failed to submit. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lodge-complaint-page">
      <div className="container">

        <div className="page-header fade-in">
          <h1>Lodge a Complaint</h1>
          <p>AI-powered smart complaint registration with auto-categorization</p>
        </div>

        <div className="complaint-form-container fade-in">

          {errors.general && <div className="error-alert">⚠️ {errors.general}</div>}

          {formData.description && (
            <div className="priority-indicator">
              <span>Detected Priority:</span>
              <PriorityBadge priority={detectedPriority} />
            </div>
          )}

          <form onSubmit={handleSubmit} className="complaint-form">
            <div className="form-row">
              <FormInput label="Full Name"     type="text"  name="name"     value={formData.name}     onChange={handleChange} placeholder="Your full name"          error={errors.name}     required />
              <FormInput label="Phone Number"  type="tel"   name="phone"    value={formData.phone}    onChange={handleChange} placeholder="10-digit phone number"   error={errors.phone}    required />
            </div>

            <FormInput label="Email Address" type="email" name="email"    value={formData.email}    onChange={handleChange} placeholder="Your email address"       error={errors.email}    required />
            <FormInput label="Location"      type="text"  name="location" value={formData.location} onChange={handleChange} placeholder="e.g. Sector 12, Main St" error={errors.location} required />

            <div className="form-group">
              <label className="form-label">Complaint Description <span className="required-star">*</span></label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your complaint in detail..."
                className="form-textarea"
                rows={5}
              />
              {errors.description && <span className="form-error">{errors.description}</span>}
            </div>

            {suggestedCategory && (
              <div className="ai-suggestion">
                <span className="suggestion-icon">🤖</span>
                <span>AI suggests: <strong>{suggestedCategory}</strong></span>
                <button type="button" className="btn-suggestion"
                  onClick={() => { setFormData(p => ({ ...p, category: suggestedCategory })); setSuggested(''); }}>
                  Apply
                </button>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Category <span className="required-star">*</span></label>
              <select name="category" value={formData.category} onChange={handleChange} className="form-select">
                <option value="">Select a category</option>
                {complaintCategories.map((c, i) => (
                  <option key={i} value={c.name}>{c.name}</option>
                ))}
              </select>
              {errors.category && <span className="form-error">{errors.category}</span>}
            </div>

            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? '⏳ Submitting...' : '📤 Submit Complaint'}
            </button>
          </form>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Complaint Submitted!">
        <div className="success-modal-content">
          <div className="success-icon">✓</div>
          <p>Your complaint has been registered successfully!</p>
          <div className="complaint-id-box">
            <strong>Your Complaint ID</strong>
            <div className="complaint-id">{complaintId}</div>
          </div>
          <div className="priority-info">
            <span>Priority:</span>
            <PriorityBadge priority={detectedPriority} />
          </div>
          <p className="modal-note">Save this ID to track your complaint status anytime.</p>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(false)}>Done</button>
        </div>
      </Modal>
    </div>
  );
};

export default LodgeComplaint;
