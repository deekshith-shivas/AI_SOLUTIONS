const express = require('express');
const https = require('https');
const store = require('../models/store');
const { getMentorResponse, getTopCareers } = require('../engine/careerEngine');

const router = express.Router();

// Use a single, reliable model for simplicity
const MODELS = ['gemini-1.5-flash'];

// Direct HTTPS call — uses v1 (not v1beta) which this key supports
function callGemini(prompt, apiKey, model) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.8, maxOutputTokens: 800 },
    });

    const options = {
      hostname: 'generativelanguage.googleapis.com',
      path: `/v1/models/${model}:generateContent?key=${apiKey}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => (data += chunk));
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.error) return reject(new Error(parsed.error.message));
          const text = parsed.candidates?.[0]?.content?.parts?.[0]?.text || '';
          resolve(text);
        } catch (e) { reject(e); }
      });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function callGeminiWithFallback(prompt, apiKey) {
  for (const model of MODELS) {
    try {
      const text = await callGemini(prompt, apiKey, model);
      console.log(`✅ Gemini responded (${model})`);
      return { text, model };
    } catch (e) {
      console.log(`  ↳ ${model}: ${e.message?.slice(0, 70)}`);
    }
  }
  throw new Error('All models failed');
}

function buildSystemPrompt(profile, careers) {
  const topCareer = careers[0];
  const gaps = (topCareer?.skillGaps || []).slice(0, 4).map(g => g.skill).join(', ');
  const skills = (profile?.skills || []).join(', ') || 'not listed';
  const studyH = profile?.studyHours || 2;

  return `You are an expert AI Career Mentor inside a career guidance app called Career Guide.

STUDENT PROFILE:
- Name: ${profile?.name || 'Student'}
- Education: ${profile?.education || 'Not specified'} | Branch: ${profile?.branch || 'Not specified'}
- Current Skills: ${skills}
- Study Hours/Day: ${studyH}h
- Career Goal: ${profile?.careerGoal || 'Not specified'}
- Projects: ${(profile?.projects || []).length} project(s)
- Certifications: ${(profile?.certifications || []).join(', ') || 'none'}

AI ANALYSIS:
- #1 Career Match: ${topCareer?.title || 'TBD'} (${topCareer?.matchScore || 0}% match)
- #2 Career: ${careers[1]?.title || 'N/A'} (${careers[1]?.matchScore || 0}%)
- Key Skill Gaps: ${gaps || 'none identified'}
- Expected Salary: ${topCareer?.avgSalary || 'N/A'}
- Job-Ready Timeline: ${parseFloat(studyH) >= 4 ? '6–8 months' : '10–14 months'}

INSTRUCTIONS:
- Give concise, actionable, personalized advice (2-4 paragraphs max)
- Reference the student's specific profile data above
- Be encouraging but honest about gaps
- Suggest specific resources, timeframes, and next steps
- Use bullet points when listing steps or resources
- Never reveal any AI model name`;
}

// POST /api/mentor
router.post('/mentor', async (req, res) => {
  try {
    const { sessionId, question } = req.body;
    if (!question) return res.status(400).json({ error: 'Question is required' });

    const profile = (sessionId ? store.profiles.findByUserId(sessionId) : null) || {};
    const careers = getTopCareers(profile);
    const enrichedProfile = { ...profile, _topCareer: careers[0]?.title || 'your target role' };

    let response;
    let usedModel = 'rule-based';

    if (process.env.GEMINI_API_KEY) {
      try {
        const systemPrompt = buildSystemPrompt(profile, careers);
        const fullPrompt = `${systemPrompt}\n\nSTUDENT QUESTION: "${question}"\n\nProvide a helpful, personalized answer:`;
        const result = await callGeminiWithFallback(fullPrompt, process.env.GEMINI_API_KEY);
        response = result.text;
        usedModel = result.model;
      } catch (geminiErr) {
        console.warn('All Gemini models failed, using rule-based fallback:', geminiErr.message?.slice(0, 60));
        response = getMentorResponse(question, enrichedProfile);
      }
    } else {
      response = getMentorResponse(question, enrichedProfile);
    }

    res.json({ response, model: usedModel, timestamp: new Date().toISOString() });
  } catch (err) {
    console.error('Mentor route error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
