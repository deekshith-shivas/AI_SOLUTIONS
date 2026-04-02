const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');
const FILES = {
  users: path.join(DATA_DIR, 'users.json'),
  profiles: path.join(DATA_DIR, 'profiles.json'),
  predictions: path.join(DATA_DIR, 'predictions.json'),
  simulations: path.join(DATA_DIR, 'simulations.json'),
};

// Ensure data directory and files exist
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
Object.values(FILES).forEach(f => { if (!fs.existsSync(f)) fs.writeFileSync(f, '[]'); });

function readStore(type) {
  try { return JSON.parse(fs.readFileSync(FILES[type], 'utf8')); }
  catch { return []; }
}

function writeStore(type, data) {
  fs.writeFileSync(FILES[type], JSON.stringify(data, null, 2));
}

module.exports = {
  users: {
    getAll: () => readStore('users'),
    findByEmail: (email) => readStore('users').find(u => u.email === email),
    findById: (id) => readStore('users').find(u => u.id === id),
    create: (user) => {
      const users = readStore('users');
      users.push(user);
      writeStore('users', users);
      return user;
    },
  },
  profiles: {
    getAll: () => readStore('profiles'),
    findByUserId: (userId) => readStore('profiles').find(p => p.userId === userId),
    upsert: (userId, data) => {
      const profiles = readStore('profiles');
      const idx = profiles.findIndex(p => p.userId === userId);
      const profile = { userId, ...data, updatedAt: new Date().toISOString() };
      if (idx >= 0) profiles[idx] = profile;
      else profiles.push({ ...profile, createdAt: new Date().toISOString() });
      writeStore('profiles', profiles);
      return profile;
    },
  },
  predictions: {
    upsert: (userId, data) => {
      const list = readStore('predictions');
      const idx = list.findIndex(p => p.userId === userId);
      const entry = { userId, ...data, createdAt: new Date().toISOString() };
      if (idx >= 0) list[idx] = entry;
      else list.push(entry);
      writeStore('predictions', list);
      return entry;
    },
    findByUserId: (userId) => readStore('predictions').find(p => p.userId === userId),
  },
  simulations: {
    save: (userId, data) => {
      const list = readStore('simulations');
      const entry = { userId, ...data, createdAt: new Date().toISOString() };
      list.push(entry);
      writeStore('simulations', list);
      return entry;
    },
    findByUserId: (userId) => readStore('simulations').filter(s => s.userId === userId),
  },
};
