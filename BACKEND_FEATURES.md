# JobHub AI backend feature map

This branch contains the backend and frontend integrations for the following features.

## API and security

- More than 40 REST controller operations cover authentication, candidate/recruiter profiles, jobs, saved jobs, applications, companies, resumes, dashboards, and AI chat.
- Spring Security uses stateless JWT authentication. The configured default token lifetime is 30 minutes; role checks distinguish candidates (\`EMPLOYEE\`) and recruiters (\`EMPLOYER\`).
- Passwords use BCrypt. Password reset links are sent by email and expire after 30 minutes. Set mail credentials in the environment to enable delivery.

## Jobs and applications

- Job search uses JPA Specifications with pagination, sorting, and filters for keywords/title, location, salary range, job type, experience, work mode, skills, company, and posting date.
- Application statuses: \`APPLIED\`, \`UNDER_REVIEW\`, \`SHORTLISTED\`, \`INTERVIEW\`, \`SELECTED\`, \`REJECTED\`, and \`WITHDRAWN\`.
- Candidate dashboards expose application counts and saved jobs; recruiter dashboards expose job and application statistics.

## Gemini AI

- Gemini powers the per-user chat assistant and candidate job recommendations.
- Recommendations consider professional profile fields (headline, skills, education, and work experience) against up to 40 recent open jobs. Email addresses and phone-like values are redacted; account identifiers, profile contact fields, and stored resumes are excluded.
- The chat supports PDF, TXT, and Markdown attachments up to 5 MB. PDFs are limited to 20 pages; extracted text is capped at 30,000 characters. Attachment text is sent to the configured Gemini provider for the current response and is not stored in chat history. The user's question and the attachment's filename are kept in the conversation history.
- Attachment contents are treated as untrusted reference text and are never executed.

## Docker

The root directory includes a Dockerfile, Docker Compose configuration for PostgreSQL and the API, \`.env.example\`, and [DOCKER.md](DOCKER.md) with PowerShell setup instructions.

Required environment values include a PostgreSQL password, a Base64-encoded 32-byte JWT secret, and a Google Gemini API key. Configure SMTP credentials to send password reset emails.
