const express = require('express');
const router = express.Router();
const { sendTelemetry, getDeviceTelemetry } = require('../controllers/telemetryController');
const auth = require('../middleware/auth');

router.post('/', sendTelemetry);
router.get('/:device_id', auth(), getDeviceTelemetry);

module.exports = router;