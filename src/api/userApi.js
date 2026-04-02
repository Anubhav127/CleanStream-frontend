import axiosInstance from './axiosInstance';

export const userApi = {
  getUser: (userId) => axiosInstance.get(`/users/${userId}`),

  updateUser: (userId, data) => axiosInstance.patch(`/users/${userId}`, data),
};
