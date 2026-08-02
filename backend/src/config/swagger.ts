import swaggerUi from 'swagger-ui-express';
import { Router } from 'express';

const swaggerDocument = {
  openapi: '3.0.3',
  info: {
    title: 'AIC Market API',
    version: '1.0.0',
    description: 'E-commerce komoditas petani Indonesia\n\n**Base URL:** `http://localhost:3010/api`',
  },
  servers: [
    { url: 'http://localhost:3010', description: 'Local Development' },
    { url: 'http://api:3010', description: 'Docker Internal' },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      Error: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string' },
          errors: { type: 'array', items: { type: 'object' } },
        },
      },
      User: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          email: { type: 'string', format: 'email' },
          name: { type: 'string' },
          role: { type: 'string', enum: ['PETANI', 'PEMBELI'] },
          phone: { type: 'string' },
          avatar: { type: 'string' },
        },
      },
      Product: {
        type: 'object',
        properties: {
          id: { type: 'string', format: 'uuid' },
          name: { type: 'string' },
          price: { type: 'number' },
          unit: { type: 'string' },
          stock: { type: 'integer' },
          status: { type: 'string', enum: ['AVAILABLE', 'PRE_ORDER', 'SOLD_OUT'] },
        },
      },
    },
  },
  security: [{ BearerAuth: [] }],
  paths: {
    '/api/health': {
      get: {
        tags: ['System'],
        summary: 'Health check',
        security: [],
        responses: { '200': { description: 'Server OK' } },
      },
    },
    '/api/auth/register': {
      post: {
        tags: ['Auth'],
        summary: 'Register new user',
        security: [],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password', 'name', 'role'],
                properties: {
                  email: { type: 'string', format: 'email', example: 'user@test.com' },
                  password: { type: 'string', format: 'password', example: 'password123' },
                  name: { type: 'string', example: 'John Doe' },
                  phone: { type: 'string', example: '081234567890' },
                  role: { type: 'string', enum: ['PETANI', 'PEMBELI'], example: 'PEMBELI' },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Registration successful' },
          '400': { description: 'Validation error' },
        },
      },
    },
    '/api/auth/login': {
      post: {
        tags: ['Auth'],
        summary: 'Login',
        security: [],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                  email: { type: 'string', format: 'email', example: 'user@test.com' },
                  password: { type: 'string', format: 'password', example: 'password123' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Login successful, returns JWT token' },
          '401': { description: 'Invalid credentials' },
        },
      },
    },
    '/api/users/me': {
      get: {
        tags: ['Users'],
        summary: 'Get current user profile',
        responses: {
          '200': { description: 'User profile' },
          '401': { description: 'Unauthorized' },
        },
      },
      put: {
        tags: ['Users'],
        summary: 'Update current user profile',
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  phone: { type: 'string' },
                  avatar: { type: 'string' },
                },
              },
            },
          },
        },
        responses: {
          '200': { description: 'Profile updated' },
        },
      },
    },
    '/api/farmers': {
      get: {
        tags: ['Farmers'],
        summary: 'List all farmers',
        security: [],
        parameters: [
          { name: 'search', in: 'query', schema: { type: 'string' } },
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
        ],
        responses: { '200': { description: 'List of farmers' } },
      },
    },
    '/api/farmers/{id}': {
      get: {
        tags: ['Farmers'],
        summary: 'Get farmer by ID',
        security: [],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          '200': { description: 'Farmer details with products' },
          '404': { description: 'Farmer not found' },
        },
      },
    },
    '/api/farmers/profile': {
      put: {
        tags: ['Farmers'],
        summary: 'Update farmer profile (PETANI only)',
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  farmName: { type: 'string' },
                  location: { type: 'string' },
                  bio: { type: 'string' },
                  licenseInfo: { type: 'string' },
                },
              },
            },
          },
        },
        responses: { '200': { description: 'Farmer profile updated' } },
      },
    },
    '/api/categories': {
      get: {
        tags: ['Categories'],
        summary: 'List all categories with product counts',
        security: [],
        responses: { '200': { description: 'List of categories' } },
      },
    },
    '/api/categories/groups': {
      get: {
        tags: ['Categories'],
        summary: 'Get categories grouped by commodity group',
        security: [],
        responses: { '200': { description: 'Grouped categories' } },
      },
    },
    '/api/categories/{id}/products': {
      get: {
        tags: ['Categories'],
        summary: 'Get products by category',
        security: [],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
        ],
        responses: { '200': { description: 'Products in category' } },
      },
    },
    '/api/products': {
      get: {
        tags: ['Products'],
        summary: 'List products with filters',
        security: [],
        parameters: [
          { name: 'category', in: 'query', schema: { type: 'string', format: 'uuid' } },
          { name: 'group', in: 'query', schema: { type: 'string', enum: ['SPICY_GALA', 'DESSERT_PARTY', 'BERRY_PICNIC', 'SPICE_RUMBLING'] } },
          { name: 'status', in: 'query', schema: { type: 'string', enum: ['AVAILABLE', 'PRE_ORDER', 'SOLD_OUT'] } },
          { name: 'search', in: 'query', schema: { type: 'string' } },
          { name: 'farmerId', in: 'query', schema: { type: 'string', format: 'uuid' } },
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', enum: ['price', 'createdAt', 'name'] } },
          { name: 'sortOrder', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'] } },
        ],
        responses: { '200': { description: 'Paginated products' } },
      },
      post: {
        tags: ['Products'],
        summary: 'Create product (PETANI only)',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name', 'price', 'unit', 'stock', 'categoryId'],
                properties: {
                  name: { type: 'string' },
                  description: { type: 'string' },
                  price: { type: 'number', example: 15000 },
                  unit: { type: 'string', example: 'kg' },
                  stock: { type: 'integer', example: 100 },
                  categoryId: { type: 'string', format: 'uuid' },
                  images: { type: 'array', items: { type: 'string' } },
                  status: { type: 'string', enum: ['AVAILABLE', 'PRE_ORDER', 'SOLD_OUT'] },
                  harvestDate: { type: 'string', format: 'date-time' },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Product created' },
          '403': { description: 'Forbidden (not PETANI)' },
        },
      },
    },
    '/api/products/trends': {
      get: {
        tags: ['Products'],
        summary: 'Get trending products',
        security: [],
        parameters: [
          { name: 'period', in: 'query', schema: { type: 'string', enum: ['week', 'month'], default: 'week' } },
        ],
        responses: { '200': { description: 'Trending products' } },
      },
    },
    '/api/products/pre-order': {
      get: {
        tags: ['Products'],
        summary: 'Get pre-order products',
        security: [],
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
        ],
        responses: { '200': { description: 'Pre-order products' } },
      },
    },
    '/api/products/recommendations': {
      get: {
        tags: ['Products'],
        summary: 'Get AI recommendations based on transaction history',
        parameters: [
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 10 } },
        ],
        responses: { '200': { description: 'Recommended products' } },
      },
    },
    '/api/products/trending-farmers': {
      get: {
        tags: ['Products'],
        summary: 'Get trending farmers',
        security: [],
        parameters: [
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 10 } },
        ],
        responses: { '200': { description: 'Trending farmers' } },
      },
    },
    '/api/products/{id}': {
      get: {
        tags: ['Products'],
        summary: 'Get product by ID',
        security: [],
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          '200': { description: 'Product details' },
          '404': { description: 'Product not found' },
        },
      },
      put: {
        tags: ['Products'],
        summary: 'Update product (owner PETANI only)',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        requestBody: {
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  name: { type: 'string' },
                  price: { type: 'number' },
                  stock: { type: 'integer' },
                  status: { type: 'string', enum: ['AVAILABLE', 'PRE_ORDER', 'SOLD_OUT'] },
                },
              },
            },
          },
        },
        responses: { '200': { description: 'Product updated' } },
      },
      delete: {
        tags: ['Products'],
        summary: 'Delete product (owner PETANI only)',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          '200': { description: 'Product deleted' },
          '403': { description: 'Not your product' },
        },
      },
    },
    '/api/transactions': {
      post: {
        tags: ['Transactions'],
        summary: 'Create transaction (PEMBELI only)',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['productId', 'quantity'],
                properties: {
                  productId: { type: 'string', format: 'uuid' },
                  quantity: { type: 'integer', example: 2 },
                },
              },
            },
          },
        },
        responses: {
          '201': { description: 'Transaction created' },
          '403': { description: 'Forbidden (not PEMBELI)' },
        },
      },
      get: {
        tags: ['Transactions'],
        summary: 'List user transactions',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
        ],
        responses: { '200': { description: 'Transaction list' } },
      },
    },
    '/api/transactions/{id}': {
      get: {
        tags: ['Transactions'],
        summary: 'Get transaction by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          '200': { description: 'Transaction details' },
          '403': { description: 'Not your transaction' },
        },
      },
    },
    '/api/transactions/{id}/status': {
      put: {
        tags: ['Transactions'],
        summary: 'Update transaction status (PETANI seller and PEMBELI)',
        description: 'PETANI can update to any valid status. PEMBELI can only CANCEL (if PENDING) or COMPLETE (if SHIPPED).',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['status'],
                properties: {
                  status: {
                    type: 'string',
                    enum: ['PENDING', 'CONFIRMED', 'SHIPPED', 'COMPLETED', 'CANCELLED'],
                  },
                },
              },
            },
          },
        },
        responses: { '200': { description: 'Status updated' } },
      },
    },
    '/api/search': {
      get: {
        tags: ['Search'],
        summary: 'Search products and farmers',
        security: [],
        parameters: [
          { name: 'q', in: 'query', required: true, schema: { type: 'string' } },
          { name: 'type', in: 'query', schema: { type: 'string', enum: ['all', 'products', 'farmers'], default: 'all' } },
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
        ],
        responses: { '200': { description: 'Search results' } },
      },
    },
  },
};

const router = Router();
router.use('/', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
  customSiteTitle: 'AIC Market API Docs',
  customCss: '.swagger-ui .topbar { display: none }',
}));

export default router;
