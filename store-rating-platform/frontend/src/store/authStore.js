import { create } from 'zustand';

// Helper: Check if token exists AND is not expired
const isTokenValid = (token) => {
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    // JWT exp is in seconds, Date.now() is in milliseconds
    return payload.exp * 1000 > Date.now();
  } catch (e) {
    return false;
  }
};

// Check on initial load
const initialToken = localStorage.getItem('token');
const isValid = isTokenValid(initialToken);

// If token is expired, clean up local storage BEFORE Zustand initializes
if (!isValid) {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

const useAuthStore = create((set) => ({
  user: isValid ? JSON.parse(localStorage.getItem('user')) : null,
  token: isValid ? initialToken : null,
  
  login: (userData, token) => {
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
    set({ user: userData, token });
  },
  
  logout: () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },
}));

export default useAuthStore;