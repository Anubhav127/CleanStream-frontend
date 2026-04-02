import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { moderationApi } from '../api/moderationApi';
import toast from 'react-hot-toast';

export function useFlaggedPosts() {
  return useQuery({
    queryKey: ['moderation', 'flagged'],
    queryFn: async () => {
      const { data } = await moderationApi.getFlaggedPosts();
      return data.data; // { summary, posts }
    },
  });
}

export function useModerationStats() {
  return useQuery({
    queryKey: ['moderation', 'stats'],
    queryFn: async () => {
      const { data } = await moderationApi.getStats();
      return data.data.summary;
    },
  });
}

export function useAuditLogs() {
  return useQuery({
    queryKey: ['moderation', 'audit-logs'],
    queryFn: async () => {
      const { data } = await moderationApi.getAuditLogs();
      return data.data;
    },
  });
}

export function useReviewPost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ postId, action }) => {
      const { data } = await moderationApi.resolveFlag(postId, action);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['moderation'] });
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      toast.success('Post reviewed successfully');
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to review post');
    },
  });
}
