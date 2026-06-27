
import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../services/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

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
  },
  {
    id: '5',
    name: 'Sunglasses Retro',
    description: 'Stylish retro sunglasses with UV protection.',
    price: 79.99,
    originalPrice: 99.99,
    category: 'Fashion',
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600',
    inStock: true
  },
  {
    id: '6',
    name: 'Perfume Gift Set',
    description: 'Luxury perfume gift set with long-lasting fragrance.',
    price: 149.99,
    category: 'Beauty',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600',
    inStock: true
  },
  {
    id: '7',
    name: 'Modern Desk Lamp',
    description: 'LED desk lamp with adjustable brightness and modern design.',
    price: 59.99,
    category: 'Home',
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600',
    inStock: true
  },
  {
    id: '8',
    name: 'Ceramic Mug Set',
    description: 'Elegant ceramic mug set of 4, perfect for tea or coffee.',
    price: 34.99,
    category: 'Home',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600',
    inStock: true
  }
];

const fallbackCategories = [
  'Electronics',
  'Fashion',
  'Home',
  'Beauty',
  'Sports',
  'Books'
];

const Products = () => {
  const { addToCart } = useCart();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState(fallbackProducts);
  const [filteredProducts, setFilteredProducts] = useState(fallbackProducts);
  const [categories] = useState(fallbackCategories);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [sortBy, setSortBy] = useState('');

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }

    const fetchProducts = async () => {
      try {
        const response = await api.get('/products');
        if (response.data && response.data.length) {
          setProducts(response.data);
        }
      } catch (error) {
        console.log('Using fallback data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [searchParams]);

  useEffect(() => {
    let result = [...products];

    if (selectedCategory) {
      result = result.filter(p =>
        p.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description?.toLowerCase().includes(query)
      );
    }

    if (priceRange.min) {
      result = result.filter(p => p.price >= Number(priceRange.min));
    }
    if (priceRange.max) {
      result = result.filter(p => p.price <= Number(priceRange.max));
    }

    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProducts(result);
  }, [products, selectedCategory, searchQuery, priceRange, sortBy]);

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
    <div className="products-page">
      <div className="container">
        <div className="products-layout">
          <aside className="products-sidebar">
            <div className="filter-section">
              <h3 className="filter-title">Categories</h3>
              <div className="filter-options">
                <div key="all" className="checkbox-wrapper">
                  <input
                    type="radio"
                    name="category"
                    id="category-all"
                    checked={!selectedCategory}
                    onChange={() => setSelectedCategory('')}
                  />
                  <label htmlFor="category-all" className="checkbox-label">
                    All Categories
                  </label>
                </div>
                {categories.map((category) => (
                  <div key={category} className="checkbox-wrapper">
                    <input
                      type="radio"
                      name="category"
                      id={`category-${category}`}
                      checked={selectedCategory === category}
                      onChange={() => setSelectedCategory(category)}
                    />
                    <label htmlFor={`category-${category}`} className="checkbox-label">
                      {category}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="filter-section">
              <h3 className="filter-title">Price Range</h3>
              <div className="price-inputs">
                <Input
                  type="number"
                  placeholder="Min"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                />
                <Input
                  type="number"
                  placeholder="Max"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                />
              </div>
            </div>
          </aside>

          <div className="products-main">
            <div className="products-header">
              <div className="products-count">
                {filteredProducts.length} Product{filteredProducts.length !== 1 ? 's' : ''}
              </div>
              <div className="search-bar">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="sort-select">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="form-select"
                >
                  <option value="">Sort by</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="product-grid">
                {filteredProducts.map((product, index) => (
                  <div key={product.id} className="product-card animate-fade-in-up" style={{ animationDelay: `${index * 0.05}s` }}>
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
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">📦</div>
                <h3 className="empty-state-title">No Products Found</h3>
                <p className="empty-state-text">Try adjusting your filters or search terms</p>
                <Button onClick={() => {
                  setSelectedCategory('');
                  setSearchQuery('');
                  setPriceRange({ min: '', max: '' });
                  setSortBy('');
                }}>
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
