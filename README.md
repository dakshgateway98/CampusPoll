# CampusPoll

Secure, domain-restricted polls and surveys for universities and colleges.

React (Vite) frontend + Spring Boot 3 + MySQL backend. Admins create polls; participants join with email OTP after domain checks; results show up as charts.

## Features

- Institution-locked registration (email domain / pattern)
- JWT auth with roles: Super Admin, Institution Admin, Participant
- OTP login for participants
- Poll and survey creation, including Excel import
- Time windows and eligibility rules
- Admin analytics

## Tech

- Frontend: React 18, Vite, Tailwind CSS, Axios, Recharts
- Backend: Java 21, Spring Boot 3.4, Spring Security, JPA, JWT
- Database: MySQL 8

## Project layout

```text
CampusPoll/
├── QuickVote/                 # React frontend
├── QuickVote-Backend/QuickVote/  # Spring Boot API
└── docker-compose.yml         # local MySQL
```

## Run locally

### Prerequisites

- Node.js 18+
- Java 21
- Docker (for MySQL) or a local MySQL 8 instance

### 1. Database

```bash
docker compose up -d
```

### 2. Backend

```bash
cd QuickVote-Backend/QuickVote
# copy src/main/resources/application.properties.example and set MYSQL_PASSWORD, MAIL_*, JWT_SECRET
./mvnw spring-boot:run
```

On Windows use `mvnw.cmd spring-boot:run`.

API: `http://localhost:8080`

### 3. Frontend

```bash
cd QuickVote
cp .env.example .env
npm install
npm run dev
```

UI: `http://localhost:5173`

Set `VITE_API_BASE_URL` if the API is not on `http://localhost:8080`.

## Auth notes

- Participant flows use email OTP
- Admin login uses email + password
- Super Admin approves institution admins
- Do not commit real mail credentials or JWT secrets

## Team

- [Daksh Patel](https://www.linkedin.com/in/-daksh-patel/)
- [Jalpan Patel](https://www.linkedin.com/in/jalpan-patel-172980252/)
