import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export async function signup(payload) {
  const { data } = await api.post('/api/auth/signup', payload);
  return data;
}

export async function login(payload) {
  try {
    const { data } = await api.post('/api/auth/login', payload);
    
    // Check if login was successful
    if (!data.ok) {
      const error = new Error(data.message || 'Login failed');
      error.response = { data };
      throw error;
    }
    
    // Ensure user data exists
    if (!data.user) {
      throw new Error('Invalid response from server');
    }
    
    return data;
  } catch (err) {
    // Re-throw with more context
    if (err.response) {
      // Server responded with error status
      throw err;
    } else if (err.request) {
      // Request made but no response (network error)
      throw new Error('Network error: Could not reach server. Is the backend running?');
    } else {
      // Something else happened
      throw err;
    }
  }
}

