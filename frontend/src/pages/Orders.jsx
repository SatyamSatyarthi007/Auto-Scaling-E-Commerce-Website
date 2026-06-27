
import React, { useState, useEffect } from 'react';
import orderService from '../services/order.service';
import Loader from '../components/ui/Loader';

const statusColors = {
  pending: 'badge-warning',
  processing: 'badge-info',
  shipped: 'badge-primary',
  delivered: 'badge-success',
  cancelled: 'badge-error'
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await orderService.getAll();
        setOrders(res.data?.orders || res.data || []);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <div className="loader-overlay"><Loader /></div>;

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="section-title">My Orders</h1>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📦</div>
            <h3 className="empty-state-title">No orders yet</h3>
            <p className="empty-state-text">Start shopping to place your first order</p>
          </div>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="order-card">
              <div className="order-card-header" style={{ cursor: 'default' }}>
                <div>
                  <div className="order-id">Order #{order.id}</div>
                  <div className="order-date">
                    {new Date(order.created_at).toLocaleDateString()}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                  <span className={`badge ${statusColors[order.status]}`}>
                    {order.status?.toUpperCase()}
                  </span>
                  <div className="order-total">${order.total_amount?.toFixed(2)}</div>
                </div>
              </div>
              <div className="order-details">
                {order.items?.map((item, i) => (
                  <div key={i} className="order-item-row">
                    <span>{item.product_name || 'Product'} x {item.quantity}</span>
                    <span>${(item.price_at_purchase * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
