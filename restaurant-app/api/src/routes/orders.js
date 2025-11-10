const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Create a new order
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               restaurantId:
 *                 type: string
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     menuItemId:
 *                       type: string
 *                     quantity:
 *                       type: integer
 *               deliveryAddress:
 *                 type: string
 *               paymentMethod:
 *                 type: string
 *               couponCode:
 *                 type: string
 *     responses:
 *       201:
 *         description: Order created successfully
 */
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { restaurantId, items, deliveryAddress, paymentMethod, couponCode } = req.body;
    const userId = req.user.userId;

    // Validate items and calculate total
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const menuItem = await prisma.menuItem.findUnique({
        where: { id: item.menuItemId }
      });

      if (!menuItem || !menuItem.isAvailable) {
        return res.status(400).json({ message: `Menu item ${item.menuItemId} is not available` });
      }

      if (menuItem.restaurantId !== restaurantId) {
        return res.status(400).json({ message: 'All items must be from the same restaurant' });
      }

      const itemTotal = menuItem.price * item.quantity;
      subtotal += itemTotal;

      orderItems.push({
        menuItemId: item.menuItemId,
        quantity: item.quantity,
        unitPrice: menuItem.price
      });
    }

    // Get restaurant delivery fee
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: restaurantId }
    });

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found' });
    }

    const deliveryFee = restaurant.deliveryFee;
    let discount = 0;

    // Apply coupon if provided
    if (couponCode) {
      // Simple percentage coupon logic
      if (couponCode === 'WELCOME10') {
        discount = subtotal * 0.1;
      } else if (couponCode === 'SAVE20') {
        discount = subtotal * 0.2;
      }
    }

    const total = subtotal + deliveryFee - discount;

    // Create order
    const order = await prisma.order.create({
      data: {
        userId,
        restaurantId,
        subtotal,
        deliveryFee,
        discount,
        total,
        deliveryAddress,
        paymentMethod,
        couponCode,
        orderItems: {
          create: orderItems
        }
      },
      include: {
        restaurant: true,
        orderItems: {
          include: {
            menuItem: true
          }
        }
      }
    });

    res.status(201).json(order);
  } catch (error) {
    console.error('Create order error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

/**
 * @swagger
 * /api/orders/my:
 *   get:
 *     summary: Get user's orders
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User's orders
 */
router.get('/my', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;
    
    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        restaurant: {
          select: { name: true, image: true }
        },
        orderItems: {
          include: {
            menuItem: {
              select: { name: true, image: true }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(orders);
  } catch (error) {
    console.error('Get user orders error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

/**
 * @swagger
 * /api/orders/{id}/status:
 *   put:
 *     summary: Update order status (Admin only)
 *     tags: [Orders]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [PENDING, CONFIRMED, PREPARING, READY, DELIVERED, CANCELLED]
 *     responses:
 *       200:
 *         description: Order status updated
 */
router.put('/:id/status', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await prisma.order.update({
      where: { id },
      data: { status },
      include: {
        restaurant: true,
        user: {
          select: { name: true, email: true }
        }
      }
    });

    // Here you would typically send a notification to the user
    console.log(`Order ${id} status updated to ${status} for user ${order.user.email}`);

    res.json(order);
  } catch (error) {
    console.error('Update order status error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Admin route to get all orders
router.get('/', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        user: {
          select: { name: true, email: true }
        },
        restaurant: {
          select: { name: true }
        },
        orderItems: {
          include: {
            menuItem: {
              select: { name: true }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(orders);
  } catch (error) {
    console.error('Get all orders error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = { orderRoutes: router };
