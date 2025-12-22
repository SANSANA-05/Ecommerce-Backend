// // routes/orderRoutes.js

// const express = require('express');
// const { addOrderItems, getOrderById } = require('../controllers/orderController');
// const { protect } = require('../middleware/authMiddleware');

// const router = express.Router();

// router.post('/', protect, addOrderItems);
// router.get('/:id', protect, getOrderById);

// module.exports = router;


const express = require('express');
const { addOrderItems, getOrderById } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Order management
 */

/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Create new order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Order created
 */
router.post('/', protect, addOrderItems);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Get order by ID
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Order details
 */
router.get('/:id', protect, getOrderById);

module.exports = router;
