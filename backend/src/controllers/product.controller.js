const ProductModel = require('../models/product.model');

/**
 * Product controller — handles public product endpoints.
 */
const ProductController = {
  /**
   * GET /api/products
   * Get all products with pagination, search, filtering, and sorting.
   */
  async getAllProducts(req, res, next) {
    try {
      const {
        page = 1,
        limit = 12,
        search,
        category,
        min_price,
        max_price,
        sort = 'created_at',
        order = 'DESC',
      } = req.query;

      const result = await ProductModel.getAll({
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        search,
        category,
        minPrice: min_price,
        maxPrice: max_price,
        sort,
        order,
      });

      res.status(200).json({
        success: true,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/products/featured
   * Get featured products.
   */
  async getFeaturedProducts(req, res, next) {
    try {
      const products = await ProductModel.getFeatured();

      res.status(200).json({
        success: true,
        data: { products },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/products/:id
   * Get a single product by ID.
   */
  async getProductById(req, res, next) {
    try {
      const { id } = req.params;
      const product = await ProductModel.getById(parseInt(id, 10));

      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found.',
        });
      }

      res.status(200).json({
        success: true,
        data: { product },
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = ProductController;
