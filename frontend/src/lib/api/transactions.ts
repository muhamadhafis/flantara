import { apiClient } from './client';
import type { Transaction, ApiResponse } from '@/types';

export const transactionsApi = {
  async create(data: { productId: string; quantity: number }): Promise<ApiResponse<Transaction>> {
    return apiClient.post<Transaction>('/transactions', data);
  },

  // Backend route: GET /transactions (filters by JWT user automatically)
  async getAll(params?: { status?: string; page?: number; limit?: number }): Promise<ApiResponse<Transaction[]>> {
    return apiClient.get<Transaction[]>('/transactions', params as Record<string, string | number | boolean | undefined>);
  },

  async getById(id: string): Promise<ApiResponse<Transaction>> {
    return apiClient.get<Transaction>(`/transactions/${id}`);
  },

  // Backend route: PUT /transactions/:id/status (PETANI only)
  async updateStatus(id: string, status: string): Promise<ApiResponse<Transaction>> {
    return apiClient.put<Transaction>(`/transactions/${id}/status`, { status });
  },
};
