const express = require('express');
const router = express.Router();
const equipmentController = require('../controllers/equipment.controller');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

// All routes require authentication
router.use(authMiddleware);

// Equipment routes
router.get('/equipment', equipmentController.getAll.bind(equipmentController));
router.get('/equipment/:id', equipmentController.getById.bind(equipmentController));
router.post('/equipment', adminMiddleware, equipmentController.create.bind(equipmentController));
router.put('/equipment/:id', adminMiddleware, equipmentController.update.bind(equipmentController));
router.delete('/equipment/:id', adminMiddleware, equipmentController.delete.bind(equipmentController));

// Equipment timeline/track record
router.get('/equipment/:id/timeline', equipmentController.getTimeline.bind(equipmentController));

module.exports = router;
