const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Telemetry = sequelize.define('Telemetry', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  device_id: { type: DataTypes.INTEGER, allowNull: false },
  temperature: { type: DataTypes.FLOAT },
  battery: { type: DataTypes.FLOAT },
  cpu_usage: { type: DataTypes.FLOAT },
  memory_usage: { type: DataTypes.FLOAT },
  signal_strength: { type: DataTypes.FLOAT }
}, { tableName: 'telemetry', timestamps: true });

module.exports = Telemetry;