const express = require('express');
const store = require('../models/store');
const { simulate } = require('../engine/careerEngine');

const router = express.Router();

// POST /api/simulate  { sessionId, addSkills, studyHours, careerGoal }
router.post('/simulate', (req, res) => {
  try {
    const { sessionId, addSkills = [], studyHours, careerGoal, addProjects = [] } = req.body;
    if (!sessionId) return res.status(400).json({ error: 'sessionId required' });

    const profile = store.profiles.findByUserId(sessionId);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    const result = simulate(profile, { addSkills, studyHours, careerGoal, addProjects });
    store.simulations.save(sessionId, { changes: req.body, result });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
