import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { transactionService } from '../services/transaction.service';
import { sendSuccess, sendPaginated } from '../utils/apiResponse';

export class TransactionController {
  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const transaction = await transactionService.create(req.user!.userId, req.body);
      sendSuccess(res, transaction, 'Transaction created', 201);
    } catch (err) {
      next(err);
    }
  }

  async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const result = await transactionService.findByUser(req.user!.userId, req.user!.role, page, limit);
      sendPaginated(res, result.transactions, result.total, page, limit);
    } catch (err) {
      next(err);
    }
  }

  async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const transaction = await transactionService.findById(req.params.id, req.user!.userId, req.user!.role);
      sendSuccess(res, transaction);
    } catch (err) {
      next(err);
    }
  }

  async updateStatus(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const transaction = await transactionService.updateStatus(
        req.params.id,
        req.user!.userId,
        req.user!.role,
        req.body.status
      );
      sendSuccess(res, transaction, 'Transaction status updated');
    } catch (err) {
      next(err);
    }
  }
}

export const transactionController = new TransactionController();
