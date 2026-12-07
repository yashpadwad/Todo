const { spawnSync } = require('node:child_process');
const { resolve } = require('node:path');

// Use the same Node executable to parse the app without running its code.
const appPath = resolve(__dirname, '../../app.js');
const check = spawnSync(process.execPath, ['--check', appPath], { encoding: 'utf8' });
const result = check.status === 0
  ? 'app.js passed its syntax check.'
  : `Could not validate app.js. ${check.error?.message || check.stderr?.trim() || 'Node returned a nonzero exit code.'}`;

// Codex displays this message when the Stop hook runs.
console.log(JSON.stringify({ systemMessage: `ToDo Hook: ${result}` }));
