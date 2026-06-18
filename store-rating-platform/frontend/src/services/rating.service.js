import api from './api';

export const ratingService = {
  createRating: async (storeId, rating) => {
    const response = await api.post('/ratings', { storeId, rating: Number(rating) });
    return response.data;
  },
  updateRating: async (ratingId, rating) => {
    const response = await api.put(`/ratings/${ratingId}`, { rating: Number(rating) });
    return response.data;
  }
};