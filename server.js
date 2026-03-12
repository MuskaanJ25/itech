import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { PrismaClient } from '@prisma/client';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3001;

app.use(express.json());

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'ITech server is running' });
});

// Get features/services
app.get('/api/features', async (req, res) => {
  try {
    const features = await prisma.feature.findMany({ orderBy: { id: 'asc' } });
    res.json(features);
  } catch (err) {
    console.error('Error fetching features:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Get stats
app.get('/api/stats', async (req, res) => {
  try {
    const stats = await prisma.stat.findMany({ orderBy: { id: 'asc' } });
    res.json(stats);
  } catch (err) {
    console.error('Error fetching stats:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Contact form submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    const contact = await prisma.contact.create({
      data: { name, email, message },
    });

    res.status(201).json({ 
      message: 'Thank you for contacting us!', 
      contact 
    });
  } catch (err) {
    console.error('Error saving contact:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Serve static files from Vite dev server in development
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    // Proxy to Vite dev server
    res.redirect(`http://localhost:5173${req.originalUrl}`);
  });
}

// In production, serve React build files
app.use(express.static(join(__dirname, 'dist')));

app.listen(PORT, () => {
  console.log(`ITech server running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});