const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Device = sequelize.define('Device', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  type: { type: DataTypes.STRING(50), allowNull: false },
  location: { type: DataTypes.STRING(150) },
  status: { type: DataTypes.ENUM('online', 'offline', 'warning'), defaultValue: 'offline' },
  serial_number: { type: DataTypes.STRING(100), unique: true },
  registered_by: { type: DataTypes.INTEGER, allowNull: false },
  last_seen: { type: DataTypes.DATE }
}, { tableName: 'devices', timestamps: true });

module.exports = Device;