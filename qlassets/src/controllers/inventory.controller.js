const { Item, InventoryTransaction } = require('../models');

class InventoryController {
  // Get all items with filters
  async getAll(req, res) {
    try {
      const { category, subcategory, lowStock } = req.query;
      const where = {};

      if (category) where.category = category;
      if (subcategory) where.subcategory = subcategory;

      const items = await Item.findAll({
        where,
        order: [['name', 'ASC']]
      });

      // Filter low stock if requested
      let filteredItems = items;
      if (lowStock === 'true') {
        filteredItems = items.filter(item => 
          item.stock <= (item.minimumStock || 0)
        );
      }

      res.json({ success: true, data: { items: filteredItems } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get single item
  async getById(req, res) {
    try {
      const { id } = req.params;
      const item = await Item.findByPk(id, {
        include: [{ model: InventoryTransaction }]
      });

      if (!item) {
        return res.status(404).json({ success: false, message: 'Item not found' });
      }

      res.json({ success: true, data: { item } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Create item
  async create(req, res) {
    try {
      const item = await Item.create(req.body);
      res.status(201).json({ success: true, data: { item } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Update item
  async update(req, res) {
    try {
      const { id } = req.params;
      const [updated] = await Item.update(req.body, {
        where: { id },
        returning: true
      });

      if (!updated) {
        return res.status(404).json({ success: false, message: 'Item not found' });
      }

      const updatedItem = await Item.findByPk(id);
      res.json({ success: true, data: { item: updatedItem } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Record inventory transaction
  async recordTransaction(req, res) {
    try {
      const { itemId, transactionType, quantity, batchNumber, expiryDate, sourceLocation, destinationLocation, reason, reference } = req.body;

      const item = await Item.findByPk(itemId);
      if (!item) {
        return res.status(404).json({ success: false, message: 'Item not found' });
      }

      // Validate stock for issue/consumption
      if (['ISSUE', 'CONSUMPTION'].includes(transactionType)) {
        if (item.stock < quantity) {
          return res.status(400).json({ 
            success: false, 
            message: `Insufficient stock. Available: ${item.stock}` 
          });
        }
      }

      // Create transaction
      const transaction = await InventoryTransaction.create({
        itemId,
        transactionType,
        quantity,
        batchNumber,
        expiryDate,
        sourceLocation,
        destinationLocation,
        reason,
        reference,
        userId: req.user.id
      });

      // Update item stock based on transaction type
      let newStock = item.stock;
      if (['RECEIPT', 'RETURN'].includes(transactionType)) {
        newStock += quantity;
      } else if (['ISSUE', 'CONSUMPTION', 'ADJUSTMENT', 'DAMAGE', 'EXPIRED', 'DISPOSAL'].includes(transactionType)) {
        newStock -= quantity;
      }

      await item.update({ stock: newStock });

      res.status(201).json({ 
        success: true, 
        message: 'Transaction recorded successfully',
        data: { transaction, newStock } 
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  // Get inventory alerts
  async getAlerts(req, res) {
    try {
      const items = await Item.findAll();
      
      const alerts = [];
      
      items.forEach(item => {
        // Low stock alert
        if (item.stock <= (item.minimumStock || 0)) {
          alerts.push({
            type: 'LOW_STOCK',
            item: item.name,
            currentStock: item.stock,
            minimumStock: item.minimumStock,
            message: `${item.name} is below minimum stock level`
          });
        }

        // Over stock alert
        if (item.maximumStock && item.stock > item.maximumStock) {
          alerts.push({
            type: 'OVER_STOCK',
            item: item.name,
            currentStock: item.stock,
            maximumStock: item.maximumStock,
            message: `${item.name} exceeds maximum stock level`
          });
        }

        // Expiring alert (for items with expiry tracking)
        if (item.trackExpiry && item.expiryDate) {
          const daysUntilExpiry = Math.ceil((new Date(item.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
          if (daysUntilExpiry <= 30 && daysUntilExpiry > 0) {
            alerts.push({
              type: 'EXPIRING',
              item: item.name,
              expiryDate: item.expiryDate,
              daysUntilExpiry,
              message: `${item.name} will expire in ${daysUntilExpiry} days`
            });
          } else if (daysUntilExpiry <= 0) {
            alerts.push({
              type: 'EXPIRED',
              item: item.name,
              expiryDate: item.expiryDate,
              message: `${item.name} has expired`
            });
          }
        }
      });

      res.json({ success: true, data: { alerts } });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new InventoryController();
