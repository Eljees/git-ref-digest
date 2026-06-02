# Security Policy

`git-ref-digest` is a local CLI tool that reads git metadata and repository paths. It should not upload repository content or credentials by default.

## Reporting a vulnerability

If you find a security issue, please open a GitHub issue with a minimal description and mark it clearly as security-sensitive. Avoid posting secrets, private repository contents, or exploit details in public issues.

For issues involving accidental data exposure, command injection, unsafe path handling, or unexpected network access, include:

- the command you ran
- the affected operating system
- the relevant git ref range or a minimal reproduction repository
- what data was exposed or what behavior was unsafe

## Security goals

- Keep the default workflow local-first and offline-capable.
- Avoid shell interpolation for user-provided refs and paths.
- Avoid writing to analyzed repositories unless explicitly requested by a future feature.
- Make any AI-assisted or networked workflow optional and clearly documented.
