const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Supplier = sequelize.define('Supplier', {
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
    companyName: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    type: {
      type: DataTypes.ENUM('MANUFACTURER', 'DISTRIBUTOR', 'SERVICE_PROVIDER', 'VENDOR'),
      defaultValue: 'VENDOR'
    },
    address: DataTypes.TEXT,
    city: DataTypes.STRING(100),
    province: DataTypes.STRING(100),
    country: {
      type: DataTypes.STRING(100),
      defaultValue: 'Indonesia'
    },
    postalCode: DataTypes.STRING(20),
    contactPerson: DataTypes.STRING(200),
    phone: DataTypes.STRING(50),
    email: DataTypes.STRING(200),
    website: DataTypes.STRING(200),
    npwp: DataTypes.STRING(50),
    bankName: DataTypes.STRING(100),
    bankAccount: DataTypes.STRING(50),
    productCategories: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    serviceCategories: {
      type: DataTypes.JSONB,
      defaultValue: []
    },
    contractNumber: DataTypes.STRING(100),
    contractStart: DataTypes.DATEONLY,
    contractEnd: DataTypes.DATEONLY,
    sla: DataTypes.TEXT,
    warrantySupport: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    rating: {
      type: DataTypes.DECIMAL(3, 2),
      validate: { min: 0, max: 5 }
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    notes: DataTypes.TEXT
  }, {
    tableName: 'suppliers',
    timestamps: true
  });

  return Supplier;
};
