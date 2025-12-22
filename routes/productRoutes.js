// // routes/productRoutes.js

// const express = require('express');
// const { getProducts, getProductById } = require('../controllers/productController');

// const router = express.Router();

// router.get('/', getProducts);
// router.get('/:id', getProductById);

// module.exports = router;



const express = require('express');
const { getProducts, getProductById } = require('../controllers/productController');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Products
 *   description: Product management
 */

/**
 * @swagger
 * /api/products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: List of products
 */
router.get('/', getProducts);

/**
 * @swagger
 * /api/products/{id}:
 *   get:
 *     summary: Get product by ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Product found
 */
router.get('/:id', getProductById);

module.exports = router;

