const express = require('express');
const router = express.Router();
const {
  getTeenused,
  getTeenus,
  createTeenus,
  updateTeenus,
  deleteTeenus
} = require('../controllers/teenusController');
const { protect, adminOnly } = require('../middleware/auth');

/**
 * @swagger
 * /api/teenused:
 *   get:
 *     summary: Get all services
 *     tags: [Services]
 *     responses:
 *       200:
 *         description: List of services
 */
router.get('/', getTeenused);

/**
 * @swagger
 * /api/teenused/{id}:
 *   get:
 *     summary: Get service by ID
 *     tags: [Services]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Service details
 */
router.get('/:id', getTeenus);

/**
 * @swagger
 * /api/teenused:
 *   post:
 *     summary: Create new service (Admin only)
 *     tags: [Services]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nimi
 *               - kirjeldus
 *               - kestus
 *               - hind
 *               - kategooria
 *     responses:
 *       201:
 *         description: Service created
 */
router.post('/', protect, adminOnly, createTeenus);

/**
 * @swagger
 * /api/teenused/{id}:
 *   put:
 *     summary: Update service (Admin only)
 *     tags: [Services]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Service updated
 */
router.put('/:id', protect, adminOnly, updateTeenus);

/**
 * @swagger
 * /api/teenused/{id}:
 *   delete:
 *     summary: Delete service (Admin only)
 *     tags: [Services]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Service deleted
 */
router.delete('/:id', protect, adminOnly, deleteTeenus);

module.exports = router;
