#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import process from 'node:process';

function parseArgs(argv) {
  const args = {
    base: null,
    head: null,
    json: false,
  };

  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const current = argv[i];
    if (current === '--json') {
      args.json = true;
    } else if (current === '--help') {
      args.help = true;
    } else {
      positional.push(current);
    }
  }

  [args.base, args.head] = positional;
  return args;
}

function git(args) {
  return execFileSync('git', args, { encoding: 'utf8' });
}

function verifyRef(ref) {
  return git(['rev-parse', '--verify', `${ref}^{commit}`]).trim();
}

function parseNameStatus(output) {
  const files = [];
  for (const line of output.trim().split('\n')) {
    if (!line) continue;
    const parts = line.split('\t');
    const status = parts[0];
    const isRename = status.startsWith('R') || status.startsWith('C');
    files.push({
      status,
      path: isRename ? parts[2] : parts[1],
      previousPath: isRename ? parts[1] : null,
    });
  }
  return files;
}

function topLevelKey(filePath) {
  const normalized = filePath.replace(/\\/g, '/');
  const segments = normalized.split('/');
  if (segments.length === 1) return segments[0];
  if (segments[0] === 'src' && segments.length > 1) {
    return `src/${segments[1]}`;
  }
  if (segments[0] === 'tools' && segments.length > 1) {
    return `tools/${segments[1]}`;
  }
  return segments[0];
}

function humanizeKey(key) {
  return key
    .split('/')
    .map((part) => part.replace(/[-_]/g, ' '))
    .join(' / ');
}

function buildModuleMap(files) {
  const map = new Map();
  for (const file of files) {
    const key = topLevelKey(file.path);
    if (!map.has(key)) {
      map.set(key, { files: [], count: 0 });
    }
    const bucket = map.get(key);
    bucket.files.push(file);
    bucket.count += 1;
  }
  return [...map.entries()]
    .map(([key, value]) => ({ key, ...value }))
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
}

function hasAny(files, matcher) {
  return files.some((file) => matcher(file.path));
}

function suggestRisks(files) {
  const risks = [];
  if (hasAny(files, (path) => /(^|\/)(package\.json|package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb)$/.test(path))) {
    risks.push('Dependency or lockfile changes can affect install and runtime behavior.');
  }
  if (hasAny(files, (path) => /(^|\/)(vite\.config|tsconfig|rollup\.config|eslint\.config|prettier\.config|webpack\.config)/.test(path))) {
    risks.push('Build or tooling changes may alter startup, bundling, or linting behavior.');
  }
  if (hasAny(files, (path) => /^src\/(scenes|ecs|entities|weapons|ui)\//.test(path))) {
    risks.push('Runtime behavior in the main app likely changed, so smoke testing is important.');
  }
  if (hasAny(files, (path) => /^tools\//.test(path))) {
    risks.push('Automation scripts can fail on edge-case inputs or local environment differences.');
  }
  if (hasAny(files, (path) => /\.(md|mdx|txt)$/.test(path)) && files.length === 1) {
    risks.push('This looks documentation-only, so the main risk is stale guidance rather than code breakage.');
  }
  const destructive = files.some((file) => file.status.startsWith('D') || file.status.startsWith('R'));
  if (destructive) {
    risks.push('Deletes and renames can break links, imports, or release notes that still point at old paths.');
  }
  if (files.length > 20) {
    risks.push('Large change sets are easier to under-test because impact fans out across multiple surfaces.');
  }
  return risks;
}

function suggestTests(files) {
  const tests = new Set();
  tests.add('Run `git diff --check` to catch whitespace and patch formatting mistakes.');
  if (hasAny(files, (path) => /^src\//.test(path) || /\.(ts|tsx|js|mjs|cjs)$/.test(path))) {
    tests.add('Run the project build or typecheck command.');
    tests.add('Smoke test the touched user flow in the app.');
  }
  if (hasAny(files, (path) => /^tools\//.test(path))) {
    tests.add('Run the changed tool against a representative sample input.');
  }
  if (hasAny(files, (path) => /package(-lock)?\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb/.test(path))) {
    tests.add('Reinstall dependencies in a clean environment and rerun the build.');
  }
  if (hasAny(files, (path) => /\.(test|spec)\./.test(path))) {
    tests.add('Run the targeted test file and the surrounding suite.');
  }
  return [...tests];
}

function formatSummary({
  base,
  head,
  mergeBase,
  commits,
  stat,
  files,
  modules,
  risks,
  tests,
}) {
  const lines = [];
  lines.push(`# Git Ref Digest`);
  lines.push('');
  lines.push(`- Compared refs: \`${base}\` -> \`${head}\``);
  lines.push(`- Merge base: \`${mergeBase}\``);
  lines.push(`- Commits in range: ${commits.length}`);
  lines.push('');
  lines.push('## Overview');
  lines.push(stat.trim() || '- No file changes detected.');
  lines.push('');
  lines.push('## Changed Files');
  for (const file of files) {
    const suffix = file.previousPath ? ` from \`${file.previousPath}\`` : '';
    lines.push(`- \`${file.status}\` \`${file.path}\`${suffix}`);
  }
  lines.push('');
  lines.push('## Impacted Modules');
  for (const module of modules) {
    lines.push(`- ${humanizeKey(module.key)} (${module.count})`);
  }
  lines.push('');
  lines.push('## Possible Risks');
  if (risks.length === 0) {
    lines.push('- No obvious risk patterns detected from the paths alone.');
  } else {
    for (const risk of risks) lines.push(`- ${risk}`);
  }
  lines.push('');
  lines.push('## Suggested Tests');
  for (const test of tests) lines.push(`- ${test}`);
  return lines.join('\n');
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.base || !args.head) {
    console.log([
      'Usage: git-ref-digest <base> <head> [--json]',
      '',
      'Examples:',
      '  git-ref-digest main HEAD',
      '  git-ref-digest origin/main feature/refactor --json',
    ].join('\n'));
    return;
  }

  const base = args.base;
  const head = args.head;
  verifyRef(base);
  verifyRef(head);
  const mergeBase = git(['merge-base', base, head]).trim();
  const commits = git(['log', '--oneline', '--no-merges', `${mergeBase}..${head}`]).trim().split('\n').filter(Boolean);
  const nameStatus = git(['diff', '--find-renames', '--name-status', `${mergeBase}..${head}`]);
  const stat = git(['diff', '--stat', `${mergeBase}..${head}`]);
  const files = parseNameStatus(nameStatus);
  const modules = buildModuleMap(files);
  const risks = suggestRisks(files);
  const tests = suggestTests(files);
  const summary = {
    base,
    head,
    mergeBase,
    commits,
    stat,
    files,
    modules,
    risks,
    tests,
  };

  if (args.json) {
    process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
    return;
  }

  process.stdout.write(`${formatSummary(summary)}\n`);
}

main();
