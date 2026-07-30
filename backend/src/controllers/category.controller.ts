import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/database';
import { sendSuccess } from '../utils/apiResponse';

export class CategoryController {
  async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const categories = await prisma.category.findMany({
        include: { _count: { select: { products: true } } },
        orderBy: { name: 'asc' },
      });
      sendSuccess(res, categories);
    } catch (err) {
      next(err);
    }
  }

  async getGroups(_req: Request, res: Response, next: NextFunction) {
    try {
      const groups = await prisma.category.groupBy({
        by: ['group'],
        _count: { id: true },
      });

      const groupData = await Promise.all(
        groups.map(async (g) => {
          const categories = await prisma.category.findMany({
            where: { group: g.group },
            include: { _count: { select: { products: true } } },
          });
          return {
            group: g.group,
            totalCategories: g._count.id,
            categories,
          };
        })
      );

      sendSuccess(res, groupData);
    } catch (err) {
      next(err);
    }
  }

  async getProductsByCategory(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;

      const [products, total] = await Promise.all([
        prisma.product.findMany({
          where: { categoryId: req.params.id },
          skip: (page - 1) * limit,
          take: limit,
          include: {
            category: true,
            farmer: {
              include: { user: { select: { id: true, name: true, avatar: true } } },
            },
            _count: { select: { reviews: true } },
          },
          orderBy: { createdAt: 'desc' },
        }),
        prisma.product.count({ where: { categoryId: req.params.id } }),
      ]);

      sendSuccess(res, { products, total, page, limit, totalPages: Math.ceil(total / limit) });
    } catch (err) {
      next(err);
    }
  }
}

export const categoryController = new CategoryController();
