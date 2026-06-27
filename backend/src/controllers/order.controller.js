const OrderModel = require('../models/order.model');
const CartModel = require('../models/cart.model');

/**
 * Order controller — handles order creation and retrieval for authenticated users.
 */
const OrderController = {
  /**
   * POST /api/orders
   * Create a new order from the user's current cart.
   */
  async createOrder(req, res, next) {
    try {
      const { shipping_address, payment_method } = req.body;
      const userId = req.user.userId;

      // Get user's cart items
      const cartItems = await CartModel.getByUserId(userId);

      if (cartItems.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Your cart is empty. Add items before placing an order.',
        });
      }

      // Prepare items for order creation
      const orderItems = cartItems.map((item) => ({
        product_id: item.product_id,
        quantity: item.quantity,
        price: parseFloat(item.price),
      }));

      // Create order (transaction handles stock deduction and cart clearing)
      const order = await OrderModel.create(
        userId,
        orderItems,
        shipping_address,
        payment_method
      );

      res.status(201).json({
        success: true,
        message: 'Order placed successfully.',
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/orders
   * Get all orders for the authenticated user.
   */
  async getUserOrders(req, res, next) {
    try {
      const orders = await OrderModel.getByUserId(req.user.userId);

      res.status(200).json({
        success: true,
        data: { orders },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/orders/:id
   * Get a specific order by ID (scoped to the authenticated user).
   */
  async getOrderById(req, res, next) {
    try {
      const { id } = req.params;
      const order = await OrderModel.getById(
        parseInt(id, 10),
        req.user.userId
      );

      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found.',
        });
      }

      res.status(200).json({
        success: true,
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = OrderController;
