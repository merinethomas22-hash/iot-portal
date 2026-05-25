const User = require('../models/User');
const Device = require('../models/Device');
const Alert = require('../models/Alert');
const Incident = require('../models/Incident');
const AuditLog = require('../models/AuditLog');

const getStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalDevices = await Device.count();
    const onlineDevices = await Device.count({ where: { status: 'online' } });
    const openAlerts = await Alert.count({ where: { is_resolved: false } });
    const openIncidents = await Incident.count({ where: { status: 'open' } });
    res.json({ totalUsers, totalDevices, onlineDevices, openAlerts, openIncidents });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({ attributes: { exclude: ['password'] } });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const toggleUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await user.update({ is_active: !user.is_active });
    res.json({ message: 'User updated' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getAuditLogs = async (req, res) => {
  try {
    const logs = await AuditLog.findAll({ order: [['createdAt', 'DESC']], limit: 100 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getStats, getAllUsers, toggleUser, getAuditLogs };