import axios from 'axios';
import useAuthStore from '../store/authStore';

const api = axios.create({
  baseURL: 'http://localhost:3000',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // 1. Handle Generic Network Errors (Server offline, No internet)
    if (!error.response) {
      error.message = 'Network Error: Cannot connect to the server.';
      return Promise.reject(error);
    }

    // 2. Handle 401 Unauthorized (Session Expired)
    if (error.response.status === 401) {
      const url = error.config.url;
      
      // Do NOT logout if they just typed the wrong password
      if (!url.includes('/auth/login') && !url.includes('/auth/change-password')) {
        useAuthStore.getState().logout();
      }
    }
    
    return Promise.reject(error);
  }
);

export default api;