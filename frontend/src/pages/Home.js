import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { complaintAPI } from '../utils/api';
import StatCard from '../components/StatCard';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [analytics, setAnalytics] = useState({
    totalComplaints: 0,
    resolvedPercentage: 0,
    avgResolutionTime: '0 days',
    highPriorityCount: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    complaintAPI.getPublicAnalytics()
      .then(res => { if (res.data.success) setAnalytics(res.data.analytics); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleLodge = () => navigate(isAuthenticated ? '/lodge-complaint' : '/login');

  const steps = [
    { icon: '📝', title: 'Lodge Complaint', desc: 'Register and describe your issue. AI auto-categorizes and assigns priority instantly.' },
    { icon: '🔄', title: 'Track Progress', desc: 'Use your unique Complaint ID to see real-time status updates and who is handling it.' },
    { icon: '✅', title: 'Get Resolution', desc: 'Receive resolution updates and rate your experience to help improve service quality.' }
  ];

  const features = [
    { icon: '🤖', title: 'AI Category Suggestion', desc: 'Smart auto-categorization based on your complaint description.' },
    { icon: '🎯', title: 'Priority Auto-Tag', desc: 'Automatic priority assignment ensures urgent issues get faster resolution.' },
    { icon: '📍', title: 'Real-time Tracking', desc: 'Visual timeline showing every step of your complaint journey.' },
    { icon: '⭐', title: 'Citizen Feedback', desc: 'Rate resolved complaints to drive continuous service improvement.' },
    { icon: '📈', title: 'Public Analytics', desc: 'Transparent live dashboard showing resolution statistics.' },
    { icon: '🌙', title: 'Dark Mode', desc: 'Eye-friendly interface with automatic theme switching.' }
  ];

  const categories = [
    { icon: '🛣️', name: 'Road Maintenance' },
    { icon: '💧', name: 'Water Supply' },
    { icon: '⚡', name: 'Electricity' },
    { icon: '🗑️', name: 'Sanitation' },
    { icon: '🚦', name: 'Traffic' },
    { icon: '🌊', name: 'Drainage' },
    { icon: '🚌', name: 'Public Transport' },
    { icon: '🔊', name: 'Noise Pollution' },
    { icon: '📋', name: 'Other Issues' }
  ];

  return (
    <main className="home-page">

      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-bg-shapes">
          <div className="shape shape-1" />
          <div className="shape shape-2" />
          <div className="shape shape-3" />
        </div>
        <div className="container">
          <div className="hero-content fade-in">
            <div className="hero-badge">🏛️ Public Complaint Redressal System</div>
            <h1>Your Voice,<br />Our Priority</h1>
            <p className="hero-subtitle">
              Lodge, track, and resolve civic complaints with full transparency.
              Real-time updates, AI-powered categorization, and direct accountability.
            </p>
            <div className="hero-buttons">
              <button className="btn-hero-primary" onClick={handleLodge}>
                📝 Lodge a Complaint
              </button>
              <Link to="/track-complaint" className="btn-hero-outline">
                🔍 Track Status
              </Link>
            </div>
            <div className="hero-trust">
              <span>✅ Free to use</span>
              <span>⚡ Real-time tracking</span>
              <span>🔒 Secure &amp; private</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── LIVE STATS ── */}
      <section className="analytics-section">
        <div className="container">
          <div className="section-header-center">
            <h2 className="section-title">Live Transparency Dashboard</h2>
            <p className="section-subtitle">Real-time data updated continuously</p>
          </div>
          {loading ? (
            <div className="stats-loading">
              {[1,2,3,4].map(i => <div key={i} className="stat-skeleton" />)}
            </div>
          ) : (
            <div className="analytics-grid">
              <StatCard icon="📊" value={analytics.totalComplaints}       label="Total Complaints"    trend={12}  color="#6C63FF" />
              <StatCard icon="✅" value={`${analytics.resolvedPercentage}%`} label="Resolution Rate"  trend={8}   color="#10B981" />
              <StatCard icon="⏱️" value={analytics.avgResolutionTime}     label="Avg Resolution Time" trend={-15} color="#F59E0B" />
              <StatCard icon="🔴" value={analytics.highPriorityCount}     label="High Priority Active"            color="#EF4444" />
            </div>
          )}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-section">
        <div className="container">
          <div className="section-header-center">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Three simple steps to get your issue resolved</p>
          </div>
          <div className="steps-grid">
            {steps.map((item, i) => (
              <div key={i} className="step-card">
                <div className="step-number">0{i + 1}</div>
                <div className="step-icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features-section">
        <div className="container">
          <div className="section-header-center">
            <h2 className="section-title">Smart Features</h2>
            <p className="section-subtitle">Built for citizens, powered by technology</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header-center">
            <h2 className="section-title">Complaint Categories</h2>
            <p className="section-subtitle">We handle all types of civic issues</p>
          </div>
          <div className="categories-grid">
            {categories.map((cat, i) => (
              <div key={i} className="category-chip" onClick={handleLodge}>
                <span className="cat-icon">{cat.icon}</span>
                <span>{cat.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Make a Difference?</h2>
            <p>Join thousands of citizens making their community better, one complaint at a time.</p>
            <div className="cta-buttons">
              <button className="btn-cta-primary" onClick={handleLodge}>
                Lodge Your Complaint Now
              </button>
              {!isAuthenticated && (
                <Link to="/register" className="btn-cta-outline">
                  Create Free Account
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

    </main>
  );
};

export default Home;
