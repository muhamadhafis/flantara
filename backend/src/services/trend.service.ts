import { prisma } from '../config/database';

export class TrendService {
  async getWeeklyTopProducts(limit = 10) {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const products = await prisma.product.findMany({
      where: {
        views: { some: { viewedAt: { gte: sevenDaysAgo } } },
      },
      orderBy: { views: { _count: 'desc' } },
      take: limit,
      include: {
        category: true,
        farmer: {
          include: {
            user: { select: { id: true, name: true, avatar: true } },
          },
        },
        _count: { select: { views: true, transactions: true } },
      },
    });

    return products;
  }

  async getMonthlyTopProducts(limit = 10) {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const products = await prisma.product.findMany({
      where: {
        views: { some: { viewedAt: { gte: thirtyDaysAgo } } },
      },
      orderBy: { views: { _count: 'desc' } },
      take: limit,
      include: {
        category: true,
        farmer: {
          include: {
            user: { select: { id: true, name: true, avatar: true } },
          },
        },
        _count: { select: { views: true, transactions: true } },
      },
    });

    return products;
  }
}

export const trendService = new TrendService();
