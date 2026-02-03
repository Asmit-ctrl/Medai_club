import api from './api';

// Auth Services
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (data) => api.post('/auth/register', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.put('/auth/password', data)
};

// Content Services
export const contentService = {
  getPageContent: (page) => api.get(`/content/${page}`),
  getAll: () => api.get('/content'),
  getOne: (id) => api.get(`/content/${id}`),
  create: (data) => api.post('/content', data),
  updateContent: (data) => api.put('/content', data),
  update: (id, data) => api.put(`/content/${id}`, data),
  delete: (id) => api.delete(`/content/${id}`),
  bulkUpdateContent: (items) => api.put('/content/bulk', { items }),
  getStats: () => api.get('/content/stats'),
  updateStat: (key, data) => api.put(`/content/stats/${key}`, data),
  refreshStats: () => api.post('/content/stats/refresh'),
  getDashboard: () => api.get('/content/admin/dashboard')
};

// Export individual functions for convenience
export const getContents = () => contentService.getAll();
export const getContent = (id) => contentService.getOne(id);
export const createContent = (data) => contentService.create(data);
export const updateContent = (id, data) => contentService.update(id, data);
export const deleteContent = (id) => contentService.delete(id);

// Team Services
export const teamService = {
  getAll: (params) => api.get('/team', { params }),
  getOne: (id) => api.get(`/team/${id}`),
  create: (data) => api.post('/team', data),
  update: (id, data) => api.put(`/team/${id}`, data),
  delete: (id) => api.delete(`/team/${id}`),
  reorder: (members) => api.put('/team/reorder', { members })
};

// Event Services
export const eventService = {
  getAll: (params) => api.get('/events', { params }),
  getOne: (id) => api.get(`/events/${id}`),
  getById: (id) => api.get(`/events/${id}`), // Alias for getOne
  create: (data) => api.post('/events', data),
  update: (id, data) => api.put(`/events/${id}`, data),
  delete: (id) => api.delete(`/events/${id}`),
  toggleFeatured: (id) => api.put(`/events/${id}/featured`)
};

// Project Services
export const projectService = {
  getAll: (params) => api.get('/projects', { params }),
  getOne: (id) => api.get(`/projects/${id}`),
  getById: (id) => api.get(`/projects/${id}`), // Alias for getOne
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
  toggleFeatured: (id) => api.put(`/projects/${id}/featured`)
};

// Contact Services
export const contactService = {
  submit: (data) => api.post('/contact', data),
  getAll: (params) => api.get('/contact', { params }),
  getOne: (id) => api.get(`/contact/${id}`),
  updateStatus: (id, status) => api.put(`/contact/${id}/status`, { status }),
  reply: (id, reply) => api.put(`/contact/${id}/reply`, { reply }),
  delete: (id) => api.delete(`/contact/${id}`)
};

// Join Request Services
export const joinService = {
  submit: (data) => api.post('/join', data),
  getAll: (params) => api.get('/join', { params }),
  getOne: (id) => api.get(`/join/${id}`),
  updateStatus: (id, data) => api.put(`/join/${id}/status`, data),
  delete: (id) => api.delete(`/join/${id}`)
};

// User Services (Admin)
export const userService = {
  getAll: (params) => api.get('/users', { params }),
  getOne: (id) => api.get(`/users/${id}`),
  updateRole: (id, role) => api.put(`/users/${id}/role`, { role }),
  toggleStatus: (id) => api.put(`/users/${id}/status`),
  delete: (id) => api.delete(`/users/${id}`)
};
