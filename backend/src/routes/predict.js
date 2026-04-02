const express = require('express');
const store = require('../models/store');
const { getTopCareers, getGrowthData } = require('../engine/careerEngine');

const router = express.Router();

// POST /api/predict-career  { sessionId }
router.post('/predict-career', (req, res) => {
  try {
    const { sessionId } = req.body;
    if (!sessionId) return res.status(400).json({ error: 'sessionId required' });

    const profile = store.profiles.findByUserId(sessionId);
    if (!profile) return res.status(404).json({ error: 'Profile not found. Please complete your profile first.' });

    const careers = getTopCareers(profile);
    const growth = getGrowthData(profile);
    const result = { careers, growth, generatedAt: new Date().toISOString() };

    store.predictions.upsert(sessionId, result);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
