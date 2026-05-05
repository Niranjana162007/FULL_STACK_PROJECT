import React from 'react';
import '../styles/StatusTimeline.css';

const STATUS_STEPS = ['Submitted', 'Reviewing', 'In Progress', 'Resolved'];

const StatusTimeline = ({ timeline, status }) => {
  // Build steps from timeline array if provided, otherwise derive from status string
  let steps;

  if (timeline && Array.isArray(timeline) && timeline.length > 0) {
    steps = timeline;
  } else {
    // Derive from status string
    const statusOrder = ['Submitted', 'Reviewing', 'In Progress', 'Resolved'];
    const currentIndex = statusOrder.indexOf(status);
    steps = statusOrder.map((s, i) => ({
      status: s,
      completed: i <= currentIndex,
      date: i <= currentIndex ? new Date().toISOString() : null
    }));
  }

  const formatDate = (d) => {
    if (!d) return null;
    return new Date(d).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="status-timeline">
      {steps.map((step, index) => (
        <div key={index} className={`timeline-step ${step.completed ? 'completed' : 'pending'}`}>
          <div className="timeline-left">
            <div className="timeline-marker">
              {step.completed ? '✓' : <span>{index + 1}</span>}
            </div>
            {index < steps.length - 1 && (
              <div className={`timeline-connector ${step.completed ? 'completed' : ''}`} />
            )}
          </div>
          <div className="timeline-content">
            <h4>{step.status}</h4>
            {step.date && <p>{formatDate(step.date)}</p>}
            {!step.date && !step.completed && <p className="pending-text">Pending</p>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatusTimeline;
