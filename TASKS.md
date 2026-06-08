# VulnLab Tasks

## Completed

- Created internal monorepo structure.
- Chose Spring Boot, React, and PostgreSQL stack.
- Added SQL Injection, XSS, and JWT/Auth MVP modules.
- Added local Docker Compose database.
- Added backend mitigation tests.
- Added README, SPEC, TASKS, and DECISIONS documentation.

## Pending

- Re-authenticate GitHub CLI before pushing:

```bash
gh auth login -h github.com
```

- Create GitHub repository when authenticated network access is available:

```bash
gh repo create IuryFredson/vulnlab --public --source . --remote origin --push
```

- Open a pull request after pushing `feature/vulnlab-mvp`:

```bash
gh pr create --fill
```

- Expand UI with request history and side-by-side code snippets.
- Add integration tests against PostgreSQL with Testcontainers or a compose-backed profile.
