const Telemetry = require('../models/Telemetry');
const Device = require('../models/Device');
const Alert = require('../models/Alert');

const sendTelemetry = async (req, res) => {
  try {
    const { device_id, temperature, battery, cpu_usage, memory_usage, signal_strength } = req.body;
    const device = await Device.findByPk(device_id);
    if (!device) return res.status(404).json({ message: 'Device not found' });
    const telemetry = await Telemetry.create({ device_id, temperature, battery, cpu_usage, memory_usage, signal_strength });
    await device.update({ status: 'online', last_seen: new Date() });
    if (temperature > 80) await Alert.create({ device_id, type: 'high_temp', message: `High temp: ${temperature}C`, severity: 'high' });
    if (battery < 20) await Alert.create({ device_id, type: 'low_battery', message: `Low battery: ${battery}%`, severity: 'medium' });
    if (cpu_usage > 90) await Alert.create({ device_id, type: 'high_cpu', message: `High CPU: ${cpu_usage}%`, severity: 'high' });
    res.status(201).json({ message: 'Telemetry recorded', telemetry });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getDeviceTelemetry = async (req, res) => {
  try {
    const telemetry = await Telemetry.findAll({
      where: { device_id: req.params.device_id },
      order: [['createdAt', 'DESC']],
      limit: 50
    });
    res.json(telemetry);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { sendTelemetry, getDeviceTelemetry };