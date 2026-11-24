import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Shield, MessageSquare, Info } from 'lucide-react';
import { api } from '../services/api';

export default function Feedback() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    category: 'Helpline Information Correction',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const categories = [
    'Helpline Information Correction',
    'Suggest New Helpline / Service',
    'Resource & Article Suggestion',
    'Website Experience / Usability',
    'General Feedback',
    'Bug Report'
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.category || !formData.message.trim()) {
      setErrorMsg('Please select a feedback category and enter your message.');
      return;
    }

    if (formData.message.trim().length < 10) {
      setErrorMsg('Message must be at least 10 characters long.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const res = await api.submitFeedback(formData);
      if (res.success) {
        setSubmitted(true);
        setFormData({
          name: '',
          email: '',
          category: 'Helpline Information Correction',
          message: ''
        });
      } else {
        setErrorMsg(res.message || 'Failed to submit feedback. Please try again.');
      }
    } catch (err) {
      setErrorMsg('Network error while submitting feedback. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container container-narrow" style={{ padding: '2.5rem 1.25rem 4rem' }}>
      {/* Header */}
      <div style={{ maxWidth: '700px', marginBottom: '2rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.4rem' }}>
          <MessageSquare size={16} /> COMMUNITY ENGAGEMENT & VERIFICATION
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Community Feedback</h1>
        <p style={{ color: 'var(--color-text-body)', fontSize: '1.05rem', lineHeight: 1.6 }}>
          Help us keep the MindCare directory accurate and up to date. Report a disconnected helpline, suggest a regional support service, or share suggestions for improving the platform.
        </p>
      </div>

      {/* Privacy Notice Card */}
      <div style={{ background: '#EBF8FF', padding: '1rem 1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid #BEE3F8', marginBottom: '2rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem', fontSize: '0.88rem', color: '#2B6CB0' }}>
        <Shield size={20} style={{ flexShrink: 0, marginTop: '0.1rem' }} />
        <div>
          <strong>Privacy Safeguard:</strong> Name and email are completely optional. <em>Please do not include sensitive personal medical records, psychiatric diagnoses, or confidential personal information in this feedback form.</em>
        </div>
      </div>

      {submitted ? (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 2rem', background: '#FFFFFF' }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#F0FFF4', border: '2px solid #9AE6B4', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#22543D', marginBottom: '1.25rem' }}>
            <CheckCircle2 size={36} />
          </div>
          <h2 style={{ fontSize: '1.75rem', marginBottom: '0.5rem', color: '#1A202C' }}>
            Thank You for Your Feedback!
          </h2>
          <p style={{ color: 'var(--color-text-body)', maxWidth: '500px', margin: '0 auto 1.75rem', lineHeight: 1.6 }}>
            Your submission has been received. Our administrators regularly audit submitted helpline corrections and community suggestions to keep MindCare accurate for everyone across India.
          </p>
          <button onClick={() => setSubmitted(false)} className="btn btn-secondary">
            Submit Another Response
          </button>
        </div>
      ) : (
        <div className="card" style={{ padding: '2rem', background: '#FFFFFF' }}>
          {errorMsg && (
            <div style={{ padding: '0.75rem 1rem', background: '#FFF5F5', border: '1px solid #FEB2B2', borderRadius: 'var(--radius-sm)', color: '#C53030', fontSize: '0.9rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertCircle size={18} />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginBottom: '1.25rem' }}>
              {/* Optional Name */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">
                  Your Name <span style={{ fontWeight: 400, color: '#718096' }}>(Optional)</span>
                </label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Anonymous community member"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={100}
                />
              </div>

              {/* Optional Email */}
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">
                  Your Email <span style={{ fontWeight: 400, color: '#718096' }}>(Optional)</span>
                </label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={150}
                />
              </div>
            </div>

            {/* Category Dropdown */}
            <div className="form-group">
              <label className="form-label">Feedback Category *</label>
              <select
                name="category"
                className="form-control form-select"
                value={formData.category}
                onChange={handleChange}
                required
              >
                {categories.map((cat, idx) => (
                  <option key={idx} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Message Area */}
            <div className="form-group">
              <label className="form-label">
                Feedback Details / Suggestions *
              </label>
              <textarea
                name="message"
                className="form-control"
                placeholder="Please describe the helpline correction (including source link if available), suggestion, or general feedback..."
                value={formData.message}
                onChange={handleChange}
                required
                maxLength={1500}
                style={{ minHeight: '140px' }}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#718096', marginTop: '0.35rem' }}>
                <span>Minimum 10 characters</span>
                <span>{formData.message.length} / 1500 characters</span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
              style={{ width: '100%', marginTop: '0.5rem' }}
            >
              {loading ? (
                'Submitting Feedback...'
              ) : (
                <>
                  <Send size={18} /> Submit Feedback
                </>
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
