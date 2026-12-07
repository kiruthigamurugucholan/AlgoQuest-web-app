import { apiRequest } from './api';

export const dashboardService = {
  async getDashboard() {
    const res = await apiRequest('dashboard', { method: 'GET' });
    return res.data;
  },
};

