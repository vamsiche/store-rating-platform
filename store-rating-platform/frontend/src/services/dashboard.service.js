import api from './api';

export const dashboardService = {
  getAdminStats: async () => {
    const response = await api.get('/dashboard/admin');
    return response.data;
  },
  getOwnerStats: async () => {
    const response = await api.get('/dashboard/owner');
    return response.data;
  }
};