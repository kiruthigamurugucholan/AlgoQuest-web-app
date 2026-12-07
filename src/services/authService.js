import { apiRequest, setAuthToken } from './api';

export const authService = {
  async login(email, password) {
    const res = await apiRequest('auth/login', {
      method: 'POST',
      body: { email, password },
      auth: false,
    });
    const token = res?.data?.token || res?.data?.access_token;
    if (token) setAuthToken(token);
    return res.data;
  },

  async register(name, email, password) {
    const res = await apiRequest('auth/register', {
      method: 'POST',
      body: { name, email, password },
      auth: false,
    });
    const token = res?.data?.token || res?.data?.access_token;
    if (token) setAuthToken(token);
    return res.data;
  },

  async me() {
    const res = await apiRequest('auth/me', { method: 'GET' });
    return res.data;
  },

  async logout() {
    try {
      await apiRequest('auth/logout', { method: 'POST' });
    } finally {
      setAuthToken(null);
    }
  },

  async forgotPassword(email) {
    const res = await apiRequest('auth/forgot-password', {
      method: 'POST',
      body: { email },
      auth: false,
    });
    return res.data;
  },

  async resetPassword(token, newPassword) {
    const res = await apiRequest('auth/reset-password', {
      method: 'POST',
      body: { token, password: newPassword },
      auth: false,
    });
    return res.data;
  },

  async personalize(preferences) {
    const res = await apiRequest('user/personalize', {
      method: 'POST',
      body: preferences,
    });
    return res.data;
  },
};

