import axios from 'axios';

// Use full URL so it works regardless of proxy config
const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
  withCredentials: false   // no cookies needed — we use Bearer tokens
});

// Attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const stored = localStorage.getItem('userInfo');
    if (stored) {
      try {
        const { token } = JSON.parse(stored);
        if (token) config.headers.Authorization = `Bearer ${token}`;
      } catch {
        localStorage.removeItem('userInfo');
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('userInfo');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

export const complaintAPI = {
  create:           (data)                    => api.post('/complaints', data),
  getMyComplaints:  ()                        => api.get('/complaints/my-complaints'),
  getById:          (id)                      => api.get(`/complaints/${id}`),
  track:            (complaintId)             => api.get(`/complaints/track/${complaintId}`),
  submitRating:     (complaintId, rating, fb) => api.put(`/complaints/${complaintId}/rating`, { rating, feedback: fb }),
  getPublicAnalytics: ()                      => api.get('/complaints/analytics/public')
};

export const adminAPI = {
  getAllComplaints:  (params)                       => api.get('/admin/complaints', { params }),
  updateStatus:     (id, status, assignedOfficer, resolutionProofUrl, resolutionProofCaption) =>
    api.put(`/admin/complaints/${id}/status`, { status, assignedOfficer, resolutionProofUrl, resolutionProofCaption }),
  updatePriority:   (id, priority)                 => api.put(`/admin/complaints/${id}/priority`, { priority }),
  deleteComplaint:  (id)                           => api.delete(`/admin/complaints/${id}`),
  getDashboardStats: ()                            => api.get('/admin/dashboard/stats'),
  getAllUsers:       ()                             => api.get('/admin/users'),
  toggleUserStatus: (id)                           => api.put(`/admin/users/${id}/toggle`)
};

export const authAPI = {
  getProfile:    ()     => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data)
};
