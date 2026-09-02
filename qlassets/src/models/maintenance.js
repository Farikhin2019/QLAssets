const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Maintenance = sequelize.define('Maintenance', {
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
    maintenanceType: {
      type: DataTypes.ENUM('PREVENTIVE', 'CORRECTIVE', 'PREDICTIVE', 'CONDITION_BASED'),
      allowNull: false
    },
    workOrderNumber: {
      type: DataTypes.STRING(100),
      unique: true
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    description: DataTypes.TEXT,
    priority: {
      type: DataTypes.ENUM('CRITICAL', 'HIGH', 'MEDIUM', 'LOW'),
      defaultValue: 'MEDIUM'
    },
    status: {
      type: DataTypes.ENUM('PLANNED', 'SCHEDULED', 'IN_PROGRESS', 'ON_HOLD', 'COMPLETED', 'CANCELLED'),
      defaultValue: 'PLANNED'
    },
    scheduledDate: DataTypes.DATE,
    startDate: DataTypes.DATE,
    completedDate: DataTypes.DATE,
    technicianIds: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    vendorId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    laborCost: DataTypes.DECIMAL(15, 2),
    partsCost: DataTypes.DECIMAL(15, 2),
    totalCost: DataTypes.DECIMAL(15, 2),
    downtimeHours: DataTypes.DECIMAL(10, 2),
    findings: DataTypes.TEXT,
    actions: DataTypes.TEXT,
    recommendations: DataTypes.TEXT,
    attachments: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    nextMaintenanceDate: DataTypes.DATEONLY,
    createdBy: {
      type: DataTypes.UUID,
      allowNull: false
    },
    approvedBy: {
      type: DataTypes.UUID,
      allowNull: true
    }
  }, {
    tableName: 'maintenance',
    timestamps: true
  });

  return Maintenance;
};
