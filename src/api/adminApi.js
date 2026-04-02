import axiosInstance from './axiosInstance';

export const adminApi = {
  getAllUsers: () =>
    axiosInstance.get('/admin/get-all-users'),

  updateUserRole: (userId, role) =>
    axiosInstance.patch('/admin/update-role', { userId, role }),

  deleteUser: (userId) =>
    axiosInstance.delete(`/admin/delete-user/${userId}`),
};
