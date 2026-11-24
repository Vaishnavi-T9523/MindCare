import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, ShieldCheck, Phone, RefreshCw, AlertCircle, Info } from 'lucide-react';
import { api } from '../services/api';
import HelplineCard from '../components/HelplineCard';

export default function Helplines() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'All';

  const [helplines, setHelplines] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [is24x7Only, setIs24x7Only] = useState(false);
  const [isTollFreeOnly, setIsTollFreeOnly] = useState(false);
  const [loading, setLoading] = useState(true);

  // Sync state when URL params change
  useEffect(() => {
    const s = searchParams.get('search');
    const c = searchParams.get('category');
    if (s !== null) setSearchTerm(s);
    if (c !== null) setSelectedCategory(c);
  }, [searchParams]);

  // Load categories and helplines
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await api.getCategories();
        if (res.success) setCategories(res.data);
      } catch (err) {
        console.error('Error loading categories:', err);
      }
    };
    loadCategories();
  }, []);

  // Fetch filtered helplines
  useEffect(() => {
    const fetchHelplines = async () => {
      setLoading(true);
      try {
        const res = await api.getHelplines({
          search: searchTerm,
          category: selectedCategory,
          status: selectedStatus,
          is24x7: is24x7Only
        });
        if (res.success) {
          let data = res.data;
          if (isTollFreeOnly) {
            data = data.filter(h => h.tollFree);
          }
          setHelplines(data);
        }
      } catch (err) {
        console.error('Error fetching helplines:', err);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchHelplines, 250);
    return () => clearTimeout(debounce);
  }, [searchTerm, selectedCategory, selectedStatus, is24x7Only, isTollFreeOnly]);

  const handleCategorySelect = (catName) => {
    setSelectedCategory(catName);
    if (catName === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catName);
    }
    setSearchParams(searchParams);
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('All');
    setSelectedStatus('All');
    setIs24x7Only(false);
    setIsTollFreeOnly(false);
    setSearchParams({});
  };

  return (
    <div className="container" style={{ padding: '2.5rem 1.25rem 4rem' }}>
      {/* Page Header */}
      <div style={{ maxWidth: '800px', marginBottom: '2rem' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.88rem', marginBottom: '0.4rem' }}>
          <ShieldCheck size={18} color="#22543D" /> VERIFIED INDIAN DIRECTORY
        </div>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Mental Health Helpline Directory</h1>
        <p style={{ color: 'var(--color-text-body)', fontSize: '1.05rem', lineHeight: 1.6 }}>
          Search, filter, and discover officially verified psychological counseling services, crisis numbers, and mental health helplines across India.
        </p>
      </div>

      {/* Search & Filter Controls Card */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem', background: '#FFFFFF' }}>
        {/* Search input */}
        <div className="form-group" style={{ marginBottom: '1.25rem' }}>
          <div style={{ position: 'relative' }}>
            <Search size={20} color="#718096" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              className="form-control"
              placeholder="Search by helpline name, keyword, coverage area, or language (e.g. Tele-MANAS, Hindi, Exam)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '2.75rem', fontSize: '1rem' }}
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#A0AEC0', cursor: 'pointer', fontSize: '0.9rem' }}
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div style={{ marginBottom: '1.25rem' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-text-main)', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'block', marginBottom: '0.5rem' }}>
            Browse by Category:
          </span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            <button
              onClick={() => handleCategorySelect('All')}
              className={`badge ${selectedCategory === 'All' ? 'badge-category' : ''}`}
              style={{
                cursor: 'pointer',
                padding: '0.45rem 0.85rem',
                fontSize: '0.85rem',
                background: selectedCategory === 'All' ? 'var(--color-primary)' : '#EDF2F7',
                color: selectedCategory === 'All' ? '#FFFFFF' : '#2D3748',
                border: 'none',
                fontWeight: 600
              }}
            >
              All Categories
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.name;
              return (
                <button
                  key={cat._id}
                  onClick={() => handleCategorySelect(cat.name)}
                  className="badge"
                  style={{
                    cursor: 'pointer',
                    padding: '0.45rem 0.85rem',
                    fontSize: '0.85rem',
                    background: active ? 'var(--color-primary)' : '#EDF2F7',
                    color: active ? '#FFFFFF' : '#2D3748',
                    border: 'none',
                    fontWeight: 600
                  }}
                >
                  {cat.name} ({cat.count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Additional Toggle Filters */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', cursor: 'pointer', userSelect: 'none' }}>
              <input
                type="checkbox"
                checked={is24x7Only}
                onChange={(e) => setIs24x7Only(e.target.checked)}
                style={{ width: 16, height: 16, accentColor: 'var(--color-primary)' }}
              />
              <span>24/7 Helplines Only</span>
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', cursor: 'pointer', userSelect: 'none' }}>
              <input
                type="checkbox"
                checked={isTollFreeOnly}
                onChange={(e) => setIsTollFreeOnly(e.target.checked)}
                style={{ width: 16, height: 16, accentColor: 'var(--color-primary)' }}
              />
              <span>Toll-Free Numbers Only</span>
            </label>

            <select
              className="form-control form-select"
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              style={{ width: 'auto', padding: '0.4rem 2rem 0.4rem 0.8rem', fontSize: '0.85rem' }}
            >
              <option value="All">All Verification Statuses</option>
              <option value="Verified">Verified Contacts Only</option>
              <option value="Needs Verification">Needs Verification</option>
            </select>
          </div>

          {(searchTerm || selectedCategory !== 'All' || selectedStatus !== 'All' || is24x7Only || isTollFreeOnly) && (
            <button
              onClick={handleClearFilters}
              style={{ background: 'none', border: 'none', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.88rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
            >
              <RefreshCw size={14} /> Reset all filters
            </button>
          )}
        </div>
      </div>

      {/* Results Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '1.25rem', color: 'var(--color-text-main)' }}>
          {loading ? 'Searching helplines...' : `Showing ${helplines.length} ${helplines.length === 1 ? 'Helpline' : 'Helplines'}`}
        </h2>
        <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Info size={14} /> Click any phone number to call directly
        </div>
      </div>

      {/* Helplines Grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--color-text-muted)' }}>
          <RefreshCw size={28} className="spin" style={{ marginBottom: '1rem' }} />
          <div>Filtering verified mental health directory...</div>
        </div>
      ) : helplines.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 1.5rem', background: '#FFFFFF' }}>
          <AlertCircle size={44} color="#CBD5E0" style={{ margin: '0 auto 1rem' }} />
          <h3 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>No Helplines Found</h3>
          <p style={{ color: 'var(--color-text-muted)', maxWidth: '450px', margin: '0 auto 1.5rem' }}>
            We could not find any helplines matching your search criteria. Try removing filters or searching for terms like "crisis", "student", or "anxiety".
          </p>
          <button onClick={handleClearFilters} className="btn btn-primary">
            Reset Filters
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {helplines.map((helpline) => (
            <HelplineCard key={helpline._id} helpline={helpline} />
          ))}
        </div>
      )}
    </div>
  );
}
