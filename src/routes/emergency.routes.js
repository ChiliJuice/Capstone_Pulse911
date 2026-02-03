const express = require('express');
const { getEmergencyContacts } = require('../controllers/emergency.controller');

const router = express.Router();

/**
 * @swagger
 * /api/emergencies:
 *   get:
 *     summary: Get emergency contact numbers
 *     tags: [Emergencies]
 *     responses:
 *       200:
 *         description: List of emergency contacts
 */
router.get('/', getEmergencyContacts);

module.exports = router;