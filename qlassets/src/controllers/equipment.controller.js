const { Equipment, Asset, Room, OrganizationUnit, Supplier, Maintenance, Calibration, Complaint, Repair } = require('../models');

class EquipmentController {
  // Get all equipment with filters
  async getAll(req, res) {
    try {
      const { category, status, location, unitId } = req.query;
      const where = {};

      if (category) where.category = category;
      if (status) where.operationalStatus = status;
      if (unitId) where.unitId = unitId;

      const equipment = await Equipment.findAll({
        where,
        include: [
          { model: Room, include: [{ model: Floor }, { model: Building }] },
          { model: OrganizationUnit },
          { model: Supplier }
        ],
        order: [['equipmentName', 'ASC']]
      });

      res.json({ success: true, data: { equipment } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get single equipment
  async getById(req, res) {
    try {
      const { id } = req.params;
      const equipment = await Equipment.findByPk(id, {
        include: [
          { model: Room, include: [{ model: Floor }, { model: Building }] },
          { model: OrganizationUnit },
          { model: Supplier },
          { model: Maintenance },
          { model: Calibration },
          { model: Complaint },
          { model: Repair }
        ]
      });

      if (!equipment) {
        return res.status(404).json({ success: false, message: 'Equipment not found' });
      }

      res.json({ success: true, data: { equipment } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Create equipment
  async create(req, res) {
    try {
      const equipment = await Equipment.create(req.body);
      res.status(201).json({ success: true, data: { equipment } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Update equipment
  async update(req, res) {
    try {
      const { id } = req.params;
      const [updated] = await Equipment.update(req.body, {
        where: { id },
        returning: true
      });

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Equipment not found' });
      }

      const updatedEquipment = await Equipment.findByPk(id);
      res.json({ success: true, data: { equipment: updatedEquipment } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Delete equipment (soft delete by changing status)
  async delete(req, res) {
    try {
      const { id } = req.params;
      await Equipment.update(
        { lifecycleStatus: 'RETIRED' },
        { where: { id } }
      );
      res.json({ success: true, message: 'Equipment retired successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get equipment timeline (track record)
  async getTimeline(req, res) {
    try {
      const { id } = req.params;
      const equipment = await Equipment.findByPk(id, {
        include: [
          { model: Maintenance, order: [['createdAt', 'DESC']] },
          { model: Calibration, order: [['createdAt', 'DESC']] },
          { model: Complaint, order: [['createdAt', 'DESC']] },
          { model: Repair, order: [['createdAt', 'DESC']] }
        ]
      });

      if (!equipment) {
        return res.status(404).json({ success: false, message: 'Equipment not found' });
      }

      // Combine and sort all events
      const timeline = [
        ...equipment.Maintenances.map(m => ({ ...m.dataValues, type: 'MAINTENANCE' })),
        ...equipment.Calibrations.map(c => ({ ...c.dataValues, type: 'CALIBRATION' })),
        ...equipment.Complaints.map(c => ({ ...c.dataValues, type: 'COMPLAINT' })),
        ...equipment.Repairs.map(r => ({ ...r.dataValues, type: 'REPAIR' }))
      ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      res.json({ success: true, data: { timeline } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new EquipmentController();
