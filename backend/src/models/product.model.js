const db = require('../config/db');

/**
 * Product model — database operations for the products table.
 */
const ProductModel = {
  /**
   * Get paginated, filterable, sortable product list.
   * @param {object} options
   * @param {number} [options.page=1]
   * @param {number} [options.limit=12]
   * @param {string} [options.search]
   * @param {number} [options.category]
   * @param {number} [options.minPrice]
   * @param {number} [options.maxPrice]
   * @param {string} [options.sort='created_at']
   * @param {string} [options.order='DESC']
   * @returns {Promise<{ products: object[], total: number, page: number, limit: number, totalPages: number }>}
   */
  async getAll({
    page = 1,
    limit = 12,
    search,
    category,
    minPrice,
    maxPrice,
    sort = 'created_at',
    order = 'DESC',
  } = {}) {
    const conditions = [];
    const values = [];
    let paramIndex = 1;

    if (search) {
      conditions.push(`(p.name ILIKE $${paramIndex} OR p.description ILIKE $${paramIndex})`);
      values.push(`%${search}%`);
      paramIndex++;
    }

    if (category) {
      conditions.push(`p.category_id = $${paramIndex}`);
      values.push(parseInt(category, 10));
      paramIndex++;
    }

    if (minPrice !== undefined && minPrice !== null) {
      conditions.push(`p.price >= $${paramIndex}`);
      values.push(parseFloat(minPrice));
      paramIndex++;
    }

    if (maxPrice !== undefined && maxPrice !== null) {
      conditions.push(`p.price <= $${paramIndex}`);
      values.push(parseFloat(maxPrice));
      paramIndex++;
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    // Whitelist sortable columns to prevent SQL injection
    const allowedSortColumns = ['name', 'price', 'created_at', 'stock'];
    const sortColumn = allowedSortColumns.includes(sort) ? sort : 'created_at';
    const sortOrder = order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    // Count query
    const countResult = await db.query(
      `SELECT COUNT(*)::int AS total FROM products p ${whereClause}`,
      values
    );
    const total = countResult.rows[0].total;

    // Data query
    const offset = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    const dataValues = [...values, parseInt(limit, 10), offset];

    const result = await db.query(
      `SELECT p.*, c.name AS category_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       ${whereClause}
       ORDER BY p.${sortColumn} ${sortOrder}
       LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`,
      dataValues
    );

    const parsedLimit = parseInt(limit, 10);
    return {
      products: result.rows,
      total,
      page: parseInt(page, 10),
      limit: parsedLimit,
      totalPages: Math.ceil(total / parsedLimit),
    };
  },

  /**
   * Get a single product by ID.
   * @param {number} id
   * @returns {Promise<object|null>}
   */
  async getById(id) {
    const result = await db.query(
      `SELECT p.*, c.name AS category_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.id = $1`,
      [id]
    );
    return result.rows[0] || null;
  },

  /**
   * Get featured products (flagged or latest with stock).
   * @returns {Promise<object[]>}
   */
  async getFeatured() {
    const result = await db.query(
      `SELECT p.*, c.name AS category_name
       FROM products p
       LEFT JOIN categories c ON p.category_id = c.id
       WHERE p.is_featured = true AND p.stock > 0
       ORDER BY p.created_at DESC
       LIMIT 12`
    );
    // Fallback: if no featured products, return latest ones
    if (result.rows.length === 0) {
      const fallback = await db.query(
        `SELECT p.*, c.name AS category_name
         FROM products p
         LEFT JOIN categories c ON p.category_id = c.id
         WHERE p.stock > 0
         ORDER BY p.created_at DESC
         LIMIT 12`
      );
      return fallback.rows;
    }
    return result.rows;
  },

  /**
   * Create a new product.
   * @param {object} data
   * @returns {Promise<object>}
   */
  async create(data) {
    const result = await db.query(
      `INSERT INTO products (name, description, price, stock, category_id, image_url, is_featured)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        data.name,
        data.description || null,
        data.price,
        data.stock || 0,
        data.category_id || null,
        data.image_url || null,
        data.is_featured || false,
      ]
    );
    return result.rows[0];
  },

  /**
   * Update a product by ID.
   * @param {number} id
   * @param {object} data - Fields to update.
   * @returns {Promise<object|null>}
   */
  async update(id, data) {
    const allowedFields = ['name', 'description', 'price', 'stock', 'category_id', 'image_url', 'is_featured'];
    const fields = [];
    const values = [];
    let paramIndex = 1;

    for (const field of allowedFields) {
      if (data[field] !== undefined) {
        fields.push(`${field} = $${paramIndex++}`);
        values.push(data[field]);
      }
    }

    if (fields.length === 0) return this.getById(id);

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const result = await db.query(
      `UPDATE products SET ${fields.join(', ')} WHERE id = $${paramIndex} RETURNING *`,
      values
    );
    return result.rows[0] || null;
  },

  /**
   * Delete a product by ID.
   * @param {number} id
   * @returns {Promise<boolean>} True if a row was deleted.
   */
  async delete(id) {
    const result = await db.query('DELETE FROM products WHERE id = $1', [id]);
    return result.rowCount > 0;
  },

  /**
   * Get total product count.
   * @returns {Promise<number>}
   */
  async getCount() {
    const result = await db.query('SELECT COUNT(*)::int AS count FROM products');
    return result.rows[0].count;
  },
};

module.exports = ProductModel;
