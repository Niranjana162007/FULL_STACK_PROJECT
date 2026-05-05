import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">

          <div className="footer-section">
            <div className="footer-brand">
              <span className="footer-brand-icon">🏛️</span>
              <span className="footer-brand-name">Complaint Redressal</span>
            </div>
            <p>Dedicated to serving citizens and resolving public grievances efficiently and transparently.</p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">🏠 Home</Link></li>
              <li><Link to="/lodge-complaint">📝 Lodge Complaint</Link></li>
              <li><Link to="/track-complaint">🔍 Track Status</Link></li>
              <li><Link to="/my-complaints">📋 My Complaints</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Account</h4>
            <ul>
              <li><Link to="/login">🔑 User Login</Link></li>
              <li><Link to="/register">✍️ Register</Link></li>
              <li><Link to="/admin-login">🛡️ Admin Login</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Contact</h4>
            <ul className="contact-info">
              <li>📧 support@complaints.gov.in</li>
              <li>📞 1800-XXX-XXXX (Toll Free)</li>
              <li>🕐 Mon–Fri: 9 AM – 6 PM</li>
              <li>📍 Government Office, City Center</li>
            </ul>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© {year} Public Complaint Redressal System. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Use</a>
            <a href="#help">Help</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
