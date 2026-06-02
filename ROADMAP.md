# Roadmap

`git-ref-digest` is aimed at maintainers who need a fast, local first pass over a branch, PR ref, or release range. The roadmap below keeps that focus.

## Near term

- Add project-type rule packs for Node, Python, Go, Rust, and frontend apps.
- Add CI examples for GitHub Actions so maintainers can attach digests to pull requests.
- Add release-range examples for `vX.Y.Z..HEAD` workflows.
- Improve JSON output documentation for downstream automation.
- Add small fixture-based tests for parser and rule behavior.

## Mid term

- Support configurable rule files in the repository being analyzed.
- Add severity labels for risk suggestions.
- Add markdown templates for release prep, PR review, and handoff notes.
- Provide optional AI prompt templates that consume JSON output without requiring the CLI to call external services.

## Non-goals

- Replacing code review.
- Uploading repository content by default.
- Predicting correctness from file paths alone.
- Becoming a full CI platform.
