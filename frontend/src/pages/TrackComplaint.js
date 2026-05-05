import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { complaintAPI } from '../utils/api';
import StatusTimeline from '../components/StatusTimeline';
import RatingStars from '../components/RatingStars';
import PriorityBadge from '../components/PriorityBadge';
import '../styles/TrackComplaint.css';

const TrackComplaint = () => {
  const { user } = useAuth();
  const [complaintId, setComplaintId] = useState('');
  const [complaint, setComplaint] = useState(null);
  const [error, setError] = useState('');
  const [userRating, setUserRating] = useState(0);
  const [loading, setLoading] = useState(false);
  const [submittingRating, setSubmittingRating] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    setError('');
    setComplaint(null);

    if (!complaintId.trim()) {
      setError('Please enter a complaint ID');
      return;
    }

    setLoading(true);
    try {
      const response = await complaintAPI.track(complaintId.trim());
      
      if (response.data.success) {
        setComplaint(response.data.complaint);
        setUserRating(response.data.complaint.rating || 0);
        setError('');
      }
    } catch (err) {
      setComplaint(null);
      setError(err.response?.data?.message || 'Complaint not found. Please check the ID and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRating = async (rating) => {
    if (!user) {
      setError('Please login to rate complaints');
      return;
    }

    if (complaint.rating) {
      setError('You have already rated this complaint');
      return;
    }

    setSubmittingRating(true);
    try {
      const response = await complaintAPI.submitRating(complaint.complaintId, rating, '');
      
      if (response.data.success) {
        setUserRating(rating);
        setComplaint(prev => ({ ...prev, rating }));
        alert(`Thank you for rating! You gave ${rating} stars.`);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit rating');
    } finally {
      setSubmittingRating(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="track-complaint-page">
      <div className="container">
        <div className="page-header fade-in">
          <h1>Track Your Complaint</h1>
          <p>Enter your complaint ID to view real-time status and timeline</p>
        </div>

        <div className="search-container fade-in">
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-group">
              <input
                type="text"
                value={complaintId}
                onChange={(e) => setComplaintId(e.target.value)}
                placeholder="Enter Complaint ID (e.g., CMP0001)"
                className="search-input"
              />
              <button type="submit" className="btn btn-primary search-btn" disabled={loading}>
                {loading ? '🔄 Searching...' : '🔍 Search'}
              </button>
            </div>
          </form>
        </div>

        {error && (
          <div className="error-message fade-in">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
          </div>
        )}

        {complaint && (
          <div className="complaint-details-card fade-in">
            <div className="details-header">
              <div>
                <h2>Complaint #{complaint.complaintId}</h2>
                <p className="details-date">Submitted on {formatDate(complaint.createdAt)}</p>
              </div>
              <PriorityBadge priority={complaint.priority} />
            </div>

            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">📂 Category</span>
                <span className="detail-value">{complaint.category}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">📍 Location</span>
                <span className="detail-value">{complaint.location}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">👤 Assigned Officer</span>
                <span className="detail-value">{complaint.assignedOfficer || 'Not assigned yet'}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">📊 Status</span>
                <span className="detail-value">{complaint.status}</span>
              </div>
            </div>

            <div className="detail-description">
              <h4>Description</h4>
              <p>{complaint.description}</p>
            </div>

            <div className="timeline-section">
              <h3>Status Timeline</h3>
              <StatusTimeline timeline={complaint.timeline} />
            </div>

            {complaint.resolutionProof?.url && (
              <div className="resolution-proof-section">
                <h4>📸 Resolution Proof</h4>
                <img
                  src={complaint.resolutionProof.url}
                  alt="Resolution proof"
                  className="resolution-proof-img"
                />
                {complaint.resolutionProof.caption && (
                  <p className="proof-caption">{complaint.resolutionProof.caption}</p>
                )}
              </div>
            )}

            {complaint.status === 'Resolved' && (
              <div className="rating-section">
                <h3>Rate Your Experience</h3>
                <p>Help us improve our service by rating this resolution</p>
                <RatingStars 
                  rating={userRating} 
                  onRate={handleRating}
                  readOnly={complaint.rating !== null || submittingRating}
                />
                {complaint.rating && (
                  <p className="rating-note">You rated this complaint {complaint.rating} stars</p>
                )}
                {submittingRating && <p className="rating-note">Submitting rating...</p>}
              </div>
            )}
          </div>
        )}

        {!complaint && !loading && (
          <div className="sample-ids-section">
            <h3>💡 How to Track:</h3>
            <p>Enter the Complaint ID you received when you lodged your complaint.</p>
            <p>Example format: CMP0001, CMP0002, etc.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackComplaint;
