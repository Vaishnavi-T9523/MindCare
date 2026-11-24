import React, { useState, useEffect } from 'react';
import { Wind, Anchor, Moon, Sun, ShieldAlert, Heart, CheckCircle2, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import BreathingWidget from '../components/BreathingWidget';
import GroundingWidget from '../components/GroundingWidget';

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      try {
        const res = await api.getResources({
          category: selectedCategory
        });
        if (res.success) {
          setResources(res.data);
        }
      } catch (err) {
        console.error('Error fetching resources:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, [selectedCategory]);

  const categories = [
    'All',
    'Breathing & Grounding',
    'Stress Management',
    'Sleep Hygiene',
    'Emotional Regulation',
    'Daily Routine'
  ];

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem' }}>
      {/* Header */}
      <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-lavender)', fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.4rem' }}>
          <Sparkles size={16} /> EVIDENCE-BASED MENTAL HEALTH COPING TOOLS
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.65rem' }}>Self-Help & Relaxation Techniques</h1>
        <p style={{ color: 'var(--color-text-body)', fontSize: '1.05rem', lineHeight: 1.6 }}>
          Practical, actionable exercises and lifestyle guidance designed to regulate your nervous system, ease acute anxiety, improve sleep, and nurture emotional resilience.
        </p>
      </div>

      {/* Interactive Tool Highlights (Breathing & Grounding) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem', marginBottom: '3.5rem' }}>
        <BreathingWidget />
        <GroundingWidget />
      </div>

      {/* Category Filter Pills */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: '0.85rem' }}>Explore Guides & Routines</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedCategory(cat)}
              className="badge"
              style={{
                cursor: 'pointer',
                padding: '0.5rem 1rem',
                fontSize: '0.9rem',
                background: selectedCategory === cat ? 'var(--color-primary)' : '#EDF2F7',
                color: selectedCategory === cat ? '#FFFFFF' : '#2D3748',
                border: 'none',
                fontWeight: 600
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Cards Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--color-text-muted)' }}>
          Loading self-help resources...
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.75rem' }}>
          {resources.map((res) => (
            <div key={res._id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span className="badge badge-category">{res.category}</span>
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{res.readTime}</span>
              </div>

              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.65rem', color: 'var(--color-primary)' }}>
                {res.title}
              </h3>

              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-body)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                {res.description}
              </p>

              {/* Step-by-Step Instructions */}
              <div style={{ marginBottom: '1.25rem', flexGrow: 1 }}>
                <strong style={{ fontSize: '0.85rem', color: 'var(--color-text-main)', display: 'block', marginBottom: '0.5rem' }}>
                  Actionable Steps:
                </strong>
                <ol style={{ paddingLeft: '1.25rem', fontSize: '0.88rem', color: 'var(--color-text-body)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {res.steps.map((st, i) => (
                    <li key={i}>{st}</li>
                  ))}
                </ol>
              </div>

              {/* Key Benefits */}
              {res.keyBenefits && res.keyBenefits.length > 0 && (
                <div style={{ background: '#F7FAFC', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid #E2E8F0', marginTop: 'auto' }}>
                  <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#276749', display: 'block', marginBottom: '0.35rem' }}>
                    KEY WELLNESS BENEFITS:
                  </span>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.82rem', color: '#4A5568', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {res.keyBenefits.map((b, bi) => (
                      <li key={bi} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <CheckCircle2 size={13} color="#2F855A" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
