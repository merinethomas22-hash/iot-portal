const express = require('express');
const router = express.Router();
const { getAllIncidents, createIncident, updateIncident } = require('../controllers/incidentController');
const auth = require('../middleware/auth');

router.get('/', auth(), getAllIncidents);
router.post('/', auth(['admin', 'engineer']), createIncident);
router.put('/:id', auth(['admin', 'engineer']), updateIncident);

module.exports = router;