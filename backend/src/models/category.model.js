const db = require('../config/db');

/**
 * Category model — database operations for the categories table.
 */
const CategoryModel = {
  /**
   * Get all categories with product count.
   * @returns {Promise<object[]>}
   */
  async getAll() {
    const result = await db.query(
      `SELECT c.*, COUNT(p.id)::int AS product_count
       FROM categories c
       LEFT JOIN products p ON c.id = p.category_id
       GROUP BY c.id
       ORDER BY c.name ASC`
    );
    return result.rows;
  },

  /**
   * Get a single category by ID.
   * @param {number} id
   * @returns {Promise<object|null>}
   */
  async getById(id) {
    const result = await db.query('SELECT * FROM categories WHERE id = $1', [id]);
    return result.rows[0] || null;
  },

  /**
   * Get products belonging to a category with pagination.
   * @param {number} categoryId
   * @param {object} options
   * @param {number} [options.page=1]
   * @param {number} [options.limit=12]
   * @returns {Promise<{ products: object[], total: number, page: number, limit: number, totalPages: number }>}
   */
  async getProductsByCategory(categoryId, { page = 1, limit = 12 } = {}) {
    const parsedPage = parseInt(page, 10);
    const parsedLimit = parseInt(limit, 10);
    const offset = (parsedPage - 1) * parsedLimit;

    const countResult = await db.query(
      'SELECT COUNT(*)::int AS total FROM products WHERE category_id = $1',
      [categoryId]
    );
    const total = countResult.rows[0].total;

    const result = await db.query(
      `SELECT p.*, c.name AS category_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.category_id = $1
       ORDER BY p.created_at DESC
       LIMIT $2 OFFSET $3`,
      [categoryId, parsedLimit, offset]
    );

    return {
      products: result.rows,
      total,
      page: parsedPage,
      limit: parsedLimit,
      totalPages: Math.ceil(total / parsedLimit),
    };
  },
};

module.exports = CategoryModel;
