const express = require('express');
const store = require('../models/store');
const { getTopCareers, getRecommendations } = require('../engine/careerEngine');

const router = express.Router();

// GET /api/recommendations?sessionId=xxx
router.get('/recommendations', (req, res) => {
  try {
    const sessionId = req.query.sessionId;
    if (!sessionId) return res.status(400).json({ error: 'sessionId required' });

    const profile = store.profiles.findByUserId(sessionId);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const careers = getTopCareers(profile);
    const recs = getRecommendations(profile, careers);
    res.json({ recommendations: recs, topCareer: careers[0]?.title });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
