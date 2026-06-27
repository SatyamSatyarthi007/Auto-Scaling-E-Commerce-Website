import api from './api';

const productService = {
  getProducts: async (params = {}) => {
    const { data } = await api.get('/products', { params });
    return data;
  },

  getProduct: async (id) => {
    const { data } = await api.get(`/products/${id}`);
    return data;
  },

  getFeatured: async () => {
    const { data } = await api.get('/products', { params: { featured: true, limit: 8 } });
    return data;
  },
};

export default productService;
