const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Room = sequelize.define('Room', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    buildingId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'buildings', key: 'id' }
    },
    floorId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'floors', key: 'id' }
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    type: {
      type: DataTypes.ENUM('ICU', 'NICU', 'OPERATING_ROOM', 'RADIOLOGY', 'LABORATORY', 'POLYCLINIC', 'INPATIENT', 'EMERGENCY', 'PHARMACY', 'OFFICE', 'WAREHOUSE', 'UTILITY', 'OTHER'),
      allowNull: false
    },
    departmentUnitId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    area: DataTypes.DECIMAL(10, 2),
    capacity: DataTypes.INTEGER,
    condition: {
      type: DataTypes.ENUM('GOOD', 'FAIR', 'POOR', 'CRITICAL'),
      defaultValue: 'GOOD'
    },
    pic: DataTypes.STRING(200),
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    description: DataTypes.TEXT
  }, {
    tableName: 'rooms',
    timestamps: true
  });

  return Room;
};
