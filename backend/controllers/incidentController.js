const Incident = require('../models/Incident');

const getAllIncidents = async (req, res) => {
  try {
    const incidents = await Incident.findAll({ order: [['createdAt', 'DESC']] });
    res.json(incidents);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const createIncident = async (req, res) => {
  try {
    const { title, description, device_id, assigned_to, priority } = req.body;
    const incident = await Incident.create({ title, description, device_id, assigned_to, priority, created_by: req.user.id });
    res.status(201).json({ message: 'Incident created', incident });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const updateIncident = async (req, res) => {
  try {
    const incident = await Incident.findByPk(req.params.id);
    if (!incident) return res.status(404).json({ message: 'Incident not found' });
    await incident.update(req.body);
    res.json({ message: 'Incident updated', incident });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAllIncidents, createIncident, updateIncident };