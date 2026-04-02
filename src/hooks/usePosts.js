import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { postsApi } from '../api/postsApi';
import toast from 'react-hot-toast';

export function useUserPosts(userId) {
  return useQuery({
    queryKey: ['posts', 'user', userId],
    queryFn: async () => {
      const { data } = await postsApi.getUserPosts(userId);
      return data.data;
    },
    enabled: !!userId,
  });
}

export function usePost(postId) {
  return useQuery({
    queryKey: ['posts', postId],
    queryFn: async () => {
      const { data } = await postsApi.getPost(postId);
      return data.data;
    },
    enabled: !!postId,
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ text, media }) => {
      const formData = new FormData();
      if (text) formData.append('text', text);
      if (media) formData.append('media', media);

      const { data } = await postsApi.createPost(formData);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Post created! It will be reviewed shortly.');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create post');
    },
  });
}

export function useDeletePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId) => {
      const { data } = await postsApi.deletePost(postId);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      toast.success('Post deleted');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to delete post');
    },
  });
}
