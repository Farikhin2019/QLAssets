const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Floor = sequelize.define('Floor', {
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
    code: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    floorNumber: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    area: DataTypes.DECIMAL(10, 2),
    description: DataTypes.TEXT,
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'floors',
    timestamps: true,
    uniqueKeys: {
      unique_floor_in_building: {
        fields: ['buildingId', 'floorNumber']
      }
    }
  });

  return Floor;
};
