const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce_products';

const products = [
  {
    name: 'MacBook Pro 16"',
    description: 'Apple MacBook Pro with M3 Max chip, 36GB RAM, 1TB SSD. The most powerful MacBook ever.',
    price: 2499.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
    stock: 25,
    rating: 4.8
  },
  {
    name: 'Sony WH-1000XM5',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and crystal clear audio.',
    price: 349.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500',
    stock: 50,
    rating: 4.7
  },
  {
    name: 'Nike Air Max 270',
    description: 'Iconic lifestyle sneaker featuring Max Air cushioning for all-day comfort and bold style.',
    price: 159.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    stock: 100,
    rating: 4.5
  },
  {
    name: 'The Pragmatic Programmer',
    description: 'Classic software engineering book. Your journey to mastery. 20th Anniversary Edition.',
    price: 49.99,
    category: 'books',
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500',
    stock: 200,
    rating: 4.9
  },
  {
    name: 'Dyson V15 Detect',
    description: 'Intelligent cordless vacuum with laser dust detection and powerful suction technology.',
    price: 749.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=500',
    stock: 30,
    rating: 4.6
  },
  {
    name: 'Levi\'s 501 Original Jeans',
    description: 'The original button fly jean. Straight fit with timeless style that never goes out of fashion.',
    price: 79.99,
    category: 'clothing',
    image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=500',
    stock: 150,
    rating: 4.4
  },
  {
    name: 'iPad Pro 12.9"',
    description: 'Apple iPad Pro with M2 chip, Liquid Retina XDR display, and all-day battery life.',
    price: 1099.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    stock: 40,
    rating: 4.7
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Extra thick non-slip yoga mat with alignment lines. Perfect for home and studio practice.',
    price: 39.99,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    stock: 300,
    rating: 4.3
  },
  {
    name: 'Clean Code',
    description: 'A handbook of agile software craftsmanship by Robert C. Martin. Essential reading for developers.',
    price: 44.99,
    category: 'books',
    image: 'https://images.unsplash.com/photo-1589998059171-988d887df646?w=500',
    stock: 180,
    rating: 4.8
  },
  {
    name: 'Smart Home Hub',
    description: 'Voice-controlled smart home hub with display. Control lights, locks, cameras and more.',
    price: 229.99,
    category: 'home',
    image: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=500',
    stock: 60,
    rating: 4.2
  },
  {
    name: 'Running Shoes Ultra',
    description: 'High-performance running shoes with carbon fiber plate and responsive foam cushioning.',
    price: 199.99,
    category: 'sports',
    image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
    stock: 80,
    rating: 4.6
  },
  {
    name: 'Mechanical Keyboard RGB',
    description: 'Hot-swappable mechanical keyboard with per-key RGB lighting and gasket mount design.',
    price: 169.99,
    category: 'electronics',
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500',
    stock: 45,
    rating: 4.5
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    console.log('Cleared existing products');

    const created = await Product.insertMany(products);
    console.log(`✅ Seeded ${created.length} products`);

    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();
