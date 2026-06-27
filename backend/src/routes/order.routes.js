const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/order.controller');
const { authenticate } = require('../middleware/auth');
const { validateOrder } = require('../middleware/validate');

// All order routes require authentication
router.use(authenticate);

/**
 * @route   POST /api/orders
 * @desc    Create a new order (checkout)
 * @access  Private
 */
router.post('/', validateOrder, OrderController.createOrder);

/**
 * @route   GET /api/orders
 * @desc    Get current user's orders
 * @access  Private
 */
router.get('/', OrderController.getUserOrders);

/**
 * @route   GET /api/orders/:id
 * @desc    Get a specific order by ID
 * @access  Private
 */
router.get('/:id', OrderController.getOrderById);

module.exports = router;
