import React from 'react';
import { Heart, ShieldCheck, HelpCircle, AlertCircle, CheckCircle, Users, FileText, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="container container-narrow" style={{ padding: '2.5rem 1.25rem 4rem' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <div style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          background: 'linear-gradient(135deg, var(--color-primary), var(--color-lavender))',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          marginBottom: '1rem'
        }}>
          <Heart size={30} fill="#FFFFFF" />
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.65rem' }}>About MindCare India</h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--color-text-body)', lineHeight: 1.6 }}>
          A community-focused, open public-service initiative providing reliable, verified mental health helpline contacts, educational resources, and crisis guidance across India.
        </p>
      </div>

      {/* Purpose & Mission */}
      <section className="card" style={{ padding: '2rem', marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>
          Our Mission & Community Purpose
        </h2>
        <p style={{ fontSize: '1rem', lineHeight: 1.7, color: 'var(--color-text-body)', marginBottom: '1rem' }}>
          Mental health support in India should be <strong>transparent, accessible, verified, and completely free of stigma</strong>. While numerous helpline numbers circulate on social media, many are outdated, disconnected, or lack confirmed hours of operation. When someone is in extreme psychological distress, dialing a dead number or invalid helpline can deepen feelings of helplessness.
        </p>
        <p style={{ fontSize: '1rem', lineHeight: 1.7, color: 'var(--color-text-body)' }}>
          <strong>MindCare</strong> was developed to solve this challenge by establishing an active, officially audited directory. Every helpline listed on our platform is cross-referenced with official government portals (such as the Ministry of Health & Family Welfare, DEPwD, NCW) or recognized registered welfare non-profit organizations.
        </p>
      </section>

      {/* Verification Methodology */}
      <section className="card" style={{ padding: '2rem', marginBottom: '2.5rem', borderLeft: '4px solid var(--color-verified)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-verified)', marginBottom: '0.75rem' }}>
          <ShieldCheck size={24} />
          <h2 style={{ fontSize: '1.5rem', color: '#22543D' }}>Our Verification Standards</h2>
        </div>
        <p style={{ fontSize: '0.98rem', lineHeight: 1.7, color: 'var(--color-text-body)', marginBottom: '1.25rem' }}>
          We maintain strict verification integrity to ensure public safety:
        </p>
        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
            <CheckCircle size={18} color="#276749" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
            <div>
              <strong>Official Source Mandatory:</strong> No helpline is listed without an active official government or registered NGO URL.
            </div>
          </li>
          <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
            <CheckCircle size={18} color="#276749" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
            <div>
              <strong>Audit Timestamps:</strong> Every record displays its exact "Last Verified Date". Records older than 90 days are flagged in our administrator audit queue for re-verification.
            </div>
          </li>
          <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
            <CheckCircle size={18} color="#276749" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
            <div>
              <strong>Confirmed Operating Hours:</strong> Operating hours and supported languages are explicitly verified. If a line is not 24/7, its exact working hours are documented.
            </div>
          </li>
          <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
            <CheckCircle size={18} color="#276749" style={{ flexShrink: 0, marginTop: '0.2rem' }} />
            <div>
              <strong>Audit History Log:</strong> Every status update, number change, or notes revision is permanently recorded in our verification audit trail.
            </div>
          </li>
        </ul>
      </section>

      {/* Prominent Medical & Legal Disclaimer */}
      <section className="card" style={{ padding: '2rem', marginBottom: '2.5rem', background: '#FFF5F5', border: '1.5px solid #FEB2B2' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#C53030', marginBottom: '0.75rem' }}>
          <AlertCircle size={22} />
          <h2 style={{ fontSize: '1.35rem', color: '#9B2C2C' }}>Important Medical & Legal Disclaimer</h2>
        </div>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.65, color: '#742A2A', marginBottom: '0.75rem' }}>
          MindCare is an informational directory, public awareness, and educational platform. <strong>MindCare does not provide medical advice, clinical diagnoses, psychiatric prescriptions, or emergency rescue services.</strong>
        </p>
        <p style={{ fontSize: '0.94rem', lineHeight: 1.65, color: '#742A2A' }}>
          The self-help tools (such as breathing guides and grounding exercises) are supportive coping strategies for everyday stress and are not substitutes for professional psychotherapy or psychiatric care. If you are experiencing a life-threatening crisis, call <strong>112</strong> immediately.
        </p>
      </section>

      {/* Frequently Asked Questions */}
      <section style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.75rem', marginBottom: '1.5rem', color: '#1A202C' }}>
          Frequently Asked Questions (FAQ)
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--color-primary)', marginBottom: '0.4rem' }}>
              Are mental health helplines in India free to call?
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-body)', lineHeight: 1.6 }}>
              Yes, government helplines like Tele-MANAS (14416) and KIRAN (1800-599-0019) are 100% toll-free and charge no call fee. NGO helplines with regular 10-digit mobile numbers are free for counseling, but standard carrier calling charges may apply depending on your phone plan.
            </p>
          </div>

          <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--color-primary)', marginBottom: '0.4rem' }}>
              Is my conversation with a helpline confidential?
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-body)', lineHeight: 1.6 }}>
              Yes. Official mental health helplines adhere to strict clinical confidentiality guidelines. You are not required to reveal your full name or personal identifiers when you speak with a counselor.
            </p>
          </div>

          <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--color-primary)', marginBottom: '0.4rem' }}>
              How can I suggest a new verified helpline or report a correction?
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--color-text-body)', lineHeight: 1.6 }}>
              You can submit suggestions or corrections anytime through our <Link to="/feedback" style={{ fontWeight: 600 }}>Community Feedback page</Link>. Our editorial administrators review submissions and verify sources before updating the directory.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
