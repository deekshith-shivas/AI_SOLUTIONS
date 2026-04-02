import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Get/create a persistent session ID (no login needed)
export function getSessionId() {
  let id = localStorage.getItem('fs_session');
  if (!id) {
    id = 'sess_' + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem('fs_session', id);
  }
  return id;
}

// Profile
export const saveProfile = (data) => api.post('/profile', { sessionId: getSessionId(), ...data });
export const getProfile = () => api.get('/profile', { params: { sessionId: getSessionId() } });

// Predictions
export const predictCareer = () => api.post('/predict-career', { sessionId: getSessionId() });

// Simulate
export const simulateAction = (data) => api.post('/simulate', { sessionId: getSessionId(), ...data });

// Recommendations
export const getRecommendations = () => api.get('/recommendations', { params: { sessionId: getSessionId() } });

// Auth
export const login = (credentials) => api.post('/login', credentials);
export const signup = (userData) => api.post('/signup', userData);

// Mentor
export const askMentor = (question) => api.post('/mentor', { sessionId: getSessionId(), question });


// Health check
export const healthCheck = () => api.get('/health');

export default api;
