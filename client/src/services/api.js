import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── AUTH ────────────────────────────────────────────────────
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// ─── RESUME ─────────────────────────────────────────────────
export const resumeAPI = {
  upload: (file) => {
    const form = new FormData();
    form.append('resume', file);
    return api.post('/resume/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  atsScore: (file, jobDescription) => {
    const form = new FormData();
    form.append('resume', file);
    form.append('jobDescription', jobDescription);
    return api.post('/resume/ats-score', form, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  analyze: (file, targetRole = '') => {
    const form = new FormData();
    form.append('resume', file);
    if (targetRole) form.append('targetRole', targetRole);
    return api.post('/resume/analyze', form, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  check: (resumeText) => api.post('/resume/check', { resumeText }),
  jobMatch: (file, jobDescription) => {
    const form = new FormData();
    form.append('resume', file);
    form.append('jobDescription', jobDescription);
    return api.post('/resume/job-match', form, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  skillGap: (resumeText, targetRole) => api.post('/resume/skill-gap', { resumeText, targetRole }),
  history: () => api.get('/resume/history'),
};

// ─── INTERVIEW ───────────────────────────────────────────────
export const interviewAPI = {
  start: (data) => api.post('/interview/start', data),
  answer: (data) => api.post('/interview/answer', data),
  complete: (sessionId) => api.post('/interview/complete', { sessionId }),
  history: () => api.get('/interview/history'),
};

// ─── QUIZ ────────────────────────────────────────────────────
export const quizAPI = {
  generate: (topic, difficulty, count = 5) =>
    api.get(`/quiz/generate?topic=${encodeURIComponent(topic)}&difficulty=${difficulty}&count=${count}`),
  submit: (data) => api.post('/quiz/submit', data),
  history: () => api.get('/quiz/history'),
};

export default api;
