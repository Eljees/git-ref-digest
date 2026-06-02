# Git Ref Digest

Turn two git refs into a readable change summary.

## What it reports

- What changed
- Which modules or folders were touched
- Potential risk areas
- What to test next

## Usage

```bash
npm install
npm start -- main HEAD
```

Examples:

```bash
node git-ref-digest.mjs main HEAD
node git-ref-digest.mjs origin/main feature/login-flow
node git-ref-digest.mjs v1.2.0 HEAD --json
```

## Why it is useful

This tool is built for fast review and release prep. It keeps the summary local to the repository so you can inspect the impact of a branch without relying on an external service.

