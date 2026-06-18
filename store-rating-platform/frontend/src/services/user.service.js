import api from './api';

export const userService = {
  getUsers: async (params) => {
    // params: { page, limit, search, sortBy, sortOrder }
    const response = await api.get('/users', { params });
    return response.data;
  },
  createUser: async (userData) => {
    const response = await api.post('/users', userData);
    return response.data;
  }
};