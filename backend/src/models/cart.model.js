const db = require('../config/db');

/**
 * Cart model — database operations for the cart_items table.
 */
const CartModel = {
  /**
   * Get all cart items for a user with product details (JOIN).
   * @param {number} userId
   * @returns {Promise<object[]>}
   */
  async getByUserId(userId) {
    const result = await db.query(
      `SELECT ci.id, ci.quantity, ci.created_at,
              p.id AS product_id, p.name, p.description, p.price,
              p.image_url, p.stock,
              (ci.quantity * p.price) AS item_total
       FROM cart_items ci
       JOIN products p ON ci.product_id = p.id
       WHERE ci.user_id = $1
       ORDER BY ci.created_at DESC`,
      [userId]
    );
    return result.rows;
  },

  /**
   * Add an item to the user's cart. If the product already exists in the cart,
   * increment the quantity instead.
   * @param {number} userId
   * @param {number} productId
   * @param {number} [quantity=1]
   * @returns {Promise<object>} The cart item row.
   */
  async addItem(userId, productId, quantity = 1) {
    // Check if item already in cart
    const existing = await db.query(
      'SELECT id, quantity FROM cart_items WHERE user_id = $1 AND product_id = $2',
      [userId, productId]
    );

    if (existing.rows.length > 0) {
      const newQty = existing.rows[0].quantity + quantity;
      const result = await db.query(
        'UPDATE cart_items SET quantity = $1 WHERE id = $2 RETURNING *',
        [newQty, existing.rows[0].id]
      );
      return result.rows[0];
    }

    const result = await db.query(
      'INSERT INTO cart_items (user_id, product_id, quantity) VALUES ($1, $2, $3) RETURNING *',
      [userId, productId, quantity]
    );
    return result.rows[0];
  },

  /**
   * Update the quantity of a specific cart item. Ensures ownership.
   * @param {number} cartItemId
   * @param {number} userId
   * @param {number} quantity
   * @returns {Promise<object|null>}
   */
  async updateQuantity(cartItemId, userId, quantity) {
    const result = await db.query(
      'UPDATE cart_items SET quantity = $1 WHERE id = $2 AND user_id = $3 RETURNING *',
      [quantity, cartItemId, userId]
    );
    return result.rows[0] || null;
  },

  /**
   * Remove a specific cart item. Ensures ownership.
   * @param {number} cartItemId
   * @param {number} userId
   * @returns {Promise<boolean>}
   */
  async removeItem(cartItemId, userId) {
    const result = await db.query(
      'DELETE FROM cart_items WHERE id = $1 AND user_id = $2',
      [cartItemId, userId]
    );
    return result.rowCount > 0;
  },

  /**
   * Remove all cart items for a user.
   * @param {number} userId
   * @returns {Promise<void>}
   */
  async clearCart(userId) {
    await db.query('DELETE FROM cart_items WHERE user_id = $1', [userId]);
  },
};

module.exports = CartModel;
