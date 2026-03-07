import express from 'express';
import { PrismaClient } from '@prisma/client';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const prisma = new PrismaClient();
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json());

// Security headers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.removeHeader('X-Powered-By');
  next();
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Submit lead
app.post('/api/leads', async (req, res) => {
  try {
    const { name, email, company, message, interestArea } = req.body;
    
    // Validation
    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }
    
    const lead = await prisma.lead.create({
      data: {
        name: name.trim(),
        email: email.trim(),
        company: company?.trim(),
        message: message?.trim(),
        interestArea: interestArea?.trim()
      }
    });
    
    console.log('New lead received:', { id: lead.id, email: lead.email, interestArea: lead.interestArea });
    
    res.status(201).json({ 
      success: true, 
      message: 'Thank you for your interest. We will contact you shortly.',
      id: lead.id 
    });
  } catch (error) {
    console.error('Lead submission error:', error);
    res.status(500).json({ error: 'Failed to submit your information. Please try again.' });
  }
});

// Get leads (for admin - in production, add authentication)
app.get('/api/leads', async (req, res) => {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' },
      take: 100
    });
    res.json(leads);
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: 'Failed to fetch leads' });
  }
});

// Serve static files from production build
if (fs.existsSync(join(__dirname, 'dist'))) {
  app.use(express.static(join(__dirname, 'dist')));
  
  // SPA fallback
  app.use((req, res) => {
    res.sendFile(join(__dirname, 'dist', 'index.html'));
  });
} else {
  app.use((req, res) => {
    res.status(404).json({ error: 'Build not found. Run `npm run build` first.' });
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});