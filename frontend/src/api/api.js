const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('token');
}

async function request(endpoint, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || 'Request failed');
  }
  return data;
}

export const authApi = {
  register: (name, email, password) =>
    request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),
  login: (email, password) =>
    request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  getProfile: () => request('/auth/profile'),
};

export const decisionsApi = {
  getAll: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/decisions${qs ? `?${qs}` : ''}`);
  },
  getById: (id) => request(`/decisions/${id}`),
  create: (data) =>
    request('/decisions', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) =>
    request(`/decisions/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id) => request(`/decisions/${id}`, { method: 'DELETE' }),
  review: (id, data) =>
    request(`/decisions/${id}/review`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
};

export const analyticsApi = {
  getSummary: () => request('/analytics/summary'),
  getTrends: () => request('/analytics/trends'),
  getCategories: () => request('/analytics/categories'),
};
