# VulnLab

VulnLab is a local educational web security lab. It shows common web vulnerabilities side by side with safer implementations so the behavior, root cause, and mitigation are easy to compare.

## Stack

- Backend: Spring Boot 3, Java 21, JDBC
- Frontend: React with Vite
- Database: PostgreSQL
- Infra: Docker Compose
- Tests: JUnit and Spring Boot test support

## Safety Notice

This project is intentionally vulnerable in local routes. Use it only on your own machine or an isolated lab network. It does not target third-party systems and does not include credential theft, malware, persistence, or evasion content.

## Project Layout

```text
vulnlab/
  apps/
    api/       Spring Boot API
    web/       React UI
  docs/        module notes
  infra/       supporting infra files
```

## Run Locally

Start PostgreSQL:

```bash
docker compose up -d db
```

Run the API:

```bash
cd apps/api
mvn spring-boot:run
```

Run the web app:

```bash
cd apps/web
npm install
npm run dev
```

Default URLs:

- API: `http://localhost:8080`
- Web: `http://localhost:5173`
- PostgreSQL: `localhost:5433`

## Lab Modules

- SQL Injection: compares raw string SQL with parameterized queries.
- XSS: compares unsafe HTML rendering with escaped output.
- JWT/Auth: compares trusting client-provided role claims with server-side authorization.

## API Examples

```bash
curl "http://localhost:8080/api/labs/sql/vulnerable?query=alice"
curl "http://localhost:8080/api/labs/sql/secure?query=alice"
curl -X POST http://localhost:8080/api/labs/xss/vulnerable \
  -H "Content-Type: application/json" \
  -d '{"content":"<img src=x onerror=alert(1)>"}'
curl -X POST http://localhost:8080/api/labs/auth/secure/admin-report \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","role":"ADMIN"}'
```
