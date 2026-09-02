const express = require('express');
const router = express.Router();
const inventoryController = require('../controllers/inventory.controller');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// Inventory routes
router.get('/inventory', inventoryController.getAll.bind(inventoryController));
router.get('/inventory/:id', inventoryController.getById.bind(inventoryController));
router.post('/inventory', adminMiddleware, inventoryController.create.bind(inventoryController));
router.put('/inventory/:id', adminMiddleware, inventoryController.update.bind(inventoryController));

// Record transaction (stock movement)
router.post('/inventory/transactions', adminMiddleware, inventoryController.recordTransaction.bind(inventoryController));

// Get alerts
router.get('/inventory/alerts', inventoryController.getAlerts.bind(inventoryController));

module.exports = router;
