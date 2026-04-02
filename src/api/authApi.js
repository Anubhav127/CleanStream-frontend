import axiosInstance from './axiosInstance';

export const authApi = {
  register: (data) => axiosInstance.post('/auth/register', data),

  login: (data) => axiosInstance.post('/auth/login', data),

  refresh: () => axiosInstance.get('/auth/refresh'),

  logout: ({ logoutAll = false, sessionId = null } = {}) => {
    const params = new URLSearchParams();
    if (logoutAll) params.append('logoutAll', 'true');
    if (sessionId) params.append('sessionId', sessionId);
    return axiosInstance.delete(`/auth/logout?${params.toString()}`);
  },

  getCurrentUser: (fullInfo = false) =>
    axiosInstance.get(`/auth/me${fullInfo ? '?fullInfo=true' : ''}`),

  changePassword: (data) => axiosInstance.patch('/auth/change-password', data),

  getActiveSessions: () => axiosInstance.get('/auth/active-sessions'),

  resendEmailVerification: () => axiosInstance.post('/auth/resend-email-verification'),

  verifyEmail: (verificationToken) =>
    axiosInstance.patch(`/auth/verify-email/${verificationToken}`),

  forgotPassword: (email) =>
    axiosInstance.post('/auth/forgot-password', { email }),

  resetPassword: ({ resetToken, newPassword }) =>
    axiosInstance.patch('/auth/reset-password', { resetToken, newPassword }),
};
