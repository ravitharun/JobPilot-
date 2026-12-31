# JobPilot

<div align="center">

**A full-stack, desktop-ready job automation workspace**

Search, configure, and track your job application workflow from one responsive interface.

![Status](https://img.shields.io/badge/status-active%20development-orange)
![Frontend](https://img.shields.io/badge/frontend-React%2019%20%7C%20TypeScript%20%7C%20Vite-61DAFB)
![Backend](https://img.shields.io/badge/backend-Spring%20Boot%20%7C%20Java%2017-6DB33F)
![Desktop](https://img.shields.io/badge/desktop-Electron%20%7C%20Windows-47848F)
![Database](https://img.shields.io/badge/database-MySQL-4479A1)

</div>

---

## Overview

**JobPilot** is a personal job-search automation project designed to bring application preferences, profile information, portal credentials, scheduling settings, and browser automation into a single workspace.

The repository contains:

- A responsive React and TypeScript web interface
- A Windows Electron desktop application
- A Java and Spring Boot REST API
- MySQL persistence through Spring Data JPA
- Selenium-based Naukri browser workflows
- Auto-update support for packaged Windows releases

> **Project status:** This is an active development project. The dashboard contains presentation data, and several automation areas are still experimental or under implementation.

---

## Implemented Features

| Area | Available now |
|---|---|
| Authentication | Sign-up and sign-in REST endpoints |
| Profile | View and update professional/profile information |
| Resume | Multipart resume upload endpoint and UI |
| Job preferences | Preferred role, location, experience, work mode, salary, and application limits |
| Application settings | User application configuration and settings updates |
| Naukri integration | Store Naukri credentials and launch Selenium login/search workflows |
| Automation | Start Naukri job search and resume-update browser actions |
| Cron scheduling | Create, persist, list, filter, and start Naukri profile automation schedules |
| Scheduling | Dynamic Spring cron expressions with startup restoration for enabled jobs |
| Execution tracking | Initial JPA entity, repositories, and logs controller for automation history |
| UI | Dashboard, applications, automation, cron jobs, profile, login, sign-up, settings, and responsive mobile navigation |
| Appearance | Light and dark theme support |
| Desktop | Electron packaging, NSIS installer, and GitHub auto-update integration |

---

## System Architecture

```mermaid
flowchart LR
    A[React 19 + TypeScript] -->|Axios REST calls| B[Spring Boot REST API]
    B -->|Spring Data JPA| C[(MySQL)]
    B --> D[Naukri Integration]
    D --> E[Selenium WebDriver]
    E --> F[Chrome Browser]
    G[Electron Desktop Shell] --> A
    H[GitHub Releases] -->|electron-updater| G
```

### Component flow

```mermaid
sequenceDiagram
    actor User
    participant UI as Web / Electron UI
    participant API as Spring Boot API
    participant DB as MySQL
    participant Selenium

    User->>UI: Configure profile and automation
    UI->>API: Send Axios request
    API->>DB: Read or persist data
    DB-->>API: Return result
    API-->>UI: JSON response
    User->>UI: Start automation
    UI->>API: POST / GET automation request
    API->>Selenium: Launch Chrome workflow
    Selenium-->>API: Job search or profile result
    API-->>UI: Status response
```

---

## Technology Stack

### Frontend and desktop

- React 19
- TypeScript
- Vite 8
- Redux Toolkit
- React Router
- Axios
- Tailwind CSS 4
- Sonner notifications
- Electron 45
- electron-builder
- electron-updater

### Backend

- Java 17
- Spring Boot 4.1
- Spring Web / MVC
- Spring Data JPA
- Hibernate
- Spring Validation
- Spring scheduling
- Spring Security Crypto
- Selenium Java 4.38

### Database and tools

- MySQL
- Gradle Wrapper
- Gradle test support
- JUnit Platform
- ESLint
- GitHub Releases
- NSIS Windows installer

---

## Repository Structure

```text
AutomationJobApply/
├── UI/
│   ├── src/
│   │   ├── Components/      # Navigation, loader, API, toast, and shared UI
│   │   ├── Pages/           # Dashboard and application screens
│   │   ├── Store/           # Redux theme and navigation state
│   │   └── assets/          # Images and static assets
│   ├── electron/            # Electron main and preload process
│   ├── public/              # Browser and application icons
│   ├── release/             # Existing Windows installers and artifacts
│   └── package.json
│
├── server/
│   ├── src/main/java/com/example/
│   │   ├── demo/Controller/  # REST controllers
│   │   ├── Services/        # Business and Selenium services
│   │   ├── Model/           # JPA entities
│   │   ├── Repository/      # Spring Data repositories
│   │   ├── Dto/             # API request and response DTOs
│   │   └── Response/        # API response wrappers
│   └── src/main/resources/
│       └── application.properties
│
├── SQL/
│   └── JobAutomationProjectSQL_Sprigboot.sql
│
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- Java 17
- MySQL 8 or compatible MySQL server
- Google Chrome
- ChromeDriver compatible with the installed Chrome version
- Windows 10/11 for packaged desktop builds

### 1. Clone the repository

```powershell
git clone https://github.com/ravitharun/JobPilot-.git
cd JobPilot-
```

### 2. Configure MySQL

Create the database:

```sql
CREATE DATABASE JobAutomation;
```

Set backend environment variables before running the server:

```powershell
$env:DB_URL = "jdbc:mysql://localhost:3306/JobAutomation"
$env:DB_USERNAME = "root"
$env:DB_PASSWORD = "your_mysql_password"
$env:CLOUDINARY_CLOUD_NAME = "your_cloud_name"
$env:CLOUDINARY_API_KEY = "your_api_key"
$env:CLOUDINARY_API_SECRET = "your_api_secret"
```

The backend uses `update` schema mode, so JPA can maintain tables automatically.

### 3. Start the Spring Boot API

```powershell
cd server
.\gradlew.bat bootRun
```

The API starts on:

```text
http://localhost:8080
```

Health check:

```text
http://localhost:8080/api/jobPilot/
```

### 4. Start the web interface

Open a new terminal:

```powershell
cd UI
npm install
```

Create `UI/.env`:

```env
VITE_SERVER_API=http://localhost:8080/api
```

Run the app:

```powershell
npm run dev
```

Open:

```text
http://localhost:5173
```

### 5. Run as an Electron desktop application

```powershell
cd UI
npm run desktop
```

Build the Windows installer:

```powershell
npm run package:win
```

Installer artifacts are written to `UI/release/`.

---

## REST API

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/jobPilot/` | API status |
| `POST` | `/api/jobPilot/singup` | Create a user |
| `GET` | `/api/jobPilot/singin` | Sign in |
| `GET` | `/api/Profile/profile/user?userid={id}` | Fetch profile |
| `PUT` | `/api/Profile/User/profile` | Update profile |
| `POST` | `/api/Profile/upload-resume` | Upload resume |
| `POST` | `/api/naukri/user/Add` | Save Naukri credentials |
| `PUT` | `/api/naukri/user/naukri/update` | Naukri credential update placeholder |
| `GET` | `/api/AppSettings/get?userid={id}` | Fetch settings |
| `PUT` | `/api/AppSettings/Update/Settings` | Update application settings |
| `PUT` | `/api/AppSettings/update/JobPrefence` | Update job preferences |
| `GET` | `/api/Automation/Start?userid={id}` | Start Naukri automation |
| `POST` | `/api/Automation/naukri/ProfileUpdate` | Start Naukri resume update |
| `POST` | `/api/Automation/naukiri/CronSchedule` | Create a persistent profile-update cron schedule |
| `GET` | `/api/Automation/CronList?userid={id}` | Fetch cron schedules for a user |
| `POST` | `/api/corn/start` | Start a saved cron schedule |
| `GET` | `/api/RecentExecutionhistorylogs/logs` | Initial execution-history log endpoint |

---

## Development Commands

### Frontend

```powershell
cd UI
npm run dev
npm run build
npm run lint
npm run preview
npm run desktop
npm run package:win
```

### Backend

```powershell
cd server
.\gradlew.bat bootRun
.\gradlew.bat test
.\gradlew.bat bootJar
```

---

## Current Dashboard and Automation Status

The dashboard and several summary cards are currently interface-level demonstrations with static values. Live application counts, status synchronization, and end-to-end application history require additional backend persistence and API integration.

The implemented Naukri workflow can:

- Read a stored Naukri account
- Open Chrome
- Submit login credentials
- Open the Naukri search page
- Enter a hardcoded Java Developer and Bangalore search
- Attempt a resume profile update
- Create profile-update cron schedules from daily or weekly frequency settings
- Generate a Spring-compatible cron expression and persist it in MySQL
- List cron schedules and filter them in the Cron Jobs UI
- Start a saved schedule and restore enabled schedules when the backend starts
- Run scheduled profile-update automation through Spring's task scheduler

Cron management also provides interface states for active and stopped jobs and a basic success/failure history section. Edit, delete, stop, real-time status updates, and complete execution-history persistence still need backend behavior and persistent run records.

Recent execution tracking has an initial `RecentExecutionHistory` JPA model, repository, and `/api/RecentExecutionhistorylogs/logs` endpoint. It is currently a scaffold: scheduled runs do not yet consistently store the user, cron job, timestamps, status, and final outcome.

Automation behavior depends on browser, portal UI, account verification, and anti-bot/OTP constraints.

---

## Upcoming Roadmap

### High priority

- [ ] Replace static dashboard analytics with database-backed metrics
- [ ] Implement persistent application history and status tracking
- [ ] Complete execution-history persistence and link logs to the authenticated user and cron job
- [ ] Replace fixed profile-update resume and search values with stored user preferences
- [ ] Secure credential handling and remove sensitive values from source
- [ ] Add proper JWT/session authentication and route protection
- [ ] Use frontend preferences instead of hardcoded job search values
- [ ] Store Naukri passwords securely with encryption
- [ ] Complete resume upload storage and retrieval
- [ ] Add login verification, OTP, CAPTCHA, and manual-intervention handling
- [ ] Add reliable Selenium waits and page-state handling
- [ ] Add ChromeDriver/Selenium setup validation
- [ ] Close browser sessions and prevent resource leaks

### Automation

- [x] Naukri profile-update cron schedule creation
- [x] Persistent cron schedule storage in MySQL
- [x] Dynamic Spring cron scheduler
- [x] Restore enabled schedules after backend startup
- [x] Cron schedule listing and active/inactive filtering
- [x] Execution-history model and initial log API scaffold
- [ ] Complete execution-history persistence
- [ ] Stop, edit, and delete schedule controls
- [ ] LinkedIn Jobs integration
- [ ] Indeed integration
- [ ] Foundit integration
- [ ] Wellfound integration
- [ ] Cutshort integration
- [ ] Internshala integration
- [ ] Instahyre integration
- [ ] Hirist integration
- [ ] Configurable search keywords and locations
- [ ] Human-approved apply workflow
- [ ] Application deduplication and scheduling
- [ ] Automation execution logs
- [ ] Pause, resume, and stop controls

### Product

- [ ] AI-assisted job matching and resume scoring
- [ ] Application status pipeline
- [ ] Interview and offer tracking
- [ ] Email notifications and reminders
- [ ] Multiple resume/version management
- [ ] Job recommendation history
- [ ] Exportable application reports
- [ ] Docker Compose deployment
- [ ] Cloud database and backend deployment

---

## Security and Responsible Use

JobPilot automates interactions with third-party job portals. You are responsible for:

- Following each portal's Terms of Service
- Using an authorized account
- Avoiding abusive volume or repeated automated submissions
- Pausing for CAPTCHA, OTP, identity verification, or manual review
- Keeping database, portal, JWT, and Cloudinary secrets outside source control

Do not commit credentials or personal resumes to Git. Browser automation should not bypass security controls or submit applications without the user's intended consent.

---

## Testing

Frontend build and lint checks:

```powershell
cd UI
npm run build
npm run lint
```

Backend tests:

```powershell
cd server
.\gradlew.bat test
```

The backend currently contains a basic Spring context test plus commented authentication test code. Expanding unit and integration coverage is part of the roadmap.

---

## Desktop Releases

Existing Windows installers are available in `UI/release/`.

Electron auto-update configuration uses the GitHub repository:

```text
ravitharun/JobPilot-
```

Before publishing an update, increment `UI/package.json` version and generate the release artifacts required by `electron-builder`.

---

## Contributing

1. Create a feature branch
2. Keep frontend, backend, database, and automation changes isolated
3. Run the relevant build or test command
4. Do not commit secrets or environment files
5. Open a pull request with a clear change summary

---

## Author

**Ravi Tharun**

- GitHub: [@ravitharun](https://github.com/ravitharun)
- Repository: [ravitharun/JobPilot-](https://github.com/ravitharun/JobPilot-)

---

<div align="center">

If you find this project useful, consider giving it a star.

</div>
