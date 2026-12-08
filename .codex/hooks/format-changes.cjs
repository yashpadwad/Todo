//Prettier hook for formatting changed files in a Git repository.
const { execFileSync, spawnSync } = require('node:child_process');
const { lstatSync, realpathSync } = require('node:fs');
const { extname, resolve } = require('node:path');

const root = realpathSync(resolve(__dirname, '../..'));
const extensions = new Set([
  '.html',
  '.css',
  '.scss',
  '.js',
  '.mjs',
  '.cjs',
  '.ts',
  '.jsx',
  '.tsx',
  '.json',
]);

function gitFiles(args) {
  return execFileSync('git', args, { cwd: root, encoding: 'utf8' })
    .split('\0')
    .filter(Boolean);
}

try {
  // NUL-separated paths preserve spaces. HEAD includes staged and unstaged changes.
  const changed = new Set([
    ...gitFiles([
      'diff',
      '--name-only',
      '--diff-filter=ACMRT',
      '-z',
      'HEAD',
      '--',
    ]),
    ...gitFiles(['ls-files', '--others', '--exclude-standard', '-z']),
  ]);
  const files = [];
  for (const path of changed) {
    if (!extensions.has(extname(path).toLowerCase())) continue;

    const file = resolve(root, path);
    // Skip deleted files and links. Format only the paths Git actually listed.
    if (
      lstatSync(file, { throwIfNoEntry: false })?.isFile() &&
      realpathSync(file) === file
    ) {
      files.push(file);
    }
  }

  if (files.length) {
    // Call the pinned CLI directly so Windows needs no npm shell wrapper.
    const prettier = resolve(root, 'node_modules/prettier/bin/prettier.cjs');
    const result = spawnSync(
      process.execPath,
      [prettier, '--write', '--ignore-unknown', ...files],
      {
        cwd: root,
        encoding: 'utf8',
        timeout: 25000,
      },
    );
    if (result.status !== 0) {
      throw new Error(
        result.error?.message || result.stderr?.trim() || 'Prettier failed.',
      );
    }
  }
} catch (error) {
  // Report failures without blocking the Codex turn.
  console.log(JSON.stringify({ systemMessage: `Prettier: ${error.message}` }));
}
