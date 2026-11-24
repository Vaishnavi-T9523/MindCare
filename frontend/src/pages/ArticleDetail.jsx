import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, User, Check, X, ShieldAlert, PhoneCall, Share2 } from 'lucide-react';
import { api } from '../services/api';

export default function ArticleDetail() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const res = await api.getArticle(slug);
        if (res.success && res.data) {
          setArticle(res.data);
        } else {
          setError(res.message || 'Article could not be found');
        }
      } catch (err) {
        setError('Error loading article details');
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 1.25rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
        Loading article...
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="container container-narrow" style={{ padding: '4rem 1.25rem', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem' }}>Article Not Found</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>{error}</p>
        <Link to="/articles" className="btn btn-primary">
          &larr; Back to Articles Directory
        </Link>
      </div>
    );
  }

  return (
    <article className="container container-narrow" style={{ padding: '2.5rem 1.25rem 4rem' }}>
      {/* Back button */}
      <Link
        to="/articles"
        style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.9rem', marginBottom: '1.75rem' }}
      >
        <ArrowLeft size={16} /> Back to all articles
      </Link>

      {/* Meta tags */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
        <span className="badge badge-category">{article.category}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
          <Clock size={14} /> {article.readingTime}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
          <User size={14} /> {article.author}
        </div>
      </div>

      {/* Article Title */}
      <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', marginBottom: '1.25rem', color: '#1A202C' }}>
        {article.title}
      </h1>

      {/* Article Summary Lead */}
      <div style={{ fontSize: '1.15rem', color: '#4A5568', lineHeight: 1.6, padding: '1.25rem', background: '#F8FAFC', borderRadius: 'var(--radius-md)', borderLeft: '4px solid var(--color-primary-light)', marginBottom: '2.5rem' }}>
        {article.summary}
      </div>

      {/* Interactive Myths vs Facts Section (if present) */}
      {article.mythsAndFacts && article.mythsAndFacts.length > 0 && (
        <section style={{ marginBottom: '2.5rem', background: '#FAF5FF', padding: '1.75rem', borderRadius: 'var(--radius-lg)', border: '1.5px solid #E9D8FD' }}>
          <h2 style={{ fontSize: '1.35rem', color: '#553C9A', marginBottom: '1.25rem' }}>
            💡 Busting Common Myths
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {article.mythsAndFacts.map((mf, i) => (
              <div key={i} style={{ background: '#FFFFFF', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid #E2E8F0' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: '#C53030', marginBottom: '0.5rem', fontSize: '0.95rem', fontWeight: 700 }}>
                  <X size={18} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                  <span>MYTH: {mf.myth}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: '#22543D', fontSize: '0.95rem' }}>
                  <Check size={18} style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                  <span><strong>FACT:</strong> {mf.fact}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Article Body Content */}
      <div style={{ fontSize: '1.05rem', lineHeight: 1.8, color: '#2D3748', whiteSpace: 'pre-line' }}>
        {article.content}
      </div>

      {/* In-Article Crisis Assistance Box */}
      <div style={{ marginTop: '3.5rem', padding: '1.75rem', background: 'linear-gradient(135deg, #EBF8FF, #FAF5FF)', borderRadius: 'var(--radius-lg)', border: '1.5px solid #CBD5E0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.25rem' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', color: 'var(--color-primary)', marginBottom: '0.3rem' }}>
            Need Someone to Talk to Right Now?
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#4A5568', margin: 0 }}>
            Trained mental health counselors are available 24/7, free and confidential across India.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <a href="tel:14416" className="btn btn-call btn-sm">
            <PhoneCall size={15} /> Tele-MANAS (14416)
          </a>
          <Link to="/helplines" className="btn btn-secondary btn-sm">
            Browse Directory &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
