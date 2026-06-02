# Codex for OSS Application Notes

This file is a working draft for the OpenAI Codex for Open Source application. Edit names, organization IDs, metrics, and links before submitting.

## Primary repository

https://github.com/felixkwok911/git-ref-digest

## Maintainer role

Primary maintainer. Responsible for project direction, implementation, documentation, issue triage, release preparation, and review of future contributions.

## Why this project fits

`git-ref-digest` is an open source maintainer tool for turning git ref ranges into readable review and release-prep summaries. It helps maintainers answer what changed, where impact is concentrated, which risks deserve attention, and which tests should run before merging or shipping. The project is local-first and deterministic: it uses git metadata and path-based rules without uploading repository content by default.

The broader goal is to build a small open source toolkit for maintainers who need faster PR review, release preparation, and handoff workflows. `git-ref-digest` is the core repository because it directly supports those maintainer tasks and can be integrated into CI or used manually from the command line.

Current supporting artifacts include bilingual documentation, sample reports, maintainer use cases, a roadmap, contribution guidance, GitHub issue templates, and CI validation. Planned work includes ecosystem-specific rule packs, fixture-based tests, GitHub Actions examples for PR digests, configurable repository-local rules, and optional AI prompt templates based on JSON output.

## Planned API credit usage

API credits would be used to accelerate open source maintenance workflows around `git-ref-digest` and related maintainer tools:

- generate human-readable release note drafts from deterministic JSON digests
- summarize issue and PR context for maintainer triage
- produce safer test recommendations from changed modules and project metadata
- create rule suggestions for different ecosystems such as Node, Python, Go, Rust, and frontend apps
- review documentation for clarity across English and Chinese versions
- prototype optional AI-assisted workflows while keeping the CLI local-first by default

The project would keep deterministic local output as the baseline and use AI assistance as an optional layer for maintainers who want richer explanations, release drafts, or triage support.

## Supplementary repositories

- https://github.com/felixkwok911/bookmark-organizer
- https://github.com/felixkwok911/vampire-survivors

These repositories show additional open source output, but `git-ref-digest` should remain the primary application repository because it is directly connected to open source review and release maintenance.

## Metrics to add before submission

- GitHub stars:
- forks:
- contributors:
- first release:
- demo or sample workflow link:
- real repository examples tested against:
