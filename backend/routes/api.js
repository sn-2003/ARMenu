import express from 'express';
import prisma from '../db.js';

const router = express.Router();

// ── GET /api/restaurants ──
// Fetch all restaurants
router.get('/restaurants', async (req, res) => {
  try {
    const restaurants = await prisma.restaurant.findMany();
    res.json(restaurants);
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    res.status(500).json({ error: 'Failed to fetch restaurants' });
  }
});

// ── GET /api/restaurants/:id ──
// Fetch a specific restaurant by ID
router.get('/restaurants/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const restaurant = await prisma.restaurant.findUnique({
      where: { id: parseInt(id) }
    });
    
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }
    
    res.json(restaurant);
  } catch (error) {
    console.error('Error fetching restaurant:', error);
    res.status(500).json({ error: 'Failed to fetch restaurant' });
  }
});

// ── GET /api/menu/:restaurantId ──
// Fetch full menu (categories + dishes) for a restaurant
router.get('/menu/:restaurantId', async (req, res) => {
  try {
    const { restaurantId } = req.params;
    
    // Fetch categories with their dishes
    const categories = await prisma.category.findMany({
      where: { restaurantId: parseInt(restaurantId) },
      include: {
        dishes: {
          orderBy: { displayOrder: 'asc' }
        }
      },
      orderBy: { displayOrder: 'asc' }
    });

    if (categories.length === 0) {
      return res.status(404).json({ error: 'Restaurant or menu not found' });
    }

    // Transform to match frontend expectations
    const menu = categories.map(cat => ({
      id: cat.id,
      name: cat.name,
      emoji: cat.emoji,
      dishes: cat.dishes.map(dish => ({
        id: dish.id,
        name: dish.name,
        description: dish.description,
        price: dish.price.toString(),
        size_variant: dish.sizeVariant,
        model_url: dish.modelUrl,
        image_url: dish.imageUrl,
        emoji: dish.emoji
      }))
    }));

    res.json(menu);
  } catch (error) {
    console.error('Error fetching menu:', error);
    res.status(500).json({ error: 'Failed to fetch menu' });
  }
});

// ── GET /api/dishes/:dishId ──
// Fetch a specific dish
router.get('/dishes/:dishId', async (req, res) => {
  try {
    const { dishId } = req.params;
    const dish = await prisma.dish.findUnique({
      where: { id: parseInt(dishId) }
    });
    
    if (!dish) {
      return res.status(404).json({ error: 'Dish not found' });
    }
    
    res.json(dish);
  } catch (error) {
    console.error('Error fetching dish:', error);
    res.status(500).json({ error: 'Failed to fetch dish' });
  }
});

// ── GET /api/models/:filename ──
// Serve 3D models from local storage or redirect to bucket
router.get('/models/:filename', async (req, res) => {
  try {
    const { filename } = req.params;
    
    // Find dish with this model
    const dish = await prisma.dish.findFirst({
      where: {
        modelUrl: {
          contains: filename
        }
      }
    });

    if (!dish) {
      return res.status(404).json({ error: 'Model not found' });
    }

    const modelUrl = dish.modelUrl;
    
    // If it's a local file, serve it
    if (!modelUrl.startsWith('http')) {
      return res.sendFile(modelUrl);
    }

    // If it's a URL (S3, etc.), redirect to it
    res.redirect(modelUrl);
  } catch (error) {
    console.error('Error fetching model:', error);
    res.status(500).json({ error: 'Failed to fetch model' });
  }
});

export default router;
