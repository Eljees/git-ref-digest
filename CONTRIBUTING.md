# Contributing

Thanks for taking a look at `git-ref-digest`. The project is small on purpose: it should stay easy for maintainers to run locally, inspect, and adapt.

## Local setup

```bash
npm install
npm run check
node git-ref-digest.mjs main HEAD
```

If you are testing against another repository, use:

```bash
node git-ref-digest.mjs main HEAD --cwd /path/to/repo
```

## Useful contributions

- path rules for more project types and ecosystems
- clearer risk and test suggestions
- examples from real release or review workflows
- CI snippets that show how to attach a digest to a PR or release
- documentation fixes, especially for maintainer workflows

## Contribution guidelines

- Keep output deterministic unless a feature is explicitly marked optional.
- Prefer small rule additions over broad rewrites.
- Include a before/after example when changing report output.
- Avoid sending repository content to third-party services by default.
- Keep the CLI usable without network access.

## Opening issues

Good issues usually include:

- the command you ran
- the repository shape or file paths involved
- what the report said
- what you expected it to say instead

For rule requests, include a short example of the changed files and the risk or test suggestion you would expect.
