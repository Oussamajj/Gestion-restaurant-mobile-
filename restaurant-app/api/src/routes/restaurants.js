const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @swagger
 * /api/restaurants:
 *   get:
 *     summary: Get all restaurants
 *     tags: [Restaurants]
 *     responses:
 *       200:
 *         description: List of restaurants
 */
router.get('/', async (req, res) => {
  try {
    const restaurants = await prisma.restaurant.findMany({
      where: { isActive: true },
      include: {
        _count: {
          select: { reviews: true }
        }
      },
      orderBy: { rating: 'desc' }
    });

    res.json(restaurants);
  } catch (error) {
    console.error('Get restaurants error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

/**
 * @swagger
 * /api/restaurants/{id}:
 *   get:
 *     summary: Get restaurant by ID
 *     tags: [Restaurants]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Restaurant details
 *       404:
 *         description: Restaurant not found
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const restaurant = await prisma.restaurant.findUnique({
      where: { id },
      include: {
        menuItems: {
          where: { isAvailable: true },
          orderBy: { category: 'asc' }
        },
        reviews: {
          include: {
            user: {
              select: { name: true }
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 10
        }
      }
    });

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    res.json(restaurant);
  } catch (error) {
    console.error('Get restaurant error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Admin routes
router.post('/', authenticateToken, requireAdmin, upload.single('image'), async (req, res) => {
  try {
        const { name, description, deliveryFee, eta, latitude, longitude } = req.body;
    const image = req.file ? `/images/${req.file.filename}` : req.body.image;
    
    const restaurant = await prisma.restaurant.create({
      data: {
         name,
        description,
        image,
        deliveryFee: parseFloat(deliveryFee) || 0,
        eta: parseInt(eta) || 0, // Convertit en nombre, avec 0 par défaut
        latitude,
        longitude
      }
    });

    res.status(201).json(restaurant);
  } catch (error) {
    console.error('Create restaurant error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.put('/:id', authenticateToken, requireAdmin, upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;
        const { name, description, deliveryFee, eta, latitude, longitude, isActive } = req.body;
    const image = req.file ? `/images/${req.file.filename}` : req.body.image;
    
    const restaurant = await prisma.restaurant.update({
      where: { id },
      data: {
         name,
        description,
        image,
        deliveryFee: parseFloat(deliveryFee),
        eta: parseInt(eta) || undefined, // Convertit en nombre, ou ignore si non fourni
        latitude,
        longitude,
        isActive: isActive === 'true'
      }
    });

    res.json(restaurant);
  } catch (error) {
    console.error('Update restaurant error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.delete('/:id', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    
    await prisma.restaurant.update({
      where: { id },
      data: { isActive: false }
    });

    res.json({ message: 'Restaurant deactivated successfully' });
  } catch (error) {
    console.error('Delete restaurant error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = { restaurantRoutes: router };
