import axiosInstance from './axiosInstance';

export const postsApi = {
  createPost: (formData) =>
    axiosInstance.post('/posts/create-post', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),

  getPost: (postId) => axiosInstance.get(`/posts/${postId}`),

  getUserPosts: (userId, page = 1) =>
    axiosInstance.get(`/posts/users/${userId}`, { params: { page } }),

  deletePost: (postId) => axiosInstance.delete(`/posts/${postId}`),
};
