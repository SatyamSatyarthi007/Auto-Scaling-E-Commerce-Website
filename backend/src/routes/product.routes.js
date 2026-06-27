const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/product.controller');
const { validatePagination } = require('../middleware/validate');

/**
 * @route   GET /api/products
 * @desc    Get all products (with pagination, search, filtering, sorting)
 * @access  Public
 */
router.get('/', validatePagination, ProductController.getAllProducts);

/**
 * @route   GET /api/products/featured
 * @desc    Get featured products
 * @access  Public
 */
router.get('/featured', ProductController.getFeaturedProducts);

/**
 * @route   GET /api/products/:id
 * @desc    Get a single product by ID
 * @access  Public
 */
router.get('/:id', ProductController.getProductById);

module.exports = router;
