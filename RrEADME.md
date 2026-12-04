<div align="center">

<img src="assets/banner.svg" width="100%" alt="JOBHUB AI - Connecting talent with opportunity" />

<br/>

[![Live Demo](https://img.shields.io/badge/Live_Demo-final--jobhub.vercel.app-A78BFA?style=for-the-badge&logo=vercel&logoColor=white&labelColor=0d1117)](https://final-jobhub.vercel.app)
[![Backend API](https://img.shields.io/badge/Backend_API-Render-F472B6?style=for-the-badge&logo=render&logoColor=white&labelColor=0d1117)](https://finaljobhub.onrender.com)

![Java](https://img.shields.io/badge/Java_21-ED8B00?style=flat-square&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot_3-6DB33F?style=flat-square&logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white)
![Gemini](https://img.shields.io/badge/Google_Gemini-8E75B2?style=flat-square&logo=googlegemini&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)

**[Live app](https://final-jobhub.vercel.app)** · **[API](https://finaljobhub.onrender.com)** · **[Features](#-features)** · **[Architecture](#-architecture)** · **[Run locally](#-getting-started)**

</div>

---

## 📖 Table of contents

- [About](#-about)
- [Preview](#-preview)
- [Features](#-features)
- [Tech stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project structure](#-project-structure)
- [Getting started](#-getting-started)
- [Security](#-security)
- [Deployment](#-deployment)
- [What this project demonstrates](#-what-this-project-demonstrates)
- [Roadmap](#-roadmap)
- [Author](#-author)

<br/>

## 🚀 About

**JOBHUB AI** is a full-stack job portal that brings candidates and recruiters together on one platform.

- **Candidates** discover opportunities, apply for jobs and track their applications.
- **Recruiters** post jobs, review applicants and manage application statuses.
- An **AI chat assistant powered by Google Gemini** gives users interactive help right inside the app.

The React frontend talks to a layered Spring Boot backend over REST. Authentication is stateless with JWT, data lives in PostgreSQL, and the Gemini key never leaves the server.

> 💡 **Heads up:** the backend runs on Render. If it has been idle, the first request can take a little while to wake up, so give it a moment on your first visit.

<br/>

## 📸 Preview

<!-- Replace these with real screenshots. Put images in assets/ then uncomment.
<p align="center">
  <img src="assets/home.png" width="49%" alt="Job listings" />
  <img src="assets/job-details.png" width="49%" alt="Job details" />
</p>
<p align="center">
  <img src="assets/recruiter-dashboard.png" width="49%" alt="Recruiter dashboard" />
  <img src="assets/ai-chat.png" width="49%" alt="AI chat assistant" />
</p>
<p align="center"><img src="assets/demo.gif" width="80%" alt="Demo walkthrough" /></p>
-->

👉 **Try it live:** <https://final-jobhub.vercel.app>

<br/>

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 👨‍💻 Candidate

- Register and log in
- Browse available jobs
- Search and filter jobs
- View detailed job descriptions
- Apply for jobs
- Save jobs for later
- Track submitted applications
- Manage your profile

</td>
<td width="50%" valign="top">

### 🏢 Recruiter

- Register and log in
- Recruiter dashboard
- Create and manage job postings
- View applicants for posted jobs
- Review applications
- Manage application statuses
- Access recruitment info from the dashboard

</td>
</tr>
</table>

### 🤖 AI chat assistant

- Interactive chat interface powered by **Google Gemini**
- Requests go through the backend using **Spring AI**
- Authenticated communication between frontend and backend
- API key kept in backend environment variables, never in frontend code

<br/>

## 🛠️ Tech stack

<div align="center">

<img src="https://skillicons.dev/icons?i=java,spring,maven,postgres,react,vite,js,html,css,docker,vercel,git&perline=12&theme=dark" alt="Tech stack icons" />

</div>

<details open>
<summary><b>Frontend</b></summary>

| Technology | Purpose |
|---|---|
| React.js | User interface |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| HTML5 and CSS3 | Structure and styling |
| React Router | Client-side navigation |

</details>

<details open>
<summary><b>Backend</b></summary>

| Technology | Purpose |
|---|---|
| Java 21 | Backend language |
| Spring Boot 3 | Backend framework |
| Spring Web | REST API development |
| Spring Data JPA and Hibernate | Database operations and ORM |
| Spring Security | Authentication and authorization |
| JWT | Stateless authentication |
| Maven | Dependency management |

</details>

<details open>
<summary><b>Database, AI and deployment</b></summary>

| Technology | Purpose |
|---|---|
| PostgreSQL | Relational database |
| Spring AI | AI integration with Spring Boot |
| Google Gemini API | AI chat responses |
| Docker | Backend containerization |
| Vercel | Frontend hosting |
| Render | Backend and PostgreSQL hosting |

</details>

<br/>

## 🏗️ Architecture

JOBHUB AI follows a client-server architecture. The React frontend calls the Spring Boot backend through REST APIs. The backend handles authentication, business logic, database operations and AI requests.

```mermaid
flowchart TB
    U([User]) --> FE["React + Vite<br/>Vercel"]
    FE -->|"REST + JWT"| SEC
    subgraph BE["Spring Boot backend · Render"]
        SEC["Spring Security<br/>JWT filter"] --> CT[Controllers]
        CT --> SV[Services]
        SV --> RP["Repositories<br/>Spring Data JPA"]
        SV --> AI[Spring AI]
    end
    RP --> DB[("PostgreSQL<br/>Render")]
    AI --> GM["Google Gemini API"]
```

### 🔐 Authentication flow

```mermaid
sequenceDiagram
    actor U as User
    participant F as React frontend
    participant B as Spring Boot API
    participant DB as PostgreSQL

    U->>F: Register or log in
    F->>B: Send credentials
    B->>DB: Validate user
    DB-->>B: User record
    B-->>F: Signed JWT
    Note over F: Token stored on the client
    F->>B: Request + Authorization header (Bearer JWT)
    B->>B: Validate token and role
    B-->>F: Protected resource
```

### 🤖 AI chat flow

```mermaid
sequenceDiagram
    actor U as User
    participant F as React frontend
    participant B as Spring Boot API
    participant S as Spring AI
    participant G as Google Gemini

    U->>F: Send a chat message
    F->>B: Authenticated request
    B->>S: Build the AI request
    S->>G: Call Gemini (key stays on the server)
    G-->>S: Generated response
    S-->>B: Response
    B-->>F: Reply for the chat UI
```

<br/>

## 📂 Project structure

The repository holds two separate apps: the backend and the frontend.

```text
FinalJOBHUB/
│
├── Backend/                      # Spring Boot API
│   ├── src/main/
│   │   ├── java/com/jobhubai/
│   │   │   ├── config/           # App and security configuration
│   │   │   ├── controller/       # REST controllers
│   │   │   ├── dto/              # Request and response objects
│   │   │   ├── entity/           # JPA entities
│   │   │   ├── enums/
│   │   │   ├── exception/        # Error handling
│   │   │   ├── repository/       # Spring Data repositories
│   │   │   ├── security/         # JWT and Spring Security
│   │   │   └── service/          # Business logic
│   │   └── resources/
│   │       └── application.properties
│   ├── Dockerfile
│   └── pom.xml
│
├── jobhub-ui/                    # React + Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── lib/
│   │   └── pages/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

<br/>

## ⚙️ Getting started

### Prerequisites

- Java 21 or later
- Maven
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Omkar-87/FinalJOBHUB.git
cd FinalJOBHUB
```

### 2. Configure the backend

```bash
cd Backend
```

Set these environment variables:

| Variable | Description |
|---|---|
| `DB_URL` | PostgreSQL JDBC connection URL |
| `DB_USERNAME` | PostgreSQL username |
| `DB_PASSWORD` | PostgreSQL password |
| `JWT_SECRET` | Secret used to sign JWTs |
| `GEMINI_API_KEY` | Google Gemini API key |
| `FRONTEND_URL` | Frontend origin allowed by CORS |
| `JPA_DDL_AUTO` | Hibernate schema management setting |
| `MAIL_USERNAME` | SMTP username *(only if email features are used)* |
| `MAIL_PASSWORD` | SMTP app password *(only if email features are used)* |

Example local configuration:

```properties
DB_URL=jdbc:postgresql://localhost:5432/jobhub
DB_USERNAME=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_base64_encoded_secret
GEMINI_API_KEY=your_gemini_api_key

FRONTEND_URL=http://localhost:5173
JPA_DDL_AUTO=update
```

> ⚠️ **Never commit API keys, passwords or other secrets to GitHub.**

### 3. Run the backend

```bash
mvn spring-boot:run
```

The API starts at `http://localhost:8080`.

<details>
<summary><b>🐳 Or run the backend with Docker</b></summary>

```bash
cd Backend
docker build -t jobhub-backend .
docker run -p 8080:8080 --env-file .env jobhub-backend
```

Put the variables from the table above in a `.env` file (one `KEY=value` per line), and keep that file out of Git.

</details>

### 4. Run the frontend

In a new terminal:

```bash
cd jobhub-ui
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:8080
```

Then install and start:

```bash
npm install
npm run dev
```

The app is available at `http://localhost:5173`.

<br/>

## 🔐 Security

- JWT-based stateless authentication
- Spring Security protecting API endpoints
- Role-based access control (candidate and recruiter)
- Password hashing
- Secrets and credentials kept in environment variables
- Gemini API accessed only through the backend, never from the browser

<br/>

## ☁️ Deployment

| Component | Hosted on |
|---|---|
| React frontend | Vercel |
| Spring Boot backend | Render |
| PostgreSQL database | Render PostgreSQL |
| AI service | Google Gemini API |

The frontend finds the deployed backend through the `VITE_API_URL` variable. The backend reads its database credentials, JWT configuration, Gemini key and CORS origin from environment variables.

<br/>

## 🎯 What this project demonstrates

| Area | What it shows |
|---|---|
| 🧱 Backend design | Layered Spring Boot architecture with controllers, services and repositories |
| 🔌 APIs | RESTful API design with DTOs and a dedicated exception layer |
| 🔑 Security | JWT authentication, authorization and role-based access |
| 🗄️ Data | Relational modelling with Spring Data JPA, Hibernate and PostgreSQL |
| 🤖 AI | Integrating Gemini through Spring AI, with the key kept server-side |
| 🔗 Full-stack | Wiring a React frontend to a secured backend |
| ☁️ DevOps | Cloud deployment, Docker and environment-based configuration |

<br/>

## 🔮 Roadmap

- [ ] Resume parsing and AI-based candidate-job matching
- [ ] More advanced recruitment analytics
- [ ] Enhanced AI assistance for candidates and recruiters
- [ ] Improved search and recommendations

<br/>

## 👨‍💻 Author

**Omkar Anmol Choudhary**
B.Tech, Electrical Engineering · National Institute of Technology, Rourkela

[![GitHub](https://img.shields.io/badge/GitHub-Omkar--87-181717?style=for-the-badge&logo=github)](https://github.com/Omkar-87)
<!-- [![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/YOUR-HANDLE) -->

<div align="center">

⭐ **If you like this project, consider giving it a star!**

**JOBHUB AI · Connecting Talent with Opportunity.**

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0d1117,100:3b1d8f&height=100&section=footer" width="100%" alt="footer" />
