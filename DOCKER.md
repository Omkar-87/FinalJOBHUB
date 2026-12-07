# Run the backend with Docker

1. Install Docker Desktop and open PowerShell in the repository root.
2. Copy the environment template and edit it:

   `Copy-Item .env.example .env`

3. Set `POSTGRES_PASSWORD` and `GEMINI_API_KEY` in `.env`. Generate a Base64 JWT key (32 random bytes) in PowerShell with:

   `$bytes = New-Object byte[] 32; [System.Security.Cryptography.RandomNumberGenerator]::Fill($bytes); [Convert]::ToBase64String($bytes)`

   Paste the result into `JWT_SECRET`. For password reset emails, also set `MAIL_USERNAME` and `MAIL_PASSWORD`.

4. Start the PostgreSQL database and backend:

   `docker compose up --build`

The API listens on `http://localhost:8080`. Stop it with `Ctrl+C`, or run `docker compose down`. The PostgreSQL volume is retained by default; `docker compose down -v` deletes that database volume.
