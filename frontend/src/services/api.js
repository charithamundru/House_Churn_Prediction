/**
 * REST API Client for AI House Price Prediction Platform
 */

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

// Request Interceptor: Attach JWT token if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle global errors gracefully
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token if expired or unauthorized
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

/* ================= AUTHENTICATION APIS ================= */

export const loginUser = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data;
};

export const registerUser = async (name, email, password) => {
  const response = await api.post('/auth/register', { name, email, password });
  return response.data;
};

export const demoLogin = async () => {
  const response = await api.post('/auth/demo-login');
  return response.data;
};

export const getProfile = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

export const logoutUser = async () => {
  try {
    await api.post('/auth/logout');
  } catch (e) {
    console.warn('Logout API error:', e);
  } finally {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

/* ================= PREDICTION APIS ================= */

export const predictHousePrice = async (propertyData) => {
  const response = await api.post('/predict', propertyData);
  return response.data;
};

export const simulateWhatIf = async (baseProperty, modifiedProperty) => {
  const response = await api.post('/predict/what-if', {
    base_property: baseProperty,
    modified_property: modifiedProperty,
  });
  return response.data;
};

export const compareProperties = async (predictionIds = [], properties = []) => {
  const response = await api.post('/predict/compare', {
    prediction_ids: predictionIds,
    properties: properties,
  });
  return response.data;
};

export const getPredictionHistory = async (limit = 50, skip = 0, location = '') => {
  const params = { limit, skip };
  if (location) params.location = location;
  const response = await api.get('/predictions', { params });
  return response.data;
};

export const getPredictionById = async (id) => {
  const response = await api.get(`/predictions/${id}`);
  return response.data;
};

export const deletePrediction = async (id) => {
  const response = await api.delete(`/predictions/${id}`);
  return response.data;
};

export const downloadReportUrl = (id) => `${API_BASE_URL}/predictions/${id}/report`;

export const downloadDirectReport = async (propertyData) => {
  const response = await api.post('/predictions/report-direct', propertyData, {
    responseType: 'blob',
  });
  const blob = new Blob([response.data], { type: 'application/pdf' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Valuation_Certificate_${propertyData.location || 'Property'}.pdf`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
};

export const getLocationsList = async () => {
  const response = await api.get('/locations');
  return response.data;
};

/* ================= DASHBOARD & ANALYTICS ================= */

export const getDashboardStats = async () => {
  const response = await api.get('/dashboard/stats');
  return response.data;
};

/* ================= MODEL PERFORMANCE APIS ================= */

export const getModelMetrics = async () => {
  const response = await api.get('/model/metrics');
  return response.data;
};

export const getModelLossHistory = async () => {
  const response = await api.get('/model/loss-history');
  return response.data;
};

export const getModelTestSamples = async () => {
  const response = await api.get('/model/test-samples');
  return response.data;
};

export const getModelArchitecture = async () => {
  const response = await api.get('/model/architecture');
  return response.data;
};

export const getAllModelsComparison = async () => {
  const response = await api.get('/model/comparison');
  return response.data;
};

export const getAvailableAlgorithms = async () => {
  const response = await api.get('/model/algorithms');
  return response.data;
};

/* ================= PROPERTY AI ASSISTANT ================= */

export const chatWithAssistant = async (message, propertyContext = null, chatHistory = []) => {
  const response = await api.post('/assistant/chat', {
    message,
    property_context: propertyContext,
    chat_history: chatHistory,
  });
  return response.data;
};

export const getSuggestedPrompts = async () => {
  const response = await api.get('/assistant/prompts');
  return response.data;
};

/* ================= ADMIN APIS ================= */

export const getAdminOverview = async () => {
  const response = await api.get('/admin/overview');
  return response.data;
};

export default api;
