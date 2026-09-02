const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Equipment = sequelize.define('Equipment', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    assetId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: { model: 'assets', key: 'id' }
    },
    code: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true
    },
    name: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    categoryId: {
      type: DataTypes.UUID,
      allowNull: false
    },
    subcategory: DataTypes.STRING(100),
    brand: DataTypes.STRING(100),
    model: DataTypes.STRING(100),
    serialNumber: DataTypes.STRING(100),
    manufacturerId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    productionYear: DataTypes.INTEGER,
    acquisitionDate: DataTypes.DATEONLY,
    acquisitionCost: DataTypes.DECIMAL(15, 2),
    supplierId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    warrantyPeriod: DataTypes.INTEGER,
    warrantyUnit: {
      type: DataTypes.ENUM('MONTHS', 'YEARS'),
      defaultValue: 'YEARS'
    },
    warrantyExpiry: DataTypes.DATEONLY,
    buildingId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    roomId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    organizationUnitId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    pic: DataTypes.STRING(200),
    condition: {
      type: DataTypes.ENUM('GOOD', 'FAIR', 'POOR', 'CRITICAL'),
      defaultValue: 'GOOD'
    },
    operationalStatus: {
      type: DataTypes.ENUM('OPERATIONAL', 'NON_OPERATIONAL', 'STANDBY', 'UNDER_MAINTENANCE'),
      defaultValue: 'OPERATIONAL'
    },
    criticality: {
      type: DataTypes.ENUM('CRITICAL', 'HIGH', 'MEDIUM', 'LOW'),
      defaultValue: 'MEDIUM'
    },
    riskLevel: {
      type: DataTypes.ENUM('HIGH', 'MEDIUM', 'LOW'),
      defaultValue: 'MEDIUM'
    },
    calibrationRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    calibrationInterval: DataTypes.INTEGER,
    calibrationIntervalUnit: {
      type: DataTypes.ENUM('MONTHS', 'YEARS'),
      defaultValue: 'MONTHS'
    },
    lastCalibrationDate: DataTypes.DATEONLY,
    nextCalibrationDate: DataTypes.DATEONLY,
    maintenanceRequired: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    maintenanceStrategy: {
      type: DataTypes.ENUM('PREVENTIVE', 'CORRECTIVE', 'PREDICTIVE', 'CONDITION_BASED'),
      defaultValue: 'PREVENTIVE'
    },
    maintenanceInterval: DataTypes.INTEGER,
    maintenanceIntervalUnit: {
      type: DataTypes.ENUM('DAYS', 'WEEKS', 'MONTHS', 'YEARS'),
      defaultValue: 'MONTHS'
    },
    lastMaintenanceDate: DataTypes.DATEONLY,
    nextMaintenanceDate: DataTypes.DATEONLY,
    lifecycleStatus: {
      type: DataTypes.ENUM('PLANNED', 'ACTIVE', 'RETIRED', 'DISPOSED'),
      defaultValue: 'ACTIVE'
    },
    images: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    documents: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    specifications: {
      type: DataTypes.JSONB,
      defaultValue: {}
    },
    notes: DataTypes.TEXT
  }, {
    tableName: 'equipment',
    timestamps: true
  });

  return Equipment;
};
