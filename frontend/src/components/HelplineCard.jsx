import React, { useState } from 'react';
import { Phone, Clock, ExternalLink, ShieldCheck, AlertCircle, Globe, History, ChevronDown, ChevronUp } from 'lucide-react';

export default function HelplineCard({ helpline }) {
  const [showHistory, setShowHistory] = useState(false);

  const formattedPhone = helpline.phone.replace(/[^0-9+]/g, '');
  const formattedDate = new Date(helpline.lastVerifiedDate).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  const isVerified = helpline.verificationStatus === 'Verified';

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      {/* Header with Category & Verification Status */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.85rem', flexWrap: 'wrap' }}>
        <span className="badge badge-category">
          {helpline.category}
        </span>
        <div style={{ display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
          {helpline.tollFree && (
            <span className="badge badge-tollfree">
              Toll-Free
            </span>
          )}
          {isVerified ? (
            <span className="badge badge-verified" title={`Verified via official source on ${formattedDate}`}>
              <ShieldCheck size={14} /> Verified
            </span>
          ) : (
            <span className="badge badge-needs-check" title="Information is scheduled for periodic re-verification">
              <AlertCircle size={14} /> Needs Check
            </span>
          )}
        </div>
      </div>

      {/* Organization Title */}
      <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
        {helpline.name}
      </h3>

      {/* Description */}
      <p style={{ fontSize: '0.92rem', color: 'var(--color-text-body)', marginBottom: '1rem', flexGrow: 1, lineHeight: 1.55 }}>
        {helpline.description}
      </p>

      {/* Operating Hours & Timing */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.86rem', color: 'var(--color-text-body)', marginBottom: '0.75rem', background: '#F7FAFC', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)' }}>
        <Clock size={16} color="var(--color-primary)" />
        <span><strong>Hours:</strong> {helpline.operatingHours}</span>
      </div>

      {/* Available Services */}
      {helpline.servicesAvailable && helpline.servicesAvailable.length > 0 && (
        <div style={{ marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '0.25rem' }}>
            SERVICES AVAILABLE:
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {helpline.servicesAvailable.map((srv, idx) => (
              <span key={idx} style={{ fontSize: '0.78rem', background: '#EDF2F7', padding: '0.15rem 0.5rem', borderRadius: '4px', color: '#2D3748' }}>
                {srv}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Languages Supported */}
      {helpline.languages && helpline.languages.length > 0 && (
        <div style={{ marginBottom: '1rem', fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>
          <Globe size={14} style={{ display: 'inline', marginRight: '0.35rem', verticalAlign: 'text-bottom' }} />
          <strong>Languages:</strong> {helpline.languages.slice(0, 4).join(', ')}{helpline.languages.length > 4 ? ` +${helpline.languages.length - 4} more` : ''}
        </div>
      )}

      {/* Primary Action Button (Click to Call) */}
      <div style={{ marginTop: 'auto', paddingTop: '0.75rem', borderTop: '1px solid var(--color-border)' }}>
        <a
          href={`tel:${formattedPhone}`}
          className="btn btn-call"
          style={{ width: '100%', fontSize: '1.05rem', fontWeight: 700, textDecoration: 'none', marginBottom: '0.65rem' }}
        >
          <Phone size={18} /> Call {helpline.phone}
        </a>

        {/* Source link & Last verified info */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
          <span>Last verified: <strong>{formattedDate}</strong></span>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            {helpline.verificationHistory && helpline.verificationHistory.length > 0 && (
              <button
                onClick={() => setShowHistory(!showHistory)}
                style={{ background: 'none', border: 'none', color: 'var(--color-lavender)', cursor: 'pointer', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.2rem', padding: 0 }}
                title="View verification history"
              >
                <History size={12} /> Audit {showHistory ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
            )}
            {helpline.officialSourceUrl && (
              <a
                href={helpline.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}
                title="View official verified source website"
              >
                Official Source <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>

        {/* Expandable Verification History Drawer */}
        {showHistory && helpline.verificationHistory && (
          <div style={{ marginTop: '0.75rem', padding: '0.65rem', background: '#F8FAFC', borderRadius: 'var(--radius-sm)', border: '1px solid #E2E8F0', fontSize: '0.78rem' }}>
            <strong style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--color-text-main)' }}>Verification Audit History:</strong>
            {helpline.verificationHistory.map((hist, i) => (
              <div key={i} style={{ marginBottom: '0.35rem', paddingBottom: '0.35rem', borderBottom: i < helpline.verificationHistory.length - 1 ? '1px dashed #CBD5E0' : 'none' }}>
                <div><strong>{new Date(hist.verifiedAt).toLocaleDateString()}:</strong> Status: <em>{hist.statusRecorded}</em> by {hist.verifiedBy}</div>
                {hist.notes && <div style={{ color: '#4A5568', fontStyle: 'italic' }}>"{hist.notes}"</div>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
