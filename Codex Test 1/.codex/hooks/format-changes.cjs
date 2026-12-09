// Prettier hook for formatting changed files in a Git repository.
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

function formatChangedFiles(timeout = 7500) {
  try {
    // Use app-relative paths. NUL separators preserve spaces in filenames.
    const changed = new Set([
      ...gitFiles([
        'diff',
        '--name-only',
        '--relative',
        '--diff-filter=ACMRT',
        '-z',
        'HEAD',
        '--',
        '.',
      ]),
      ...gitFiles([
        'ls-files',
        '--others',
        '--exclude-standard',
        '-z',
        '--',
        '.',
      ]),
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

    if (!files.length) {
      return 'Prettier hook found no eligible files.';
    }

    // Call the pinned CLI directly so Windows needs no npm shell wrapper.
    const prettier = resolve(root, 'node_modules/prettier/bin/prettier.cjs');
    const result = spawnSync(
      process.execPath,
      [prettier, '--write', '--ignore-unknown', ...files],
      { cwd: root, encoding: 'utf8', timeout },
    );
    if (result.status !== 0) {
      throw new Error(
        result.error?.message || result.stderr?.trim() || 'Prettier failed.',
      );
    }

    return `Prettier ran on ${files.length} file(s).`;
  } catch (error) {
    return `Prettier hook could not finish: ${error.message}`;
  }
}

if (require.main === module) {
  console.log(JSON.stringify({ systemMessage: formatChangedFiles(25000) }));
}

module.exports = { formatChangedFiles };
