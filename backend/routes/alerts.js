const express = require('express');
const router = express.Router();
const { getAllAlerts, resolveAlert } = require('../controllers/alertController');
const auth = require('../middleware/auth');

router.get('/', auth(), getAllAlerts);
router.put('/:id/resolve', auth(['admin', 'engineer']), resolveAlert);

module.exports = router;