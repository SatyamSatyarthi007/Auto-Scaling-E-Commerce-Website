const CategoryModel = require('../models/category.model');

/**
 * Category controller — handles category listing and category-product queries.
 */
const CategoryController = {
  /**
   * GET /api/categories
   * Get all categories with product counts.
   */
  async getAllCategories(req, res, next) {
    try {
      const categories = await CategoryModel.getAll();

      res.status(200).json({
        success: true,
        data: { categories },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/categories/:id/products
   * Get products belonging to a specific category with pagination.
   */
  async getCategoryProducts(req, res, next) {
    try {
      const { id } = req.params;
      const { page = 1, limit = 12 } = req.query;

      // Verify category exists
      const category = await CategoryModel.getById(parseInt(id, 10));
      if (!category) {
        return res.status(404).json({
          success: false,
          message: 'Category not found.',
        });
      }

      const result = await CategoryModel.getProductsByCategory(
        parseInt(id, 10),
        { page: parseInt(page, 10), limit: parseInt(limit, 10) }
      );

      res.status(200).json({
        success: true,
        data: { category, ...result },
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = CategoryController;
