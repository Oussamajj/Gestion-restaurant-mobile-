const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

/**
 * @swagger
 * /api/reviews:
 *   post:
 *     summary: Create a review
 *     tags: [Reviews]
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
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *               comment:
 *                 type: string
 *     responses:
 *       201:
 *         description: Review created successfully
 */
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { restaurantId, rating, comment } = req.body;
    const userId = req.user.userId;

    // Check if user already reviewed this restaurant
    const existingReview = await prisma.review.findUnique({
      where: {
        userId_restaurantId: {
          userId,
          restaurantId
        }
      }
    });

    if (existingReview) {
      // Update existing review
      const review = await prisma.review.update({
        where: {
          userId_restaurantId: {
            userId,
            restaurantId
          }
        },
        data: { rating, comment },
        include: {
          user: {
            select: { name: true }
          }
        }
      });

      // Update restaurant rating
      await updateRestaurantRating(restaurantId);

      return res.json(review);
    }

    // Create new review
    const review = await prisma.review.create({
      data: {
        userId,
        restaurantId,
        rating,
        comment
      },
      include: {
        user: {
          select: { name: true }
        }
      }
    });

    // Update restaurant rating
    await updateRestaurantRating(restaurantId);

    res.status(201).json(review);
  } catch (error) {
    console.error('Create review error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Helper function to update restaurant rating
async function updateRestaurantRating(restaurantId) {
  const reviews = await prisma.review.findMany({
    where: { restaurantId }
  });

  if (reviews.length > 0) {
    const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;
    
    await prisma.restaurant.update({
      where: { id: restaurantId },
      data: { rating: Math.round(averageRating * 10) / 10 } // Round to 1 decimal
    });
  }
}

module.exports = { reviewRoutes: router };
