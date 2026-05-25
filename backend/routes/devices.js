const express = require('express');
const router = express.Router();
const { getAllDevices, getDevice, createDevice, updateDevice, deleteDevice } = require('../controllers/deviceController');
const auth = require('../middleware/auth');

router.get('/', auth(), getAllDevices);
router.get('/:id', auth(), getDevice);
router.post('/', auth(['admin', 'engineer']), createDevice);
router.put('/:id', auth(['admin', 'engineer']), updateDevice);
router.delete('/:id', auth(['admin']), deleteDevice);

module.exports = router;