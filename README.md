<div align="center">

# Roster — Employee Management System

A full-stack employee management application with a secure REST API and a modern dashboard UI.

Originally a NetBeans-generated Java Swing desktop app, rebuilt from the ground up as a
production-shaped Spring Boot + React application.

[![Java](https://img.shields.io/badge/Java-17-ED8B00?logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.3-6DB33F?logo=springboot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)
[![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](#license)

</div>

---

## Overview

Roster is a small internal tool for managing a company's employee roster: add, search,
update, and remove employees, with authenticated access behind a login screen. It's built
as two independent, deployable pieces that talk over a REST API — the shape of a real
production system, scaled down to a single, focused feature set.

| Login | Dashboard |
|---|---|
| ![Login screenshot](docs/screenshot-login.png) | ![Dashboard screenshot](docs/screenshot-dashboard.png) |

## Tech stack

| Layer      | Technology                                                            |
|------------|------------------------------------------------------------------------|
| Backend    | Java 17, Spring Boot 3, Spring Data JPA, Spring Security, JWT (jjwt), MySQL, HikariCP |
| Frontend   | React 18, Vite, Tailwind CSS, Axios, React Router                     |
| Auth       | Stateless JWT, bcrypt password hashing                                |
| Database   | MySQL 8 (auto-migrated via Hibernate `ddl-auto`)                      |

## Architecture

```
┌──────────────┐      REST + JWT       ┌──────────────────┐      JDBC       ┌───────────┐
│   React SPA  │ ───────────────────▶ │  Spring Boot API  │ ──────────────▶ │   MySQL   │
│  (Vite, 5173)│ ◀─────────────────── │      (8080)        │ ◀────────────── │           │
└──────────────┘        JSON           └──────────────────┘                 └───────────┘
```

- The frontend never talks to the database directly — every read/write goes through the
  API, which validates input, enforces auth, and owns the schema.
- Auth is stateless: the API issues a signed JWT on login; the frontend attaches it to
  every subsequent request; no server-side session state to manage or scale.

## Features

- 🔐 **Authenticated access** — login screen, JWT-protected API, bcrypt-hashed passwords
- 👥 **Employee CRUD** — add, edit, delete, and list employees
- 🔍 **Live search** — filter by name or department client-side
- 📊 **At-a-glance stats** — headcount, department count, average salary, total payroll
- ✅ **Server-side validation** — every request validated with Bean Validation, with clean
  JSON error responses instead of stack traces
- 🎨 **Custom design system** — not default Tailwind: a deliberate navy/gold palette,
  Manrope + Inter + IBM Plex Mono type pairing, color-coded department tags

## Project structure

```
employee-management-web/
├── backend/                          Spring Boot REST API
│   ├── src/main/java/com/example/employeeapi/
│   │   ├── config/                   Security config, CORS, data seeding
│   │   ├── controller/                REST endpoints
│   │   ├── dto/                       Request/response payloads
│   │   ├── exception/                 Centralized error handling
│   │   ├── model/                     JPA entities
│   │   ├── repository/                Spring Data repositories
│   │   ├── security/                  JWT issuing & validation
│   │   └── service/                   Business logic
│   └── src/main/resources/application.properties
│
├── frontend/                         React dashboard
│   └── src/
│       ├── api/                       Axios client + endpoints
│       ├── components/                Sidebar, table, forms, dialogs
│       ├── context/                   Auth state
│       └── pages/                     Login, Dashboard
│
└── sql/schema.sql                    Reference schema (optional — see below)
```

## Getting started

### Prerequisites

- Java 17+
- Node.js 18+
- A running MySQL 8 instance (e.g. via [XAMPP](https://www.apachefriends.org/) or a local install)

### 1. Database

Create an empty database — the app creates its own tables on first run:

```sql
CREATE DATABASE employee_db CHARACTER SET utf8mb4;
```

(`sql/schema.sql` is provided for reference if you'd rather inspect or run the schema by hand.)

### 2. Backend

```bash
cd backend
mvn spring-boot:run
```

Runs on `http://localhost:8080`. On first run it seeds:

- an admin login — **`admin` / `admin123`**
- three sample employees

> Override the connection with `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` environment
> variables, and set a real `JWT_SECRET` before deploying anywhere beyond localhost.

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on `http://localhost:5173` and talks to the API at `http://localhost:8080/api` by
default (copy `.env.example` to `.env` to point elsewhere).

## API reference

| Method   | Endpoint                | Auth required | Description        |
|----------|--------------------------|:--------------:|----------------------|
| `POST`   | `/api/auth/login`        | ❌             | Returns a JWT          |
| `GET`    | `/api/employees`         | ✅             | List all employees     |
| `POST`   | `/api/employees`         | ✅             | Create an employee      |
| `PUT`    | `/api/employees/{id}`    | ✅             | Update an employee      |
| `DELETE` | `/api/employees/{id}`    | ✅             | Delete an employee      |

Authenticated requests send `Authorization: Bearer <token>`.

## Design decisions

- **Passwords** are bcrypt-hashed (`spring-security-crypto`) — never stored or compared
  as plain text, and never appear in a SQL query.
- **Auth is stateless.** No server-side session store; the JWT signature is the source of
  truth, verified on every request by a `OncePerRequestFilter`.
- **Every query is parameterized** via Spring Data JPA / prepared statements — no
  string-concatenated SQL anywhere.
- **Errors are centralized** in a `@RestControllerAdvice`, so the API never leaks a stack
  trace to the client.
- **CORS is scoped** to local dev origins by default — update
  `SecurityConfig.corsConfigurationSource()` before deploying.

## Roadmap ideas

- [ ] Role-based access (admin vs. read-only)
- [ ] Audit log for changes to employee records
- [ ] Pagination for large employee lists
- [ ] Dockerfile + docker-compose for one-command local setup
- [ ] Deployed demo (Vercel + Render/Railway)

## License

MIT — see [LICENSE](LICENSE).

---

<div align="center">
Built by <a href="https://emirkaratekin.pl">Emir Karatekin</a>
</div>
