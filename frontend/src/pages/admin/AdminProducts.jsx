
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import productService from '../../services/product.service';
import Loader from '../../components/ui/Loader';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await productService.getAll({ limit: 100 });
        setProducts(res.data?.data?.products || res.data?.products || res.data || []);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <h3 className="admin-sidebar-title">Admin Panel</h3>
        <nav className="admin-nav">
          <Link to="/admin/dashboard" className="admin-nav-link">
            📊 Dashboard
          </Link>
          <Link to="/admin/products" className="admin-nav-link active">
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
        <div className="table-toolbar">
          <h1 className="admin-page-title" style={{ margin: 0 }}>Products</h1>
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
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Category</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.name}</td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>{product.stock}</td>
                    <td>{product.category_name || '-'}</td>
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
