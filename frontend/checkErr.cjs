const cp = require('child_process');
const fs = require('fs');
try {
  cp.execSync('npx vite build', { encoding: 'utf8' });
  console.log('Build succeeded!');
} catch (err) {
  fs.writeFileSync('true-error.txt', err.stdout + '\n\n' + err.stderr);
}
