import request from 'supertest';
import app from '../src/app';
import { cleanDatabase, createCategory, createPetani, createProduct } from './helpers/factory';
import { prisma } from '../src/config/database';
import { Group } from '@prisma/client';

let spicyCat: any;
let dessertCat: any;
let petaniUser: any;

beforeAll(async () => {
  await cleanDatabase();

  petaniUser = await createPetani({ email: 'catpetani@test.com' });

  spicyCat = await createCategory({ name: 'Cabai Rawit', slug: 'cabai-rawit-test', group: Group.SPICY_GALA });
  dessertCat = await createCategory({ name: 'Kopi', slug: 'kopi-test', group: Group.DESSERT_PARTY });
  await createCategory({ name: 'Jahe', slug: 'jahe-test', group: Group.SPICE_RUMBLING });

  await createProduct(petaniUser.farmer!.id, spicyCat.id, { name: 'Product in Spicy' });
  await createProduct(petaniUser.farmer!.id, dessertCat.id, { name: 'Product in Dessert' });
});

describe('GET /api/categories', () => {
  it('should list all categories', async () => {
    const res = await request(app).get('/api/categories');
    expect(res.status).toBe(200);
    expect(res.body.data.length).toBeGreaterThanOrEqual(3);
    expect(res.body.data[0]).toHaveProperty('_count');
  });
});

describe('GET /api/categories/groups', () => {
  it('should return grouped categories', async () => {
    const res = await request(app).get('/api/categories/groups');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);

    const groups = res.body.data.map((g: any) => g.group);
    expect(groups).toContain('SPICY_GALA');
    expect(groups).toContain('DESSERT_PARTY');
    expect(groups).toContain('SPICE_RUMBLING');
  });
});

describe('GET /api/categories/:id/products', () => {
  it('should return products by category', async () => {
    const res = await request(app).get(`/api/categories/${spicyCat.id}/products`);
    expect(res.status).toBe(200);
    expect(res.body.data.products.length).toBeGreaterThanOrEqual(1);
    expect(res.body.data.products[0].categoryId).toBe(spicyCat.id);
  });

  it('should return empty array for category with no products', async () => {
    const emptyCat = await createCategory({ name: 'Empty Cat', slug: `empty-${Date.now()}`, group: Group.BERRY_PICNIC });
    const res = await request(app).get(`/api/categories/${emptyCat.id}/products`);
    expect(res.status).toBe(200);
    expect(res.body.data.products).toHaveLength(0);
  });

  it('should return 404 for non-existent category', async () => {
    const res = await request(app).get('/api/categories/00000000-0000-0000-0000-000000000000/products');
    expect(res.status).toBe(200);
    expect(res.body.data.products).toHaveLength(0);
  });
});
