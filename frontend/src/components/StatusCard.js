import React from 'react';
import '../styles/StatusCard.css';

const StatusCard = ({ complaint }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'status-pending';
      case 'In Progress':
        return 'status-in-progress';
      case 'Resolved':
        return 'status-resolved';
      default:
        return '';
    }
  };

  return (
    <div className="status-card fade-in">
      <div className="status-card-header">
        <h3>Complaint Details</h3>
        <span className={`status-badge ${getStatusClass(complaint.status)}`}>
          {complaint.status}
        </span>
      </div>

      <div className="status-card-body">
        <div className="status-info-row">
          <span className="status-label">Complaint ID:</span>
          <span className="status-value">{complaint.id}</span>
        </div>

        <div className="status-info-row">
          <span className="status-label">Category:</span>
          <span className="status-value">{complaint.category}</span>
        </div>

        <div className="status-info-row">
          <span className="status-label">Date Submitted:</span>
          <span className="status-value">{complaint.dateSubmitted}</span>
        </div>

        <div className="status-info-row">
          <span className="status-label">Description:</span>
          <span className="status-value">{complaint.description}</span>
        </div>

        <div className="status-info-row">
          <span className="status-label">Remarks:</span>
          <span className="status-value">{complaint.remarks}</span>
        </div>
      </div>
    </div>
  );
};

export default StatusCard;
