import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Search, ArrowRight, HelpCircle, Check, X, ShieldAlert } from 'lucide-react';
import { api } from '../services/api';

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  const categories = [
    'All',
    'Stigma & Awareness',
    'Anxiety & Depression',
    'Youth & Students',
    'Community & Care'
  ];

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      try {
        const res = await api.getArticles({
          category: selectedCategory,
          search: searchTerm
        });
        if (res.success) {
          setArticles(res.data);
        }
      } catch (err) {
        console.error('Error fetching articles:', err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchArticles, 200);
    return () => clearTimeout(timer);
  }, [searchTerm, selectedCategory]);

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem' }}>
      {/* Header */}
      <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.4rem' }}>
          <BookOpen size={16} /> PSYCHOEDUCATION & STIGMA REDUCTION
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.65rem' }}>Mental Health Awareness Articles</h1>
        <p style={{ color: 'var(--color-text-body)', fontSize: '1.05rem', lineHeight: 1.6 }}>
          Explore clinically reviewed educational resources, dispel common myths, understand emotional health, and learn how to support yourself and those you care about.
        </p>
      </div>

      {/* Search and Category Filters */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: '2.5rem', background: '#FFFFFF' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} color="#718096" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="form-control"
              placeholder="Search articles by title, topic, or keyword..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                className="badge"
                style={{
                  cursor: 'pointer',
                  padding: '0.45rem 0.85rem',
                  fontSize: '0.85rem',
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
      </div>

      {/* Articles Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--color-text-muted)' }}>
          Loading awareness articles...
        </div>
      ) : articles.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
          <h3>No articles found</h3>
          <p style={{ color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
            Try adjusting your search keywords or browsing all categories.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '2rem' }}>
          {articles.map((art) => (
            <div key={art._id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span className="badge badge-category">{art.category}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>{art.readingTime}</span>
              </div>

              <h2 style={{ fontSize: '1.35rem', marginBottom: '0.65rem', color: '#1A202C' }}>
                {art.title}
              </h2>

              <p style={{ fontSize: '0.92rem', color: 'var(--color-text-body)', lineHeight: 1.6, marginBottom: '1.25rem', flexGrow: 1 }}>
                {art.summary}
              </p>

              {/* Myths & Facts Preview tag */}
              {art.mythsAndFacts && art.mythsAndFacts.length > 0 && (
                <div style={{ background: 'var(--color-lavender-soft)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)', marginBottom: '1.25rem', fontSize: '0.8rem', color: 'var(--color-lavender)', fontWeight: 600 }}>
                  💡 Includes {art.mythsAndFacts.length} Myths vs. Facts Debunked
                </div>
              )}

              <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                  By {art.author}
                </span>
                <Link
                  to={`/articles/${art.slug}`}
                  className="btn btn-secondary btn-sm"
                  style={{ textDecoration: 'none' }}
                >
                  Read Full Article <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
