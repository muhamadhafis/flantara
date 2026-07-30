import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { productService } from '../services/product.service';
import { sendSuccess, sendPaginated } from '../utils/apiResponse';

export class ProductController {
  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const product = await productService.create(req.user!.userId, req.body);
      sendSuccess(res, product, 'Product created', 201);
    } catch (err) {
      next(err);
    }
  }

  async getAll(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const result = await productService.findAll(req.query as any);
      sendPaginated(res, result.products, result.total, Number(req.query.page) || 1, Number(req.query.limit) || 20);
    } catch (err) {
      next(err);
    }
  }

  async getById(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const product = await productService.findById(req.params.id);

      await productService.recordView(req.params.id, req.user?.userId);

      sendSuccess(res, product);
    } catch (err) {
      next(err);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const product = await productService.update(req.params.id, req.user!.userId, req.body);
      sendSuccess(res, product, 'Product updated');
    } catch (err) {
      next(err);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await productService.delete(req.params.id, req.user!.userId);
      sendSuccess(res, null, 'Product deleted');
    } catch (err) {
      next(err);
    }
  }

  async getTrends(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const period = (req.query.period as 'week' | 'month') || 'week';
      const products = await productService.getTrends(period);
      sendSuccess(res, products, `Top products this ${period}`);
    } catch (err) {
      next(err);
    }
  }

  async getPreOrder(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const result = await productService.getPreOrder(page, limit);
      sendPaginated(res, result.products, result.total, page, limit, 'Pre-order products');
    } catch (err) {
      next(err);
    }
  }

  async getRecommendations(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const products = await productService.getRecommendations(req.user!.userId, limit);
      sendSuccess(res, products, 'AI recommendations');
    } catch (err) {
      next(err);
    }
  }

  async getTrendingFarmers(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const farmers = await productService.getTrendingFarmers(limit);
      sendSuccess(res, farmers, 'Trending farmers');
    } catch (err) {
      next(err);
    }
  }
}

export const productController = new ProductController();
