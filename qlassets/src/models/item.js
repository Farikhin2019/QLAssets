const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Item = sequelize.define('Item', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    sku: {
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
    manufacturerId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    defaultUom: {
      type: DataTypes.STRING(50),
      allowNull: false
    },
    purchaseUom: DataTypes.STRING(50),
    issueUom: DataTypes.STRING(50),
    barcode: DataTypes.STRING(100),
    trackBatch: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    trackExpiry: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    trackSerial: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    issueStrategy: {
      type: DataTypes.ENUM('FIFO', 'FEFO', 'LIFO', 'MANUAL'),
      defaultValue: 'FIFO'
    },
    minimumStock: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    maximumStock: DataTypes.DECIMAL(10, 2),
    reorderPoint: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    safetyStock: {
      type: DataTypes.DECIMAL(10, 2),
      defaultValue: 0
    },
    unitPrice: DataTypes.DECIMAL(15, 2),
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    description: DataTypes.TEXT
  }, {
    tableName: 'items',
    timestamps: true
  });

  return Item;
};
