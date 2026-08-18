const { sequelize } = require('../config/database');

// Import all models
const Organization = require('./organization')(sequelize);
const OrganizationUnit = require('./organization-unit')(sequelize);
const Building = require('./building')(sequelize);
const Floor = require('./floor')(sequelize);
const Room = require('./room')(sequelize);
const User = require('./user')(sequelize);
const Role = require('./role')(sequelize);
const Asset = require('./asset')(sequelize);
const AssetCategory = require('./asset-category')(sequelize);
const Equipment = require('./equipment')(sequelize);
const Item = require('./item')(sequelize);
const InventoryTransaction = require('./inventory-transaction')(sequelize);
const Maintenance = require('./maintenance')(sequelize);
const Calibration = require('./calibration')(sequelize);
const Complaint = require('./complaint')(sequelize);
const Repair = require('./repair')(sequelize);
const Supplier = require('./supplier')(sequelize);
const Technician = require('./technician')(sequelize);

module.exports = {
  sequelize,
  Organization,
  OrganizationUnit,
  Building,
  Floor,
  Room,
  User,
  Role,
  Asset,
  AssetCategory,
  Equipment,
  Item,
  InventoryTransaction,
  Maintenance,
  Calibration,
  Complaint,
  Repair,
  Supplier,
  Technician
};
