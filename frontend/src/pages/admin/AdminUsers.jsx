
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import adminService from '../../services/admin.service';
import Loader from '../../components/ui/Loader';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await adminService.getUsers();
        setUsers(res.data?.users || res.data || []);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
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
          <Link to="/admin/orders" className="admin-nav-link">
            📦 Orders
          </Link>
          <Link to="/admin/users" className="admin-nav-link active">
            👥 Users
          </Link>
          <Link to="/" className="admin-nav-link">
            ← Back to Store
          </Link>
        </nav>
      </aside>

      <main className="admin-content">
        <div className="table-toolbar">
          <h1 className="admin-page-title" style={{ margin: 0 }}>Users</h1>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td><span className={`badge ${user.role === 'admin' ? 'badge-primary' : 'badge-info'}`}>{user.role.toUpperCase()}</span></td>
                    <td>{new Date(user.created_at).toLocaleDateString()}</td>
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
