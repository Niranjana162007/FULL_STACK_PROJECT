import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';
import { useTheme } from '../hooks/useTheme';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logout } = useAuth();

  const isActive = (path) => location.pathname === path;

  // Close menu on route change
  useEffect(() => { setIsMenuOpen(false); }, [location.pathname]);

  // Add shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-logo">
            <div className="logo-icon">🏛️</div>
            <span className="logo-text">Complaint Redressal</span>
          </Link>

          <button
            className={`navbar-toggle ${isMenuOpen ? 'open' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
            <li>
              <Link to="/" className={`navbar-link ${isActive('/') ? 'active' : ''}`}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/lodge-complaint" className={`navbar-link ${isActive('/lodge-complaint') ? 'active' : ''}`}>
                Lodge Complaint
              </Link>
            </li>
            <li>
              <Link to="/track-complaint" className={`navbar-link ${isActive('/track-complaint') ? 'active' : ''}`}>
                Track Status
              </Link>
            </li>

            {isAuthenticated ? (
              <>
                <li>
                  <Link to="/my-complaints" className={`navbar-link ${isActive('/my-complaints') ? 'active' : ''}`}>
                    My Complaints
                  </Link>
                </li>
                {user?.role === 'admin' && (
                  <li>
                    <Link to="/admin-dashboard" className={`navbar-link admin-link ${isActive('/admin-dashboard') ? 'active' : ''}`}>
                      🛡️ Admin
                    </Link>
                  </li>
                )}
                <li className="user-menu">
                  <span className="navbar-user">
                    <span className="user-avatar">{user?.name?.charAt(0).toUpperCase()}</span>
                    <span className="user-name-nav">{user?.name?.split(' ')[0]}</span>
                  </span>
                </li>
                <li>
                  <button className="navbar-link logout-btn" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" className={`navbar-link ${isActive('/login') ? 'active' : ''}`}>
                    Login
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="navbar-link btn-register">
                    Register
                  </Link>
                </li>
                <li>
                  <Link to="/admin-login" className={`navbar-link admin-link ${isActive('/admin-login') ? 'active' : ''}`}>
                    Admin
                  </Link>
                </li>
              </>
            )}

            <li>
              <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
