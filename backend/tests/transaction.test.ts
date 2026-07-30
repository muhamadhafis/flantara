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
import { Group } from '@prisma/client';

let petaniUser: any;
let petaniToken: string;
let pembeliUser: any;
let pembeliToken: string;
let category: any;
let product: any;

beforeAll(async () => {
  await cleanDatabase();

  petaniUser = await createPetani({ email: 'txpetani@test.com', name: 'Petani Transaksi' });
  petaniToken = generateToken(petaniUser.id, 'PETANI');

  pembeliUser = await createUser({ email: 'txpembeli@test.com', name: 'Pembeli Transaksi', role: 'PEMBELI' });
  pembeliToken = generateToken(pembeliUser.id, 'PEMBELI');

  category = await createCategory({ name: 'Tx Cat', slug: 'tx-cat', group: Group.SPICY_GALA });
  product = await createProduct(petaniUser.farmer!.id, category.id, {
    name: 'Tx Product',
    price: 25000,
    stock: 10,
  });
});

describe('POST /api/transactions', () => {
  beforeEach(async () => {
    await prisma.review.deleteMany();
    await prisma.transaction.deleteMany();
    await prisma.product.update({ where: { id: product.id }, data: { stock: 10 } });
  });

  it('should create transaction as PEMBELI', async () => {
    const res = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({ productId: product.id, quantity: 2 });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(Number(res.body.data.totalPrice)).toBe(50000);
    expect(res.body.data.quantity).toBe(2);
  });

  it('should reject transaction as PETANI', async () => {
    const res = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${petaniToken}`)
      .send({ productId: product.id, quantity: 1 });

    expect(res.status).toBe(403);
  });

  it('should reject without auth', async () => {
    const res = await request(app)
      .post('/api/transactions')
      .send({ productId: product.id, quantity: 1 });

    expect(res.status).toBe(401);
  });

  it('should reject quantity exceeding stock', async () => {
    const res = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({ productId: product.id, quantity: 100 });

    expect(res.status).toBe(400);
  });

  it('should decrement stock after purchase', async () => {
    await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({ productId: product.id, quantity: 3 });

    const updated = await prisma.product.findUnique({ where: { id: product.id } });
    expect(updated!.stock).toBe(7);
  });

  it('should reject invalid product ID', async () => {
    const res = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({ productId: '00000000-0000-0000-0000-000000000000', quantity: 1 });

    expect(res.status).toBe(404);
  });

  it('should reject zero quantity', async () => {
    const res = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({ productId: product.id, quantity: 0 });

    expect(res.status).toBe(400);
  });
});

describe('GET /api/transactions', () => {
  beforeEach(async () => {
    await prisma.review.deleteMany();
    await prisma.transaction.deleteMany();
    await prisma.product.update({ where: { id: product.id }, data: { stock: 10 } });
  });

  it('should list buyer transactions', async () => {
    await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({ productId: product.id, quantity: 1 });

    const res = await request(app)
      .get('/api/transactions')
      .set('Authorization', `Bearer ${pembeliToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThanOrEqual(1);
    expect(res.body.data[0].buyerId).toBe(pembeliUser.id);
  });

  it('should list farmer transactions (sales)', async () => {
    await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({ productId: product.id, quantity: 1 });

    const res = await request(app)
      .get('/api/transactions')
      .set('Authorization', `Bearer ${petaniToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThanOrEqual(1);
  });
});

describe('GET /api/transactions/:id', () => {
  let txId: string;

  beforeEach(async () => {
    await prisma.review.deleteMany();
    await prisma.transaction.deleteMany();
    await prisma.product.update({ where: { id: product.id }, data: { stock: 10 } });

    const res = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({ productId: product.id, quantity: 1 });

    txId = res.body.data.id;
  });

  it('should get transaction detail as buyer', async () => {
    const res = await request(app)
      .get(`/api/transactions/${txId}`)
      .set('Authorization', `Bearer ${pembeliToken}`);

    expect(res.status).toBe(200);
    expect(res.body.data.id).toBe(txId);
  });

  it('should get transaction detail as farmer (seller)', async () => {
    const res = await request(app)
      .get(`/api/transactions/${txId}`)
      .set('Authorization', `Bearer ${petaniToken}`);

    expect(res.status).toBe(200);
  });

  it('should reject access by unauthorized user', async () => {
    const otherUser = await createUser({ email: `othertx_${Date.now()}@test.com`, role: 'PEMBELI' });
    const otherToken = generateToken(otherUser.id, 'PEMBELI');

    const res = await request(app)
      .get(`/api/transactions/${txId}`)
      .set('Authorization', `Bearer ${otherToken}`);

    expect(res.status).toBe(403);
  });
});

describe('PUT /api/transactions/:id/status', () => {
  let txId: string;

  beforeEach(async () => {
    await prisma.review.deleteMany();
    await prisma.transaction.deleteMany();
    await prisma.product.update({ where: { id: product.id }, data: { stock: 10 } });

    const res = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({ productId: product.id, quantity: 1 });

    txId = res.body.data.id;
  });

  it('should update transaction status as farmer', async () => {
    const res = await request(app)
      .put(`/api/transactions/${txId}/status`)
      .set('Authorization', `Bearer ${petaniToken}`)
      .send({ status: 'CONFIRMED' });

    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('CONFIRMED');
  });

  it('should reject status update by buyer', async () => {
    const res = await request(app)
      .put(`/api/transactions/${txId}/status`)
      .set('Authorization', `Bearer ${pembeliToken}`)
      .send({ status: 'COMPLETED' });

    expect(res.status).toBe(403);
  });

  it('should reject invalid status value', async () => {
    const res = await request(app)
      .put(`/api/transactions/${txId}/status`)
      .set('Authorization', `Bearer ${petaniToken}`)
      .send({ status: 'INVALID_STATUS' });

    expect(res.status).toBe(400);
  });
});
