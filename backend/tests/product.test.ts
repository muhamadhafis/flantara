import request from 'supertest';
import app from '../src/app';
import {
  cleanDatabase,
  createPetani,
  createCategory,
  createProduct,
  createUser,
  generateToken,
} from './helpers/factory';
import { prisma } from '../src/config/database';
import { Group, ProductStatus } from '@prisma/client';

let petaniToken: string;
let pembeliToken: string;
let petaniUser: any;
let pembeliUser: any;
let category: any;
let category2: any;

beforeAll(async () => {
  await cleanDatabase();

  petaniUser = await createPetani({ email: 'prodpetani@test.com', name: 'Petani Produk' });
  petaniToken = generateToken(petaniUser.id, 'PETANI');

  pembeliUser = await createUser({ email: 'prodpembeli@test.com', name: 'Pembeli Produk', role: 'PEMBELI' });
  pembeliToken = generateToken(pembeliUser.id, 'PEMBELI');

  category = await createCategory({ name: 'Cabai Rawit', slug: 'cabai-rawit', group: Group.SPICY_GALA });
  category2 = await createCategory({ name: 'Kopi', slug: 'kopi', group: Group.DESSERT_PARTY });
});

describe('GET /api/products', () => {
  beforeAll(async () => {
    await prisma.product.deleteMany();
    await createProduct(petaniUser.farmer!.id, category.id, { name: 'Produk A', price: 10000, stock: 50 });
    await createProduct(petaniUser.farmer!.id, category2.id, { name: 'Produk B', price: 50000, stock: 30 });
    await createProduct(petaniUser.farmer!.id, category.id, { name: 'Produk C', price: 25000, stock: 0, status: ProductStatus.SOLD_OUT });
  });

  it('should list all products', async () => {
    const res = await request(app).get('/api/products');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.length).toBeGreaterThanOrEqual(2);
    expect(res.body.meta).toBeDefined();
  });

  it('should filter products by category', async () => {
    const res = await request(app).get(`/api/products?category=${category.id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.every((p: any) => p.categoryId === category.id)).toBe(true);
  });

  it('should filter products by group', async () => {
    const res = await request(app).get('/api/products?group=SPICY_GALA');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThanOrEqual(1);
  });

  it('should filter products by status', async () => {
    const res = await request(app).get('/api/products?status=SOLD_OUT');
    expect(res.status).toBe(200);
    expect(res.body.data.every((p: any) => p.status === 'SOLD_OUT')).toBe(true);
  });

  it('should search products by name', async () => {
    const res = await request(app).get('/api/products?search=Produk A');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThanOrEqual(1);
    expect(res.body.data[0].name).toBe('Produk A');
  });

  it('should support pagination', async () => {
    const res = await request(app).get('/api/products?page=1&limit=1');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBe(1);
    expect(res.body.meta.totalPages).toBeGreaterThanOrEqual(3);
  });
});

describe('GET /api/products/:id', () => {
  let product: any;

  beforeAll(async () => {
    await prisma.product.deleteMany();
    product = await createProduct(petaniUser.farmer!.id, category.id, { name: 'Detail Product' });
  });

  it('should get product by ID', async () => {
    const res = await request(app).get(`/api/products/${product.id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(product.id);
    expect(res.body.data.farmer).toBeDefined();
    expect(res.body.data.category).toBeDefined();
    expect(res.body.data.reviews).toBeDefined();
  });

  it('should return 404 for non-existent product', async () => {
    const res = await request(app).get('/api/products/00000000-0000-0000-0000-000000000000');
    expect(res.status).toBe(404);
  });

  it('should return 404 for invalid UUID format', async () => {
    const res = await request(app).get('/api/products/invalid-id');
    expect(res.status).toBe(404);
  });
});

describe('POST /api/products', () => {
  beforeEach(async () => {
    await prisma.product.deleteMany();
  });

  it('should create product as PETANI', async () => {
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${petaniToken}`)
      .send({
        name: 'New Product',
        price: 15000,
        unit: 'kg',
        stock: 100,
        categoryId: category.id,
      });

    expect(res.status).toBe(201);
    expect(res.body.data.name).toBe('New Product');
    expect(res.body.data.farmerId).toBe(petaniUser.farmer!.id);
  });

  it('should reject product creation as PEMBELI', async () => {
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({
        name: 'Unauthorized Product',
        price: 15000,
        unit: 'kg',
        stock: 100,
        categoryId: category.id,
      });

    expect(res.status).toBe(403);
  });

  it('should reject without auth token', async () => {
    const res = await request(app)
      .post('/api/products')
      .send({
        name: 'No Auth Product',
        price: 15000,
        unit: 'kg',
        stock: 100,
        categoryId: category.id,
      });

    expect(res.status).toBe(401);
  });

  it('should reject missing required fields', async () => {
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${petaniToken}`)
      .send({ name: 'Incomplete' });

    expect(res.status).toBe(400);
  });

  it('should reject negative price', async () => {
    const res = await request(app)
      .post('/api/products')
      .set('Authorization', `Bearer ${petaniToken}`)
      .send({
        name: 'Negative Price',
        price: -1000,
        unit: 'kg',
        stock: 10,
        categoryId: category.id,
      });

    expect(res.status).toBe(400);
  });
});

describe('PUT /api/products/:id', () => {
  let product: any;
  let otherPetani: any;
  let otherToken: string;

  beforeAll(async () => {
    await prisma.product.deleteMany();
    product = await createProduct(petaniUser.farmer!.id, category.id, { name: 'Original Name' });

    otherPetani = await createPetani({ email: 'otherpetani@test.com', name: 'Other Petani' });
    otherToken = generateToken(otherPetani.id, 'PETANI');
  });

  it('should update own product', async () => {
    const res = await request(app)
      .put(`/api/products/${product.id}`)
      .set('Authorization', `Bearer ${petaniToken}`)
      .send({ name: 'Updated Name', price: 20000 });

    expect(res.status).toBe(200);
    expect(res.body.data.name).toBe('Updated Name');
    expect(Number(res.body.data.price)).toBe(20000);
  });

  it('should reject update by non-owner petani', async () => {
    const res = await request(app)
      .put(`/api/products/${product.id}`)
      .set('Authorization', `Bearer ${otherToken}`)
      .send({ name: 'Hacked Name' });

    expect(res.status).toBe(403);
  });

  it('should reject update by pembeli', async () => {
    const res = await request(app)
      .put(`/api/products/${product.id}`)
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({ name: 'Not Allowed' });

    expect(res.status).toBe(403);
  });
});

describe('DELETE /api/products/:id', () => {
  let product: any;

  beforeEach(async () => {
    await prisma.product.deleteMany();
    product = await createProduct(petaniUser.farmer!.id, category.id, { name: 'To Delete' });
  });

  it('should delete own product', async () => {
    const res = await request(app)
      .delete(`/api/products/${product.id}`)
      .set('Authorization', `Bearer ${petaniToken}`);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);

    const check = await prisma.product.findUnique({ where: { id: product.id } });
    expect(check).toBeNull();
  });

  it('should reject delete by non-owner', async () => {
    const otherPetani = await createPetani({ email: `otherdel_${Date.now()}@test.com` });
    const otherToken = generateToken(otherPetani.id, 'PETANI');

    const res = await request(app)
      .delete(`/api/products/${product.id}`)
      .set('Authorization', `Bearer ${otherToken}`);

    expect(res.status).toBe(403);
  });
});

describe('GET /api/products/trends', () => {
  beforeAll(async () => {
    await prisma.product.deleteMany();
    await createProduct(petaniUser.farmer!.id, category.id, { name: 'Trending Product' });
  });

  it('should return weekly trends', async () => {
    const res = await request(app).get('/api/products/trends?period=week');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('should return monthly trends', async () => {
    const res = await request(app).get('/api/products/trends?period=month');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('should default to weekly trends', async () => {
    const res = await request(app).get('/api/products/trends');
    expect(res.status).toBe(200);
  });
});

describe('GET /api/products/pre-order', () => {
  beforeAll(async () => {
    await prisma.product.deleteMany();
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 14);

    await createProduct(petaniUser.farmer!.id, category.id, {
      name: 'Pre-Order Product',
      status: ProductStatus.PRE_ORDER,
      stock: 0,
    });

    await prisma.product.updateMany({
      where: { name: 'Pre-Order Product' },
      data: { harvestDate: futureDate },
    });
  });

  it('should return pre-order products', async () => {
    const res = await request(app).get('/api/products/pre-order');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThanOrEqual(0);
  });
});

describe('GET /api/products/recommendations', () => {
  beforeAll(async () => {
    await prisma.product.deleteMany();
    await createProduct(petaniUser.farmer!.id, category.id, { name: 'Recommended Product' });
  });

  it('should return recommendations for authenticated user', async () => {
    const res = await request(app)
      .get('/api/products/recommendations')
      .set('Authorization', `Bearer ${pembeliToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('should reject without auth', async () => {
    const res = await request(app).get('/api/products/recommendations');
    expect(res.status).toBe(401);
  });
});

describe('GET /api/products/trending-farmers', () => {
  beforeAll(async () => {
    await prisma.product.deleteMany();
    await createProduct(petaniUser.farmer!.id, category.id, { name: 'Farmer Product' });
  });

  it('should return trending farmers', async () => {
    const res = await request(app).get('/api/products/trending-farmers');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});
