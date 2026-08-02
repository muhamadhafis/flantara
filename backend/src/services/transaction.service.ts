import { prisma } from '../config/database';
import { CreateTransactionInput } from '../validators/transaction.schema';
import { NotFoundError, ValidationError, ForbiddenError } from '../utils/errors';

export class TransactionService {
  async create(buyerId: string, input: CreateTransactionInput) {
    const product = await prisma.product.findUnique({ where: { id: input.productId } });
    if (!product) throw new NotFoundError('Product not found');
    if (product.status === 'SOLD_OUT') throw new ValidationError('Product is sold out');
    if (product.stock < input.quantity) throw new ValidationError('Insufficient stock');

    const totalPrice = Number(product.price) * input.quantity;

    const transaction = await prisma.$transaction(async (tx) => {
      await tx.product.update({
        where: { id: input.productId },
        data: { stock: { decrement: input.quantity } },
      });

      return tx.transaction.create({
        data: {
          buyerId,
          productId: input.productId,
          quantity: input.quantity,
          totalPrice,
        },
        include: {
          product: {
            include: {
              category: true,
              farmer: {
                include: { user: { select: { id: true, name: true } } },
              },
            },
          },
          buyer: { select: { id: true, name: true } },
        },
      });
    });

    return transaction;
  }

  async findByUser(userId: string, role: string, page = 1, limit = 20) {
    let where: any;

    if (role === 'PETANI') {
      const farmer = await prisma.farmer.findUnique({ where: { userId } });
      where = { product: { farmerId: farmer?.id || '' } };
    } else {
      where = { buyerId: userId };
    }

    const [transactions, total] = await Promise.all([
      prisma.transaction.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
        include: {
          product: {
            include: {
              category: true,
              farmer: {
                include: { user: { select: { id: true, name: true } } },
              },
            },
          },
          buyer: { select: { id: true, name: true, avatar: true } },
          review: true,
        },
      }),
      prisma.transaction.count({ where }),
    ]);

    return { transactions, total };
  }

  async findById(id: string, userId: string, role: string) {
    const transaction = await prisma.transaction.findUnique({
      where: { id },
      include: {
        product: {
          include: {
            category: true,
            farmer: {
              include: { user: { select: { id: true, name: true, avatar: true } } },
            },
          },
        },
        buyer: { select: { id: true, name: true, avatar: true } },
        review: true,
      },
    });

    if (!transaction) throw new NotFoundError('Transaction not found');

    if (role !== 'ADMIN') {
      const isBuyer = transaction.buyerId === userId;
      const isFarmer = transaction.product.farmer.userId === userId;

      if (!isBuyer && !isFarmer) {
        throw new ForbiddenError('Not your transaction');
      }
    }

    return transaction;
  }

  async updateStatus(id: string, userId: string, role: string, status: string) {
    const transaction = await prisma.transaction.findUnique({
      where: { id },
      include: {
        product: {
          include: { farmer: { select: { userId: true } } },
        },
      },
    });

    if (!transaction) throw new NotFoundError('Transaction not found');

    const isFarmer = transaction.product.farmer.userId === userId;
    const isBuyer = transaction.buyerId === userId;

    if (role !== 'ADMIN') {
      if (!isFarmer && !isBuyer) {
        throw new ForbiddenError('Only involved parties can update status');
      }

      if (isBuyer && !isFarmer) {
        if (status === 'CANCELLED' && transaction.status !== 'PENDING') {
          throw new ForbiddenError('Buyer can only cancel PENDING orders');
        }
        if (status === 'COMPLETED' && transaction.status !== 'SHIPPED') {
          throw new ForbiddenError('Buyer can only complete SHIPPED orders');
        }
        if (status !== 'CANCELLED' && status !== 'COMPLETED') {
          throw new ForbiddenError('Buyer can only set status to CANCELLED or COMPLETED');
        }
      }
    }

    return prisma.transaction.update({
      where: { id },
      data: { status: status as any },
      include: {
        product: {
          include: {
            category: true,
            farmer: { include: { user: { select: { id: true, name: true } } } },
          },
        },
      },
    });
  }
}

export const transactionService = new TransactionService();
