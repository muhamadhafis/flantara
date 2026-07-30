import request from 'supertest';
import app from '../src/app';
import { cleanDatabase, createUser } from './helpers/factory';
import { prisma } from '../src/config/database';

beforeAll(async () => {
  await cleanDatabase();
});

describe('POST /api/auth/register', () => {
  afterEach(async () => {
    await prisma.user.deleteMany();
  });

  it('should register a PEMBELI user successfully', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'pembeli@test.com',
        password: 'password123',
        name: 'Budi Pembeli',
        role: 'PEMBELI',
      });

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user.email).toBe('pembeli@test.com');
    expect(res.body.data.user.role).toBe('PEMBELI');
    expect(res.body.data.user.farmer).toBeNull();
  });

  it('should register a PETANI user with farmer profile', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'petani@test.com',
        password: 'password123',
        name: 'Pak Tani',
        role: 'PETANI',
      });

    expect(res.status).toBe(201);
    expect(res.body.data.user.role).toBe('PETANI');
    expect(res.body.data.user.farmer).toBeDefined();
    expect(res.body.data.user.farmer.farmName).toBe("Pak Tani's Farm");
  });

  it('should reject duplicate email', async () => {
    await createUser({ email: 'dupe@test.com' });

    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'dupe@test.com',
        password: 'password123',
        name: 'Duplicate',
        role: 'PEMBELI',
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toMatch(/email/i);
  });

  it('should reject invalid email format', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'notanemail',
        password: 'password123',
        name: 'Invalid',
        role: 'PEMBELI',
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('should reject short password (< 6 chars)', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'short@test.com',
        password: '12345',
        name: 'Short',
        role: 'PEMBELI',
      });

    expect(res.status).toBe(400);
  });

  it('should reject missing required fields', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'test@test.com' });

    expect(res.status).toBe(400);
  });

  it('should reject invalid role', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'badrole@test.com',
        password: 'password123',
        name: 'Bad Role',
        role: 'ADMIN',
      });

    expect(res.status).toBe(400);
  });
});

describe('POST /api/auth/login', () => {
  beforeEach(async () => {
    await cleanDatabase();
    await createUser({ email: 'login@test.com', name: 'Login User', role: 'PEMBELI' });
  });

  it('should login successfully with valid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'login@test.com', password: 'password123' });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
    expect(res.body.data.user.email).toBe('login@test.com');
  });

  it('should reject wrong password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'login@test.com', password: 'wrongpassword' });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('should reject non-existent email', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'noone@test.com', password: 'password123' });

    expect(res.status).toBe(401);
  });

  it('should reject missing fields', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'login@test.com' });

    expect(res.status).toBe(400);
  });
});
