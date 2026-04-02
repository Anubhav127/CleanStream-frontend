import { useMutation, useQueryClient } from '@tanstack/react-query';
import { interactionsApi } from '../api/interactionsApi';

export function useToggleLike() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (postId) => {
      const { data } = await interactionsApi.toggleLike(postId);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}
