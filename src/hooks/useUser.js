import { useQuery } from '@tanstack/react-query';
import { userApi } from '../api/userApi';

export function useUser(userId) {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: async () => {
      const { data } = await userApi.getUser(userId);
      return data.data;
    },
    enabled: !!userId,
  });
}
