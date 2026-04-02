import axiosInstance from './axiosInstance';

export const feedApi = {
  getFeed: (page = 1) => axiosInstance.get('/feed', { params: { page } }),
};
