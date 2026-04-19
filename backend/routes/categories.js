const express = require('express');
const router = express.Router();
const { auth, admin } = require('../middleware/auth');
const categoryController = require('../controllers/categoryController');

// Get all categories (Public)
router.get('/', categoryController.getCategories);

// Create a category (Admin only)
router.post('/', auth, admin, categoryController.createCategory);

module.exports = router;
