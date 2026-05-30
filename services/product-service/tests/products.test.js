const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/index');
const Product = require('../src/models/Product');

// Use in-memory test database
beforeAll(async () => {
  // The app already connects to MongoDB, we just need to seed test data
  await Product.deleteMany({});
  await Product.create([
    {
      name: 'Test Product 1',
      description: 'Test description 1',
      price: 29.99,
      category: 'electronics',
      stock: 10,
      rating: 4.5
    },
    {
      name: 'Test Product 2',
      description: 'Test description 2',
      price: 49.99,
      category: 'books',
      stock: 5,
      rating: 4.0
    }
  ]);
});

afterAll(async () => {
  await Product.deleteMany({});
  await mongoose.connection.close();
});

describe('Product Service API', () => {
  describe('GET /health', () => {
    it('should return health status', async () => {
      const res = await request(app).get('/health');
      expect(res.statusCode).toBe(200);
      expect(res.body.status).toBe('ok');
      expect(res.body.service).toBe('product-service');
    });
  });

  describe('GET /api/products', () => {
    it('should return all products', async () => {
      const res = await request(app).get('/api/products');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.length).toBeGreaterThanOrEqual(2);
    });

    it('should filter by category', async () => {
      const res = await request(app).get('/api/products?category=electronics');
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
      res.body.data.forEach(p => {
        expect(p.category).toBe('electronics');
      });
    });
  });

  describe('POST /api/products', () => {
    it('should create a new product', async () => {
      const newProduct = {
        name: 'New Test Product',
        description: 'A newly created test product',
        price: 99.99,
        category: 'home',
        stock: 20
      };
      const res = await request(app).post('/api/products').send(newProduct);
      expect(res.statusCode).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.name).toBe('New Test Product');
    });

    it('should reject invalid product (missing name)', async () => {
      const res = await request(app).post('/api/products').send({
        price: 10,
        category: 'books'
      });
      expect(res.statusCode).toBe(400);
      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /api/products/:id', () => {
    it('should return a single product', async () => {
      const product = await Product.findOne({ name: 'Test Product 1' });
      const res = await request(app).get(`/api/products/${product._id}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.data.name).toBe('Test Product 1');
    });

    it('should return 404 for non-existent product', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      const res = await request(app).get(`/api/products/${fakeId}`);
      expect(res.statusCode).toBe(404);
    });
  });

  describe('DELETE /api/products/:id', () => {
    it('should delete a product', async () => {
      const product = await Product.findOne({ name: 'Test Product 2' });
      const res = await request(app).delete(`/api/products/${product._id}`);
      expect(res.statusCode).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });
});
