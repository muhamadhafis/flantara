import { apiClient } from './client';
import type { Product, Category, Farmer, ApiResponse } from '@/types';

export interface ProductsQuery {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  group?: string;
  status?: string;
  farmerId?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export const productsApi = {
  async getAll(query?: ProductsQuery): Promise<ApiResponse<Product[]>> {
    return apiClient.get<Product[]>('/products', query as Record<string, string | number | boolean | undefined>);
  },

  async getById(id: string): Promise<ApiResponse<Product>> {
    return apiClient.get<Product>(`/products/${id}`);
  },

  // Backend route: GET /products/trends
  async getTrends(period: 'week' | 'month' = 'week'): Promise<ApiResponse<Product[]>> {
    return apiClient.get<Product[]>('/products/trends', { period });
  },

  async getPreOrder(page = 1, limit = 20): Promise<ApiResponse<Product[]>> {
    return apiClient.get<Product[]>('/products/pre-order', { page, limit });
  },

  // Requires auth token
  async getRecommendations(limit = 10): Promise<ApiResponse<Product[]>> {
    return apiClient.get<Product[]>('/products/recommendations', { limit });
  },

  async getTrendingFarmers(limit = 10): Promise<ApiResponse<Farmer[]>> {
    return apiClient.get<Farmer[]>('/products/trending-farmers', { limit });
  },

  async create(data: Partial<Product>): Promise<ApiResponse<Product>> {
    return apiClient.post<Product>('/products', data);
  },

  async update(id: string, data: Partial<Product>): Promise<ApiResponse<Product>> {
    return apiClient.put<Product>(`/products/${id}`, data);
  },

  async delete(id: string): Promise<ApiResponse<null>> {
    return apiClient.delete<null>(`/products/${id}`);
  },
};

export const categoriesApi = {
  async getAll(): Promise<ApiResponse<Category[]>> {
    return apiClient.get<Category[]>('/categories');
  },

  async getGroups(): Promise<ApiResponse<unknown>> {
    return apiClient.get<unknown>('/categories/groups');
  },
};
