const CartModel = require('../models/cart.model');
const ProductModel = require('../models/product.model');

/**
 * Cart controller — handles shopping cart operations for authenticated users.
 */
const CartController = {
  /**
   * GET /api/cart
   * Get the current user's cart with product details and totals.
   */
  async getCart(req, res, next) {
    try {
      const items = await CartModel.getByUserId(req.user.userId);

      const cartTotal = items.reduce(
        (sum, item) => sum + parseFloat(item.item_total),
        0
      );

      res.status(200).json({
        success: true,
        data: {
          items,
          itemCount: items.length,
          cartTotal: parseFloat(cartTotal.toFixed(2)),
        },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * POST /api/cart
   * Add a product to the current user's cart.
   */
  async addToCart(req, res, next) {
    try {
      const { product_id, quantity = 1 } = req.body;

      // Verify product exists and has stock
      const product = await ProductModel.getById(product_id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found.',
        });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock. Only ${product.stock} available.`,
        });
      }

      await CartModel.addItem(req.user.userId, product_id, quantity);

      // Return the full updated cart
      const items = await CartModel.getByUserId(req.user.userId);
      const cartTotal = items.reduce(
        (sum, item) => sum + parseFloat(item.item_total),
        0
      );

      res.status(200).json({
        success: true,
        message: 'Item added to cart.',
        data: {
          items,
          itemCount: items.length,
          cartTotal: parseFloat(cartTotal.toFixed(2)),
        },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * PUT /api/cart/:id
   * Update the quantity of a cart item.
   */
  async updateCartItem(req, res, next) {
    try {
      const { id } = req.params;
      const { quantity } = req.body;

      const updated = await CartModel.updateQuantity(
        parseInt(id, 10),
        req.user.userId,
        quantity
      );

      if (!updated) {
        return res.status(404).json({
          success: false,
          message: 'Cart item not found.',
        });
      }

      // Return the full updated cart
      const items = await CartModel.getByUserId(req.user.userId);
      const cartTotal = items.reduce(
        (sum, item) => sum + parseFloat(item.item_total),
        0
      );

      res.status(200).json({
        success: true,
        message: 'Cart item updated.',
        data: {
          items,
          itemCount: items.length,
          cartTotal: parseFloat(cartTotal.toFixed(2)),
        },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * DELETE /api/cart/:id
   * Remove a specific item from the cart.
   */
  async removeFromCart(req, res, next) {
    try {
      const { id } = req.params;
      const removed = await CartModel.removeItem(
        parseInt(id, 10),
        req.user.userId
      );

      if (!removed) {
        return res.status(404).json({
          success: false,
          message: 'Cart item not found.',
        });
      }

      // Return the full updated cart
      const items = await CartModel.getByUserId(req.user.userId);
      const cartTotal = items.reduce(
        (sum, item) => sum + parseFloat(item.item_total),
        0
      );

      res.status(200).json({
        success: true,
        message: 'Item removed from cart.',
        data: {
          items,
          itemCount: items.length,
          cartTotal: parseFloat(cartTotal.toFixed(2)),
        },
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * DELETE /api/cart/clear
   * Clear all items from the current user's cart.
   */
  async clearCart(req, res, next) {
    try {
      await CartModel.clearCart(req.user.userId);

      res.status(200).json({
        success: true,
        message: 'Cart cleared.',
        data: {
          items: [],
          itemCount: 0,
          cartTotal: 0,
        },
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = CartController;
