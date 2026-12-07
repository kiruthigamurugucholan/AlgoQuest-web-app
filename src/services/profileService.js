import { apiRequest } from './api';

export const profileService = {
  async getProfile() {
    const res = await apiRequest('profile', { method: 'GET' });
    return res.data;
  },

  async updateProfile(updates) {
    const res = await apiRequest('profile', {
      method: 'PUT',
      body: updates,
    });
    return res.data;
  },
};

