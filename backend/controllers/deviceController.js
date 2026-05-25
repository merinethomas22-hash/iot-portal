const Device = require('../models/Device');
const AuditLog = require('../models/AuditLog');

const getAllDevices = async (req, res) => {
  try {
    const devices = await Device.findAll();
    res.json(devices);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getDevice = async (req, res) => {
  try {
    const device = await Device.findByPk(req.params.id);
    if (!device) return res.status(404).json({ message: 'Device not found' });
    res.json(device);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createDevice = async (req, res) => {
  try {
    const { name, type, location, serial_number } = req.body;
    const device = await Device.create({ name, type, location, serial_number, registered_by: req.user.id });
    await AuditLog.create({ user_id: req.user.id, action: 'CREATE_DEVICE', resource: 'device', details: `Created: ${name}`, ip_address: req.ip });
    res.status(201).json({ message: 'Device created', device });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const updateDevice = async (req, res) => {
  try {
    const device = await Device.findByPk(req.params.id);
    if (!device) return res.status(404).json({ message: 'Device not found' });
    await device.update(req.body);
    res.json({ message: 'Device updated', device });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteDevice = async (req, res) => {
  try {
    const device = await Device.findByPk(req.params.id);
    if (!device) return res.status(404).json({ message: 'Device not found' });
    await device.destroy();
    await AuditLog.create({ user_id: req.user.id, action: 'DELETE_DEVICE', resource: 'device', details: `Deleted: ${device.name}`, ip_address: req.ip });
    res.json({ message: 'Device deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAllDevices, getDevice, createDevice, updateDevice, deleteDevice };