/**
 * Rule-based Career Scoring Engine
 * All scoring is deterministic — no external AI API needed.
 */

const CAREERS = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    icon: '💻',
    description: 'Design, develop, and maintain software systems and applications.',
    requiredSkills: ['Programming', 'Data Structures', 'Algorithms', 'Problem Solving', 'Git'],
    bonusSkills: ['System Design', 'Cloud', 'Docker', 'Kubernetes', 'Testing'],
    relevantBranches: ['Computer Science', 'Information Technology', 'Electronics'],
    relevantInterests: ['Technology', 'Programming', 'AI', 'Web Development', 'Open Source'],
    demandScore: 95,
    avgSalary: '₹8–25 LPA',
    growthRate: 0.18,
    certifications: ['AWS', 'Google Cloud', 'Microsoft Azure', 'Docker'],
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    icon: '📊',
    description: 'Analyze complex data to extract insights and build predictive models.',
    requiredSkills: ['Python', 'Machine Learning', 'Statistics', 'Data Analysis', 'SQL'],
    bonusSkills: ['Deep Learning', 'TensorFlow', 'PyTorch', 'Big Data', 'Visualization'],
    relevantBranches: ['Computer Science', 'Mathematics', 'Statistics', 'Electronics'],
    relevantInterests: ['AI', 'Data', 'Research', 'Mathematics', 'Analytics'],
    demandScore: 92,
    avgSalary: '₹10–30 LPA',
    growthRate: 0.22,
    certifications: ['TensorFlow', 'IBM Data Science', 'Google Data Analytics'],
  },
  {
    id: 'product-manager',
    title: 'Product Manager',
    icon: '🎯',
    description: 'Drive the vision, strategy, and roadmap for digital products.',
    requiredSkills: ['Communication', 'Strategy', 'Leadership', 'User Research', 'Analytics'],
    bonusSkills: ['Agile', 'Scrum', 'Roadmapping', 'A/B Testing', 'SQL'],
    relevantBranches: ['Business', 'Computer Science', 'Engineering', 'Management'],
    relevantInterests: ['Business', 'Technology', 'Leadership', 'Strategy', 'Design'],
    demandScore: 85,
    avgSalary: '₹12–35 LPA',
    growthRate: 0.20,
    certifications: ['PMP', 'Scrum Master', 'Product School'],
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    icon: '🎨',
    description: 'Create intuitive and visually appealing digital experiences.',
    requiredSkills: ['Figma', 'Design Thinking', 'Prototyping', 'User Research', 'Wireframing'],
    bonusSkills: ['HTML', 'CSS', 'Animation', 'Accessibility', 'Branding'],
    relevantBranches: ['Design', 'Computer Science', 'Arts', 'Communication'],
    relevantInterests: ['Design', 'Art', 'Technology', 'Psychology', 'Creativity'],
    demandScore: 80,
    avgSalary: '₹5–18 LPA',
    growthRate: 0.15,
    certifications: ['Google UX Design', 'Figma Certified', 'Adobe Certified'],
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    icon: '🔐',
    description: 'Protect systems and networks from cyber threats and vulnerabilities.',
    requiredSkills: ['Networking', 'Security', 'Linux', 'Risk Assessment', 'Ethical Hacking'],
    bonusSkills: ['Penetration Testing', 'SIEM', 'Cryptography', 'Cloud Security', 'Python'],
    relevantBranches: ['Computer Science', 'Information Technology', 'Electronics'],
    relevantInterests: ['Security', 'Networking', 'Technology', 'Hacking', 'Privacy'],
    demandScore: 90,
    avgSalary: '₹8–22 LPA',
    growthRate: 0.28,
    certifications: ['CEH', 'CISSP', 'CompTIA Security+', 'OSCP'],
  },
  {
    id: 'cloud-architect',
    title: 'Cloud Architect',
    icon: '☁️',
    description: 'Design and manage scalable cloud infrastructure for enterprises.',
    requiredSkills: ['Cloud', 'AWS', 'Networking', 'DevOps', 'System Design'],
    bonusSkills: ['Terraform', 'Kubernetes', 'Docker', 'Security', 'Cost Optimization'],
    relevantBranches: ['Computer Science', 'Information Technology', 'Electronics'],
    relevantInterests: ['Cloud', 'Technology', 'Infrastructure', 'DevOps'],
    demandScore: 88,
    avgSalary: '₹15–40 LPA',
    growthRate: 0.25,
    certifications: ['AWS Solutions Architect', 'Google Cloud', 'Azure Architect'],
  },
  {
    id: 'ml-engineer',
    title: 'ML Engineer',
    icon: '🤖',
    description: 'Build production machine learning systems and MLOps pipelines.',
    requiredSkills: ['Python', 'Machine Learning', 'Deep Learning', 'MLOps', 'Math'],
    bonusSkills: ['Docker', 'Kubernetes', 'TensorFlow', 'PyTorch', 'Data Engineering'],
    relevantBranches: ['Computer Science', 'Mathematics', 'Electronics', 'Physics'],
    relevantInterests: ['AI', 'Research', 'Data', 'Automation', 'Mathematics'],
    demandScore: 93,
    avgSalary: '₹12–35 LPA',
    growthRate: 0.30,
    certifications: ['TensorFlow', 'Deep Learning Specialization', 'AWS ML'],
  },
  {
    id: 'entrepreneur',
    title: 'Entrepreneur',
    icon: '🚀',
    description: 'Build and scale your own product or startup from the ground up.',
    requiredSkills: ['Leadership', 'Business', 'Communication', 'Strategy', 'Problem Solving'],
    bonusSkills: ['Marketing', 'Sales', 'Finance', 'Product Management', 'Networking'],
    relevantBranches: ['Business', 'Computer Science', 'Engineering', 'Management'],
    relevantInterests: ['Business', 'Innovation', 'Leadership', 'Finance', 'Strategy'],
    demandScore: 75,
    avgSalary: '₹Variable',
    growthRate: 0.35,
    certifications: ['MBA', 'Startup Certification', 'Business Analysis'],
  },
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    icon: '⚙️',
    description: 'Bridge development and operations to ship and maintain software reliably.',
    requiredSkills: ['Linux', 'Git', 'CI/CD', 'Docker', 'Scripting'],
    bonusSkills: ['Kubernetes', 'Ansible', 'Terraform', 'Monitoring', 'Cloud'],
    relevantBranches: ['Computer Science', 'Information Technology', 'Electronics'],
    relevantInterests: ['Automation', 'Technology', 'DevOps', 'Infrastructure', 'Cloud'],
    demandScore: 87,
    avgSalary: '₹8–25 LPA',
    growthRate: 0.22,
    certifications: ['AWS DevOps', 'Kubernetes', 'Docker Certified'],
  },
  {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    icon: '🌐',
    description: 'Build complete web applications from frontend to backend.',
    requiredSkills: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js'],
    bonusSkills: ['TypeScript', 'GraphQL', 'MongoDB', 'PostgreSQL', 'REST APIs'],
    relevantBranches: ['Computer Science', 'Information Technology'],
    relevantInterests: ['Web Development', 'Programming', 'Technology', 'Design'],
    demandScore: 90,
    avgSalary: '₹6–22 LPA',
    growthRate: 0.17,
    certifications: ['Meta Frontend', 'Node.js Certification', 'MongoDB'],
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    icon: '📈',
    description: 'Bridge business needs with technical solutions through data and process analysis.',
    requiredSkills: ['Data Analysis', 'SQL', 'Communication', 'Excel', 'Requirements Gathering'],
    bonusSkills: ['Power BI', 'Tableau', 'Python', 'Agile', 'Process Mapping'],
    relevantBranches: ['Business', 'Computer Science', 'Management', 'Economics'],
    relevantInterests: ['Business', 'Analytics', 'Data', 'Strategy', 'Finance'],
    demandScore: 82,
    avgSalary: '₹6–18 LPA',
    growthRate: 0.13,
    certifications: ['CBAP', 'PMI-PBA', 'Power BI', 'Tableau'],
  },
  {
    id: 'mobile-developer',
    title: 'Mobile App Developer',
    icon: '📱',
    description: 'Build iOS and Android applications for millions of users.',
    requiredSkills: ['React Native', 'Flutter', 'JavaScript', 'UI Design', 'APIs'],
    bonusSkills: ['Kotlin', 'Swift', 'Firebase', 'App Store Optimization', 'Testing'],
    relevantBranches: ['Computer Science', 'Information Technology'],
    relevantInterests: ['Mobile', 'Web Development', 'Programming', 'Design'],
    demandScore: 85,
    avgSalary: '₹6–20 LPA',
    growthRate: 0.16,
    certifications: ['Google Android', 'Apple Developer', 'Flutter Certified'],
  },
];

/** Normalize a string for fuzzy matching */
function normalize(str) {
  return (str || '').toLowerCase().trim();
}

/** Check if userSkill loosely matches a required skill */
function skillMatch(userSkill, reqSkill) {
  const u = normalize(userSkill);
  const r = normalize(reqSkill);
  return u.includes(r) || r.includes(u) || (u.length > 3 && r.includes(u.slice(0, 4)));
}

/** Score a profile against a career — returns 0–100 */
function scoreCareer(profile, career) {
  const userSkills = (profile.skills || []).map(normalize);
  const userInterests = (profile.interests || []).map(normalize);
  const userCerts = (profile.certifications || []).map(normalize);
  const userBranch = normalize(profile.branch || profile.education || '');
  const studyHours = Math.min(parseFloat(profile.studyHours) || 0, 12);
  const projectCount = (profile.projects || []).length;
  const careerGoal = normalize(profile.careerGoal || '');

  let score = 0;
  let maxScore = 0;

  // === Skill match (40 pts) ===
  const allRequired = career.requiredSkills;
  const allBonus = career.bonusSkills;

  let skillScore = 0;
  allRequired.forEach(req => {
    if (userSkills.some(us => skillMatch(us, req))) skillScore += 6;
  });
  allBonus.forEach(bon => {
    if (userSkills.some(us => skillMatch(us, bon))) skillScore += 2;
  });
  const maxSkillScore = allRequired.length * 6 + allBonus.length * 2;
  score += Math.min((skillScore / maxSkillScore) * 40, 40);
  maxScore += 40;

  // === Branch/Education alignment (15 pts) ===
  const branchMatch = career.relevantBranches.some(b => normalize(b).includes(userBranch) || userBranch.includes(normalize(b)));
  if (branchMatch) score += 15;
  maxScore += 15;

  // === Interests alignment (15 pts) ===
  let interestScore = 0;
  career.relevantInterests.forEach(interest => {
    if (userInterests.some(ui => ui.includes(normalize(interest)) || normalize(interest).includes(ui))) {
      interestScore++;
    }
  });
  score += Math.min((interestScore / Math.max(career.relevantInterests.length, 1)) * 15, 15);
  maxScore += 15;

  // === Certifications (10 pts) ===
  let certScore = 0;
  career.certifications.forEach(cert => {
    if (userCerts.some(uc => uc.includes(normalize(cert)) || normalize(cert).includes(uc))) {
      certScore++;
    }
  });
  score += Math.min((certScore / Math.max(career.certifications.length, 1)) * 10, 10);
  maxScore += 10;

  // === Projects (10 pts) ===
  const projectScore = Math.min(projectCount / 3, 1) * 10;
  score += projectScore;
  maxScore += 10;

  // === Study hours / consistency (10 pts) ===
  const studyScore = (studyHours / 12) * 10;
  score += studyScore;
  maxScore += 10;

  // === Career goal alignment bonus (bonus overlay) ===
  const goalAlignment = normalize(career.title).includes(careerGoal) ||
    careerGoal.includes(normalize(career.id)) ||
    career.relevantInterests.some(i => careerGoal.includes(normalize(i)));
  if (goalAlignment) score = Math.min(score + 8, 100);

  // Normalize to 0–100
  const raw = Math.round((score / maxScore) * 100);
  return Math.max(5, Math.min(raw, 95)); // clamp 5–95 for realism
}

/** Get top 3 career matches */
function getTopCareers(profile) {
  return CAREERS.map(career => {
    const match = scoreCareer(profile, career);
    const gaps = getSkillGaps(profile, career);
    const reasons = getReasoning(profile, career, match);
    return {
      ...career,
      matchScore: match,
      skillGaps: gaps,
      reasoning: reasons,
    };
  })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
}

/** Get skill gaps for a career */
function getSkillGaps(profile, career) {
  const userSkills = (profile.skills || []).map(normalize);
  const missing = [];

  career.requiredSkills.forEach(req => {
    if (!userSkills.some(us => skillMatch(us, req))) {
      missing.push({ skill: req, priority: 'High', category: 'Required' });
    }
  });
  career.bonusSkills.slice(0, 3).forEach(bon => {
    if (!userSkills.some(us => skillMatch(us, bon))) {
      missing.push({ skill: bon, priority: 'Medium', category: 'Bonus' });
    }
  });
  return missing;
}

/** Generate human-readable reasoning for match */
function getReasoning(profile, career, score) {
  const reasons = [];
  const userSkills = (profile.skills || []).map(normalize);
  const matched = career.requiredSkills.filter(r => userSkills.some(us => skillMatch(us, r)));

  if (matched.length > 0) {
    reasons.push(`Your skills (${matched.slice(0, 3).join(', ')}) strongly align with this role.`);
  }
  if ((profile.interests || []).some(i => career.relevantInterests.some(ri => normalize(i).includes(normalize(ri))))) {
    reasons.push(`Your interests align with the day-to-day work of a ${career.title}.`);
  }
  if ((profile.projects || []).length > 0) {
    reasons.push(`Having ${profile.projects.length} project(s) gives you hands-on credibility.`);
  }
  if (parseFloat(profile.studyHours || 0) >= 4) {
    reasons.push(`Consistent study habits (${profile.studyHours}h/day) support fast skill growth.`);
  }
  if (reasons.length === 0) {
    reasons.push(`Some foundational alignment detected. Building required skills will significantly improve this match.`);
  }
  return reasons;
}

/** Generate projected growth data (12 months) */
function getGrowthData(profile) {
  const base = Math.min(parseInt(profile.studyHours || 2) * 5 + (profile.skills || []).length * 3, 40);
  const data = [];
  for (let month = 1; month <= 12; month++) {
    const growth = base + month * (parseInt(profile.studyHours || 2) * 1.5);
    data.push({
      month: `M${month}`,
      score: Math.min(Math.round(growth), 100),
    });
  }
  return data;
}

/** Simulate changes to the profile and return updated predictions */
function simulate(profile, changes) {
  const modified = {
    ...profile,
    skills: [...(profile.skills || []), ...(changes.addSkills || [])],
    studyHours: changes.studyHours || profile.studyHours,
    careerGoal: changes.careerGoal || profile.careerGoal,
    projects: [...(profile.projects || []), ...(changes.addProjects || [])],
  };
  const before = getTopCareers(profile);
  const after = getTopCareers(modified);
  const growthBefore = getGrowthData(profile);
  const growthAfter = getGrowthData(modified);

  return {
    before: { careers: before, growth: growthBefore },
    after: { careers: after, growth: growthAfter },
    changes,
    delta: after.map((c, i) => ({
      career: c.title,
      before: before[i]?.matchScore || 0,
      after: c.matchScore,
      diff: c.matchScore - (before[i]?.matchScore || 0),
    })),
  };
}

/** Get personalized recommendations */
function getRecommendations(profile, topCareers) {
  const recommendations = [];
  const primary = topCareers?.[0];
  if (!primary) return [];

  // Skill gap recs
  (primary.skillGaps || []).slice(0, 3).forEach(gap => {
    recommendations.push({
      type: 'skill',
      priority: gap.priority,
      title: `Learn ${gap.skill}`,
      description: `${gap.skill} is a ${gap.priority.toLowerCase()} priority skill for ${primary.title}.`,
      timeframe: gap.priority === 'High' ? '1–2 months' : '2–4 months',
    });
  });

  // Certification recs
  if ((profile.certifications || []).length < 2) {
    recommendations.push({
      type: 'certification',
      priority: 'Medium',
      title: `Get certified in ${primary.certifications?.[0] || 'your domain'}`,
      description: 'Certifications validate your skills to recruiters and increase salary potential by ~20%.',
      timeframe: '2–3 months',
    });
  }

  // Project recs
  if ((profile.projects || []).length < 3) {
    recommendations.push({
      type: 'project',
      priority: 'High',
      title: 'Build a capstone project',
      description: `Add a real-world project showcasing ${primary.title} skills to your portfolio.`,
      timeframe: '1 month',
    });
  }

  // Study habit recs
  if (parseFloat(profile.studyHours || 0) < 4) {
    recommendations.push({
      type: 'habits',
      priority: 'Medium',
      title: 'Increase study time to 4+ hours/day',
      description: 'Consistently studying 4 hours daily increases career readiness by ~35% within 6 months.',
      timeframe: 'Ongoing',
    });
  }

  return recommendations;
}

/** Rule-based mentor chatbot */
function getMentorResponse(question, profile) {
  const q = normalize(question);
  const topCareer = profile?._topCareer || 'your target role';

  const rules = [
    {
      keywords: ['salary', 'pay', 'earn', 'money'],
      response: `Based on your profile, targeting ${topCareer} gives you a starting salary range of ₹6–12 LPA. With 3–5 years of experience and certifications, this can grow to ₹20–35 LPA.`,
    },
    {
      keywords: ['skill', 'learn', 'study'],
      response: `Focus on your top skill gaps first. For ${topCareer}, I recommend mastering the core required skills before branching into bonus skills. Dedicate at least 1–2 focused months per skill.`,
    },
    {
      keywords: ['project', 'portfolio', 'github'],
      response: `Projects are your most powerful signal to recruiters. Aim for 3 polished projects that solve real problems. Contribute to open source for bonus credibility.`,
    },
    {
      keywords: ['cert', 'certification', 'course'],
      response: `Certifications complement skills. I recommend starting with a free certification on Coursera or Google, then investing in a paid one after you've built foundational knowledge.`,
    },
    {
      keywords: ['time', 'how long', 'ready', 'job ready'],
      response: `With ${profile?.studyHours || 2}h/day of focused study, you could be job-ready in ${parseFloat(profile?.studyHours || 2) >= 4 ? '6–8' : '10–14'} months. Increasing study hours dramatically cuts this timeline.`,
    },
    {
      keywords: ['career', 'path', 'which', 'best', 'choose'],
      response: `Based on your profile, ${topCareer} is your strongest match. It aligns with your background, interests, and existing skills. I'd focus your energy here rather than spreading across multiple paths.`,
    },
    {
      keywords: ['interview', 'prepare', 'preparation'],
      response: `For ${topCareer} interviews: 1) Master core concepts, 2) Practice 2–3 real projects to discuss, 3) Do DSA prep on LeetCode (Easy–Medium), 4) Research the company thoroughly. Start 2–3 months before applying.`,
    },
    {
      keywords: ['internship', 'experience', 'fresher'],
      response: `Internships are gold for freshers. Apply to 10–15 companies simultaneously, be open to unpaid/stipend roles, and treat every internship as a full-time learning sprint. Your skill gaps from my analysis are your priority to close first.`,
    },
  ];

  for (const rule of rules) {
    if (rule.keywords.some(kw => q.includes(kw))) {
      return rule.response;
    }
  }

  return `Great question! Based on your profile, I'd advise you to focus on closing your top skill gaps, building real projects, and maintaining consistent study habits. The path to ${topCareer} is clear — you just need to stay consistent. What specific area would you like to explore further?`;
}

module.exports = {
  CAREERS,
  scoreCareer,
  getTopCareers,
  getSkillGaps,
  getReasoning,
  getGrowthData,
  simulate,
  getRecommendations,
  getMentorResponse,
};
