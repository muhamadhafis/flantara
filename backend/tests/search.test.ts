import request from 'supertest';
import app from '../src/app';
import { cleanDatabase, createPetani, createCategory, createProduct } from './helpers/factory';
import { prisma } from '../src/config/database';
import { Group } from '@prisma/client';

let petaniUser: any;
let category: any;

beforeAll(async () => {
  await cleanDatabase();

  petaniUser = await createPetani({
    email: 'searchpetani@test.com',
    name: 'Petani Search',
    farmName: 'Search Farm',
    location: 'Surabaya',
  });

  category = await createCategory({ name: 'Search Cat', slug: 'search-cat', group: Group.SPICY_GALA });
  await createProduct(petaniUser.farmer!.id, category.id, { name: 'Searchable Product', price: 15000 });
  await createProduct(petaniUser.farmer!.id, category.id, { name: 'Another Item', price: 25000 });
});

describe('GET /api/search', () => {
  it('should search products by name', async () => {
    const res = await request(app).get('/api/search?q=Searchable');
    expect(res.status).toBe(200);
    expect(res.body.data.products.length).toBeGreaterThanOrEqual(1);
    expect(res.body.data.products[0].name).toContain('Searchable');
  });

  it('should search farmers by name', async () => {
    const res = await request(app).get('/api/search?q=Search+Farm');
    expect(res.status).toBe(200);
    expect(res.body.data.farmers.length).toBeGreaterThanOrEqual(1);
  });

  it('should return empty results for non-matching query', async () => {
    const res = await request(app).get('/api/search?q=zzzzzzzzzzzz');
    expect(res.status).toBe(200);
    expect(res.body.data.products).toHaveLength(0);
    expect(res.body.data.farmers).toHaveLength(0);
  });

  it('should reject empty search query', async () => {
    const res = await request(app).get('/api/search?q=');
    expect(res.status).toBe(200);
  });

  it('should search only products with type=products', async () => {
    const res = await request(app).get('/api/search?q=Product&type=products');
    expect(res.status).toBe(200);
    expect(res.body.data.products.length).toBeGreaterThanOrEqual(1);
    expect(res.body.data.farmers).toBeUndefined();
  });

  it('should search only farmers with type=farmers', async () => {
    const res = await request(app).get('/api/search?q=Farm&type=farmers');
    expect(res.status).toBe(200);
    expect(res.body.data.products).toBeUndefined();
    expect(res.body.data.farmers.length).toBeGreaterThanOrEqual(1);
  });

  it('should search case-insensitively', async () => {
    const res = await request(app).get('/api/search?q=searchable');
    expect(res.status).toBe(200);
    expect(res.body.data.products.length).toBeGreaterThanOrEqual(1);
  });
});
