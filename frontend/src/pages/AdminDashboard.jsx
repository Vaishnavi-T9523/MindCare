import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Phone,
  BookOpen,
  LifeBuoy,
  MessageSquare,
  ShieldCheck,
  Plus,
  Edit,
  Trash2,
  AlertTriangle,
  CheckCircle,
  ExternalLink,
  History,
  X,
  RefreshCw,
  Search,
  LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

export default function AdminDashboard() {
  const { admin, isAuthenticated, logout, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('overview'); // 'overview', 'helplines', 'articles', 'resources', 'feedback'
  const [stats, setStats] = useState(null);
  const [helplines, setHelplines] = useState([]);
  const [articles, setArticles] = useState([]);
  const [resources, setResources] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState('');

  // Modals & form state
  const [helplineModal, setHelplineModal] = useState({ open: false, mode: 'create', data: null });
  const [verifyModal, setVerifyModal] = useState({ open: false, helpline: null });
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, type: '', id: '', name: '' });
  const [articleModal, setArticleModal] = useState({ open: false, mode: 'create', data: null });
  const [resourceModal, setResourceModal] = useState({ open: false, mode: 'create', data: null });

  // Search state for table
  const [helplineSearch, setHelplineSearch] = useState('');

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, authLoading, navigate]);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [statsRes, helplinesRes, articlesRes, resourcesRes, feedbackRes] = await Promise.all([
        api.getDashboardStats(),
        api.getHelplines(),
        api.getArticles(),
        api.getResources(),
        api.getFeedbacks()
      ]);

      if (statsRes.success) setStats(statsRes.stats);
      if (helplinesRes.success) setHelplines(helplinesRes.data);
      if (articlesRes.success) setArticles(articlesRes.data);
      if (resourcesRes.success) setResources(resourcesRes.data);
      if (feedbackRes.success) setFeedbacks(feedbackRes.data);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated]);

  const showNotify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 4000);
  };

  // --- Helpline Handlers ---
  const handleSaveHelpline = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      name: fd.get('name'),
      category: fd.get('category'),
      phone: fd.get('phone'),
      alternatePhone: fd.get('alternatePhone'),
      tollFree: fd.get('tollFree') === 'on',
      email: fd.get('email'),
      website: fd.get('website'),
      description: fd.get('description'),
      operatingHours: fd.get('operatingHours'),
      is24x7: fd.get('is24x7') === 'on',
      coverageArea: fd.get('coverageArea'),
      officialSourceUrl: fd.get('officialSourceUrl'),
      verificationStatus: fd.get('verificationStatus'),
      lastVerifiedDate: fd.get('lastVerifiedDate') || new Date(),
      isEmergencyCrisis: fd.get('isEmergencyCrisis') === 'on',
      verificationNotes: fd.get('verificationNotes'),
      languages: fd.get('languages') ? fd.get('languages').split(',').map(s => s.trim()) : [],
      servicesAvailable: fd.get('servicesAvailable') ? fd.get('servicesAvailable').split(',').map(s => s.trim()) : []
    };

    try {
      let res;
      if (helplineModal.mode === 'create') {
        res = await api.createHelpline(payload);
      } else {
        res = await api.updateHelpline(helplineModal.data._id, payload);
      }

      if (res.success) {
        showNotify(`Helpline successfully ${helplineModal.mode === 'create' ? 'created' : 'updated'}!`);
        setHelplineModal({ open: false, mode: 'create', data: null });
        loadAllData();
      } else {
        alert(res.message || 'Operation failed');
      }
    } catch (err) {
      alert('Error saving helpline');
    }
  };

  const handleVerifySubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      verificationStatus: fd.get('status'),
      lastVerifiedDate: fd.get('verifiedDate'),
      officialSourceUrl: fd.get('sourceUrl'),
      verificationNotes: fd.get('notes')
    };

    try {
      const res = await api.updateHelpline(verifyModal.helpline._id, payload);
      if (res.success) {
        showNotify('Verification audit successfully logged!');
        setVerifyModal({ open: false, helpline: null });
        loadAllData();
      } else {
        alert(res.message || 'Failed to update verification');
      }
    } catch (err) {
      alert('Error updating verification');
    }
  };

  const handleDeleteItem = async () => {
    try {
      let res;
      if (deleteConfirm.type === 'helpline') {
        res = await api.deleteHelpline(deleteConfirm.id);
      } else if (deleteConfirm.type === 'article') {
        res = await api.deleteArticle(deleteConfirm.id);
      } else if (deleteConfirm.type === 'resource') {
        res = await api.deleteResource(deleteConfirm.id);
      } else if (deleteConfirm.type === 'feedback') {
        res = await api.deleteFeedback(deleteConfirm.id);
      }

      if (res.success) {
        showNotify(`${deleteConfirm.type} deleted successfully`);
        setDeleteConfirm({ open: false, type: '', id: '', name: '' });
        loadAllData();
      } else {
        alert(res.message || 'Deletion failed');
      }
    } catch (err) {
      alert('Error deleting record');
    }
  };

  // --- Article Handlers ---
  const handleSaveArticle = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const payload = {
      title: fd.get('title'),
      category: fd.get('category'),
      readingTime: fd.get('readingTime'),
      summary: fd.get('summary'),
      content: fd.get('content'),
      isFeatured: fd.get('isFeatured') === 'on'
    };

    try {
      let res;
      if (articleModal.mode === 'create') {
        res = await api.createArticle(payload);
      } else {
        res = await api.updateArticle(articleModal.data._id, payload);
      }

      if (res.success) {
        showNotify(`Article ${articleModal.mode === 'create' ? 'published' : 'updated'}!`);
        setArticleModal({ open: false, mode: 'create', data: null });
        loadAllData();
      } else {
        alert(res.message || 'Error saving article');
      }
    } catch (err) {
      alert('Error saving article');
    }
  };

  // --- Feedback Status Handler ---
  const handleFeedbackStatus = async (id, status) => {
    try {
      const res = await api.updateFeedbackStatus(id, { status });
      if (res.success) {
        showNotify(`Feedback marked as ${status}`);
        loadAllData();
      }
    } catch (err) {
      alert('Error updating feedback status');
    }
  };

  if (authLoading || loading) {
    return (
      <div className="container" style={{ padding: '4rem 1.25rem', textAlign: 'center', color: 'var(--color-text-muted)' }}>
        <RefreshCw size={28} className="spin" style={{ marginBottom: '1rem' }} />
        <div>Loading MindCare Admin Suite...</div>
      </div>
    );
  }

  const filteredHelplines = helplines.filter(h =>
    h.name.toLowerCase().includes(helplineSearch.toLowerCase()) ||
    h.category.toLowerCase().includes(helplineSearch.toLowerCase()) ||
    h.phone.includes(helplineSearch)
  );

  return (
    <div className="container" style={{ padding: '2rem 1.25rem 4rem' }}>
      {/* Toast Notification */}
      {notification && (
        <div style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          background: '#2F855A',
          color: '#FFFFFF',
          padding: '0.85rem 1.5rem',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-xl)',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontWeight: 600
        }}>
          <CheckCircle size={18} /> {notification}
        </div>
      )}

      {/* Admin Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontWeight: 700, fontSize: '0.88rem' }}>
            <ShieldCheck size={18} color="#276749" /> MINDCARE CMS & AUDIT PLATFORM
          </div>
          <h1 style={{ fontSize: '2.25rem', color: '#1A202C' }}>Admin Control Center</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
            Logged in as <strong>{admin?.name}</strong> ({admin?.email}) • Role: <em>{admin?.role}</em>
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={loadAllData} className="btn btn-secondary btn-sm" title="Refresh records">
            <RefreshCw size={14} /> Refresh
          </button>
          <button onClick={logout} className="btn btn-secondary btn-sm" style={{ color: '#C53030' }}>
            <LogOut size={14} /> Log Out
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '2px solid var(--color-border)', marginBottom: '2rem', overflowX: 'auto', paddingBottom: '0.25rem' }}>
        <button
          onClick={() => setActiveTab('overview')}
          style={{
            background: 'none',
            border: 'none',
            padding: '0.75rem 1.25rem',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            color: activeTab === 'overview' ? 'var(--color-primary)' : '#718096',
            borderBottom: activeTab === 'overview' ? '3px solid var(--color-primary)' : '3px solid transparent'
          }}
        >
          <LayoutDashboard size={16} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: 'text-bottom' }} /> Overview Stats
        </button>
        <button
          onClick={() => setActiveTab('helplines')}
          style={{
            background: 'none',
            border: 'none',
            padding: '0.75rem 1.25rem',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            color: activeTab === 'helplines' ? 'var(--color-primary)' : '#718096',
            borderBottom: activeTab === 'helplines' ? '3px solid var(--color-primary)' : '3px solid transparent'
          }}
        >
          <Phone size={16} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: 'text-bottom' }} /> Helplines ({helplines.length})
        </button>
        <button
          onClick={() => setActiveTab('articles')}
          style={{
            background: 'none',
            border: 'none',
            padding: '0.75rem 1.25rem',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            color: activeTab === 'articles' ? 'var(--color-primary)' : '#718096',
            borderBottom: activeTab === 'articles' ? '3px solid var(--color-primary)' : '3px solid transparent'
          }}
        >
          <BookOpen size={16} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: 'text-bottom' }} /> Articles ({articles.length})
        </button>
        <button
          onClick={() => setActiveTab('resources')}
          style={{
            background: 'none',
            border: 'none',
            padding: '0.75rem 1.25rem',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            color: activeTab === 'resources' ? 'var(--color-primary)' : '#718096',
            borderBottom: activeTab === 'resources' ? '3px solid var(--color-primary)' : '3px solid transparent'
          }}
        >
          <LifeBuoy size={16} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: 'text-bottom' }} /> Self-Help ({resources.length})
        </button>
        <button
          onClick={() => setActiveTab('feedback')}
          style={{
            background: 'none',
            border: 'none',
            padding: '0.75rem 1.25rem',
            fontWeight: 700,
            fontSize: '0.95rem',
            cursor: 'pointer',
            color: activeTab === 'feedback' ? 'var(--color-primary)' : '#718096',
            borderBottom: activeTab === 'feedback' ? '3px solid var(--color-primary)' : '3px solid transparent'
          }}
        >
          <MessageSquare size={16} style={{ display: 'inline', marginRight: '0.4rem', verticalAlign: 'text-bottom' }} /> Feedback ({feedbacks.length})
        </button>
      </div>

      {/* ================= TAB 1: OVERVIEW METRICS ================= */}
      {activeTab === 'overview' && (
        <div>
          {/* Metrics Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
            <div className="card" style={{ padding: '1.25rem', borderLeft: '4px solid var(--color-primary)' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#718096' }}>TOTAL HELPLINES</span>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--color-primary)', marginTop: '0.25rem' }}>
                {stats?.totalHelplines || helplines.length}
              </div>
            </div>

            <div className="card" style={{ padding: '1.25rem', borderLeft: '4px solid #276749' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#718096' }}>VERIFIED ACTIVE</span>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#276749', marginTop: '0.25rem' }}>
                {stats?.verifiedHelplines || helplines.filter(h => h.verificationStatus === 'Verified').length}
              </div>
            </div>

            <div className="card" style={{ padding: '1.25rem', borderLeft: '4px solid #DD6B20' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#718096' }}>NEEDS AUDIT / RE-CHECK</span>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#DD6B20', marginTop: '0.25rem' }}>
                {stats?.needsVerification || 0}
              </div>
            </div>

            <div className="card" style={{ padding: '1.25rem', borderLeft: '4px solid var(--color-lavender)' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#718096' }}>ARTICLES & RESOURCES</span>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--color-lavender)', marginTop: '0.25rem' }}>
                {(stats?.totalArticles || articles.length) + (stats?.totalResources || resources.length)}
              </div>
            </div>

            <div className="card" style={{ padding: '1.25rem', borderLeft: '4px solid #319795' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#718096' }}>COMMUNITY FEEDBACK</span>
              <div style={{ fontSize: '2.25rem', fontWeight: 800, color: '#319795', marginTop: '0.25rem' }}>
                {stats?.totalFeedback || feedbacks.length}
              </div>
            </div>
          </div>

          {/* Quick Verification Audit Attention Queue */}
          <div className="card" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', color: '#1A202C' }}>Recent Helplines & Verification Status</h3>
                <p style={{ fontSize: '0.85rem', color: '#718096' }}>Ensure all helplines have been audited within the past 90 days.</p>
              </div>
              <button onClick={() => setActiveTab('helplines')} className="btn btn-secondary btn-sm">
                Manage All Helplines &rarr;
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC', textAlign: 'left', borderBottom: '2px solid #E2E8F0' }}>
                    <th style={{ padding: '0.75rem 1rem' }}>Helpline Name</th>
                    <th style={{ padding: '0.75rem 1rem' }}>Category</th>
                    <th style={{ padding: '0.75rem 1rem' }}>Contact</th>
                    <th style={{ padding: '0.75rem 1rem' }}>Last Verified</th>
                    <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                    <th style={{ padding: '0.75rem 1rem' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {helplines.slice(0, 5).map(h => (
                    <tr key={h._id} style={{ borderBottom: '1px solid #EDF2F7' }}>
                      <td style={{ padding: '0.75rem 1rem', fontWeight: 600 }}>{h.name}</td>
                      <td style={{ padding: '0.75rem 1rem' }}>{h.category}</td>
                      <td style={{ padding: '0.75rem 1rem' }}><code>{h.phone}</code></td>
                      <td style={{ padding: '0.75rem 1rem', color: '#718096' }}>{new Date(h.lastVerifiedDate).toLocaleDateString()}</td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <span className={`badge ${h.verificationStatus === 'Verified' ? 'badge-verified' : 'badge-needs-check'}`}>
                          {h.verificationStatus}
                        </span>
                      </td>
                      <td style={{ padding: '0.75rem 1rem' }}>
                        <button
                          onClick={() => setVerifyModal({ open: true, helpline: h })}
                          className="btn btn-secondary btn-sm"
                          style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
                        >
                          Audit Verification
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 2: HELPLINES CMS ================= */}
      {activeTab === 'helplines' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ position: 'relative', width: '320px' }}>
              <Search size={16} color="#718096" style={{ position: 'absolute', left: '0.8rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                className="form-control"
                placeholder="Filter helplines..."
                value={helplineSearch}
                onChange={(e) => setHelplineSearch(e.target.value)}
                style={{ paddingLeft: '2.25rem', fontSize: '0.9rem' }}
              />
            </div>
            <button
              onClick={() => setHelplineModal({ open: true, mode: 'create', data: null })}
              className="btn btn-primary"
            >
              <Plus size={16} /> Add New Helpline Contact
            </button>
          </div>

          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
                <thead>
                  <tr style={{ background: '#F8FAFC', textAlign: 'left', borderBottom: '2px solid #E2E8F0', color: '#4A5568' }}>
                    <th style={{ padding: '0.85rem 1rem' }}>Helpline Name</th>
                    <th style={{ padding: '0.85rem 1rem' }}>Category</th>
                    <th style={{ padding: '0.85rem 1rem' }}>Phone Number</th>
                    <th style={{ padding: '0.85rem 1rem' }}>Operating Hours</th>
                    <th style={{ padding: '0.85rem 1rem' }}>Last Verified</th>
                    <th style={{ padding: '0.85rem 1rem' }}>Status</th>
                    <th style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHelplines.map((h) => (
                    <tr key={h._id} style={{ borderBottom: '1px solid #EDF2F7' }}>
                      <td style={{ padding: '0.85rem 1rem', fontWeight: 600, color: 'var(--color-primary)' }}>
                        {h.name}
                        {h.isEmergencyCrisis && <span className="badge badge-emergency" style={{ marginLeft: '0.4rem', fontSize: '0.7rem' }}>Crisis</span>}
                      </td>
                      <td style={{ padding: '0.85rem 1rem' }}>{h.category}</td>
                      <td style={{ padding: '0.85rem 1rem' }}><code>{h.phone}</code></td>
                      <td style={{ padding: '0.85rem 1rem', color: '#718096' }}>{h.operatingHours}</td>
                      <td style={{ padding: '0.85rem 1rem', color: '#718096' }}>{new Date(h.lastVerifiedDate).toLocaleDateString()}</td>
                      <td style={{ padding: '0.85rem 1rem' }}>
                        <span className={`badge ${h.verificationStatus === 'Verified' ? 'badge-verified' : 'badge-needs-check'}`}>
                          {h.verificationStatus}
                        </span>
                      </td>
                      <td style={{ padding: '0.85rem 1rem', textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '0.35rem' }}>
                          <button
                            onClick={() => setVerifyModal({ open: true, helpline: h })}
                            className="btn btn-secondary btn-sm"
                            title="Verify and update audit"
                            style={{ padding: '0.3rem 0.6rem' }}
                          >
                            <ShieldCheck size={14} color="#276749" />
                          </button>
                          <button
                            onClick={() => setHelplineModal({ open: true, mode: 'edit', data: h })}
                            className="btn btn-secondary btn-sm"
                            title="Edit helpline"
                            style={{ padding: '0.3rem 0.6rem' }}
                          >
                            <Edit size={14} />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm({ open: true, type: 'helpline', id: h._id, name: h.name })}
                            className="btn btn-secondary btn-sm"
                            title="Delete helpline"
                            style={{ padding: '0.3rem 0.6rem', color: '#C53030' }}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 3: ARTICLES CMS ================= */}
      {activeTab === 'articles' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h2>Mental Health Awareness Articles</h2>
            <button
              onClick={() => setArticleModal({ open: true, mode: 'create', data: null })}
              className="btn btn-primary"
            >
              <Plus size={16} /> Publish New Article
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {articles.map((art) => (
              <div key={art._id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span className="badge badge-category">{art.category}</span>
                  <span style={{ fontSize: '0.8rem', color: '#718096' }}>{art.readingTime}</span>
                </div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#1A202C' }}>{art.title}</h3>
                <p style={{ fontSize: '0.88rem', color: '#4A5568', flexGrow: 1, marginBottom: '1rem' }}>{art.summary}</p>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid #EDF2F7', paddingTop: '0.75rem' }}>
                  <button
                    onClick={() => setArticleModal({ open: true, mode: 'edit', data: art })}
                    className="btn btn-secondary btn-sm"
                  >
                    <Edit size={14} /> Edit
                  </button>
                  <button
                    onClick={() => setDeleteConfirm({ open: true, type: 'article', id: art._id, name: art.title })}
                    className="btn btn-secondary btn-sm"
                    style={{ color: '#C53030' }}
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 4: RESOURCES CMS ================= */}
      {activeTab === 'resources' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h2>Self-Help Resources & Guides</h2>
            <button
              onClick={() => setResourceModal({ open: true, mode: 'create', data: null })}
              className="btn btn-primary"
            >
              <Plus size={16} /> Create New Resource
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {resources.map((res) => (
              <div key={res._id} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
                <span className="badge badge-category" style={{ alignSelf: 'flex-start', marginBottom: '0.5rem' }}>
                  {res.category}
                </span>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#1A202C' }}>{res.title}</h3>
                <p style={{ fontSize: '0.88rem', color: '#4A5568', marginBottom: '1rem', flexGrow: 1 }}>{res.description}</p>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', borderTop: '1px solid #EDF2F7', paddingTop: '0.75rem' }}>
                  <button
                    onClick={() => setDeleteConfirm({ open: true, type: 'resource', id: res._id, name: res.title })}
                    className="btn btn-secondary btn-sm"
                    style={{ color: '#C53030' }}
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 5: FEEDBACK CMS ================= */}
      {activeTab === 'feedback' && (
        <div>
          <h2 style={{ marginBottom: '1.25rem' }}>Community Feedback Submissions</h2>
          {feedbacks.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              No feedback submissions yet.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {feedbacks.map((fb) => (
                <div key={fb._id} className="card" style={{ padding: '1.25rem 1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span className="badge badge-category">{fb.category}</span>
                      <span className={`badge ${fb.status === 'Resolved' ? 'badge-verified' : fb.status === 'Under Review' ? 'badge-needs-check' : 'badge-emergency'}`}>
                        Status: {fb.status}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: '#718096' }}>
                      {new Date(fb.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <p style={{ fontSize: '0.95rem', color: '#2D3748', lineHeight: 1.6, marginBottom: '0.75rem' }}>
                    "{fb.message}"
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid #EDF2F7', paddingTop: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div style={{ fontSize: '0.82rem', color: '#718096' }}>
                      Submitted by: <strong>{fb.name}</strong> {fb.email ? `(${fb.email})` : '(No email provided)'}
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {fb.status !== 'Resolved' && (
                        <button
                          onClick={() => handleFeedbackStatus(fb._id, 'Resolved')}
                          className="btn btn-secondary btn-sm"
                          style={{ color: '#276749' }}
                        >
                          Mark Resolved
                        </button>
                      )}
                      {fb.status === 'New' && (
                        <button
                          onClick={() => handleFeedbackStatus(fb._id, 'Under Review')}
                          className="btn btn-secondary btn-sm"
                        >
                          Mark Under Review
                        </button>
                      )}
                      <button
                        onClick={() => setDeleteConfirm({ open: true, type: 'feedback', id: fb._id, name: `Feedback from ${fb.name}` })}
                        className="btn btn-secondary btn-sm"
                        style={{ color: '#C53030' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT HELPLINE ================= */}
      {helplineModal.open && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: '#FFFFFF', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '650px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem', boxShadow: 'var(--shadow-xl)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.4rem' }}>
                {helplineModal.mode === 'create' ? 'Add New Helpline Contact' : `Edit Helpline: ${helplineModal.data?.name}`}
              </h2>
              <button onClick={() => setHelplineModal({ open: false, mode: 'create', data: null })} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveHelpline}>
              <div className="form-group">
                <label className="form-label">Helpline Name *</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  defaultValue={helplineModal.data?.name || ''}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select name="category" className="form-control form-select" defaultValue={helplineModal.data?.category || 'General Mental Health'} required>
                    <option value="Suicide Prevention & Crisis">Suicide Prevention & Crisis</option>
                    <option value="General Mental Health">General Mental Health</option>
                    <option value="Anxiety & Depression">Anxiety & Depression</option>
                    <option value="Student & Youth Distress">Student & Youth Distress</option>
                    <option value="Women & Domestic Distress">Women & Domestic Distress</option>
                    <option value="Substance Abuse & Addiction">Substance Abuse & Addiction</option>
                    <option value="LGBTQ+ Affirmative Support">LGBTQ+ Affirmative Support</option>
                    <option value="Elderly & Senior Care">Elderly & Senior Care</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Primary Phone *</label>
                  <input
                    type="text"
                    name="phone"
                    className="form-control"
                    defaultValue={helplineModal.data?.phone || ''}
                    placeholder="e.g. 14416 or 9820466726"
                    required
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Alternate Phone</label>
                  <input
                    type="text"
                    name="alternatePhone"
                    className="form-control"
                    defaultValue={helplineModal.data?.alternatePhone || ''}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Operating Hours *</label>
                  <input
                    type="text"
                    name="operatingHours"
                    className="form-control"
                    defaultValue={helplineModal.data?.operatingHours || '24/7 (All Days)'}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description *</label>
                <textarea
                  name="description"
                  className="form-control"
                  defaultValue={helplineModal.data?.description || ''}
                  required
                  style={{ minHeight: '80px' }}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Official Verified Source Link (URL) *</label>
                <input
                  type="url"
                  name="officialSourceUrl"
                  className="form-control"
                  defaultValue={helplineModal.data?.officialSourceUrl || ''}
                  placeholder="https://..."
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Verification Status</label>
                  <select name="verificationStatus" className="form-control form-select" defaultValue={helplineModal.data?.verificationStatus || 'Verified'}>
                    <option value="Verified">Verified</option>
                    <option value="Needs Verification">Needs Verification</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Outdated">Outdated</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Last Verified Date</label>
                  <input
                    type="date"
                    name="lastVerifiedDate"
                    className="form-control"
                    defaultValue={helplineModal.data?.lastVerifiedDate ? new Date(helplineModal.data.lastVerifiedDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.25rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input type="checkbox" name="tollFree" defaultChecked={helplineModal.data?.tollFree} />
                  <span>Toll-Free</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input type="checkbox" name="is24x7" defaultChecked={helplineModal.data?.is24x7 !== false} />
                  <span>24/7 Service</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem', cursor: 'pointer' }}>
                  <input type="checkbox" name="isEmergencyCrisis" defaultChecked={helplineModal.data?.isEmergencyCrisis} />
                  <span>Emergency Crisis Hotline</span>
                </label>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button type="button" onClick={() => setHelplineModal({ open: false, mode: 'create', data: null })} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Helpline
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: AUDIT VERIFICATION ================= */}
      {verifyModal.open && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: '#FFFFFF', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '520px', padding: '2rem', boxShadow: 'var(--shadow-xl)' }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
              Audit Verification: {verifyModal.helpline?.name}
            </h2>
            <p style={{ fontSize: '0.85rem', color: '#718096', marginBottom: '1.25rem' }}>
              Confirm that you have cross-checked the official source and validated working hours.
            </p>

            <form onSubmit={handleVerifySubmit}>
              <div className="form-group">
                <label className="form-label">New Verification Status</label>
                <select name="status" className="form-control form-select" defaultValue={verifyModal.helpline?.verificationStatus || 'Verified'}>
                  <option value="Verified">Verified (Active & Confirmed)</option>
                  <option value="Needs Verification">Needs Verification</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Outdated">Outdated / Disconnected</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Verification Date</label>
                <input
                  type="date"
                  name="verifiedDate"
                  className="form-control"
                  defaultValue={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Official Source Link (URL)</label>
                <input
                  type="url"
                  name="sourceUrl"
                  className="form-control"
                  defaultValue={verifyModal.helpline?.officialSourceUrl || ''}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Audit Notes & Method</label>
                <textarea
                  name="notes"
                  className="form-control"
                  placeholder="e.g. Cross-checked with Ministry portal; verified operational phone connectivity."
                  defaultValue={`Audited by ${admin?.name} on ${new Date().toLocaleDateString()}`}
                  style={{ minHeight: '70px' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button type="button" onClick={() => setVerifyModal({ open: false, helpline: null })} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Audit Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: DELETE CONFIRMATION ================= */}
      {deleteConfirm.open && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: '#FFFFFF', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '420px', padding: '2rem', textAlign: 'center', boxShadow: 'var(--shadow-xl)' }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#FFF5F5', color: '#C53030', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <AlertTriangle size={24} />
            </div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: '#1A202C' }}>
              Confirm Deletion
            </h3>
            <p style={{ color: '#4A5568', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Are you sure you want to permanently delete <strong>{deleteConfirm.name}</strong>? This action cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
              <button onClick={() => setDeleteConfirm({ open: false, type: '', id: '', name: '' })} className="btn btn-secondary">
                Cancel
              </button>
              <button onClick={handleDeleteItem} className="btn btn-emergency">
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT ARTICLE ================= */}
      {articleModal.open && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div style={{ background: '#FFFFFF', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '650px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem', boxShadow: 'var(--shadow-xl)' }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: '1.25rem' }}>
              {articleModal.mode === 'create' ? 'Publish Awareness Article' : 'Edit Article'}
            </h2>
            <form onSubmit={handleSaveArticle}>
              <div className="form-group">
                <label className="form-label">Article Title *</label>
                <input type="text" name="title" className="form-control" defaultValue={articleModal.data?.title || ''} required />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Category *</label>
                  <select name="category" className="form-control form-select" defaultValue={articleModal.data?.category || 'Stigma & Awareness'}>
                    <option value="Stigma & Awareness">Stigma & Awareness</option>
                    <option value="Anxiety & Depression">Anxiety & Depression</option>
                    <option value="Youth & Students">Youth & Students</option>
                    <option value="Community & Care">Community & Care</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Reading Time</label>
                  <input type="text" name="readingTime" className="form-control" defaultValue={articleModal.data?.readingTime || '4 min read'} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Summary / Excerpt *</label>
                <textarea name="summary" className="form-control" defaultValue={articleModal.data?.summary || ''} required style={{ minHeight: '70px' }} />
              </div>

              <div className="form-group">
                <label className="form-label">Article Content (Markdown / Text) *</label>
                <textarea name="content" className="form-control" defaultValue={articleModal.data?.content || ''} required style={{ minHeight: '180px' }} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setArticleModal({ open: false, mode: 'create', data: null })} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Article
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
