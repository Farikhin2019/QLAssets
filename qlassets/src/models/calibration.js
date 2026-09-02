const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Calibration = sequelize.define('Calibration', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    equipmentId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'equipment', key: 'id' }
    },
    calibrationNumber: {
      type: DataTypes.STRING(100),
      unique: true
    },
    calibrationType: {
      type: DataTypes.ENUM('INTERNAL', 'EXTERNAL', 'MANUFACTURER'),
      defaultValue: 'INTERNAL'
    },
    status: {
      type: DataTypes.ENUM('SCHEDULED', 'IN_PROGRESS', 'COMPLETED', 'FAILED', 'CANCELLED'),
      defaultValue: 'SCHEDULED'
    },
    scheduledDate: DataTypes.DATEONLY,
    completedDate: DataTypes.DATEONLY,
    dueDate: DataTypes.DATEONLY,
    certificateNumber: DataTypes.STRING(100),
    certificateIssuer: DataTypes.STRING(200),
    certificateExpiry: DataTypes.DATEONLY,
    technicianIds: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    vendorId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    parameters: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    results: {
      type: DataTypes.JSONB,
      defaultValue: {}
    },
    findings: DataTypes.TEXT,
    recommendations: DataTypes.TEXT,
    isPassed: {
      type: DataTypes.BOOLEAN,
      allowNull: true
    },
    cost: DataTypes.DECIMAL(15, 2),
    attachments: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    nextCalibrationDate: DataTypes.DATEONLY,
    notes: DataTypes.TEXT,
    performedBy: {
      type: DataTypes.UUID,
      allowNull: false
    },
    approvedBy: {
      type: DataTypes.UUID,
      allowNull: true
    }
  }, {
    tableName: 'calibration',
    timestamps: true
  });

  return Calibration;
};
