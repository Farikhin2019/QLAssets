const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Technician = sequelize.define('Technician', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    employeeNumber: {
      type: DataTypes.STRING(50),
      unique: true
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    department: DataTypes.STRING(100),
    specialtyId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    certifications: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    phone: DataTypes.STRING(50),
    email: DataTypes.STRING(200),
    employmentStatus: {
      type: DataTypes.ENUM('PERMANENT', 'CONTRACT', 'OUTSOURCE'),
      defaultValue: 'PERMANENT'
    },
    type: {
      type: DataTypes.ENUM('INTERNAL', 'EXTERNAL', 'VENDOR'),
      defaultValue: 'INTERNAL'
    },
    vendorId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    notes: DataTypes.TEXT
  }, {
    tableName: 'technicians',
    timestamps: true
  });

  return Technician;
};
