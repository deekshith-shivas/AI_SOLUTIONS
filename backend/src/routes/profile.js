const express = require('express');
const store = require('../models/store');

const router = express.Router();

// POST /api/profile  (no auth — uses sessionId from body)
router.post('/profile', (req, res) => {
  try {
    const { sessionId, name, education, branch, skills, interests, certifications, projects, careerGoal, studyHours, financialHabits } = req.body;
    if (!sessionId) return res.status(400).json({ error: 'sessionId is required' });
    if (!education || !branch) return res.status(400).json({ error: 'Education and branch are required' });

    const profile = store.profiles.upsert(sessionId, {
      name: name || 'Student',
      education,
      branch,
      skills: Array.isArray(skills) ? skills : (skills || '').split(',').map(s => s.trim()).filter(Boolean),
      interests: Array.isArray(interests) ? interests : (interests || '').split(',').map(s => s.trim()).filter(Boolean),
      certifications: Array.isArray(certifications) ? certifications : (certifications || '').split(',').map(s => s.trim()).filter(Boolean),
      projects: Array.isArray(projects) ? projects : (projects || '').split('\n').map(s => s.trim()).filter(Boolean),
      careerGoal: careerGoal || '',
      studyHours: parseFloat(studyHours) || 2,
      financialHabits: financialHabits || '',
    });
    res.json({ profile });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/profile?sessionId=xxx
router.get('/profile', (req, res) => {
  const sessionId = req.query.sessionId;
  if (!sessionId) return res.status(400).json({ error: 'sessionId is required' });
  const profile = store.profiles.findByUserId(sessionId);
  if (!profile) return res.status(404).json({ error: 'Profile not found' });
  res.json({ profile });
});

module.exports = router;
