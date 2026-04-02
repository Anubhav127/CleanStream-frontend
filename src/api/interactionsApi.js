import axiosInstance from './axiosInstance';

export const interactionsApi = {
  toggleLike: (postId) =>
    axiosInstance.post(`/interactions/toggle-like/${postId}`),

  getLikesCount: (postId) =>
    axiosInstance.get(`/interactions/likes/${postId}`),

  hasUserLiked: (postId) =>
    axiosInstance.get(`/interactions/liked/${postId}`),
};
