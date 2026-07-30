import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/database';
import { sendSuccess } from '../utils/apiResponse';

export class SearchController {
  async search(req: Request, res: Response, next: NextFunction) {
    try {
      const q = req.query.q as string;
      const type = (req.query.type as string) || 'all';
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;

      if (!q || q.trim().length === 0) {
        sendSuccess(res, { products: [], farmers: [] });
        return;
      }

      const searchQuery = q.trim();

      let products: any[] = [];
      let farmers: any[] = [];

      if (type === 'all' || type === 'products') {
        products = await prisma.product.findMany({
          where: {
            OR: [
              { name: { contains: searchQuery, mode: 'insensitive' } },
              { description: { contains: searchQuery, mode: 'insensitive' } },
            ],
          },
          take: type === 'all' ? 5 : limit,
          skip: type === 'products' ? (page - 1) * limit : 0,
          include: {
            category: true,
            farmer: {
              include: { user: { select: { id: true, name: true, avatar: true } } },
            },
            _count: { select: { reviews: true } },
          },
          orderBy: { createdAt: 'desc' },
        });
      }

      if (type === 'all' || type === 'farmers') {
        farmers = await prisma.farmer.findMany({
          where: {
            OR: [
              { farmName: { contains: searchQuery, mode: 'insensitive' } },
              { location: { contains: searchQuery, mode: 'insensitive' } },
              { bio: { contains: searchQuery, mode: 'insensitive' } },
              { user: { name: { contains: searchQuery, mode: 'insensitive' } } },
            ],
          },
          take: type === 'all' ? 5 : limit,
          skip: type === 'farmers' ? (page - 1) * limit : 0,
          include: {
            user: { select: { id: true, name: true, avatar: true } },
            _count: { select: { products: true } },
          },
          orderBy: { isVerified: 'desc' },
        });
      }

      const result: any = { query: searchQuery };
      if (type === 'all') {
        result.products = products;
        result.farmers = farmers;
      } else if (type === 'products') {
        result.products = products;
      } else if (type === 'farmers') {
        result.farmers = farmers;
      }
      sendSuccess(res, result);
    } catch (err) {
      next(err);
    }
  }
}

export const searchController = new SearchController();
