const express = require('express');
const router = express.Router();
const { auth, admin } = require('../middleware/auth');
const productController = require('../controllers/productController');

// Get all products (Public)
router.get('/', productController.getProducts);

// Create a product (Admin only)
router.post('/', auth, admin, productController.createProduct);

// Update a product (Admin only)
router.put('/:id', auth, admin, productController.updateProduct);

// Delete a product (Admin only)
router.delete('/:id', auth, admin, productController.deleteProduct);

module.exports = router;
