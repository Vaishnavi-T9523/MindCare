import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Phone, Heart, Shield, BookOpen, Wind, ArrowRight, CheckCircle, Clock, Sparkles, AlertTriangle } from 'lucide-react';
import { api } from '../services/api';
import HelplineCard from '../components/HelplineCard';
import BreathingWidget from '../components/BreathingWidget';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [featuredHelplines, setFeaturedHelplines] = useState([]);
  const [categories, setCategories] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [helplineRes, catRes, articleRes] = await Promise.all([
          api.getHelplines(),
          api.getCategories(),
          api.getArticles()
        ]);

        if (helplineRes.success) {
          // Highlight primary pan-India 24/7 helplines
          setFeaturedHelplines(helplineRes.data.slice(0, 4));
        }
        if (catRes.success) {
          setCategories(catRes.data);
        }
        if (articleRes.success) {
          setArticles(articleRes.data.slice(0, 3));
        }
      } catch (err) {
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/helplines?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/helplines');
    }
  };

  return (
    <div>
      {/* ================= HERO SECTION ================= */}
      <section style={{
        background: 'linear-gradient(180deg, #EBF8FF 0%, #FAF5FF 60%, #F8FAFC 100%)',
        padding: '4rem 0 3.5rem',
        borderBottom: '1px solid #E2E8F0'
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            background: '#FFFFFF',
            color: 'var(--color-primary)',
            padding: '0.4rem 1rem',
            borderRadius: 'var(--radius-full)',
            fontSize: '0.85rem',
            fontWeight: 700,
            boxShadow: 'var(--shadow-sm)',
            marginBottom: '1.25rem',
            border: '1px solid #CBD5E0'
          }}>
            <Sparkles size={16} color="#805AD5" /> Verified Public-Service Mental Health Platform • India
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', maxWidth: '850px', margin: '0 auto 1.25rem', color: '#1A202C' }}>
            Compassionate, Verified Mental Health Support Across India
          </h1>

          <p style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: '#4A5568', maxWidth: '700px', margin: '0 auto 2.25rem', lineHeight: 1.6 }}>
            Connect with 24/7 government and registered NGO helplines, explore clinically reviewed self-help resources, and access immediate crisis support whenever you need it.
          </p>

          {/* Helpline Search Bar */}
          <div style={{ maxWidth: '640px', margin: '0 auto 1.75rem' }}>
            <form onSubmit={handleSearchSubmit} style={{ display: 'flex', gap: '0.5rem', background: '#FFFFFF', padding: '0.45rem', borderRadius: 'var(--radius-lg)', boxShadow: '0 8px 20px rgba(0,0,0,0.07)', border: '1.5px solid #CBD5E0' }}>
              <div style={{ display: 'flex', alignItems: 'center', paddingLeft: '0.75rem', color: '#718096' }}>
                <Search size={22} />
              </div>
              <input
                type="text"
                className="form-control"
                placeholder="Search helplines by name, topic (e.g. anxiety, exam stress, crisis)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ border: 'none', boxShadow: 'none', fontSize: '1rem', padding: '0.6rem 0.5rem' }}
              />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)' }}>
                Find Support
              </button>
            </form>
          </div>

          {/* Quick Search Chips */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', flexWrap: 'wrap', fontSize: '0.85rem', color: '#4A5568' }}>
            <span>Quick browse:</span>
            {['24/7 Crisis', 'Student Stress', 'Tele-MANAS', 'Anxiety & Depression', 'Toll-Free'].map((chip, idx) => (
              <button
                key={idx}
                onClick={() => navigate(`/helplines?search=${encodeURIComponent(chip)}`)}
                style={{ background: '#FFFFFF', border: '1px solid #CBD5E0', borderRadius: 'var(--radius-full)', padding: '0.2rem 0.65rem', fontSize: '0.8rem', cursor: 'pointer', color: 'var(--color-primary)' }}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRIMARY CRISIS BANNER CALLOUT ================= */}
      <section style={{ marginTop: '-1.5rem', position: 'relative', zIndex: 10 }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, #2B6CB0, #6B46C1)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem 2rem',
            color: '#FFFFFF',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.25rem'
          }}>
            <div style={{ maxWidth: '650px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem', color: '#BEE3F8', fontWeight: 700, fontSize: '0.88rem' }}>
                <Clock size={16} /> 24/7 OFFICIAL TOLL-FREE PAN-INDIA HELPLINES
              </div>
              <h2 style={{ color: '#FFFFFF', fontSize: '1.5rem', marginBottom: '0.4rem' }}>
                Govt Tele-MANAS (14416) & KIRAN (1800-599-0019)
              </h2>
              <p style={{ color: '#E2E8F0', fontSize: '0.92rem' }}>
                Free, confidential, multilingual psychiatric first-aid and counseling available around the clock from qualified professionals.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a href="tel:14416" className="btn btn-call" style={{ fontSize: '1rem', padding: '0.75rem 1.25rem' }}>
                <Phone size={18} /> Dial 14416
              </a>
              <Link to="/emergency" className="btn btn-emergency" style={{ fontSize: '1rem', padding: '0.75rem 1.25rem' }}>
                Emergency 112
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= VERIFIED FEATURED HELPLINES ================= */}
      <section style={{ padding: '4rem 0 3rem' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.3rem' }}>
                <CheckCircle size={16} color="#276749" /> 100% OFFICIALLY AUDITED CONTACTS
              </div>
              <h2 style={{ fontSize: '2rem' }}>Key Mental Health Helplines</h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                Immediate contacts verified directly via government portals and registered welfare organizations.
              </p>
            </div>
            <Link to="/helplines" className="btn btn-secondary">
              View All Helplines Directory &rarr;
            </Link>
          </div>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--color-text-muted)' }}>
              Loading verified helplines...
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {featuredHelplines.map((helpline) => (
                <HelplineCard key={helpline._id} helpline={helpline} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= CATEGORY DIRECTORY SHOWCASE ================= */}
      <section style={{ padding: '3.5rem 0', background: '#F1F5F9', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto 2.5rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Browse Support by Category</h2>
            <p style={{ color: 'var(--color-text-muted)' }}>
              Find specialized counselors tailored to your specific emotional, academic, or social needs.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.25rem' }}>
            {categories.map((cat) => (
              <div
                key={cat._id}
                onClick={() => navigate(`/helplines?category=${encodeURIComponent(cat.name)}`)}
                className="card"
                style={{ cursor: 'pointer', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--color-lavender-soft)',
                    color: 'var(--color-lavender)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1rem'
                  }}>
                    <Heart size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.4rem', color: '#1A202C' }}>
                    {cat.name}
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: '#718096', lineHeight: 1.5, marginBottom: '1rem' }}>
                    {cat.description}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                  <span>{cat.count} {cat.count === 1 ? 'Helpline' : 'Helplines'}</span>
                  <span>Explore &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INTERACTIVE SELF-HELP & CALM SECTION ================= */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
            <div>
              <div className="badge badge-category" style={{ marginBottom: '0.75rem' }}>
                <Wind size={14} /> IMMEDIATE RELAXATION TOOL
              </div>
              <h2 style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>
                Take a Moment to Pause and Breathe
              </h2>
              <p style={{ color: 'var(--color-text-body)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                When acute stress, exam anxiety, or difficult emotions feel overwhelming, voluntary rhythmic breathing sends a direct neurological signal to your brain that you are safe.
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#2D3748' }}>
                  <CheckCircle size={18} color="#2F855A" />
                  <span>Lowers heart rate and relaxes tense muscles</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#2D3748' }}>
                  <CheckCircle size={18} color="#2F855A" />
                  <span>Clears brain fog and restores focus</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: '#2D3748' }}>
                  <CheckCircle size={18} color="#2F855A" />
                  <span>Free and accessible anytime, anywhere</span>
                </li>
              </ul>
              <Link to="/resources" className="btn btn-secondary">
                Explore All Self-Help Techniques &rarr;
              </Link>
            </div>

            <div>
              <BreathingWidget />
            </div>
          </div>
        </div>
      </section>

      {/* ================= AWARENESS ARTICLES PREVIEW ================= */}
      <section style={{ padding: '3.5rem 0 4.5rem', background: '#F8FAFC', borderTop: '1px solid #E2E8F0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-lavender)', fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.3rem' }}>
                <BookOpen size={16} /> EDUCATIONAL AWARENESS
              </div>
              <h2 style={{ fontSize: '2rem' }}>Mental Health Articles & Insights</h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
                Clinically reviewed articles breaking stigmas, busting myths, and providing actionable guidance.
              </p>
            </div>
            <Link to="/articles" className="btn btn-secondary">
              Browse All Articles &rarr;
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.75rem' }}>
            {articles.map((art) => (
              <div key={art._id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span className="badge badge-category">{art.category}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{art.readingTime}</span>
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.6rem', color: '#1A202C' }}>
                  {art.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-body)', lineHeight: 1.55, marginBottom: '1.25rem', flexGrow: 1 }}>
                  {art.summary}
                </p>
                <Link
                  to={`/articles/${art.slug}`}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', fontWeight: 600, color: 'var(--color-primary)' }}
                >
                  Read Article <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
