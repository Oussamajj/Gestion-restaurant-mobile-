const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @swagger
 * /api/menu/{restaurantId}:
 *   get:
 *     summary: Get menu items for a restaurant
 *     tags: [Menu]
 *     parameters:
 *       - in: path
 *         name: restaurantId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Menu items
 */
router.get('/:restaurantId', async (req, res) => {
  try {
    const { restaurantId } = req.params;
    
    const menuItems = await prisma.menuItem.findMany({
      where: { 
        restaurantId,
        isAvailable: true 
      },
      include: {
        restaurant: {
          select: { name: true }
        }
      },
      orderBy: [
        { category: 'asc' },
        { name: 'asc' }
      ]
    });

    // Group by category
    const groupedMenu = menuItems.reduce((acc, item) => {
      const category = item.category || 'Other';
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push(item);
      return acc;
    }, {});

    res.json(groupedMenu);
  } catch (error) {
    console.error('Get menu error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Admin routes
router.post('/', authenticateToken, requireAdmin, upload.single('image'), async (req, res) => {
  try {
        const { restaurantId, name, description, price, category } = req.body;
    const image = req.file ? `/images/${req.file.filename}` : req.body.image;
    
    const menuItem = await prisma.menuItem.create({
      data: {
        restaurantId,
        name,
        description,
        price: parseFloat(price),
        image,
        category
      }
    });

    res.status(201).json(menuItem);
  } catch (error) {
    console.error('Create menu item error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.put('/:id', authenticateToken, requireAdmin, upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
        const { name, description, price, category, isAvailable } = req.body;
    const image = req.file ? `/images/${req.file.filename}` : req.body.image;
    
    const menuItem = await prisma.menuItem.update({
      where: { id },
      data: {
        name,
        description,
                price: parseFloat(price),
        image,
        category,
        isAvailable: isAvailable === 'true'
      }
    });

    res.json(menuItem);
  } catch (error) {
    console.error('Update menu item error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.menuItem.update({
      where: { id },
      data: { isAvailable: false }
    });

    res.json({ message: 'Menu item deactivated successfully' });
  } catch (error) {
    console.error('Delete menu item error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = { menuRoutes: router };
