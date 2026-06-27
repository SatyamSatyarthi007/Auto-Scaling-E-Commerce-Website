const db = require('../config/db');

/**
 * Order model — database operations for orders and order_items tables.
 */
const OrderModel = {
  /**
   * Create a new order using a database transaction.
   * Steps: create order row → insert order_items → deduct stock → clear cart.
   * @param {number} userId
   * @param {object[]} items - Array of { product_id, quantity, price }.
   * @param {string} shippingAddress
   * @param {string} paymentMethod
   * @returns {Promise<object>} The created order with its items.
   */
  async create(userId, items, shippingAddress, paymentMethod) {
    const client = await db.getClient();

    try {
      await client.query('BEGIN');

      // Calculate total amount
      const totalAmount = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );

      // 1. Create the order
      const orderResult = await client.query(
        `INSERT INTO orders (user_id, total_amount, shipping_address, payment_method, status)
         VALUES ($1, $2, $3, $4, 'pending')
         RETURNING *`,
        [userId, totalAmount, shippingAddress, paymentMethod]
      );
      const order = orderResult.rows[0];

      // 2. Insert order items and deduct stock
      const orderItems = [];
      for (const item of items) {
        // Deduct stock with a check
        const stockResult = await client.query(
          'UPDATE products SET stock = stock - $1, updated_at = NOW() WHERE id = $2 AND stock >= $1 RETURNING id, stock',
          [item.quantity, item.product_id]
        );

        if (stockResult.rowCount === 0) {
          throw Object.assign(
            new Error(`Insufficient stock for product ID ${item.product_id}`),
            { statusCode: 400 }
          );
        }

        const orderItemResult = await client.query(
          `INSERT INTO order_items (order_id, product_id, quantity, price)
           VALUES ($1, $2, $3, $4)
           RETURNING *`,
          [order.id, item.product_id, item.quantity, item.price]
        );
        orderItems.push(orderItemResult.rows[0]);
      }

      // 3. Clear the user's cart
      await client.query('DELETE FROM cart_items WHERE user_id = $1', [userId]);

      await client.query('COMMIT');

      return { ...order, items: orderItems };
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  },

  /**
   * Get all orders for a specific user.
   * @param {number} userId
   * @returns {Promise<object[]>}
   */
  async getByUserId(userId) {
    const result = await db.query(
      `SELECT o.*,
              json_agg(
                json_build_object(
                  'id', oi.id,
                  'product_id', oi.product_id,
                  'product_name', p.name,
                  'product_image', p.image_url,
                  'quantity', oi.quantity,
                  'price', oi.price
                )
              ) AS items
       FROM orders o
       JOIN order_items oi ON o.id = oi.order_id
       JOIN products p ON oi.product_id = p.id
       WHERE o.user_id = $1
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [userId]
    );
    return result.rows;
  },

  /**
   * Get a single order by ID. Optionally scoped to a specific user.
   * @param {number} orderId
   * @param {number|null} userId - Pass null to skip user check (admin).
   * @returns {Promise<object|null>}
   */
  async getById(orderId, userId = null) {
    let queryText = `
      SELECT o.*,
             json_agg(
               json_build_object(
                 'id', oi.id,
                 'product_id', oi.product_id,
                 'product_name', p.name,
                 'product_image', p.image_url,
                 'quantity', oi.quantity,
                 'price', oi.price
               )
             ) AS items
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      JOIN products p ON oi.product_id = p.id
      WHERE o.id = $1`;

    const params = [orderId];

    if (userId !== null) {
      queryText += ' AND o.user_id = $2';
      params.push(userId);
    }

    queryText += ' GROUP BY o.id';

    const result = await db.query(queryText, params);
    return result.rows[0] || null;
  },

  /**
   * Get all orders (admin). Includes user info.
   * @returns {Promise<object[]>}
   */
  async getAll() {
    const result = await db.query(
      `SELECT o.*,
              u.name AS user_name,
              u.email AS user_email,
              json_agg(
                json_build_object(
                  'id', oi.id,
                  'product_id', oi.product_id,
                  'product_name', p.name,
                  'quantity', oi.quantity,
                  'price', oi.price
                )
              ) AS items
       FROM orders o
       JOIN users u ON o.user_id = u.id
       JOIN order_items oi ON o.id = oi.order_id
       JOIN products p ON oi.product_id = p.id
       GROUP BY o.id, u.name, u.email
       ORDER BY o.created_at DESC`
    );
    return result.rows;
  },

  /**
   * Update the status of an order.
   * @param {number} orderId
   * @param {string} status
   * @returns {Promise<object|null>}
   */
  async updateStatus(orderId, status) {
    const result = await db.query(
      `UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *`,
      [status, orderId]
    );
    return result.rows[0] || null;
  },

  /**
   * Get aggregate order statistics.
   * @returns {Promise<{ totalOrders: number, totalRevenue: number, pendingOrders: number }>}
   */
  async getStats() {
    const result = await db.query(
      `SELECT
         COUNT(*)::int AS total_orders,
         COALESCE(SUM(total_amount), 0)::numeric AS total_revenue,
         COUNT(*) FILTER (WHERE status = 'pending')::int AS pending_orders
       FROM orders`
    );
    return {
      totalOrders: result.rows[0].total_orders,
      totalRevenue: parseFloat(result.rows[0].total_revenue),
      pendingOrders: result.rows[0].pending_orders,
    };
  },
};

module.exports = OrderModel;
