const express = require('express');
const {
  createHazard,
  getHazards,
  getHazard,
  updateHazard,
  deleteHazard,
  addHazardNews,
} = require('../controllers/hazard.controller');
const { protect } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');

const router = express.Router();

/**
 * @swagger
 * /api/hazards:
 *   post:
 *     summary: Create a new hazard
 *     tags: [Hazards]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - type
 *               - location
 *               - address
 *               - town
 *               - startDate
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               type:
 *                 type: string
 *                 enum: [flood, earthquake, fire, storm, landslide, drought, other]
 *               severity:
 *                 type: string
 *                 enum: [low, medium, high, critical]
 *               location:
 *                 type: string
 *                 description: "Longitude,Latitude"
 *               address:
 *                 type: string
 *               town:
 *                 type: string
 *               radius:
 *                 type: number
 *               startDate:
 *                 type: string
 *                 format: date
 *               endDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Hazard created successfully
 */
router.post('/', protect, requireRole('admin'), createHazard);

/**
 * @swagger
 * /api/hazards:
 *   get:
 *     summary: Get hazards
 *     tags: [Hazards]
 *     parameters:
 *       - in: query
 *         name: town
 *         schema:
 *           type: string
 *         description: Filter by town
 *       - in: query
 *         name: latitude
 *         schema:
 *           type: number
 *         description: Latitude for location search
 *       - in: query
 *         name: longitude
 *         schema:
 *           type: number
 *         description: Longitude for location search
 *       - in: query
 *         name: radius
 *         schema:
 *           type: number
 *         description: Search radius in meters
 *     responses:
 *       200:
 *         description: List of hazards
 */
router.get('/', getHazards);

/**
 * @swagger
 * /api/hazards/{id}:
 *   get:
 *     summary: Get hazard by ID
 *     tags: [Hazards]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Hazard ID
 *     responses:
 *       200:
 *         description: Hazard details
 */
router.get('/:id', getHazard);

/**
 * @swagger
 * /api/hazards/{id}:
 *   put:
 *     summary: Update hazard
 *     tags: [Hazards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Hazard ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [active, resolved, warning]
 *               endDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Hazard updated successfully
 */
router.put('/:id', protect, requireRole('admin'), updateHazard);

/**
 * @swagger
 * /api/hazards/{id}:
 *   delete:
 *     summary: Delete hazard
 *     tags: [Hazards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Hazard ID
 *     responses:
 *       200:
 *         description: Hazard deleted successfully
 */
router.delete('/:id', protect, requireRole('admin'), deleteHazard);

/**
 * @swagger
 * /api/hazards/{id}/news:
 *   post:
 *     summary: Add news to hazard
 *     tags: [Hazards]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Hazard ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - content
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               source:
 *                 type: string
 *               url:
 *                 type: string
 *     responses:
 *       200:
 *         description: News added successfully
 */
router.post('/:id/news', protect, requireRole('admin'), addHazardNews);

module.exports = router;