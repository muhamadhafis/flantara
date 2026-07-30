import { Response, NextFunction } from 'express';
import { prisma } from '../config/database';
import { AuthRequest } from '../types';
import { sendSuccess } from '../utils/apiResponse';
import { NotFoundError } from '../utils/errors';

export class UserController {
  async getProfile(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: req.user!.userId },
        include: {
          farmer: {
            include: {
              _count: { select: { products: true } },
            },
          },
        },
      });

      if (!user) throw new NotFoundError('User not found');

      const { password, ...userData } = user;
      sendSuccess(res, userData);
    } catch (err) {
      next(err);
    }
  }

  async updateProfile(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { name, phone, avatar } = req.body;
      const user = await prisma.user.update({
        where: { id: req.user!.userId },
        data: { name, phone, avatar },
        include: { farmer: true },
      });

      const { password, ...userData } = user;
      sendSuccess(res, userData, 'Profile updated');
    } catch (err) {
      next(err);
    }
  }
}

export const userController = new UserController();
