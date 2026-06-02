# Git Ref Digest

Turn two git refs into a readable change summary.

It is built for quick review, release prep, and "what actually changed?" moments.

For the Chinese version, see [README-zh.md](./README-zh.md).

## Why maintainers use it

`git-ref-digest` gives open source maintainers a local, deterministic first pass over a branch, release range, or pull request ref. It does not send repository content to an external service. Instead, it turns git metadata into a report that helps reviewers spot the largest touched areas, likely risks, and practical follow-up tests.

Typical use cases:

- summarize a contributor branch before review
- prepare release notes from a tag range
- scan the blast radius of a refactor
- decide which smoke tests matter before merging
- create a quick handoff note for another maintainer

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

You can also link the package locally and run the binary:

```bash
npm link
git-ref-digest main HEAD
```

## Output Shape

- `Quick Take` gives you the highest-signal summary first
- `Overview` gives the raw diff stat
- `Change Mix` shows how much was added, modified, renamed, or deleted
- `Commit Trail` lists the commits in the range
- `Impacted Modules` groups files by folder so you can scan the blast radius quickly
- `Possible Risks` and `Suggested Tests` are rule-based, local, and easy to extend

## More

- [Maintainer use cases](docs/maintainer-use-cases.md)
- [Codex for OSS application notes](docs/openai-codex-for-oss-application.md)
- [Rules](docs/rules.md)
- [Reading the report](docs/reading-the-report.md)
- [Roadmap](ROADMAP.md)
- [Changelog](CHANGELOG.md)
- [Security policy](SECURITY.md)
- [Sample digest](examples/sample-digest.md)
- [Sample quick take](examples/sample-quick-take.md)

## Why it is useful

This tool is built for fast review and release prep. It keeps the summary local to the repository so you can inspect the impact of a branch without relying on an external service.

## Project status

This is an early open source maintainer tool. The current version focuses on deterministic local summaries; future work will add richer rule packs, CI examples, and optional AI-assisted explanations while preserving a local-first workflow.

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup, issue guidance, and the kinds of changes that are most useful right now.
