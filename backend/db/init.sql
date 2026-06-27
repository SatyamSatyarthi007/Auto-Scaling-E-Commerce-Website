-- ============================================================
-- ShopNex E-Commerce Database Schema & Seed Data
-- PostgreSQL 16
-- ============================================================

-- Drop tables if exist (for clean re-initialization)
DROP TABLE IF EXISTS order_items CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS cart_items CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS categories CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- ============================================================
-- SCHEMA
-- ============================================================

-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
    avatar_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);

-- Categories table
CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description VARCHAR(500),
    image_url VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL CHECK (price >= 0),
    original_price DECIMAL(10,2) CHECK (original_price >= 0),
    stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
    image_url VARCHAR(500),
    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
    rating DECIMAL(2,1) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
    review_count INTEGER DEFAULT 0,
    featured BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_featured ON products(featured);
CREATE INDEX idx_products_price ON products(price);

-- Cart items table
CREATE TABLE cart_items (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    quantity INTEGER DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, product_id)
);

CREATE INDEX idx_cart_items_user ON cart_items(user_id);

-- Orders table
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
    shipping_address JSONB,
    payment_method VARCHAR(50),
    payment_id VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_orders_user ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);

-- Order items table
CREATE TABLE order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    price_at_purchase DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_order_items_order ON order_items(order_id);

-- ============================================================
-- SEED DATA
-- ============================================================

-- ----------------------
-- Users
-- ----------------------
INSERT INTO users (name, email, password_hash, role, avatar_url) VALUES
(
    'Admin User',
    'admin@shopnex.com',
    '$2a$12$LJ3m4ys3GZHnJMKOoNNEPu0b8UTn9cY0GXhOPbLxJgVIQwHY5.Opy',
    'admin',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150'
),
(
    'Demo Customer',
    'demo@shopnex.com',
    '$2a$12$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
    'customer',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150'
);

-- ----------------------
-- Categories
-- ----------------------
INSERT INTO categories (name, description, image_url) VALUES
(
    'Electronics',
    'Discover cutting-edge gadgets, smart devices, and premium electronics for your everyday life.',
    'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500'
),
(
    'Clothing',
    'Explore the latest fashion trends with our curated collection of apparel for men and women.',
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500'
),
(
    'Home & Kitchen',
    'Transform your living space with our stylish home decor, furniture, and kitchen essentials.',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500'
),
(
    'Sports & Outdoors',
    'Gear up for adventure with high-performance sports equipment and outdoor essentials.',
    'https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?w=500'
),
(
    'Books',
    'Dive into bestsellers, timeless classics, and thought-provoking reads across every genre.',
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500'
),
(
    'Beauty & Personal Care',
    'Pamper yourself with premium skincare, cosmetics, and personal care products.',
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500'
);

-- ----------------------
-- Products
-- ----------------------

-- === Electronics (category_id = 1) ===
INSERT INTO products (name, description, price, original_price, stock, image_url, category_id, rating, review_count, featured) VALUES
(
    'Sony WH-1000XM5 Wireless Headphones',
    'Industry-leading noise cancellation with Auto NC Optimizer for an immersive listening experience. Features 30-hour battery life, crystal-clear hands-free calling, and ultra-comfortable lightweight design.',
    299.99, 349.99, 85,
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    1, 4.8, 412, true
),
(
    'Apple iPad Air M2 11-inch',
    'Supercharged by the M2 chip with an 11-inch Liquid Retina display. Perfect for creative work, entertainment, and productivity on the go with all-day battery life.',
    599.00, 649.00, 42,
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500',
    1, 4.7, 287, true
),
(
    'Samsung 4K Smart Monitor 32"',
    'Stunning 32-inch UHD 4K display with built-in streaming apps and wireless DeX support. Features HDR10+ for vibrant colors and an ergonomic stand for all-day comfort.',
    379.99, 449.99, 30,
    'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500',
    1, 4.5, 156, false
),

-- === Clothing (category_id = 2) ===
(
    'Premium Merino Wool Sweater',
    'Luxuriously soft 100% merino wool crewneck sweater, perfect for layering. Temperature-regulating and naturally odor-resistant for all-season comfort.',
    89.99, 119.99, 120,
    'https://images.unsplash.com/photo-1434389677669-e08b4cda3a42?w=500',
    2, 4.6, 198, true
),
(
    'Classic Fit Denim Jacket',
    'Timeless denim jacket crafted from premium cotton twill with a comfortable classic fit. Features copper-toned buttons, dual chest pockets, and adjustable waist tabs.',
    74.99, 99.99, 95,
    'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500',
    2, 4.4, 142, false
),
(
    'Athletic Performance Sneakers',
    'Engineered mesh upper provides breathable comfort during intense workouts. Responsive cushioning technology and durable rubber outsole deliver stability on any surface.',
    129.99, 159.99, 200,
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    2, 4.7, 356, true
),

-- === Home & Kitchen (category_id = 3) ===
(
    'Breville Barista Express Espresso Machine',
    'Bean-to-cup espresso in under a minute with integrated conical burr grinder. Features precise espresso extraction with digital temperature control and micro-foam milk texturing.',
    649.99, 749.99, 25,
    'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500',
    3, 4.8, 489, true
),
(
    'Scandinavian Minimalist Table Lamp',
    'Elegant Scandinavian-inspired table lamp with solid oak base and linen shade. Provides warm ambient lighting, perfect for bedside tables or living room accent pieces.',
    59.99, 79.99, 150,
    'https://images.unsplash.com/photo-1507473885765-e6ed057ab6fe?w=500',
    3, 4.3, 87, false
),
(
    'Cast Iron Dutch Oven 6-Quart',
    'Premium enameled cast iron Dutch oven distributes heat evenly for perfect braising, baking, and roasting. Dishwasher-safe with a self-basting lid that locks in moisture and flavor.',
    79.99, 99.99, 60,
    'https://images.unsplash.com/photo-1585837146751-a44118595680?w=500',
    3, 4.6, 234, false
),

-- === Sports & Outdoors (category_id = 4) ===
(
    'Hydro Flask Wide Mouth 32 oz',
    'Double-wall vacuum insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12. BPA-free, dishwasher safe, and built with a durable powder coat finish.',
    44.99, 54.99, 180,
    'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=500',
    4, 4.7, 312, false
),
(
    'Yoga Mat Premium 6mm Non-Slip',
    'Professional-grade yoga mat with superior grip and cushioning for joint protection. Made from eco-friendly TPE material, lightweight and easy to carry with included strap.',
    39.99, 49.99, 140,
    'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500',
    4, 4.5, 203, true
),
(
    'Camping Tent 4-Person Waterproof',
    'Spacious 4-person instant setup tent with waterproof rainfly and sealed seams. Features mesh windows for ventilation, interior pockets for organization, and UV-resistant fabric.',
    159.99, 199.99, 35,
    'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=500',
    4, 4.4, 178, false
),

-- === Books (category_id = 5) ===
(
    'Atomic Habits by James Clear',
    'The #1 New York Times bestseller that reveals practical strategies for building good habits and breaking bad ones. A proven framework for improving every day through tiny changes.',
    16.99, 21.99, 200,
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500',
    5, 4.9, 487, true
),
(
    'The Design of Everyday Things',
    'Don Norman''s classic exploration of human-centered design that changed how we think about the objects around us. Essential reading for designers, engineers, and creative thinkers.',
    14.99, 19.99, 90,
    'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500',
    5, 4.6, 215, false
),
(
    'Clean Code by Robert C. Martin',
    'A handbook of agile software craftsmanship that teaches you to write code that is clean, readable, and maintainable. Packed with real-world examples, patterns, and best practices.',
    34.99, 44.99, 75,
    'https://images.unsplash.com/photo-1515879218367-8466d910auj7?w=500',
    5, 4.7, 342, false
),

-- === Beauty & Personal Care (category_id = 6) ===
(
    'CeraVe Moisturizing Cream 19 oz',
    'Dermatologist-recommended daily moisturizer with three essential ceramides and hyaluronic acid. Non-comedogenic, fragrance-free formula developed with dermatologists for all-day hydration.',
    18.99, 24.99, 160,
    'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500',
    6, 4.8, 456, true
),
(
    'Dyson Supersonic Hair Dryer',
    'Engineered for fast drying with intelligent heat control to protect hair from extreme heat damage. Includes magnetic styling attachments and a powerful digital motor for salon-quality results at home.',
    429.99, 479.99, 20,
    'https://images.unsplash.com/photo-1522338242992-e1a54f0e2ed4?w=500',
    6, 4.6, 278, true
),
(
    'Luxury Aromatherapy Candle Set',
    'Hand-poured soy wax candle set featuring lavender, eucalyptus, and vanilla essential oil blends. Burns for 45+ hours per candle with cotton wicks and elegant glass containers.',
    34.99, 44.99, 100,
    'https://images.unsplash.com/photo-1602607688066-5506bfa842e2?w=500',
    6, 4.5, 167, false
);

-- ----------------------
-- Sample Orders (for demo user)
-- ----------------------
INSERT INTO orders (user_id, total_amount, status, shipping_address, payment_method, payment_id) VALUES
(
    2, 389.98, 'delivered',
    '{"street": "123 Demo Street", "city": "San Francisco", "state": "CA", "zip": "94102", "country": "US"}',
    'credit_card', 'pay_demo_001'
),
(
    2, 129.99, 'processing',
    '{"street": "123 Demo Street", "city": "San Francisco", "state": "CA", "zip": "94102", "country": "US"}',
    'credit_card', 'pay_demo_002'
);

-- ----------------------
-- Sample Order Items
-- ----------------------
INSERT INTO order_items (order_id, product_id, quantity, price_at_purchase) VALUES
(1, 1, 1, 299.99),
(1, 4, 1, 89.99),
(2, 6, 1, 129.99);

-- ----------------------
-- Sample Cart Items (for demo user)
-- ----------------------
INSERT INTO cart_items (user_id, product_id, quantity) VALUES
(2, 7, 1),
(2, 13, 2);
