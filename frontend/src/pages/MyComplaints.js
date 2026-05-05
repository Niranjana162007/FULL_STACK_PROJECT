import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { complaintAPI } from '../utils/api';
import StatusTimeline from '../components/StatusTimeline';
import PriorityBadge from '../components/PriorityBadge';
import RatingStars from '../components/RatingStars';
import '../styles/MyComplaints.css';

const MyComplaints = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchMyComplaints();
  }, [user, navigate]);

  const fetchMyComplaints = async () => {
    try {
      const response = await complaintAPI.getMyComplaints();
      if (response.data.success) {
        setComplaints(response.data.complaints);
      }
    } catch (error) {
      console.error('Failed to fetch complaints:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredComplaints = complaints.filter(complaint => {
    if (filter === 'all') return true;
    return complaint.status.toLowerCase().replace(' ', '-') === filter;
  });

  const getStatusClass = (status) => {
    const statusMap = {
      'Pending': 'status-pending',
      'Reviewing': 'status-reviewing',
      'In Progress': 'status-in-progress',
      'Resolved': 'status-resolved',
      'Rejected': 'status-rejected'
    };
    return statusMap[status] || '';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="my-complaints-page">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <h2>Loading your complaints...</h2>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="my-complaints-page">
      <div className="container">
        <div className="page-header fade-in">
          <h1>My Complaints</h1>
          <p>Track and manage all your submitted complaints</p>
        </div>

        {/* Stats Overview */}
        <div className="complaints-stats fade-in">
          <div className="stat-box glass-card">
            <div className="stat-icon">📊</div>
            <div>
              <h3>{complaints.length}</h3>
              <p>Total</p>
            </div>
          </div>
          <div className="stat-box glass-card">
            <div className="stat-icon">⏳</div>
            <div>
              <h3>{complaints.filter(c => c.status === 'Pending').length}</h3>
              <p>Pending</p>
            </div>
          </div>
          <div className="stat-box glass-card">
            <div className="stat-icon">🔄</div>
            <div>
              <h3>{complaints.filter(c => c.status === 'In Progress').length}</h3>
              <p>In Progress</p>
            </div>
          </div>
          <div className="stat-box glass-card">
            <div className="stat-icon">✅</div>
            <div>
              <h3>{complaints.filter(c => c.status === 'Resolved').length}</h3>
              <p>Resolved</p>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="filters-section fade-in">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={`filter-btn ${filter === 'pending' ? 'active' : ''}`}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button
            className={`filter-btn ${filter === 'in-progress' ? 'active' : ''}`}
            onClick={() => setFilter('in-progress')}
          >
            In Progress
          </button>
          <button
            className={`filter-btn ${filter === 'resolved' ? 'active' : ''}`}
            onClick={() => setFilter('resolved')}
          >
            Resolved
          </button>
        </div>

        {/* Complaints List */}
        <div className="complaints-list fade-in">
          {filteredComplaints.length === 0 ? (
            <div className="empty-state glass-card">
              <div className="empty-icon">📭</div>
              <h3>No complaints found</h3>
              <p>You haven't submitted any complaints yet.</p>
              <button
                className="btn btn-primary"
                onClick={() => navigate('/lodge-complaint')}
              >
                Lodge Your First Complaint
              </button>
            </div>
          ) : (
            filteredComplaints.map((complaint) => (
              <div key={complaint._id} className="complaint-card glass-card">
                <div className="complaint-header">
                  <div className="complaint-id">
                    <strong>{complaint.complaintId}</strong>
                    <span className="complaint-date">{formatDate(complaint.createdAt)}</span>
                  </div>
                  <div className="complaint-badges">
                    <PriorityBadge priority={complaint.priority} />
                    <span className={`status-badge ${getStatusClass(complaint.status)}`}>
                      {complaint.status}
                    </span>
                  </div>
                </div>

                <div className="complaint-body">
                  <h3>{complaint.category}</h3>
                  <p className="complaint-description">{complaint.description}</p>
                  <div className="complaint-meta">
                    <span>📍 {complaint.location}</span>
                    <span>📞 {complaint.phone}</span>
                  </div>
                </div>

                <div className="complaint-footer">
                  <button
                    className="btn btn-outline btn-sm"
                    onClick={() => setSelectedComplaint(complaint)}
                  >
                    View Details
                  </button>
                  {complaint.status === 'Resolved' && complaint.rating && (
                    <div className="complaint-rating">
                      <RatingStars rating={complaint.rating} />
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Complaint Details Modal */}
        {selectedComplaint && (
          <div className="modal-overlay" onClick={() => setSelectedComplaint(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <h2>Complaint Details</h2>
                <button
                  className="modal-close"
                  onClick={() => setSelectedComplaint(null)}
                >
                  ×
                </button>
              </div>
              <div className="modal-body">
                <div className="detail-section">
                  <h3>Basic Information</h3>
                  <div className="detail-grid">
                    <div className="detail-item">
                      <label>Complaint ID</label>
                      <span>{selectedComplaint.complaintId}</span>
                    </div>
                    <div className="detail-item">
                      <label>Category</label>
                      <span>{selectedComplaint.category}</span>
                    </div>
                    <div className="detail-item">
                      <label>Priority</label>
                      <PriorityBadge priority={selectedComplaint.priority} />
                    </div>
                    <div className="detail-item">
                      <label>Status</label>
                      <span className={getStatusClass(selectedComplaint.status)}>
                        {selectedComplaint.status}
                      </span>
                    </div>
                    <div className="detail-item">
                      <label>Location</label>
                      <span>{selectedComplaint.location}</span>
                    </div>
                    <div className="detail-item">
                      <label>Submitted On</label>
                      <span>{formatDate(selectedComplaint.createdAt)}</span>
                    </div>
                  </div>
                </div>

                <div className="detail-section">
                  <h3>Description</h3>
                  <p>{selectedComplaint.description}</p>
                </div>

                <div className="detail-section">
                  <h3>Status Timeline</h3>
                  <StatusTimeline status={selectedComplaint.status} />
                </div>

                {selectedComplaint.resolutionProof?.url && (
                  <div className="detail-section">
                    <h3>📸 Resolution Proof</h3>
                    <img
                      src={selectedComplaint.resolutionProof.url}
                      alt="Resolution proof"
                      className="resolution-proof-img"
                    />
                    {selectedComplaint.resolutionProof.caption && (
                      <p className="proof-caption">{selectedComplaint.resolutionProof.caption}</p>
                    )}
                  </div>
                )}

                {selectedComplaint.rating && (
                  <div className="detail-section">
                    <h3>Your Rating</h3>
                    <RatingStars rating={selectedComplaint.rating} />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyComplaints;
