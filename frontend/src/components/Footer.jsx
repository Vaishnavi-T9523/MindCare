import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldAlert, Phone, ExternalLink, CheckCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        {/* Critical Disclaimer Notice */}
        <div className="footer-disclaimer-box">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem', color: '#FEB2B2', fontWeight: 700 }}>
            <ShieldAlert size={18} />
            <span>IMPORTANT PUBLIC SERVICE & MEDICAL DISCLAIMER</span>
          </div>
          <p>
            MindCare is an informational directory and educational platform designed to connect individuals across India with verified mental health support services. 
            MindCare does not provide medical diagnoses, psychiatric therapy, or emergency dispatch services. If you, a loved one, or anyone around you is in immediate physical danger, self-harm crisis, or experiencing a life-threatening medical emergency, please call <strong>112 (National Emergency Number)</strong> or visit the nearest hospital emergency room immediately.
          </p>
        </div>

        {/* Footer Navigation Columns */}
        <div className="footer-grid">
          <div className="footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem', color: '#FFFFFF' }}>
              <Heart size={24} fill="#805AD5" color="#805AD5" />
              <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>MindCare India</span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: '#CBD5E0', marginBottom: '1.25rem' }}>
              Dedicated to compassionate, stigma-free mental health support. A community-focused, open directory verifying official mental health support across all states and territories in India.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#9AE6B4', fontSize: '0.85rem' }}>
              <CheckCircle size={16} />
              <span>All helplines verified via official government & registered NGO sources.</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Navigation</h4>
            <ul className="footer-links">
              <li><Link to="/">Home Overview</Link></li>
              <li><Link to="/helplines">Helpline Directory</Link></li>
              <li><Link to="/resources">Self-Help Exercises</Link></li>
              <li><Link to="/articles">Awareness Articles</Link></li>
              <li><Link to="/about">About & Mission</Link></li>
              <li><Link to="/feedback">Community Feedback</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Support Helplines</h4>
            <ul className="footer-links">
              <li><a href="tel:14416">Tele-MANAS (14416)</a></li>
              <li><a href="tel:18005990019">KIRAN Helpline (1800-599-0019)</a></li>
              <li><a href="tel:9999666555">Vandrevala Foundation (9999 666 555)</a></li>
              <li><a href="tel:9820466726">AASRA Crisis Line (9820466726)</a></li>
              <li><a href="tel:1098">Childline (1098)</a></li>
              <li><a href="tel:1091">Women Helpline (1091)</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Emergency Access</h4>
            <p style={{ fontSize: '0.88rem', color: '#CBD5E0', marginBottom: '1rem' }}>
              For immediate police, medical, or life rescue assistance:
            </p>
            <a href="tel:112" className="btn btn-emergency btn-sm" style={{ width: '100%', marginBottom: '0.75rem', textDecoration: 'none' }}>
              <Phone size={14} /> Call 112 (National Emergency)
            </a>
            <Link to="/emergency" className="btn btn-secondary btn-sm" style={{ width: '100%', textDecoration: 'none', background: '#2D3748', color: '#FFFFFF', borderColor: '#4A5568' }}>
              Emergency Crisis Guide &rarr;
            </Link>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="footer-bottom">
          <div>
            &copy; {new Date().getFullYear()} MindCare. Community Public Service Initiative.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/about" style={{ color: '#A0AEC0' }}>Verification Standards</Link>
            <Link to="/feedback" style={{ color: '#A0AEC0' }}>Submit a Correction</Link>
            <Link to="/admin/login" style={{ color: '#718096' }}>Admin Portal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
