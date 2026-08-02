import { apiClient } from './client';
import type { Farmer, User, ApiResponse } from '@/types';

export const farmersApi = {
  async getAll(params?: { search?: string; location?: string; page?: number; limit?: number }): Promise<ApiResponse<Farmer[]>> {
    return apiClient.get<Farmer[]>('/farmers', params as Record<string, string | number | boolean | undefined>);
  },

  async getById(id: string): Promise<ApiResponse<Farmer>> {
    return apiClient.get<Farmer>(`/farmers/${id}`);
  },

  // Backend route: PUT /farmers/profile (requires auth + PETANI role)
  async updateProfile(data: Partial<Farmer>): Promise<ApiResponse<Farmer>> {
    return apiClient.put<Farmer>('/farmers/profile', data);
  },
};

export const usersApi = {
  // Backend route: GET /users/me (requires auth)
  async getMe(): Promise<ApiResponse<User>> {
    return apiClient.get<User>('/users/me');
  },

  // Backend route: PUT /users/me (requires auth)
  async updateMe(data: Partial<User>): Promise<ApiResponse<User>> {
    return apiClient.put<User>('/users/me', data);
  },
};
