require('dotenv').config();
const express = require('express');
const cors = require('cors');

const profileRoutes = require('./routes/profile');
const predictRoutes = require('./routes/predict');
const simulateRoutes = require('./routes/simulate');
const recommendRoutes = require('./routes/recommend');
const mentorRoutes = require('./routes/mentor');
const authRoutes = require('./routes/auth');


const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: '*', credentials: false }));
app.use(express.json());

// Routes (no auth required)
app.use('/api', authRoutes);
app.use('/api', profileRoutes);
app.use('/api', predictRoutes);
app.use('/api', simulateRoutes);
app.use('/api', recommendRoutes);
app.use('/api', mentorRoutes);


// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', timestamp: new Date(), gemini: !!process.env.GEMINI_API_KEY }));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🚀 Future Simulator API running on http://localhost:${PORT}`);
  console.log(`🤖 Gemini AI: ${process.env.GEMINI_API_KEY ? '✅ Connected' : '❌ Not configured'}`);
  console.log(`🔓 Auth-free mode: anyone can use the app!`);
});

module.exports = app;
