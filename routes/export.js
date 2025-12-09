const express = require('express');
const router = express.Router();
const {
  exportTeenusedXML,
  exportBroneeringudXML,
  importTeenusedXML
} = require('../controllers/exportController');
const { protect, adminOnly } = require('../middleware/auth');

/**
 * @swagger
 * /api/export/teenused:
 *   get:
 *     summary: Export services to XML
 *     tags: [Export]
 *     responses:
 *       200:
 *         description: XML file with services
 *         content:
 *           application/xml:
 *             schema:
 *               type: string
 */
router.get('/teenused', exportTeenusedXML);

/**
 * @swagger
 * /api/export/broneeringud:
 *   get:
 *     summary: Export bookings to XML (Admin only)
 *     tags: [Export]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: XML file with bookings
 *         content:
 *           application/xml:
 *             schema:
 *               type: string
 */
router.get('/broneeringud', protect, adminOnly, exportBroneeringudXML);

/**
 * @swagger
 * /api/export/import-teenused:
 *   post:
 *     summary: Import services from XML (Demo - Admin only)
 *     tags: [Export]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Services parsed from XML
 */
router.post('/import-teenused', protect, adminOnly, importTeenusedXML);

module.exports = router;
