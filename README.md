# Public Complaint Redressal System

A full-stack MERN application for lodging, tracking, and managing public civic complaints.

---

## Quick Start

### 1. Backend Setup

```bash
cd backend
npm install
```

Make sure `backend/.env` has your MongoDB Atlas URI (already configured).

Seed the admin account (run once):
```bash
npm run seed:admin
```

Start the backend:
```bash
npm run dev
```

Backend runs on: `http://localhost:5000`

---

### 2. Frontend Setup

Open a new terminal:
```bash
cd frontend
npm install
npm start
```

Frontend runs on: `http://localhost:3000`

---

## Default Credentials

| Role  | Email                  | Password  |
|-------|------------------------|-----------|
| Admin | admin@complaint.com    | admin123  |

Register a new user account from the Register page.

---

## Features

**User**
- Register / Login
- Lodge complaints with AI category suggestion and auto priority tagging
- Track complaint status with visual timeline
- View all personal complaints (My Complaints)
- Rate resolved complaints

**Admin**
- Full dashboard with stats (total, pending, in-progress, resolved, high-priority, users)
- Complaints tab: search, filter by status/priority, update status/priority inline, delete, view details
- Users tab: view all users, activate/deactivate accounts
- Analytics tab: category breakdown, status distribution, resolution rate
- Export complaints to CSV

---

## Project Structure

```
├── backend/
│   ├── config/db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/seedAdmin.js
│   ├── utils/
│   ├── .env
│   └── server.js
└── frontend/
    ├── public/
    └── src/
        ├── components/
        ├── context/AuthContext.js
        ├── hooks/useTheme.js
        ├── pages/
        ├── styles/
        └── utils/api.js
```

---

## API Endpoints

| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET/PUT | /api/auth/profile | Private |
| POST | /api/complaints | Private |
| GET | /api/complaints/my-complaints | Private |
| GET | /api/complaints/track/:id | Public |
| PUT | /api/complaints/:id/rating | Private |
| GET | /api/complaints/analytics/public | Public |
| GET | /api/admin/complaints | Admin |
| PUT | /api/admin/complaints/:id/status | Admin |
| PUT | /api/admin/complaints/:id/priority | Admin |
| DELETE | /api/admin/complaints/:id | Admin |
| GET | /api/admin/dashboard/stats | Admin |
| GET | /api/admin/users | Admin |
| PUT | /api/admin/users/:id/toggle | Admin |
