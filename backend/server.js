import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import apiRoutes from './routes/api.js';
import prisma from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// ── MIDDLEWARE ──
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ── SERVE STATIC FILES (3D models) ──
app.use('/models', express.static('models'));

// ── HEALTH CHECK ──
app.get('/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: 'Server is running', timestamp: new Date(), database: 'connected' });
  } catch (error) {
    res.status(500).json({ status: 'Server error', database: 'disconnected' });
  }
});

// ── API ROUTES ──
app.use('/api', apiRoutes);

// ── ERROR HANDLING ──
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// ── 404 HANDLER ──
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ── START SERVER ──
const server = app.listen(PORT, () => {
  console.log(`🍜 MenuAR Backend running on http://localhost:${PORT}`);
  console.log(`📊 API: http://localhost:${PORT}/api`);
  console.log(`💚 Health check: http://localhost:${PORT}/health`);
});

// ── GRACEFUL SHUTDOWN ──
process.on('SIGINT', async () => {
  console.log('\n📵 Shutting down gracefully...');
  server.close(() => {
    console.log('Server closed');
  });
  await prisma.$disconnect();
  process.exit(0);
});
