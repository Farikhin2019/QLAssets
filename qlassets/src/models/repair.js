const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Repair = sequelize.define('Repair', {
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
    complaintId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'complaints', key: 'id' }
    },
    repairNumber: {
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
      type: DataTypes.ENUM('DIAGNOSIS', 'WAITING_APPROVAL', 'IN_PROGRESS', 'WAITING_PARTS', 'COMPLETED', 'CANCELLED'),
      defaultValue: 'DIAGNOSIS'
    },
    diagnosis: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    actions: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    sparePartsUsed: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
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
    downtimeStart: DataTypes.DATE,
    downtimeEnd: DataTypes.DATE,
    downtimeHours: DataTypes.DECIMAL(10, 2),
    startedAt: DataTypes.DATE,
    completedAt: DataTypes.DATE,
    attachments: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    notes: DataTypes.TEXT,
    createdBy: {
      type: DataTypes.UUID,
      allowNull: false
    },
    approvedBy: {
      type: DataTypes.UUID,
      allowNull: true
    }
  }, {
    tableName: 'repairs',
    timestamps: true
  });

  return Repair;
};
