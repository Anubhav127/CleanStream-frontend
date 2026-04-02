import { useQuery } from '@tanstack/react-query';
import { feedApi } from '../api/feedApi';

export function useFeed(page = 1) {
  return useQuery({
    queryKey: ['feed', page],
    queryFn: async () => {
      const { data } = await feedApi.getFeed(page);
      return data.data;
    },
  });
}
