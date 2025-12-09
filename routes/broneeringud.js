const express = require('express');
const router = express.Router();
const {
  getBroneeringud,
  getBroneering,
  createBroneering,
  updateBroneering,
  cancelBroneering,
  getVabadAjad
} = require('../controllers/broneeringController');
const { protect } = require('../middleware/auth');

/**
 * @swagger
 * /api/broneeringud/vabad-ajad/{date}:
 *   get:
 *     summary: Get available time slots for a date
 *     tags: [Bookings]
 *     parameters:
 *       - in: path
 *         name: date
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *     responses:
 *       200:
 *         description: Available time slots
 */
router.get('/vabad-ajad/:date', getVabadAjad);

/**
 * @swagger
 * /api/broneeringud:
 *   get:
 *     summary: Get bookings (all for admin, own for client)
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of bookings
 */
router.get('/', protect, getBroneeringud);

/**
 * @swagger
 * /api/broneeringud/{id}:
 *   get:
 *     summary: Get booking by ID
 *     tags: [Bookings]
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
 *         description: Booking details
 */
router.get('/:id', protect, getBroneering);

/**
 * @swagger
 * /api/broneeringud:
 *   post:
 *     summary: Create new booking
 *     tags: [Bookings]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - teenus
 *               - kuupäev
 *               - algusaeg
 *     responses:
 *       201:
 *         description: Booking created
 */
router.post('/', protect, createBroneering);

/**
 * @swagger
 * /api/broneeringud/{id}:
 *   put:
 *     summary: Update booking
 *     tags: [Bookings]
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
 *         description: Booking updated
 */
router.put('/:id', protect, updateBroneering);

/**
 * @swagger
 * /api/broneeringud/{id}:
 *   delete:
 *     summary: Cancel booking (24-hour rule applies for clients)
 *     tags: [Bookings]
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
 *         description: Booking cancelled
 */
router.delete('/:id', protect, cancelBroneering);

module.exports = router;
