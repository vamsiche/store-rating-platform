import api from './api';

export const storeService = {
  getStores: async (params) => {
    // params can include { page, limit, search }
    const response = await api.get('/stores', { params });
    return response.data;
  },
  createStore: async (storeData) => {
    const response = await api.post('/stores', storeData);
    return response.data;
  }
};