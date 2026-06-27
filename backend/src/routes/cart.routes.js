const express = require('express');
const router = express.Router();
const CartController = require('../controllers/cart.controller');
const { authenticate } = require('../middleware/auth');
const { validateCartAdd, validateCartUpdate } = require('../middleware/validate');

// All cart routes require authentication
router.use(authenticate);

/**
 * @route   GET /api/cart
 * @desc    Get current user's cart
 * @access  Private
 */
router.get('/', CartController.getCart);

/**
 * @route   POST /api/cart
 * @desc    Add item to cart
 * @access  Private
 */
router.post('/', validateCartAdd, CartController.addToCart);

/**
 * @route   DELETE /api/cart/clear
 * @desc    Clear all items from cart
 * @access  Private
 * @note    This route MUST come before /:id to avoid matching 'clear' as an id
 */
router.delete('/clear', CartController.clearCart);

/**
 * @route   PUT /api/cart/:id
 * @desc    Update cart item quantity
 * @access  Private
 */
router.put('/:id', validateCartUpdate, CartController.updateCartItem);

/**
 * @route   DELETE /api/cart/:id
 * @desc    Remove item from cart
 * @access  Private
 */
router.delete('/:id', CartController.removeFromCart);

module.exports = router;
