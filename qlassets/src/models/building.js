const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Building = sequelize.define('Building', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    type: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    address: DataTypes.TEXT,
    floorCount: DataTypes.INTEGER,
    area: DataTypes.DECIMAL(10, 2),
    yearBuilt: DataTypes.INTEGER,
    acquisitionDate: DataTypes.DATEONLY,
    acquisitionValue: DataTypes.DECIMAL(15, 2),
    currentValue: DataTypes.DECIMAL(15, 2),
    condition: {
      type: DataTypes.ENUM('GOOD', 'FAIR', 'POOR', 'CRITICAL'),
      defaultValue: 'GOOD'
    },
    status: {
      type: DataTypes.ENUM('PLANNED', 'ACTIVE', 'UNDER_RENOVATION', 'INACTIVE', 'RETIRED', 'DEMOLISHED'),
      defaultValue: 'ACTIVE'
    },
    responsibleUnitId: DataTypes.UUID,
    pic: DataTypes.STRING(200),
    description: DataTypes.TEXT
  }, {
    tableName: 'buildings',
    timestamps: true
  });

  return Building;
};
