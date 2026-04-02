import axiosInstance from './axiosInstance';

export const moderationApi = {
  getFlaggedPosts: () =>
    axiosInstance.get('/moderator/flagged-posts'),

  resolveFlag: (postId, action) =>
    axiosInstance.patch(`/moderator/flagged-posts/${postId}/${action}`),

  getStats: () =>
    axiosInstance.get('/moderator/stats'),

  getAuditLogs: () =>
    axiosInstance.get('/moderator/audit-logs'),
};
