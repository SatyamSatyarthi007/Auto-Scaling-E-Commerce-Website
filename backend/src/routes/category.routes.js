const express = require('express');
const router = express.Router();
const CategoryController = require('../controllers/category.controller');
const { validatePagination } = require('../middleware/validate');

/**
 * @route   GET /api/categories
 * @desc    Get all categories with product counts
 * @access  Public
 */
router.get('/', CategoryController.getAllCategories);

/**
 * @route   GET /api/categories/:id/products
 * @desc    Get products belonging to a specific category
 * @access  Public
 */
router.get('/:id/products', validatePagination, CategoryController.getCategoryProducts);

module.exports = router;
