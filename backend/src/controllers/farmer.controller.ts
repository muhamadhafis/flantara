import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/database';
import { AuthRequest } from '../types';
import { sendSuccess, sendPaginated } from '../utils/apiResponse';
import { NotFoundError } from '../utils/errors';

export class FarmerController {
  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const search = req.query.search as string;

      const where = search
        ? {
            OR: [
              { farmName: { contains: search, mode: 'insensitive' as const } },
              { location: { contains: search, mode: 'insensitive' as const } },
              { user: { name: { contains: search, mode: 'insensitive' as const } } },
            ],
          }
        : {};

      const [farmers, total] = await Promise.all([
        prisma.farmer.findMany({
          where,
          skip: (page - 1) * limit,
          take: limit,
          include: {
            user: { select: { id: true, name: true, avatar: true } },
            _count: { select: { products: true } },
          },
          orderBy: { isVerified: 'desc' },
        }),
        prisma.farmer.count({ where }),
      ]);

      sendPaginated(res, farmers, total, page, limit);
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const farmer = await prisma.farmer.findUnique({
        where: { id: req.params.id },
        include: {
          user: { select: { id: true, name: true, avatar: true, email: true, phone: true } },
          products: {
            include: { category: true, _count: { select: { reviews: true } } },
            orderBy: { createdAt: 'desc' },
          },
          _count: { select: { products: true } },
        },
      });

      if (!farmer) throw new NotFoundError('Farmer not found');
      sendSuccess(res, farmer);
    } catch (err) {
      next(err);
    }
  }

  async updateProfile(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { farmName, location, bio, licenseInfo } = req.body;

      const farmer = await prisma.farmer.update({
        where: { userId: req.user!.userId },
        data: { farmName, location, bio, licenseInfo },
        include: {
          user: { select: { id: true, name: true, avatar: true } },
        },
      });

      sendSuccess(res, farmer, 'Farmer profile updated');
    } catch (err) {
      next(err);
    }
  }
}

export const farmerController = new FarmerController();
