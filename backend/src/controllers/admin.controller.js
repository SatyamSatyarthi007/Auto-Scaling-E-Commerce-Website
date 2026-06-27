const UserModel = require('../models/user.model');
const ProductModel = require('../models/product.model');
const OrderModel = require('../models/order.model');

/**
 * Admin controller — handles admin-only dashboard, product management,
 * order management, and user listing.
 */
const AdminController = {
  /**
   * GET /api/admin/stats
   * Get dashboard statistics: total users, products, orders, revenue.
   */
  async getDashboardStats(req, res, next) {
    try {
      const [userCount, productCount, orderStats] = await Promise.all([
        UserModel.getCount(),
        ProductModel.getCount(),
        OrderModel.getStats(),
      ]);

      res.status(200).json({
        success: true,
        data: {
          totalUsers: userCount,
          totalProducts: productCount,
          totalOrders: orderStats.totalOrders,
          totalRevenue: orderStats.totalRevenue,
          pendingOrders: orderStats.pendingOrders,
        },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * POST /api/admin/products
   * Create a new product.
   */
  async createProduct(req, res, next) {
    try {
      const product = await ProductModel.create(req.body);

      res.status(201).json({
        success: true,
        message: 'Product created successfully.',
        data: { product },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * PUT /api/admin/products/:id
   * Update an existing product.
   */
  async updateProduct(req, res, next) {
    try {
      const { id } = req.params;

      // Check if product exists
      const existing = await ProductModel.getById(parseInt(id, 10));
      if (!existing) {
        return res.status(404).json({
          success: false,
          message: 'Product not found.',
        });
      }

      const product = await ProductModel.update(parseInt(id, 10), req.body);

      res.status(200).json({
        success: true,
        message: 'Product updated successfully.',
        data: { product },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * DELETE /api/admin/products/:id
   * Delete a product.
   */
  async deleteProduct(req, res, next) {
    try {
      const { id } = req.params;

      const deleted = await ProductModel.delete(parseInt(id, 10));
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Product not found.',
        });
      }

      res.status(200).json({
        success: true,
        message: 'Product deleted successfully.',
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/admin/orders
   * Get all orders (with user info and items).
   */
  async getAllOrders(req, res, next) {
    try {
      const orders = await OrderModel.getAll();

      res.status(200).json({
        success: true,
        data: { orders },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * PUT /api/admin/orders/:id/status
   * Update the status of an order.
   */
  async updateOrderStatus(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const order = await OrderModel.updateStatus(parseInt(id, 10), status);
      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found.',
        });
      }

      res.status(200).json({
        success: true,
        message: `Order status updated to '${status}'.`,
        data: { order },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/admin/users
   * Get all users.
   */
  async getAllUsers(req, res, next) {
    try {
      const users = await UserModel.getAll();

      res.status(200).json({
        success: true,
        data: { users },
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = AdminController;
