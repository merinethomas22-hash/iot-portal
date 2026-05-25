const Alert = require('../models/Alert');

const getAllAlerts = async (req, res) => {
  try {
    const alerts = await Alert.findAll({ order: [['createdAt', 'DESC']] });
    res.json(alerts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const resolveAlert = async (req, res) => {
  try {
    const alert = await Alert.findByPk(req.params.id);
    if (!alert) return res.status(404).json({ message: 'Alert not found' });
    await alert.update({ is_resolved: true, resolved_by: req.user.id });
    res.json({ message: 'Alert resolved' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAllAlerts, resolveAlert };