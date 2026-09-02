const { Organization, OrganizationUnit, Building, Floor, Room } = require('../models');

class OrganizationController {
  // Get all organizations
  async getAll(req, res) {
    try {
      const organizations = await Organization.findAll({
        order: [['name', 'ASC']]
      });
      res.json({ success: true, data: { organizations } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Create organization
  async create(req, res) {
    try {
      const org = await Organization.create(req.body);
      res.status(201).json({ success: true, data: { organization: org } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get organization units
  async getUnits(req, res) {
    try {
      const { organizationId } = req.params;
      const units = await OrganizationUnit.findAll({
        where: { organizationId },
        order: [['name', 'ASC']]
      });
      res.json({ success: true, data: { units } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Create unit
  async createUnit(req, res) {
    try {
      const unit = await OrganizationUnit.create(req.body);
      res.status(201).json({ success: true, data: { unit } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get buildings
  async getBuildings(req, res) {
    try {
      const buildings = await Building.findAll({
        include: [{ model: Organization, attributes: ['id', 'name'] }],
        order: [['name', 'ASC']]
      });
      res.json({ success: true, data: { buildings } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Create building
  async createBuilding(req, res) {
    try {
      const building = await Building.create(req.body);
      res.status(201).json({ success: true, data: { building } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get floors by building
  async getFloors(req, res) {
    try {
      const { buildingId } = req.params;
      const floors = await Floor.findAll({
        where: { buildingId },
        order: [['floorNumber', 'ASC']]
      });
      res.json({ success: true, data: { floors } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Create floor
  async createFloor(req, res) {
    try {
      const floor = await Floor.create(req.body);
      res.status(201).json({ success: true, data: { floor } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get rooms
  async getRooms(req, res) {
    try {
      const rooms = await Room.findAll({
        include: [
          { model: Floor, include: [{ model: Building }] },
          { model: OrganizationUnit }
        ],
        order: [['roomCode', 'ASC']]
      });
      res.json({ success: true, data: { rooms } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Create room
  async createRoom(req, res) {
    try {
      const room = await Room.create(req.body);
      res.status(201).json({ success: true, data: { room } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new OrganizationController();
