import api from './api';

const adminService = {
  getStats: async () => {
    const { data } = await api.get('/admin/stats');
    return data;
  },

  // Products
  createProduct: async (productData) => {
    const { data } = await api.post('/admin/products', productData);
    return data;
  },

  updateProduct: async (id, productData) => {
    const { data } = await api.put(`/admin/products/${id}`, productData);
    return data;
  },

  deleteProduct: async (id) => {
    const { data } = await api.delete(`/admin/products/${id}`);
    return data;
  },

  // Orders
  getAllOrders: async () => {
    const { data } = await api.get('/admin/orders');
    return data;
  },

  updateOrderStatus: async (id, status) => {
    const { data } = await api.put(`/admin/orders/${id}`, { status });
    return data;
  },

  // Users
  getUsers: async () => {
    const { data } = await api.get('/admin/users');
    return data;
  },
};

export default adminService;
