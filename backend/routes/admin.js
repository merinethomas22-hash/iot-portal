const express = require('express');
const router = express.Router();
const { getStats, getAllUsers, toggleUser, getAuditLogs } = require('../controllers/adminController');
const auth = require('../middleware/auth');

router.get('/stats', auth(['admin']), getStats);
router.get('/users', auth(['admin']), getAllUsers);
router.put('/users/:id/toggle', auth(['admin']), toggleUser);
router.get('/audit-logs', auth(['admin']), getAuditLogs);

module.exports = router;