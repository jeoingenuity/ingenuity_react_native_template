import { create, ApiResponse } from 'apisauce';
import { useAuthStore } from '../../stores/useAuthStore';

// Base URL for your API
const API_BASE_URL = 'https://jsonplaceholder.typicode.com'; // Using JSONPlaceholder for demo

// Create the API client
export const api = create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor to add auth token
api.addRequestTransform((request) => {
  const token = useAuthStore.getState().token;
  if (token) {
    request.headers = {
      ...request.headers,
      Authorization: `Bearer ${token}`,
    };
  }
});

// Response interceptor to handle common errors
api.addResponseTransform((response) => {
  // Log all API responses in development
  if (__DEV__) {
    console.log('API Response:', {
      status: response.status,
      url: response.config?.url,
      data: response.data,
    });
  }
  
  // Handle 401 unauthorized responses
  if (response.status === 401) {
    useAuthStore.getState().logout();
  }
});

// Generic API response handler with Zod validation
export const handleApiResponse = <T>(
  response: ApiResponse<any>,
  schema: any
): { data: T | null; error: string | null } => {
  if (!response.ok) {
    return {
      data: null,
      error: response.problem || 'An error occurred',
    };
  }

  try {
    const validatedData = schema.parse(response.data);
    return {
      data: validatedData,
      error: null,
    };
  } catch (error) {
    if (__DEV__) {
      console.error('Schema validation error:', error);
    }
    return {
      data: null,
      error: 'Invalid response format',
    };
  }
};

// API endpoints
export const apiEndpoints = {
  // Auth
  login: '/auth/login',
  logout: '/auth/logout',
  register: '/auth/register',
  
  // Users
  users: '/users',
  userById: (id: string) => `/users/${id}`,
  
  // Posts
  posts: '/posts',
  postById: (id: string) => `/posts/${id}`,
  postsByUser: (userId: string) => `/users/${userId}/posts`,
} as const;
