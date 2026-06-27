const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/admin.controller');
const { authenticate, authorize } = require('../middleware/auth');
const {
  validateProduct,
  validateProductUpdate,
  validateOrderStatus,
} = require('../middleware/validate');

// All admin routes require authentication + admin role
router.use(authenticate, authorize('admin'));

/**
 * @route   GET /api/admin/stats
 * @desc    Get dashboard statistics
 * @access  Admin
 */
router.get('/stats', AdminController.getDashboardStats);

// --- Product management ---

/**
 * @route   POST /api/admin/products
 * @desc    Create a new product
 * @access  Admin
 */
router.post('/products', validateProduct, AdminController.createProduct);

/**
 * @route   PUT /api/admin/products/:id
 * @desc    Update a product
 * @access  Admin
 */
router.put('/products/:id', validateProductUpdate, AdminController.updateProduct);

/**
 * @route   DELETE /api/admin/products/:id
 * @desc    Delete a product
 * @access  Admin
 */
router.delete('/products/:id', AdminController.deleteProduct);

// --- Order management ---

/**
 * @route   GET /api/admin/orders
 * @desc    Get all orders
 * @access  Admin
 */
router.get('/orders', AdminController.getAllOrders);

/**
 * @route   PUT /api/admin/orders/:id/status
 * @desc    Update an order's status
 * @access  Admin
 */
router.put('/orders/:id/status', validateOrderStatus, AdminController.updateOrderStatus);

// --- User management ---

/**
 * @route   GET /api/admin/users
 * @desc    Get all users
 * @access  Admin
 */
router.get('/users', AdminController.getAllUsers);

module.exports = router;
