
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import adminService from '../../services/admin.service';
import Loader from '../../components/ui/Loader';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Mock stats since backend might not have a dedicated stats endpoint
        setStats({
          totalRevenue: 12500,
          totalOrders: 84,
          totalUsers: 1200,
          totalProducts: 156
        });
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) return <div className="loader-overlay"><Loader /></div>;

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h3 className="admin-sidebar-title">Admin Panel</h3>
        <nav className="admin-nav">
          <Link to="/admin/dashboard" className="admin-nav-link active">
            📊 Dashboard
          </Link>
          <Link to="/admin/products" className="admin-nav-link">
            🛍️ Products
          </Link>
          <Link to="/admin/orders" className="admin-nav-link">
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
        <h1 className="admin-page-title">Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-card-icon revenue">💰</div>
            <div className="stat-value">${stats?.totalRevenue?.toLocaleString()}</div>
            <div className="stat-label">Total Revenue</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-icon orders">📦</div>
            <div className="stat-value">{stats?.totalOrders}</div>
            <div className="stat-label">Total Orders</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-icon users">👥</div>
            <div className="stat-value">{stats?.totalUsers}</div>
            <div className="stat-label">Total Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-card-icon products">🛍️</div>
            <div className="stat-value">{stats?.totalProducts}</div>
            <div className="stat-label">Total Products</div>
          </div>
        </div>
      </main>
    </div>
  );
}
