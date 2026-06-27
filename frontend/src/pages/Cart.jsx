
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';

const Cart = () => {
  const { cartItems, cartTotal, updateQuantity, removeFromCart } = useCart();
  const navigate = useNavigate();

  const handleUpdateQuantity = (itemId, newQty) => {
    if (newQty < 1) return;
    updateQuantity(itemId, newQty);
  };

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Your Cart</h1>

        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🛒</div>
                <h3 className="empty-state-title">Your cart is empty</h3>
                <p className="empty-state-text">Start shopping to add items to your cart</p>
                <Link to="/products" className="btn btn-primary">
                  Browse Products
                </Link>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    {item.image ? (
                      <img src={item.image} alt={item.name} />
                    ) : (
                      '🛒'
                    )}
                  </div>
                  <div className="cart-item-info">
                    <h3>
                      <Link to={`/product/${item.id}`}>
                        {item.name || 'Product'}
                      </Link>
                    </h3>
                    <p>
                      ${(item.price).toFixed(2)} each
                    </p>
                  </div>
                  <div className="qty-selector">
                    <button
                      className="qty-btn"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <div className="qty-value">{item.quantity}</div>
                    <button
                      className="qty-btn"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                  <button
                    className="cart-item-remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </div>

          {cartItems.length > 0 && (
            <div className="order-summary">
              <h2>Order Summary</h2>
              <div className="summary-row">
                <span className="label">Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span className="label">Shipping</span>
                <span>Free</span>
              </div>
              <div className="divider"></div>
              <div className="summary-row total">
                <span className="label">Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <Button
                onClick={() => navigate('/checkout')}
                fullWidth
              >
                Proceed to Checkout
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Cart;
