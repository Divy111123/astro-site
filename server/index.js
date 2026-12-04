require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const slotsRoutes = require('./routes/slots');
const bookingsRoutes = require('./routes/bookings');
const paymentRoutes = require('./routes/payment');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// API Routes
app.use('/api/slots', slotsRoutes);
app.use('/api/bookings', bookingsRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/admin', adminRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ONLINE',
    service: 'Astro by Ramar API',
    timestamp: new Date().toISOString()
  });
});

// Serve frontend static build if present
const clientDist = path.join(__dirname, '../client/dist');
app.use(express.static(clientDist));
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({ error: 'API route not found' });
  }
  const indexPath = path.join(clientDist, 'index.html');
  res.sendFile(indexPath, (err) => {
    if (err) {
      res.send(`
        <html>
          <body style="font-family:sans-serif; text-align:center; padding:50px; background:#040d0a; color:#f3e39d;">
            <h1>🌟 Astro by Ramar Backend Running on Port ${PORT}</h1>
            <p>Vite development server runs on client port (usually 5173). Start with <code>npm run dev</code> inside client directory.</p>
          </body>
        </html>
      `);
    }
  });
});

app.listen(PORT, () => {
  console.log(`===============================================`);
  console.log(`✨ ASTRO BY RAMAR API SERVER STARTED ON PORT ${PORT}`);
  console.log(`🌐 Base URL: http://localhost:${PORT}`);
  console.log(`🔐 Admin: admin@astrobyramar.com / RamarAstro@2026`);
  console.log(`===============================================`);
});
