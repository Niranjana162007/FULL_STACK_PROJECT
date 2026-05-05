import React from 'react';
import '../styles/PriorityBadge.css';

const PriorityBadge = ({ priority }) => {
  return (
    <span className={`priority-badge priority-${priority.toLowerCase()}`}>
      {priority === 'High' && '🔴'}
      {priority === 'Medium' && '🟡'}
      {priority === 'Low' && '🟢'}
      {' '}{priority}
    </span>
  );
};

export default PriorityBadge;
