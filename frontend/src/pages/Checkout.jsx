
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import orderService from '../services/order.service';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

export default function Checkout() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zip: '',
    country: 'US'
  });

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await orderService.create({
        shipping_address: shippingAddress,
        payment_method: paymentMethod
      });
      success('Order placed successfully!');
      clearCart();
      navigate('/orders');
    } catch (err) {
      error('Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="section-title">Checkout</h1>
        <div className="checkout-layout">
          <div className="checkout-main">
            <form onSubmit={handlePlaceOrder}>
              <div className="checkout-section card-static">
                <h2><span className="step-number">1</span> Shipping Address</h2>
                <div className="address-grid">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <Input
                      value={user?.name || ''}
                      onChange={(e) => {}}
                      disabled
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <Input
                      type="email"
                      value={user?.email || ''}
                      onChange={(e) => {}}
                      disabled
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Street Address</label>
                  <Input
                    value={shippingAddress.street}
                    onChange={(e) => setShippingAddress({ ...shippingAddress, street: e.target.value })}
                    required
                  />
                </div>
                <div className="address-grid">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <Input
                      value={shippingAddress.city}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State</label>
                    <Input
                      value={shippingAddress.state}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, state: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">ZIP Code</label>
                    <Input
                      value={shippingAddress.zip}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, zip: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Country</label>
                    <Input
                      value={shippingAddress.country}
                      onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="checkout-section card-static">
                <h2><span className="step-number">2</span> Payment Method</h2>
                <div className="payment-options">
                  <label className={`payment-option ${paymentMethod === 'credit_card' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="credit_card"
                      checked={paymentMethod === 'credit_card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    💳 Credit Card
                  </label>
                  <label className={`payment-option ${paymentMethod === 'paypal' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="paypal"
                      checked={paymentMethod === 'paypal'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    🅿️ PayPal
                  </label>
                  <label className={`payment-option ${paymentMethod === 'stripe' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value="stripe"
                      checked={paymentMethod === 'stripe'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    💳 Stripe
                  </label>
                </div>
              </div>

              <Button type="submit" loading={loading} className="btn btn-primary btn-lg btn-full">
                Place Order - ${cartTotal.toFixed(2)}
              </Button>
            </form>
          </div>

          <div className="order-summary">
            <h2>Order Summary</h2>
            {cartItems.map((item) => (
              <div key={item.id} className="summary-row">
                <span className="label">
                  {item.product?.name} x {item.quantity}
                </span>
                <span>${((item.product?.price || item.price) * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="divider"></div>
            <div className="summary-row">
              <span className="label">Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span className="label">Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-row total">
              <span className="label">Total</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
