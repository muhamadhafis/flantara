import { Prisma } from '@prisma/client';
import { prisma } from '../config/database';
import { CreateProductInput, UpdateProductInput, ProductQueryInput } from '../validators/product.schema';
import { NotFoundError, ForbiddenError } from '../utils/errors';

export class ProductService {
  async create(userId: string, input: CreateProductInput) {
    const farmer = await prisma.farmer.findUnique({ where: { userId } });
    if (!farmer) throw new NotFoundError('Farmer profile not found');

    const category = await prisma.category.findUnique({ where: { id: input.categoryId } });
    if (!category) {
      throw new NotFoundError('Category not found');
    }

    return prisma.product.create({
      data: {
        farmerId: farmer.id,
        categoryId: input.categoryId,
        name: input.name,
        description: input.description,
        price: input.price,
        unit: input.unit,
        stock: input.stock,
        images: input.images || [],
        status: input.status as any,
        harvestDate: input.harvestDate ? new Date(input.harvestDate) : null,
        labTestLink: input.labTestLink || null,
      },
      include: {
        category: true,
        farmer: {
          include: {
            user: { select: { id: true, name: true, avatar: true } },
          },
        },
      },
    });
  }

  async findAll(query: ProductQueryInput) {
    const { category, group, status, search, farmerId, sortBy, sortOrder } = query;
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 20;

    const where: Prisma.ProductWhereInput = {};

    if (category) where.categoryId = category;
    if (group) where.category = { group: group as any };
    if (status) where.status = status as any;
    if (farmerId) where.farmerId = farmerId;
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { farmer: { farmName: { contains: search, mode: 'insensitive' } } },
      ];
    }

    const orderBy: Prisma.ProductOrderByWithRelationInput = {};
    if (sortBy === 'price') orderBy.price = sortOrder;
    else if (sortBy === 'name') orderBy.name = sortOrder;
    else orderBy.createdAt = sortOrder;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        include: {
          category: true,
          farmer: {
            include: {
              user: { select: { id: true, name: true, avatar: true } },
            },
          },
          _count: { select: { reviews: true, views: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    return { products, total };
  }

  async findById(id: string) {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        category: true,
        farmer: {
          include: {
            user: { select: { id: true, name: true, avatar: true } },
          },
        },
        reviews: {
          include: {
            buyer: { select: { id: true, name: true, avatar: true } },
          },
          orderBy: { createdAt: 'desc' },
        },
        _count: { select: { reviews: true, views: true } },
      },
    });

    if (product) return product;

    throw new NotFoundError('Product not found');
  }

  async update(id: string, userId: string, input: UpdateProductInput) {
    const farmer = await prisma.farmer.findUnique({ where: { userId } });
    if (!farmer) throw new NotFoundError('Farmer profile not found');

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundError('Product not found');
    if (product.farmerId !== farmer.id) throw new ForbiddenError('Not your product');

    return prisma.product.update({
      where: { id },
      data: {
        ...input,
        price: input.price !== undefined ? input.price : undefined,
        stock: input.stock !== undefined ? input.stock : undefined,
        harvestDate: input.harvestDate ? new Date(input.harvestDate) : undefined,
        labTestLink: input.labTestLink !== undefined ? input.labTestLink : undefined,
      },
      include: {
        category: true,
        farmer: {
          include: {
            user: { select: { id: true, name: true, avatar: true } },
          },
        },
      },
    });
  }

  async delete(id: string, userId: string) {
    const farmer = await prisma.farmer.findUnique({ where: { userId } });
    if (!farmer) throw new NotFoundError('Farmer profile not found');

    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) throw new NotFoundError('Product not found');
    if (product.farmerId !== farmer.id) throw new ForbiddenError('Not your product');

    await prisma.product.delete({ where: { id } });
  }

  async recordView(productId: string, userId?: string) {
    await prisma.productView.create({
      data: { productId, userId },
    });
  }

  async getTrends(period: 'week' | 'month', limit = 10) {
    const now = new Date();
    const startDate = new Date();
    if (period === 'week') {
      startDate.setDate(now.getDate() - 7);
    } else {
      startDate.setMonth(now.getMonth() - 1);
    }

    const products = await prisma.product.findMany({
      where: {
        views: {
          some: { viewedAt: { gte: startDate } },
        },
      },
      orderBy: {
        views: { _count: 'desc' },
      },
      take: limit,
      include: {
        category: true,
        farmer: {
          include: {
            user: { select: { id: true, name: true, avatar: true } },
          },
        },
        _count: { select: { reviews: true, views: true, transactions: true } },
      },
    });

    return products;
  }

  async getPreOrder(page = 1, limit = 20) {
    const now = new Date();
    const where: Prisma.ProductWhereInput = {
      status: 'PRE_ORDER',
      harvestDate: { gte: now },
    };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        orderBy: { harvestDate: 'asc' },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          category: true,
          farmer: {
            include: {
              user: { select: { id: true, name: true, avatar: true } },
            },
          },
          _count: { select: { reviews: true } },
        },
      }),
      prisma.product.count({ where }),
    ]);

    return { products, total };
  }

  async getRecommendations(userId: string, limit = 10) {
    const userTransactions = await prisma.transaction.findMany({
      where: { buyerId: userId },
      include: { product: { select: { categoryId: true } } },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });

    const categoryIds = [...new Set(userTransactions.map(t => t.product.categoryId))];

    const products = await prisma.product.findMany({
      where: {
        categoryId: categoryIds.length > 0 ? { in: categoryIds } : undefined,
        status: 'AVAILABLE',
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
      include: {
        category: true,
        farmer: {
          include: {
            user: { select: { id: true, name: true, avatar: true } },
          },
        },
        _count: { select: { reviews: true } },
      },
    });

    return products;
  }

  async getTrendingFarmers(limit = 10) {
    const farmers = await prisma.farmer.findMany({
      where: { isVerified: true },
      orderBy: [
        { rating: 'desc' },
        { products: { _count: 'desc' } },
      ],
      take: limit,
      include: {
        user: { select: { id: true, name: true, avatar: true } },
        _count: { select: { products: true } },
        products: {
          take: 4,
          orderBy: { createdAt: 'desc' },
          include: { category: true },
        },
      },
    });

    return farmers;
  }
}

export const productService = new ProductService();
