const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Alert = sequelize.define('Alert', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  device_id: { type: DataTypes.INTEGER, allowNull: false },
  type: { type: DataTypes.ENUM('offline', 'high_temp', 'low_battery', 'high_cpu', 'custom') },
  message: { type: DataTypes.STRING(255) },
  severity: { type: DataTypes.ENUM('low', 'medium', 'high', 'critical'), defaultValue: 'medium' },
  is_resolved: { type: DataTypes.BOOLEAN, defaultValue: false },
  resolved_by: { type: DataTypes.INTEGER }
}, { tableName: 'alerts', timestamps: true });

module.exports = Alert;