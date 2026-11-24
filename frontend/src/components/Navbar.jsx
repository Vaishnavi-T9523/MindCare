import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, X, PhoneCall, Shield, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, admin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        {/* Brand Logo */}
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            background: 'linear-gradient(135deg, #2B6CB0, #805AD5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF'
          }}>
            <Heart size={22} fill="#FFFFFF" />
          </div>
          <div>
            <div>MindCare</div>
            <span className="nav-tagline">Mental Health Support & Helplines • India</span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav>
          <ul className="nav-links">
            <li>
              <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/helplines" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Helpline Directory
              </NavLink>
            </li>
            <li>
              <NavLink to="/resources" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Self-Help
              </NavLink>
            </li>
            <li>
              <NavLink to="/articles" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Awareness Articles
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/feedback" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                Feedback
              </NavLink>
            </li>
            <li>
              <Link to="/emergency" className="btn btn-emergency btn-sm" style={{ textDecoration: 'none' }}>
                <PhoneCall size={14} /> Emergency 112
              </Link>
            </li>

            {isAuthenticated ? (
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginLeft: '0.5rem' }}>
                <NavLink to="/admin/dashboard" className="btn btn-secondary btn-sm" title="Admin Dashboard">
                  <LayoutDashboard size={14} /> Dashboard
                </NavLink>
                <button onClick={handleLogout} className="btn btn-secondary btn-sm" title="Logout" style={{ padding: '0.4rem 0.6rem' }}>
                  <LogOut size={14} />
                </button>
              </li>
            ) : (
              <li style={{ marginLeft: '0.5rem' }}>
                <NavLink to="/admin/login" className="nav-link" style={{ fontSize: '0.82rem', color: '#718096' }}>
                  Admin
                </NavLink>
              </li>
            )}
          </ul>
        </nav>

        {/* Mobile menu toggle */}
        <button
          className="nav-mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`mobile-nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-nav-links">
          <li>
            <NavLink to="/" className="nav-link" onClick={closeMenu}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/helplines" className="nav-link" onClick={closeMenu}>Helpline Directory</NavLink>
          </li>
          <li>
            <NavLink to="/resources" className="nav-link" onClick={closeMenu}>Self-Help & Relaxation</NavLink>
          </li>
          <li>
            <NavLink to="/articles" className="nav-link" onClick={closeMenu}>Awareness & Education</NavLink>
          </li>
          <li>
            <NavLink to="/emergency" className="nav-link" onClick={closeMenu} style={{ color: '#E53E3E', fontWeight: 700 }}>
              🚨 Emergency Support (112 / 14416)
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className="nav-link" onClick={closeMenu}>About MindCare</NavLink>
          </li>
          <li>
            <NavLink to="/feedback" className="nav-link" onClick={closeMenu}>Submit Feedback</NavLink>
          </li>
          {isAuthenticated ? (
            <>
              <li>
                <NavLink to="/admin/dashboard" className="nav-link" onClick={closeMenu} style={{ color: '#2B6CB0', fontWeight: 700 }}>
                  Admin CMS Dashboard
                </NavLink>
              </li>
              <li>
                <button onClick={handleLogout} className="btn btn-secondary" style={{ width: '100%', marginTop: '0.5rem' }}>
                  <LogOut size={16} /> Sign Out ({admin?.name?.split(' ')[0]})
                </button>
              </li>
            </>
          ) : (
            <li>
              <NavLink to="/admin/login" className="nav-link" onClick={closeMenu} style={{ color: '#718096' }}>
                Admin Portal Login
              </NavLink>
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}
