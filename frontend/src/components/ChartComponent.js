import React from 'react';
import '../styles/ChartComponent.css';

export const BarChart = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.count));
  
  return (
    <div className="chart-container">
      <h3 className="chart-title">{title}</h3>
      <div className="bar-chart">
        {data.map((item, index) => (
          <div key={index} className="bar-item">
            <div className="bar-wrapper">
              <div 
                className="bar"
                style={{ height: `${(item.count / maxValue) * 100}%` }}
              >
                <span className="bar-value">{item.count}</span>
              </div>
            </div>
            <span className="bar-label">{item.category || item.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const PieChart = ({ data, title }) => {
  const total = data.reduce((sum, item) => sum + item.count, 0);
  
  return (
    <div className="chart-container">
      <h3 className="chart-title">{title}</h3>
      <div className="pie-chart">
        <div className="pie-legend">
          {data.map((item, index) => {
            const percentage = ((item.count / total) * 100).toFixed(1);
            const colors = ['#0891b2', '#10b981', '#f59e0b'];
            
            return (
              <div key={index} className="legend-item">
                <span 
                  className="legend-color" 
                  style={{ backgroundColor: colors[index % colors.length] }}
                />
                <span className="legend-label">{item.status}</span>
                <span className="legend-value">{percentage}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const LineChart = ({ data, title }) => {
  const maxValue = Math.max(...data.map(d => d.resolved));
  
  return (
    <div className="chart-container">
      <h3 className="chart-title">{title}</h3>
      <div className="line-chart">
        {data.map((item, index) => (
          <div key={index} className="line-item">
            <div className="line-wrapper">
              <div 
                className="line-point"
                style={{ bottom: `${(item.resolved / maxValue) * 100}%` }}
              >
                <span className="line-value">{item.resolved}</span>
              </div>
            </div>
            <span className="line-label">{item.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
