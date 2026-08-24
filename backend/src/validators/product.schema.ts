import { z } from 'zod';

export const createProductSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().optional(),
  price: z.coerce.number().positive('Price must be positive'),
  unit: z.string().min(1, 'Unit is required'),
  stock: z.coerce.number().int().nonnegative('Stock cannot be negative'),
  categoryId: z.string().uuid('Invalid category ID'),
  images: z.array(z.string().url()).optional().default([]),
  status: z.enum(['AVAILABLE', 'PRE_ORDER', 'SOLD_OUT']).optional().default('AVAILABLE'),
  harvestDate: z.string().datetime().optional(),
  labTestLink: z.string().optional().nullable(),
});

export const updateProductSchema = createProductSchema.partial();

export const productQuerySchema = z.object({
  category: z.string().optional(),
  group: z.enum(['SPICY_GALA', 'DESSERT_PARTY', 'BERRY_PICNIC', 'SPICE_RUMBLING']).optional(),
  status: z.enum(['AVAILABLE', 'PRE_ORDER', 'SOLD_OUT']).optional(),
  search: z.string().optional(),
  page: z.coerce.number().int().positive().optional().default(1),
  limit: z.coerce.number().int().positive().max(100).optional().default(20),
  farmerId: z.string().uuid().optional(),
  sortBy: z.enum(['price', 'createdAt', 'name', 'rating']).optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;
export type ProductQueryInput = z.infer<typeof productQuerySchema>;
