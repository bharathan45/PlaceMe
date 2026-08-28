# 🎓 PlaceMe — Student Placement Management System

A modern Student Placement & Alumni Management Portal connecting **Students**, **Recruiters**, and **Placement Officers (Admin)** with a rich, responsive interface and an Express.js backend.

---

## 🏗️ Architectural Overview

The project follows a clean 3-tier architecture with separate Presentation, API, and Database layers:

```
Placement-System/
├── 📁 frontend/              # Presentation Layer (HTML, CSS, JS, Vite)
│   ├── index.html            # UI Single Page Application shell
│   ├── styles.css            # Custom CSS styling (Dark Theme, Animations, Responsive)
│   ├── app.js                # State management, Role authorization & UI rendering
│   ├── package.json          # Frontend development script configuration
│   └── netlify.toml          # Static site deployment configuration
│
├── 📁 backend/               # Server & API Layer (Node.js, Express)
│   ├── 📁 controllers/       # Controller handlers for business logic
│   │   ├── authController.js       # Login & credential verification
│   │   ├── studentController.js    # Student CRUD operations
│   │   ├── companyController.js    # Company management
│   │   ├── jobController.js        # Job listings & postings
│   │   ├── interviewController.js  # Interview scheduling & statuses
│   │   ├── statsController.js      # Placement metrics calculation
│   │   └── dataController.js       # Full database export
│   ├── 📁 routes/            # REST API Route definitions
│   │   ├── authRoutes.js
│   │   ├── studentRoutes.js
│   │   ├── companyRoutes.js
│   │   ├── jobRoutes.js
│   │   ├── interviewRoutes.js
│   │   ├── statsRoutes.js
│   │   ├── dataRoutes.js
│   │   └── index.js
│   ├── server.js             # Express application server entrypoint
│   └── package.json          # Backend dependencies
│
└── 📁 database/              # Persistence Layer
    ├── dbManager.js          # File-based database manager (CRUD operations)
    ├── seedData.js           # Default seed dataset (Students, Jobs, Companies)
    └── data.json             # Active JSON database storage
```

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.0 or higher)
- npm (installed with Node.js)

### 1. Install Dependencies
Run the unified install script from the project root:
```bash
npm run install:all
```

### 2. Start Development Server
Start both backend API server and frontend development server concurrently:
```bash
npm run dev
```

### 3. Open the Application
- **Web App**: [http://localhost:5173](http://localhost:5173) (or `http://localhost:5000` via unified server)
- **Backend API Health**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 🔐 User Roles & Login Credentials

| Role | Email | Password | Access & Capabilities |
|------|-------|----------|-----------------------|
| **Placement Officer (Admin)** | `admin@shell.edu` | `admin123` | Full access: Add/Edit/Delete students, companies, post jobs, schedule interviews, view stats. |
| **Student** | `aarav@college.edu` | `student123` | View personal placement status, view eligible jobs, applied drives, scheduled interviews. |
| **Recruiter** | `recruiter@google.com` | `recruiter123` | View applicant profiles, schedule interviews, update applicant selection status. |

---

## 📡 REST API Reference

All backend API routes are prefixed with `/api`:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health status check |
| `POST` | `/api/auth/login` | Authenticate user with email, password & role |
| `GET` | `/api/students` | Get all student records |
| `POST` | `/api/students` | Add a new student |
| `PUT` | `/api/students/:id` | Update student details |
| `DELETE` | `/api/students/:id` | Remove a student record |
| `GET` | `/api/companies` | List all registered companies |
| `POST` | `/api/companies` | Register a new recruiting company |
| `GET` | `/api/jobs` | List active job drives |
| `POST` | `/api/jobs` | Create a new job opening |
| `GET` | `/api/interviews` | List scheduled interviews |
| `POST` | `/api/interviews` | Schedule a new interview round |
| `PUT` | `/api/interviews/:id` | Update interview details / status |
| `DELETE` | `/api/interviews/:id` | Cancel an interview |
| `GET` | `/api/stats` | Calculate placement metrics & KPIs |
| `GET` | `/api/data` | Export full raw dataset |

---

## ✨ Features

- **Dashboard & KPIs**: Real-time placement percentage, placed count, unplaced count, and active recruiters count.
- **Student Management**: Filter students by department (CSE, IT, ECE, ME), CGPA, status (Placed/Unplaced), and search by name or roll number.
- **Drive & Job Openings**: Track company visits, CTC packages, eligibility criteria, and application deadlines.
- **Interview Scheduler**: Track technical, HR, and coding rounds with meet links and statuses.
- **Alumni & Placed Showcase**: Wall of placed candidates and alumni experience network.
- **Zero Cloud Dependencies**: Out-of-the-box local persistence with `database/data.json`.
