const API_BASE = '/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('mindcare_admin_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const api = {
  // Helplines
  async getHelplines(params = {}) {
    const query = new URLSearchParams();
    if (params.search) query.append('search', params.search);
    if (params.category && params.category !== 'All') query.append('category', params.category);
    if (params.status && params.status !== 'All') query.append('status', params.status);
    if (params.isEmergency !== undefined) query.append('isEmergency', params.isEmergency);
    if (params.is24x7) query.append('is24x7', 'true');

    const res = await fetch(`${API_BASE}/helplines?${query.toString()}`);
    return res.json();
  },

  async getHelplineById(id) {
    const res = await fetch(`${API_BASE}/helplines/${id}`);
    return res.json();
  },

  async createHelpline(data) {
    const res = await fetch(`${API_BASE}/helplines`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async updateHelpline(id, data) {
    const res = await fetch(`${API_BASE}/helplines/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async deleteHelpline(id) {
    const res = await fetch(`${API_BASE}/helplines/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Categories
  async getCategories() {
    const res = await fetch(`${API_BASE}/categories`);
    return res.json();
  },

  // Articles
  async getArticles(params = {}) {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'All') query.append('category', params.category);
    if (params.search) query.append('search', params.search);

    const res = await fetch(`${API_BASE}/articles?${query.toString()}`);
    return res.json();
  },

  async getArticle(slug) {
    const res = await fetch(`${API_BASE}/articles/${slug}`);
    return res.json();
  },

  async createArticle(data) {
    const res = await fetch(`${API_BASE}/articles`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async updateArticle(id, data) {
    const res = await fetch(`${API_BASE}/articles/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async deleteArticle(id) {
    const res = await fetch(`${API_BASE}/articles/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Self-Help Resources
  async getResources(params = {}) {
    const query = new URLSearchParams();
    if (params.category && params.category !== 'All') query.append('category', params.category);
    if (params.search) query.append('search', params.search);

    const res = await fetch(`${API_BASE}/resources?${query.toString()}`);
    return res.json();
  },

  async createResource(data) {
    const res = await fetch(`${API_BASE}/resources`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async updateResource(id, data) {
    const res = await fetch(`${API_BASE}/resources/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async deleteResource(id) {
    const res = await fetch(`${API_BASE}/resources/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Feedback
  async submitFeedback(data) {
    const res = await fetch(`${API_BASE}/feedback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async getFeedbacks(params = {}) {
    const query = new URLSearchParams();
    if (params.status && params.status !== 'All') query.append('status', params.status);
    const res = await fetch(`${API_BASE}/feedback?${query.toString()}`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  async updateFeedbackStatus(id, data) {
    const res = await fetch(`${API_BASE}/feedback/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(data)
    });
    return res.json();
  },

  async deleteFeedback(id) {
    const res = await fetch(`${API_BASE}/feedback/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Admin Auth
  async loginAdmin(email, password) {
    const res = await fetch(`${API_BASE}/admin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  },

  async getAdminMe() {
    const res = await fetch(`${API_BASE}/admin/me`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  async getDashboardStats() {
    const res = await fetch(`${API_BASE}/admin/stats`, {
      headers: getAuthHeaders()
    });
    return res.json();
  }
};
