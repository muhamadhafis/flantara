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
      // Tokenize the search query for better matching (pseudo-AI/NLP)
      // Remove punctuation and split by spaces
      const tokens = searchQuery
        .replace(/[^\w\s]/gi, '')
        .split(/\s+/)
        .filter((word) => word.length > 2); // Ignore very short words like "of", "a"

      // If no valid tokens, fallback to the original string
      const searchTerms = tokens.length > 0 ? tokens : [searchQuery];

      let products: any[] = [];
      let farmers: any[] = [];

      if (type === 'all' || type === 'products') {
        products = await prisma.product.findMany({
          where: {
            OR: searchTerms.flatMap((term) => [
              { name: { contains: term, mode: 'insensitive' } },
              { description: { contains: term, mode: 'insensitive' } },
              { category: { name: { contains: term, mode: 'insensitive' } } }
            ]),
          },
          take: type === 'all' ? 10 : limit,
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

        // Simple scoring based on how many terms match
        if (tokens.length > 1 && products.length > 0) {
          products.sort((a, b) => {
            const aText = `${a.name} ${a.description} ${a.category?.name}`.toLowerCase();
            const bText = `${b.name} ${b.description} ${b.category?.name}`.toLowerCase();
            const aScore = tokens.filter(t => aText.includes(t.toLowerCase())).length;
            const bScore = tokens.filter(t => bText.includes(t.toLowerCase())).length;
            return bScore - aScore;
          });
        }
      }

      if (type === 'all' || type === 'farmers') {
        farmers = await prisma.farmer.findMany({
          where: {
            OR: searchTerms.flatMap((term) => [
              { farmName: { contains: term, mode: 'insensitive' } },
              { location: { contains: term, mode: 'insensitive' } },
              { bio: { contains: term, mode: 'insensitive' } },
              { user: { name: { contains: term, mode: 'insensitive' } } },
            ]),
          },
          take: type === 'all' ? 10 : limit,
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
