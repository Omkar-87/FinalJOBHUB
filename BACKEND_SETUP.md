# Backend setup and security notes

## Required environment

Set these variables before starting the backend:

- `DB_USERNAME`, `DB_PASSWORD`, and optionally `DB_URL`
- `JWT_SECRET`: Base64-encoded random key of at least 32 bytes
- `MAIL_USERNAME`, `MAIL_PASSWORD`
- `GEMINI_API_KEY`
- `FRONTEND_URL` (defaults to the Vite development origin `http://localhost:5173`)

Generate a JWT key with `openssl rand -base64 32`. Keep it stable across application restarts and do not commit it. Rotating it invalidates all existing access tokens.

## Production follow-up

The application uses environment-configurable Hibernate schema updates for development. Before production, set `JPA_DDL_AUTO=validate` and introduce reviewed Flyway or Liquibase migrations. Keep SQL logging disabled in production.

If any database, mail, AI-provider, or JWT credentials were exposed in Git history or chat, revoke and rotate them at the provider. Removing a value from the current branch does not invalidate a leaked credential.

Authentication throttling should be configured at a shared gateway or with a distributed store (for example Redis) before public deployment; an in-process limiter would not protect multiple backend instances.
