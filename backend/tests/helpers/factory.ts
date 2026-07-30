import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../../src/config/database';
import { env } from '../../src/config/env';
import { Role, Group, ProductStatus } from '@prisma/client';

const password = bcrypt.hashSync('password123', 12);

export async function createUser(overrides: Partial<{
  email: string;
  name: string;
  role: Role;
  phone: string;
}> = {}) {
  const email = overrides.email || `user_${Date.now()}_${Math.random().toString(36).slice(2, 8)}@test.com`;
  return prisma.user.create({
    data: {
      email,
      password,
      name: overrides.name || 'Test User',
      role: overrides.role || Role.PEMBELI,
      phone: overrides.phone || '081234567890',
    },
  });
}

export async function createPetani(overrides: Partial<{
  email: string;
  name: string;
  farmName: string;
  location: string;
  isVerified: boolean;
}> = {}) {
  const email = overrides.email || `petani_${Date.now()}_${Math.random().toString(36).slice(2, 8)}@test.com`;
  const user = await prisma.user.create({
    data: {
      email,
      password,
      name: overrides.name || 'Test Petani',
      role: Role.PETANI,
      phone: '081234567891',
      farmer: {
        create: {
          farmName: overrides.farmName || 'Test Farm',
          location: overrides.location || 'Test Location',
          bio: 'Test bio',
          isVerified: overrides.isVerified ?? true,
          licenseInfo: 'TEST-LICENSE-001',
        },
      },
    },
    include: { farmer: true },
  });
  return user;
}

export async function createCategory(overrides: Partial<{
  name: string;
  slug: string;
  group: Group;
}> = {}) {
  const slug = overrides.slug || `cat_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  return prisma.category.create({
    data: {
      name: overrides.name || 'Test Category',
      slug,
      group: overrides.group || Group.SPICY_GALA,
      icon: '🔵',
    },
  });
}

export async function createProduct(
  farmerId: string,
  categoryId: string,
  overrides: Partial<{
    name: string;
    price: number;
    unit: string;
    stock: number;
    status: ProductStatus;
  }> = {}
) {
  return prisma.product.create({
    data: {
      farmerId,
      categoryId,
      name: overrides.name || 'Test Product',
      description: 'Test description',
      price: overrides.price || 10000,
      unit: overrides.unit || 'kg',
      stock: overrides.stock ?? 100,
      images: [],
      status: overrides.status || ProductStatus.AVAILABLE,
    },
    include: { category: true, farmer: true },
  });
}

export function generateToken(userId: string, role: string): string {
  return jwt.sign({ userId, role }, env.JWT_SECRET, { expiresIn: '1h' });
}

export async function cleanDatabase() {
  await prisma.productView.deleteMany();
  await prisma.review.deleteMany();
  await prisma.transaction.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.farmer.deleteMany();
  await prisma.user.deleteMany();
}
