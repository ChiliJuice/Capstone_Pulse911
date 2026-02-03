const express = require('express');
const {
  createIncident,
  getIncidents,
  getIncident,
  getUserIncidents,
  getIncidentsByTown,
  updateIncident,
  updateIncidentStatus,
  deleteIncident,
} = require('../controllers/incident.controller');
const { protect } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');
const upload = require('../utils/upload');

const router = express.Router();

// All routes require authentication
router.use(protect);

/**
 * @swagger
 * /api/incidents:
 *   post:
 *     summary: Create a new incident report
 *     tags: [Incidents]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - category
 *               - location
 *               - address
 *               - town
 *             properties:
 *               title:
 *                 type: string
 *                 description: Title of the incident
 *               description:
 *                 type: string
 *                 description: Detailed description of the incident
 *               category:
 *                 type: string
 *                 enum: [fire, flood, earthquake, accident, medical, crime, other]
 *                 description: Category of the incident
 *               severity:
 *                 type: string
 *                 enum: [low, medium, high, critical]
 *                 description: Severity level (optional, defaults to medium)
 *               location:
 *                 type: string
 *                 description: "Longitude,Latitude coordinates"
 *               address:
 *                 type: string
 *                 description: Human-readable address
 *               town:
 *                 type: string
 *                 description: Town/city name
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Image files (at least one image or video required)
 *               videos:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Video files (at least one image or video required)
 *     responses:
 *       201:
 *         description: Incident created successfully
 */
router.post('/', upload.fields([
  { name: 'images', maxCount: 5 },
  { name: 'videos', maxCount: 2 }
]), createIncident);

/**
 * @swagger
 * /api/incidents:
 *   get:
 *     summary: Get all incidents
 *     tags: [Incidents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Items per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Filter by status
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *       - in: query
 *         name: town
 *         schema:
 *           type: string
 *         description: Filter by town
 *     responses:
 *       200:
 *         description: List of incidents
 */
router.get('/', getIncidents);

/**
 * @swagger
 * /api/incidents/user:
 *   get:
 *     summary: Get user's reported incidents
 *     tags: [Incidents]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of user's incidents
 */
router.get('/user', getUserIncidents);

/**
 * @swagger
 * /api/incidents/town/{town}:
 *   get:
 *     summary: Get incidents by town
 *     tags: [Incidents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: town
 *         required: true
 *         schema:
 *           type: string
 *         description: Town name
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Items per page
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Filter by status
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *     responses:
 *       200:
 *         description: List of incidents in the town
 */
router.get('/town/:town', getIncidentsByTown);

/**
 * @swagger
 * /api/incidents/{id}:
 *   get:
 *     summary: Get incident by ID
 *     tags: [Incidents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Incident ID
 *     responses:
 *       200:
 *         description: Incident details
 */
router.get('/:id', getIncident);

/**
 * @swagger
 * /api/incidents/{id}:
 *   put:
 *     summary: Update incident
 *     tags: [Incidents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Incident ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [reported, investigating, resolved, closed]
 *               assignedTo:
 *                 type: string
 *               message:
 *                 type: string
 *     responses:
 *       200:
 *         description: Incident updated successfully
 */
router.put('/:id', requireRole('admin'), updateIncident);

/**
 * @swagger
 * /api/incidents/{id}/status:
 *   patch:
 *     summary: Update incident status
 *     tags: [Incidents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Incident ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [reported, investigating, resolved, closed]
 *               message:
 *                 type: string
 *                 description: Update message
 *     responses:
 *       200:
 *         description: Incident status updated successfully
 */
router.patch('/:id/status', requireRole('admin'), updateIncidentStatus);

/**
 * @swagger
 * /api/incidents/{id}:
 *   delete:
 *     summary: Delete incident
 *     tags: [Incidents]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Incident ID
 *     responses:
 *       200:
 *         description: Incident deleted successfully
 */
router.delete('/:id', requireRole('admin'), deleteIncident);

module.exports = router;