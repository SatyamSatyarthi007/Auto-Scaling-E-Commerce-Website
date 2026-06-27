
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../services/api';
import Button from '../components/ui/Button';

const fallbackProduct = {
  id: '1',
  name: 'Premium Wireless Headphones',
  description: 'High-quality wireless headphones with noise cancellation and premium sound quality. Experience immersive audio like never before with our premium wireless headphones. Featuring advanced noise cancellation technology, crystal clear sound, and all-day battery life.',
  price: 299.99,
  originalPrice: 399.99,
  category: 'Electronics',
  rating: 4.8,
  image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
  inStock: true,
  stock: 25
};

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(fallbackProduct);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        if (response.data) {
          setProduct(response.data);
        }
      } catch (error) {
        console.log('Using fallback product:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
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
    <div className="product-detail">
      <div className="container">
        <div className="product-detail-grid">
          <div className="product-image-section">
            <div className="product-image-main">
              <img src={product.image} alt={product.name} />
            </div>
          </div>

          <div className="product-info">
            <div className="product-info-category">{product.category}</div>
            <h1>{product.name}</h1>

            <div className="product-info-rating">
              <div className="star-rating">{renderStars(product.rating)}</div>
              <span className="rating-count">({product.rating})</span>
            </div>

            <div className="product-info-price">
              <span className="price-current">${product.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="price-original">${product.originalPrice.toFixed(2)}</span>
                  <span className="price-discount">
                    Save ${(product.originalPrice - product.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            <p className="product-info-description">{product.description}</p>

            <div className="product-info-stock">
              <span className={`stock-dot ${product.inStock ? 'in-stock' : 'out-of-stock'}`}></span>
              <span className="stock-text">
                {product.inStock ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>

            <div className="product-actions">
              <div className="qty-selector">
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>
                <span className="qty-value">{quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.min(product.stock || 99, quantity + 1))}
                >
                  +
                </button>
              </div>
              <Button
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                Add to Cart
              </Button>
            </div>

            <div className="product-meta">
              <div className="meta-item">
                <span className="meta-icon">🚚</span>
                <span>Free shipping on orders over $50</span>
              </div>
              <div className="meta-item">
                <span className="meta-icon">↩️</span>
                <span>30-day returns</span>
              </div>
              <div className="meta-item">
                <span className="meta-icon">🛡️</span>
                <span>2-year warranty</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
