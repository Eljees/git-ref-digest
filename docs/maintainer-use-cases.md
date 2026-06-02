# Maintainer Use Cases

`git-ref-digest` is designed for the quiet maintenance work around open source projects: review, release prep, triage, and handoffs.

## Pull request review

Run the digest between the target branch and a contributor branch:

```bash
node git-ref-digest.mjs origin/main contributor/change
```

Use the quick take to decide where to start reading and use the suggested tests as a first review checklist.

## Release preparation

Compare the previous tag with the release candidate:

```bash
node git-ref-digest.mjs v0.1.0 HEAD
```

The commit trail and impacted modules can become the first draft of release notes. The risk section helps decide whether a release needs extra verification before publishing.

## Maintainer handoff

When another maintainer needs context, run a digest and paste the report into an issue, discussion, or release checklist. It gives them the affected paths, change mix, and likely test focus without requiring them to reconstruct the branch history.

## AI-assisted workflows

The CLI intentionally keeps analysis local and deterministic. If a maintainer wants AI help, the `--json` output can be sent to a separate review or release-note prompt. That keeps the tool useful without making external AI calls part of the default behavior.

Example:

```bash
node git-ref-digest.mjs origin/main HEAD --json
```

The JSON shape is useful for bots, scripts, and future CI integrations.
