# How to Run — Public Complaint Redressal System

## Step 1: Set Up MongoDB Atlas

1. Go to https://cloud.mongodb.com and sign in (or create a free account)
2. Create a **free M0 cluster** (takes ~2 minutes)
3. Under **Database Access** → Add a database user with a password
4. Under **Network Access** → Add IP Address → **Allow Access from Anywhere** (0.0.0.0/0)
5. Click your cluster → **Connect** → **Drivers** → copy the connection string

It looks like:
```
mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

## Step 2: Configure the Backend

Open `backend/.env` and replace the MONGODB_URI line:

```env
MONGODB_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/complaint-system?retryWrites=true&w=majority
```

Replace `youruser`, `yourpassword`, and `cluster0.xxxxx` with your actual values.

## Step 3: Seed the Admin User

Open a terminal in the `backend/` folder:

```bash
cd backend
npm run seed:admin
```

This creates:
- Email: `admin@complaint.com`
- Password: `admin123`

## Step 4: Start the Backend

In the `backend/` folder:

```bash
npm run dev
```

You should see:
```
✅ MongoDB Connected: cluster0.xxxxx.mongodb.net
🚀 Server running on http://localhost:5000
```

## Step 5: Start the Frontend

Open a **second terminal** in the `frontend/` folder:

```bash
cd frontend
npm start
```

The app opens at http://localhost:3000

---

## How to Use

| Role  | URL | Credentials |
|-------|-----|-------------|
| User  | http://localhost:3000/register | Create your own account |
| Admin | http://localhost:3000/admin-login | admin@complaint.com / admin123 |

### User Flow
1. Register at `/register`
2. Login at `/login`
3. Lodge a complaint at `/lodge-complaint`
4. Track it at `/track-complaint` using the Complaint ID
5. View all your complaints at `/my-complaints`

### Admin Flow
1. Login at `/admin-login`
2. View all complaints, update status/priority, delete
3. Manage users (activate/deactivate)
4. View analytics dashboard
5. Export complaints as CSV

---

## Project Structure

```
├── backend/
│   ├── .env                  ← Your MongoDB URI goes here
│   ├── server.js
│   ├── config/db.js
│   ├── models/
│   │   ├── User.js
│   │   └── Complaint.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── complaintController.js
│   │   └── adminController.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── complaintRoutes.js
│   │   └── adminRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   └── scripts/seedAdmin.js
│
└── frontend/
    ├── package.json          ← proxy: http://localhost:5000
    └── src/
        ├── App.js
        ├── context/AuthContext.js
        ├── utils/api.js
        ├── pages/
        │   ├── Home.js
        │   ├── Login.js
        │   ├── Register.js
        │   ├── AdminLogin.js
        │   ├── AdminDashboard.js
        │   ├── LodgeComplaint.js
        │   ├── TrackComplaint.js
        │   └── MyComplaints.js
        └── components/
            ├── Navbar.js
            ├── Footer.js
            ├── StatCard.js
            ├── StatusTimeline.js
            ├── PriorityBadge.js
            ├── RatingStars.js
            └── FormInput.js
```

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | Public | Register user |
| POST | /api/auth/login | Public | Login |
| GET | /api/auth/profile | User | Get profile |
| POST | /api/complaints | User | Lodge complaint |
| GET | /api/complaints/my-complaints | User | My complaints |
| GET | /api/complaints/track/:id | Public | Track by complaint ID |
| GET | /api/complaints/analytics/public | Public | Public stats |
| PUT | /api/complaints/:id/rating | User | Rate resolved complaint |
| GET | /api/admin/complaints | Admin | All complaints |
| PUT | /api/admin/complaints/:id/status | Admin | Update status |
| PUT | /api/admin/complaints/:id/priority | Admin | Update priority |
| DELETE | /api/admin/complaints/:id | Admin | Delete complaint |
| GET | /api/admin/dashboard/stats | Admin | Dashboard stats |
| GET | /api/admin/users | Admin | All users |
| PUT | /api/admin/users/:id/toggle | Admin | Toggle user status |
