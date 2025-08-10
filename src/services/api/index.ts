import { api, handleApiResponse } from './client';
import {
  UserSchema,
  UserListSchema,
  PostSchema,
  PostListSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  type User,
  type Post,
  type LoginRequest,
  type LoginResponse,
} from './schemas';

// User API functions
export const userApi = {
  getUsers: async () => {
    const response = await api.get('/users');
    return handleApiResponse<User[]>(response, UserListSchema);
  },

  getUserById: async (id: string) => {
    const response = await api.get(`/users/${id}`);
    return handleApiResponse<User>(response, UserSchema);
  },

  getCurrentUser: async () => {
    const response = await api.get('/users/me');
    return handleApiResponse<User>(response, UserSchema);
  },
};

// Post API functions
export const postApi = {
  getPosts: async (page = 1, limit = 10) => {
    const response = await api.get('/posts', { 
      _page: page, 
      _limit: limit 
    });
    return handleApiResponse<Post[]>(response, PostListSchema);
  },

  getPostById: async (id: string) => {
    const response = await api.get(`/posts/${id}`);
    return handleApiResponse<Post>(response, PostSchema);
  },

  getPostsByUser: async (userId: string) => {
    const response = await api.get('/posts', { userId });
    return handleApiResponse<Post[]>(response, PostListSchema);
  },

  createPost: async (data: { title: string; body: string; userId: string }) => {
    const response = await api.post('/posts', data);
    return handleApiResponse<Post>(response, PostSchema);
  },

  updatePost: async (id: string, data: { title?: string; body?: string }) => {
    const response = await api.put(`/posts/${id}`, data);
    return handleApiResponse<Post>(response, PostSchema);
  },

  deletePost: async (id: string) => {
    const response = await api.delete(`/posts/${id}`);
    return { success: response.ok, error: response.ok ? null : response.problem || 'Failed to delete' };
  },
};

// Auth API functions
export const authApi = {
  login: async (credentials: LoginRequest) => {
    // Validate input
    try {
      LoginRequestSchema.parse(credentials);
    } catch (error) {
      return { data: null, error: 'Invalid credentials format' };
    }

    // Simulate login API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock successful response
    const mockResponse = {
      success: true,
      data: {
        user: {
          id: '1',
          email: credentials.email,
          name: 'John Doe',
          avatar: 'https://via.placeholder.com/100',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        token: 'mock-jwt-token-12345',
      },
    };

    return handleApiResponse<LoginResponse['data']>(
      { ok: true, data: mockResponse } as any,
      LoginResponseSchema.shape.data
    );
  },

  register: async (data: { email: string; password: string; name: string }) => {
    const response = await api.post('/auth/register', data);
    return handleApiResponse<LoginResponse['data']>(response, LoginResponseSchema.shape.data);
  },

  logout: async () => {
    const response = await api.post('/auth/logout');
    return { success: response.ok, error: response.ok ? null : response.problem || 'Failed to logout' };
  },

  refreshToken: async () => {
    const response = await api.post('/auth/refresh');
    return handleApiResponse<{ token: string }>(response, LoginResponseSchema.shape.data.pick({ token: true }));
  },
};
