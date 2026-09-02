const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const InventoryTransaction = sequelize.define('InventoryTransaction', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    itemId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: { model: 'items', key: 'id' }
    },
    batchId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    transactionType: {
      type: DataTypes.ENUM('RECEIPT', 'TRANSFER', 'ISSUE', 'CONSUMPTION', 'RETURN', 'ADJUSTMENT', 'STOCK_OPNAME', 'DAMAGE', 'EXPIRED', 'DISPOSAL', 'OPENING_BALANCE'),
      allowNull: false
    },
    quantity: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    sourceLocationId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    destinationLocationId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    referenceType: DataTypes.STRING(50),
    referenceId: {
      type: DataTypes.UUID,
      allowNull: true
    },
    referenceNumber: DataTypes.STRING(100),
    unitPrice: DataTypes.DECIMAL(15, 2),
    totalAmount: DataTypes.DECIMAL(15, 2),
    reason: DataTypes.TEXT,
    notes: DataTypes.TEXT,
    performedBy: {
      type: DataTypes.UUID,
      allowNull: false
    },
    approvedBy: {
      type: DataTypes.UUID,
      allowNull: true
    },
    transactionDate: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  }, {
    tableName: 'inventory_transactions',
    timestamps: true
  });

  return InventoryTransaction;
};
