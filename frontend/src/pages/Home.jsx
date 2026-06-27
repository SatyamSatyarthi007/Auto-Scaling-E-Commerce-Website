
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../services/api';
import Button from '../components/ui/Button';

const fallbackCategories = [
  {
    id: '1',
    name: 'Electronics',
    icon: '📱',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'
  },
  {
    id: '2',
    name: 'Fashion',
    icon: '👕',
    image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600'
  },
  {
    id: '3',
    name: 'Home & Furniture',
    icon: '🪑',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600'
  },
  {
    id: '4',
    name: 'Beauty & Health',
    icon: '💄',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600'
  },
  {
    id: '5',
    name: 'Sports',
    icon: '⚽',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba821?w=600'
  },
  {
    id: '6',
    name: 'Books',
    icon: '📚',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600'
  }
];

const fallbackProducts = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    description: 'High-quality wireless headphones with noise cancellation and premium sound quality.',
    price: 299.99,
    originalPrice: 399.99,
    category: 'Electronics',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    inStock: true
  },
  {
    id: '2',
    name: 'Smart Watch Pro',
    description: 'Feature-rich smartwatch with health tracking, GPS, and long battery life.',
    price: 199.99,
    category: 'Electronics',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    inStock: true
  },
  {
    id: '3',
    name: 'Designer Backpack',
    description: 'Stylish and durable backpack perfect for work, school, and travel.',
    price: 89.99,
    originalPrice: 119.99,
    category: 'Fashion',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
    inStock: true
  },
  {
    id: '4',
    name: 'Minimalist Sneakers',
    description: 'Comfortable and stylish sneakers for everyday wear.',
    price: 129.99,
    category: 'Fashion',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    inStock: true
  }
];

const Home = () => {
  const { addToCart } = useCart();
  const [categories, setCategories] = useState(fallbackCategories);
  const [products, setProducts] = useState(fallbackProducts);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categoriesRes, productsRes] = await Promise.all([
          api.get('/products/categories'),
          api.get('/products?limit=4')
        ]);
        if (categoriesRes.data && categoriesRes.data.length) {
          setCategories(categoriesRes.data);
        }
        if (productsRes.data && productsRes.data.length) {
          setProducts(productsRes.data);
        }
      } catch (error) {
        console.log('Using fallback data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }
    for (let i = fullStars; i < 5; i++) {
      stars.push(<span key={i} className="star">☆</span>);
    }
    return stars;
  };

  if (loading) {
    return (
      <div className="loader-overlay">
        <div className="loader"></div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <div className="hero-content animate-fade-in-up">
            <div className="hero-badge">✨ New Arrivals</div>
            <h1>Best Quality <span className="gradient-text">Products</span></h1>
            <p className="hero-subtitle">
              Discover amazing products at unbeatable prices. Shop the latest trends and find everything you need in one place.
            </p>
            <div className="hero-actions">
              <Button size="lg" as={Link} to="/products">
                Shop Now
              </Button>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="hero-stat-value">5000+</div>
                <div className="hero-stat-label">Products</div>
              </div>
              <div className="stat">
                <div className="hero-stat-value">10K+</div>
                <div className="hero-stat-label">Customers</div>
              </div>
              <div className="stat">
                <div className="hero-stat-value">4.8</div>
                <div className="hero-stat-label">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Browse our wide range of categories</p>
          <div className="category-grid">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="category-card animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="category-image">
                  <img src={category.image} alt={category.name} />
                </div>
                <div className="category-icon-bg">
                  <span className="category-icon">{category.icon}</span>
                </div>
                <h3>{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
          </div>
          <div className="product-grid">
            {products.map((product, index) => (
              <div key={product.id} className="product-card animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="product-card-image">
                  <img src={product.image} alt={product.name} />
                  {product.originalPrice && (
                    <div className="product-card-badge badge badge-success">
                      -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                    </div>
                  )}
                </div>
                <div className="product-card-body">
                  <div className="product-card-category">{product.category}</div>
                  <h3 className="product-card-name">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                  </h3>
                  <div className="star-rating product-card-rating">
                    {renderStars(product.rating)}
                  </div>
                  <div className="product-card-price">
                    <span className="price-current">${product.price.toFixed(2)}</span>
                    {product.originalPrice && (
                      <span className="price-original">${product.originalPrice.toFixed(2)}</span>
                    )}
                  </div>
                  <div className="product-card-actions">
                    <Button onClick={() => handleAddToCart(product)} fullWidth>
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Free Shipping</h3>
              <p>Free shipping on all orders over $50</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Payment</h3>
              <p>100% secure payment methods</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">↩️</div>
              <h3>Easy Returns</h3>
              <p>30-day hassle-free returns</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💬</div>
              <h3>24/7 Support</h3>
              <p>Round the clock customer support</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h3>ShopEase</h3>
              <p>Your one-stop shop for premium products. Quality you can trust, prices you'll love.</p>
              <div className="footer-socials">
                <a href="#" className="social-icon">📘</a>
                <a href="#" className="social-icon">🐦</a>
                <a href="#" className="social-icon">📸</a>
              </div>
            </div>
            <div className="footer-col">
              <h4>Shop</h4>
              <ul>
                <li><Link to="/products">All Products</Link></li>
                <li><Link to="/products?category=Electronics">Electronics</Link></li>
                <li><Link to="/products?category=Fashion">Fashion</Link></li>
                <li><Link to="/products?category=Home">Home & Furniture</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li><Link to="/">About Us</Link></li>
                <li><Link to="/">Contact</Link></li>
                <li><Link to="/">FAQ</Link></li>
                <li><Link to="/">Blog</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>Legal</h4>
              <ul>
                <li><Link to="/">Privacy Policy</Link></li>
                <li><Link to="/">Terms of Service</Link></li>
                <li><Link to="/">Refund Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 ShopEase. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

