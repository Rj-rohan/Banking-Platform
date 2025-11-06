import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const dashboardAPI = {
  getDashboard: () => api.get('/dashboard'),
};

export const accountAPI = {
  getAccounts: () => api.get('/accounts'),
  createAccount: (accountType) => api.post('/accounts', { accountType }),
  getAccount: (id) => api.get(`/accounts/${id}`),
};

export const transactionAPI = {
  getTransactions: () => api.get('/transactions'),
  transfer: (transferData) => api.post('/transactions/transfer', transferData),
};

export const cardAPI = {
  getCards: () => api.get('/cards'),
  createCard: (cardData) => api.post('/cards', cardData),
  blockCard: (id) => api.put(`/cards/${id}/block`),
};

export const loanAPI = {
  getLoans: () => api.get('/loans'),
  applyLoan: (loanData) => api.post('/loans', loanData),
};

export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (userData) => api.put('/users/profile', userData),
  changePassword: (passwordData) => api.put('/users/change-password', passwordData),
};

export default api;
