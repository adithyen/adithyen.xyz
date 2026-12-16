import { execFileSync } from 'node:child_process';
import { cp, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { origin } from '../src/site.mjs';

const source = fileURLToPath(new URL('../', import.meta.url));
const repo = 'https://github.com/adithyen/adithyen.xyz.git';
const branch = 'gh-pages';

function git(cwd, ...args) {
  return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();
}

const revision = git(source, 'rev-parse', 'HEAD');
const remote = git(source, 'ls-remote', '--heads', repo, 'main', branch);
if (!remote.includes(revision + '\trefs/heads/main') || git(source, 'status', '--porcelain')) {
  throw new Error('Commit and push the source to adithyen/adithyen.xyz main before publishing.');
}

const staging = await mkdtemp(join(tmpdir(), 'adithyen-xyz-pages-'));
try {
  git(staging, 'init', '--initial-branch=' + branch);
  if (remote.includes('refs/heads/' + branch)) {
    git(staging, 'fetch', '--quiet', repo, 'refs/heads/' + branch);
    git(staging, 'update-ref', 'refs/heads/' + branch, 'FETCH_HEAD');
  }
  await cp(join(source, 'dist'), staging, { recursive: true });
  await writeFile(join(staging, '.nojekyll'), '');
  await writeFile(join(staging, 'CNAME'), new URL(origin).hostname + '\n');
  git(staging, 'add', '--force', '--all');
  if (git(staging, 'diff', '--cached', '--name-only')) {
    // Use the source author’s public Git identity for this generated commit.
    const name = git(source, 'show', '-s', '--format=%an', revision);
    const email = git(source, 'show', '-s', '--format=%ae', revision);
    git(staging, '-c', 'user.name=' + name, '-c', 'user.email=' + email,
      'commit', '-m', 'Publish portfolio from ' + revision.slice(0, 12));
    git(staging, 'push', repo, 'HEAD:refs/heads/' + branch);
  } else {
    console.log('The published build already matches this output.');
  }
} finally {
  await rm(staging, { recursive: true, force: true, maxRetries: 3 });
}
