# VulnLab Specification

## Purpose

VulnLab teaches defensive web security by making vulnerable and secure implementations visible in the same local application.

## Audience

Backend-focused junior developers and internship reviewers who want to see practical reasoning about security tradeoffs, data access, input handling, and authorization.

## MVP Scope

### SQL Injection

- Vulnerable route uses string interpolation in SQL for local demonstration.
- Secure route uses JDBC parameters.
- The UI lets users submit a search term and compare responses.
- Tests validate that the secure path treats injection-like input as data.

### XSS

- Vulnerable route stores and returns raw HTML.
- Secure route escapes content before returning it for display.
- The UI shows the difference between rendering raw HTML and escaped text.
- Tests validate that script-like input is escaped.

### JWT/Auth

- Vulnerable route trusts role information submitted by the client.
- Secure route resolves the server-known user role before authorizing.
- The UI demonstrates that claiming an admin role does not bypass the secure route.
- Tests validate that privilege escalation is rejected.

## Out Of Scope

- Real external targets.
- Credential harvesting.
- Malware, evasion, persistence, or stealth.
- Production-grade identity provider integration.
- Advanced exploitation chains.

## Data Model

- `lab_users`: demo users with role metadata.
- `comments`: local XSS demonstration comments.

## Non-Functional Requirements

- Clear local setup.
- Simple, auditable code.
- Dockerized database.
- Automated tests for secure mitigation behavior.
