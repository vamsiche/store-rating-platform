import api from './api';

export const authService = {
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },
  changePassword: async (passwords) => { // <-- ADD THIS
    const response = await api.post('/auth/change-password', passwords);
    return response.data;
  }
};