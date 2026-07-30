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
let category: any;

beforeAll(async () => {
  await cleanDatabase();

  petaniUser = await createPetani({
    email: 'farmerlist@test.com',
    name: 'Pak Tani List',
    farmName: 'Tani List Farm',
    location: 'Garut',
  });
  petaniToken = generateToken(petaniUser.id, 'PETANI');

  await createPetani({ email: 'farmer2@test.com', name: 'Bu Tani', farmName: 'Tani Jaya', location: 'Bandung', isVerified: false });

  category = await createCategory({ name: 'Test Cat', slug: 'test-cat-farmer', group: Group.SPICY_GALA });
  await createProduct(petaniUser.farmer!.id, category.id, { name: 'Product from Farmer' });
});

describe('GET /api/farmers', () => {
  it('should list all farmers', async () => {
    const res = await request(app).get('/api/farmers');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThanOrEqual(2);
    expect(res.body.data[0]).toHaveProperty('_count');
  });

  it('should search farmers by name', async () => {
    const res = await request(app).get('/api/farmers?search=Tani List');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThanOrEqual(1);
    expect(res.body.data[0].farmName).toContain('Tani List');
  });
});

describe('GET /api/farmers/:id', () => {
  it('should get farmer by ID with products', async () => {
    const res = await request(app).get(`/api/farmers/${petaniUser.farmer!.id}`);
    expect(res.status).toBe(200);
    expect(res.body.data.farmName).toBe('Tani List Farm');
    expect(res.body.data.products.length).toBeGreaterThanOrEqual(1);
    expect(res.body.data.user).toBeDefined();
  });

  it('should return 404 for non-existent farmer', async () => {
    const res = await request(app).get('/api/farmers/00000000-0000-0000-0000-000000000000');
    expect(res.status).toBe(404);
  });
});

describe('PUT /api/farmers/profile', () => {
  it('should update farmer profile', async () => {
    const res = await request(app)
      .put('/api/farmers/profile')
      .set('Authorization', `Bearer ${petaniToken}`)
      .send({
        farmName: 'Updated Farm Name',
        location: 'Jakarta',
        bio: 'Updated bio',
        licenseInfo: 'NEW-LICENSE',
      });

    expect(res.status).toBe(200);
    expect(res.body.data.farmName).toBe('Updated Farm Name');
    expect(res.body.data.location).toBe('Jakarta');
  });

  it('should reject update by non-petani', async () => {
    const pembeli = await createUser({ email: `pembelifarm_${Date.now()}@test.com`, role: 'PEMBELI' });
    const token = generateToken(pembeli.id, 'PEMBELI');

    const res = await request(app)
      .put('/api/farmers/profile')
      .set('Authorization', `Bearer ${token}`)
      .send({ farmName: 'Hack' });

    expect(res.status).toBe(403);
  });

  it('should reject without auth', async () => {
    const res = await request(app)
      .put('/api/farmers/profile')
      .send({ farmName: 'No Auth' });

    expect(res.status).toBe(401);
  });
});
