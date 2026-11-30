const TOKEN_STORAGE_KEY = 'aditi_dental_admin_token';

export function getAdminToken() {
  return localStorage.getItem(TOKEN_STORAGE_KEY) || '';
}

export function setAdminToken(token) {
  if (token) {
    localStorage.setItem(TOKEN_STORAGE_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_STORAGE_KEY);
  }
}

async function request(path, options = {}) {
  const token = getAdminToken();
  const isFormData = options.body instanceof FormData;
  const headers = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers || {})
  };

  const response = await fetch(path, {
    ...options,
    headers
  });

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const error = new Error(
      `Server returned "${contentType || 'non-JSON'}" instead of API JSON (HTTP ${response.status}). Make sure Render Start Command is set to "npm start" (node server/index.js), not a static/preview server.`
    );
    error.status = response.status;
    throw error;
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return data;
}

export const api = {
  // Public
  getHealth: () => request('/api/public/health'),
  getPublicBootstrap: () => request('/api/public/bootstrap'),
  submitAppointment: (payload) =>
    request('/api/public/appointments', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),

  // Auth
  login: (email, password) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    }),
  getMe: () => request('/api/auth/me'),
  changePassword: (currentPassword, newPassword) =>
    request('/api/auth/change-password', {
      method: 'POST',
      body: JSON.stringify({ currentPassword, newPassword })
    }),

  // Admin
  getAdminBootstrap: () => request('/api/admin/bootstrap'),
  updateSiteConfig: (config) =>
    request('/api/admin/site-config', {
      method: 'PUT',
      body: JSON.stringify(config)
    }),
  resetSiteConfig: () =>
    request('/api/admin/site-config/reset', {
      method: 'POST'
    }),

  // Media Upload (Cloudinary -> MongoDB)
  uploadMedia: (file, slotKey = 'general', autoFit = true, title = '') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('slotKey', slotKey);
    formData.append('autoFit', String(autoFit));
    if (title) formData.append('title', title);
    return request('/api/admin/media/upload', {
      method: 'POST',
      body: formData
    });
  },
  deleteMedia: (id) =>
    request(`/api/admin/media/${encodeURIComponent(id)}`, { method: 'DELETE' }),

  // Collections CRUD
  createItem: (resource, payload) =>
    request(`/api/admin/${resource}`, {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  updateItem: (resource, id, payload) =>
    request(`/api/admin/${resource}/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    }),
  deleteItem: (resource, id) =>
    request(`/api/admin/${resource}/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    })
};
