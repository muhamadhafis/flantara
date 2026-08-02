import { apiClient } from './client';
import type { ApiResponse, Product, Farmer } from '@/types';

export const searchApi = {
  async search(query: string, type: 'all' | 'products' | 'farmers' = 'all', page = 1, limit = 20): Promise<ApiResponse<{ products?: Product[]; farmers?: Farmer[]; query: string }>> {
    return apiClient.get<{ products?: Product[]; farmers?: Farmer[]; query: string }>('/search', {
      q: query,
      type,
      page,
      limit,
    });
  },
};
