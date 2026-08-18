const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Asset = sequelize.define('Asset', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    assetCode: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true
    },
    assetCategoryId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'asset_categories', key: 'id' }
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    description: DataTypes.TEXT,
    serialNumber: DataTypes.STRING(100),
    manufacturer: DataTypes.STRING(200),
    model: DataTypes.STRING(100),
    acquisitionDate: DataTypes.DATEONLY,
    acquisitionCost: DataTypes.DECIMAL(15, 2),
    currentValue: DataTypes.DECIMAL(15, 2),
    fundingSourceId: DataTypes.UUID,
    organizationId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    buildingId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'buildings', key: 'id' }
    },
    floorId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'floors', key: 'id' }
    },
    roomId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'rooms', key: 'id' }
    },
    organizationUnitId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    custodianId: {
      type: DataTypes.UUID,
      allowNull: true,
      comment: 'User ID of current custodian'
    },
    condition: {
      type: DataTypes.ENUM('GOOD', 'FAIR', 'POOR', 'CRITICAL', 'SCRAP'),
      defaultValue: 'GOOD'
    },
    status: {
      type: DataTypes.ENUM('ACTIVE', 'INACTIVE', 'MAINTENANCE', 'RETIRED', 'DISPOSED', 'LOST', 'IDLE'),
      defaultValue: 'ACTIVE'
    },
    qrCode: DataTypes.STRING(255),
    barcode: DataTypes.STRING(100),
    images: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    documents: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    depreciationMethod: {
      type: DataTypes.ENUM('STRAIGHT_LINE', 'DECLINING_BALANCE', 'UNITS_OF_PRODUCTION'),
      defaultValue: 'STRAIGHT_LINE'
    },
    usefulLife: DataTypes.INTEGER,
    salvageValue: DataTypes.DECIMAL(15, 2),
    isInsurable: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    insurancePolicy: DataTypes.STRING(100),
    notes: DataTypes.TEXT
  }, {
    tableName: 'assets',
    timestamps: true
  });

  return Asset;
};
