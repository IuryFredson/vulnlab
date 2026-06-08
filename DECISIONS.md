# VulnLab Decisions

## 2026-06-08: Stack

Use Spring Boot 3, Java 21, JDBC, React, Vite, and PostgreSQL.

Reasoning:

- Spring Boot is one of the preferred backend stacks for this project.
- JDBC keeps the SQL Injection module explicit and easy to audit.
- PostgreSQL gives the MVP a real relational database.
- React with Vite keeps the frontend small and fast to run.

## 2026-06-08: Safety Boundary

Keep all labs local, controlled, and educational. Vulnerable examples are intentionally narrow and paired with mitigations. The project excludes real targets, credential theft flows, malware, persistence, evasion, and third-party attack instructions.

## 2026-06-08: Authorization Lab Simplification

The JWT/Auth MVP models the common mistake of trusting client-provided authorization claims, but the secure path resolves privileges from server-side data. This keeps the lesson clear without adding a full identity provider to the MVP.

## 2026-06-08: Local PostgreSQL Port

Publish PostgreSQL on host port `5433` while the container still listens on `5432`. This avoids conflicts with developer machines that already run PostgreSQL locally.
