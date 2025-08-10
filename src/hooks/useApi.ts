import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userApi, postApi, authApi } from '../services/api';
import { useAuthStore } from '../stores/useAuthStore';

// Query keys
export const queryKeys = {
  users: ['users'] as const,
  user: (id: string) => ['users', id] as const,
  currentUser: ['users', 'current'] as const,
  posts: ['posts'] as const,
  post: (id: string) => ['posts', id] as const,
  postsByUser: (userId: string) => ['posts', 'user', userId] as const,
};

// User hooks
export const useUsers = () => {
  return useQuery({
    queryKey: queryKeys.users,
    queryFn: async () => {
      const result = await userApi.getUsers();
      if (result.error) throw new Error(result.error);
      return result.data;
    },
  });
};

export const useUser = (id: string) => {
  return useQuery({
    queryKey: queryKeys.user(id),
    queryFn: async () => {
      const result = await userApi.getUserById(id);
      if (result.error) throw new Error(result.error);
      return result.data;
    },
    enabled: !!id,
  });
};

export const useCurrentUser = () => {
  const { isAuthenticated } = useAuthStore();
  
  return useQuery({
    queryKey: queryKeys.currentUser,
    queryFn: async () => {
      const result = await userApi.getCurrentUser();
      if (result.error) throw new Error(result.error);
      return result.data;
    },
    enabled: isAuthenticated,
  });
};

// Post hooks
export const usePosts = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: [...queryKeys.posts, page, limit],
    queryFn: async () => {
      const result = await postApi.getPosts(page, limit);
      if (result.error) throw new Error(result.error);
      return result.data;
    },
  });
};

export const usePost = (id: string) => {
  return useQuery({
    queryKey: queryKeys.post(id),
    queryFn: async () => {
      const result = await postApi.getPostById(id);
      if (result.error) throw new Error(result.error);
      return result.data;
    },
    enabled: !!id,
  });
};

export const usePostsByUser = (userId: string) => {
  return useQuery({
    queryKey: queryKeys.postsByUser(userId),
    queryFn: async () => {
      const result = await postApi.getPostsByUser(userId);
      if (result.error) throw new Error(result.error);
      return result.data;
    },
    enabled: !!userId,
  });
};

// Mutation hooks
export const useCreatePost = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: { title: string; body: string; userId: string }) => {
      const result = await postApi.createPost(data);
      if (result.error) throw new Error(result.error);
      return result.data;
    },
    onSuccess: () => {
      // Invalidate and refetch posts
      queryClient.invalidateQueries({ queryKey: queryKeys.posts });
    },
  });
};

export const useUpdatePost = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: { title?: string; body?: string } }) => {
      const result = await postApi.updatePost(id, data);
      if (result.error) throw new Error(result.error);
      return result.data;
    },
    onSuccess: (data) => {
      if (data) {
        // Update the specific post in cache
        queryClient.setQueryData(queryKeys.post(data.id), data);
        // Invalidate posts list
        queryClient.invalidateQueries({ queryKey: queryKeys.posts });
      }
    },
  });
};

export const useDeletePost = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      const result = await postApi.deletePost(id);
      if (result.error) throw new Error(result.error);
      return result.success;
    },
    onSuccess: () => {
      // Invalidate and refetch posts
      queryClient.invalidateQueries({ queryKey: queryKeys.posts });
    },
  });
};

// Auth hooks
export const useLogin = () => {
  const { setUser, setToken } = useAuthStore();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (credentials: { email: string; password: string }) => {
      const result = await authApi.login(credentials);
      if (result.error) throw new Error(result.error);
      return result.data;
    },
    onSuccess: (data) => {
      if (data) {
        setUser(data.user);
        setToken(data.token);
        // Invalidate all queries on login
        queryClient.invalidateQueries();
      }
    },
  });
};

export const useLogout = () => {
  const { logout } = useAuthStore();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async () => {
      const result = await authApi.logout();
      if (result.error) throw new Error(result.error);
      return result.success;
    },
    onSuccess: () => {
      logout();
      // Clear all queries on logout
      queryClient.clear();
    },
  });
};
