import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ShieldAlert, ArrowRight, AlertCircle, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect if already logged in
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please provide both administrator email and password.');
      return;
    }

    setLoading(true);
    setError('');

    const res = await login(email, password);
    setLoading(false);

    if (res.success) {
      navigate('/admin/dashboard');
    } else {
      setError(res.message || 'Invalid administrator credentials. Access restricted.');
    }
  };

  return (
    <div className="container container-narrow" style={{ padding: '4rem 1.25rem 5rem' }}>
      <div style={{ maxWidth: '440px', margin: '0 auto' }}>
        {/* Brand Lock Icon */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: 56,
            height: 56,
            borderRadius: 16,
            background: 'linear-gradient(135deg, var(--color-primary), var(--color-lavender))',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            marginBottom: '1rem',
            boxShadow: '0 6px 16px rgba(43, 108, 176, 0.25)'
          }}>
            <Lock size={26} />
          </div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.4rem', color: '#1A202C' }}>Admin Portal</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.92rem' }}>
            Authorized personnel only. Secure access to helpline verification and content management.
          </p>
        </div>

        {/* Login Card */}
        <div className="card" style={{ padding: '2rem', background: '#FFFFFF' }}>
          {error && (
            <div style={{ padding: '0.75rem 1rem', background: '#FFF5F5', border: '1px solid #FEB2B2', borderRadius: 'var(--radius-sm)', color: '#C53030', fontSize: '0.88rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertCircle size={18} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Admin Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} color="#718096" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="email"
                  className="form-control"
                  placeholder="admin@mindcare.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ paddingLeft: '2.5rem' }}
                  required
                />
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '1.75rem' }}>
              <label className="form-label">Security Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} color="#718096" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="password"
                  className="form-control"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingLeft: '2.5rem' }}
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ width: '100%', padding: '0.85rem' }}
            >
              {loading ? (
                'Authenticating...'
              ) : (
                <>
                  Authenticate & Enter Dashboard <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Demonstration Notice */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1.25rem', borderTop: '1px solid #E2E8F0', fontSize: '0.82rem', color: '#718096', background: '#F8FAFC', padding: '0.75rem', borderRadius: 'var(--radius-sm)' }}>
            <div style={{ fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.2rem' }}>
              Demo Credentials (Seeded):
            </div>
            <div>Email: <code>admin@mindcare.org</code></div>
            <div>Password: <code>MindCare@Admin2026!</code></div>
          </div>
        </div>
      </div>
    </div>
  );
}
