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

// ── POST /api/chat ──
// Proxy to Google Generative AI (Gemini) using server-side API key
router.post('/chat', async (req, res) => {
  try {
    const key = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    if (!key) return res.status(500).json({ error: 'Gemini API key not configured on server' });

    const { messages = [], context = '' } = req.body;
    const promptMessages = Array.isArray(messages)
      ? messages
          .filter((m) => m && typeof m.content === 'string')
          .map((m) => `${m.role || 'user'}: ${m.content}`)
          .join('\n')
      : '';

    const prompt = [
      'You are a menu assistant for The Beer Cafe.',
      'Only use the given menu context for items/prices.',
      'If the user asks something not in context, say it is not available in current menu data.',
      '',
      'Menu Context:',
      context,
      '',
      'Conversation:',
      promptMessages
    ].join('\n');

    const endpoint = `https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${key}`;

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 512
        },
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    const json = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: 'Gemini API request failed',
        details: json?.error?.message || 'Unknown Gemini API error'
      });
    }

    const reply = json?.candidates?.[0]?.content?.parts?.map((p) => p.text).filter(Boolean).join('\n').trim();
    if (!reply) {
      return res.status(502).json({ error: 'No response text generated by Gemini' });
    }

    return res.json({ reply, raw: json });
  } catch (error) {
    console.error('Chat proxy error:', error);
    return res.status(500).json({ error: 'Chat request failed', details: error.message });
  }
});

export default router;
