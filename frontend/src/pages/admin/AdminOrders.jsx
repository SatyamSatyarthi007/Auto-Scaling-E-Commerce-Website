
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import adminService from '../../services/admin.service';
import Loader from '../../components/ui/Loader';

const statusColors = {
  pending: 'badge-warning',
  processing: 'badge-info',
  shipped: 'badge-primary',
  delivered: 'badge-success',
  cancelled: 'badge-error'
};

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await adminService.getOrders();
        setOrders(res.data?.orders || res.data || []);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h3 className="admin-sidebar-title">Admin Panel</h3>
        <nav className="admin-nav">
          <Link to="/admin/dashboard" className="admin-nav-link">
            📊 Dashboard
          </Link>
          <Link to="/admin/products" className="admin-nav-link">
            🛍️ Products
          </Link>
          <Link to="/admin/orders" className="admin-nav-link active">
            📦 Orders
          </Link>
          <Link to="/admin/users" className="admin-nav-link">
            👥 Users
          </Link>
          <Link to="/" className="admin-nav-link">
            ← Back to Store
          </Link>
        </nav>
      </aside>

      <main className="admin-content">
        <div className="table-toolbar">
          <h1 className="admin-page-title" style={{ margin: 0 }}>Orders</h1>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>{order.id}</td>
                    <td>{order.user_name || 'User'}</td>
                    <td>${order.total_amount.toFixed(2)}</td>
                    <td><span className={`badge ${statusColors[order.status]}`}>{order.status.toUpperCase()}</span></td>
                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
