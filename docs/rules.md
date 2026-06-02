# Heuristic Rules

## Change grouping

Files are grouped by the first useful path segment so the summary stays short enough to scan.

## Risk scoring

The tool looks for a few path patterns that usually deserve attention:

- dependency files
- build config
- application runtime code
- automation scripts
- assets and public files

## Test suggestions

Tests are generated from the same path rules, so the output stays local and deterministic.

