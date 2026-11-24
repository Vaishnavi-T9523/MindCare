import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, PhoneCall } from 'lucide-react';

export default function EmergencyBanner() {
  return (
    <div className="emergency-banner" role="alert">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <AlertTriangle size={18} />
        <span><strong>In Immediate Crisis?</strong> You are not alone.</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <span>Govt Tele-MANAS: <a href="tel:14416" style={{ fontWeight: 700 }}>14416</a> (24/7 Toll-Free)</span>
        <span>•</span>
        <span>National Emergency: <a href="tel:112" style={{ fontWeight: 700 }}>112</a></span>
        <span>•</span>
        <Link to="/emergency" className="badge" style={{ backgroundColor: '#FFFFFF', color: '#C53030', fontWeight: 700, padding: '0.2rem 0.6rem' }}>
          View Emergency Directory &rarr;
        </Link>
      </div>
    </div>
  );
}
