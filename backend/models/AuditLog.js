const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AuditLog = sequelize.define('AuditLog', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  user_id: { type: DataTypes.INTEGER },
  action: { type: DataTypes.STRING(100), allowNull: false },
  resource: { type: DataTypes.STRING(100) },
  details: { type: DataTypes.TEXT },
  ip_address: { type: DataTypes.STRING(50) }
}, { tableName: 'audit_logs', timestamps: true });

module.exports = AuditLog;