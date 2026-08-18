const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Complaint = sequelize.define('Complaint', {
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
    complaintNumber: {
      type: DataTypes.STRING(100),
      unique: true
    },
    categoryId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    reportedBy: {
      type: DataTypes.UUID,
      allowNull: false
    },
    reportedDate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    priority: {
      type: DataTypes.ENUM('CRITICAL', 'HIGH', 'MEDIUM', 'LOW'),
      defaultValue: 'MEDIUM'
    },
    status: {
      type: DataTypes.ENUM('NEW', 'ACKNOWLEDGED', 'IN_PROGRESS', 'WAITING_PARTS', 'RESOLVED', 'CLOSED', 'REJECTED'),
      defaultValue: 'NEW'
    },
    assignedTo: {
      type: DataTypes.UUID,
      allowNull: true
    },
    resolution: DataTypes.TEXT,
    resolvedDate: DataTypes.DATE,
    closedBy: {
      type: DataTypes.UUID,
      allowNull: true
    },
    closedDate: DataTypes.DATE,
    satisfactionRating: {
      type: DataTypes.INTEGER,
      validate: { min: 1, max: 5 }
    },
    satisfactionNotes: DataTypes.TEXT,
    attachments: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    responseTime: DataTypes.INTEGER,
    resolutionTime: DataTypes.INTEGER,
    notes: DataTypes.TEXT
  }, {
    tableName: 'complaints',
    timestamps: true
  });

  return Complaint;
};
