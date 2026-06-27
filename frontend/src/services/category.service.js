import api from './api';

const categoryService = {
  getCategories: async () => {
    const { data } = await api.get('/categories');
    return data;
  },

  getCategoryProducts: async (id, params = {}) => {
    const { data } = await api.get(`/categories/${id}/products`, { params });
    return data;
  },
};

export default categoryService;
