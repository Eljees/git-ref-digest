# Git Ref Digest

Turn two git refs into a readable change summary.

It is built for quick review, release prep, and "what actually changed?" moments.

For the Chinese version, see [README-zh.md](./README-zh.md).

## What it reports

- What changed
- Which modules or folders were touched
- Potential risk areas
- What to test next
- Commit trail between the refs
- Change mix by file status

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
node git-ref-digest.mjs main HEAD --cwd /path/to/repo
```

## Output Shape

- `Quick Take` gives you the highest-signal summary first
- `Overview` gives the raw diff stat
- `Change Mix` shows how much was added, modified, renamed, or deleted
- `Commit Trail` lists the commits in the range
- `Impacted Modules` groups files by folder so you can scan the blast radius quickly
- `Possible Risks` and `Suggested Tests` are rule-based, local, and easy to extend

## More

- [Rules](docs/rules.md)
- [Reading the report](docs/reading-the-report.md)
- [Sample digest](examples/sample-digest.md)
- [Sample quick take](examples/sample-quick-take.md)

## Why it is useful

This tool is built for fast review and release prep. It keeps the summary local to the repository so you can inspect the impact of a branch without relying on an external service.
