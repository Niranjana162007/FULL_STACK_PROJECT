import React from 'react';
import '../styles/StatCard.css';

const colorMap = {
  '#6C63FF': { accent: '#F97316', bg: '#FFF7ED' },   // orange
  '#1B2A4E': { accent: '#F97316', bg: '#FFF7ED' },
  '#10B981': { accent: '#16A34A', bg: '#F0FDF4' },   // green
  '#F59E0B': { accent: '#D97706', bg: '#FFFBEB' },   // amber
  '#EF4444': { accent: '#DC2626', bg: '#FEF2F2' },   // red
  '#3B82F6': { accent: '#2563EB', bg: '#EFF6FF' },   // blue
  '#8B5CF6': { accent: '#7C3AED', bg: '#F5F3FF' },   // purple
};

const StatCard = ({ icon, value, label, trend, color }) => {
  const c = colorMap[color] || colorMap['#F59E0B'];
  return (
    <div
      className="stat-card"
      style={{ '--card-accent': c.accent, '--icon-bg': c.bg }}
    >
      <div className="stat-card-content">
        <div className="stat-icon">{icon}</div>
        <div className="stat-content">
          <h3 className="stat-value">{value}</h3>
          <p className="stat-label">{label}</p>
          {trend !== undefined && (
            <span className={`stat-trend ${trend > 0 ? 'positive' : 'negative'}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
