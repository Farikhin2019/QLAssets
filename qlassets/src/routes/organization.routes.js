const express = require('express');
const router = express.Router();
const organizationController = require('../controllers/organization.controller');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// Organizations
router.get('/organizations', organizationController.getAll.bind(organizationController));
router.post('/organizations', adminMiddleware, organizationController.create.bind(organizationController));

// Organization Units
router.get('/organizations/:organizationId/units', organizationController.getUnits.bind(organizationController));
router.post('/organizations/:organizationId/units', adminMiddleware, organizationController.createUnit.bind(organizationController));

// Buildings
router.get('/buildings', organizationController.getBuildings.bind(organizationController));
router.post('/buildings', adminMiddleware, organizationController.createBuilding.bind(organizationController));

// Floors
router.get('/buildings/:buildingId/floors', organizationController.getFloors.bind(organizationController));
router.post('/buildings/:buildingId/floors', adminMiddleware, organizationController.createFloor.bind(organizationController));

// Rooms
router.get('/rooms', organizationController.getRooms.bind(organizationController));
router.post('/rooms', adminMiddleware, organizationController.createRoom.bind(organizationController));

module.exports = router;
