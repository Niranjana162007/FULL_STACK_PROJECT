# 📁 Project Structure

## New Folder Organization

The project is now organized with separate `backend` and `frontend` folders:

```
PUBLIC COMPLAINT REDRESSAL SYSTEM/
│
├── backend/                   ← Backend (Node.js + Express + MongoDB)
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── complaintController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Complaint.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── complaintRoutes.js
│   │   └── adminRoutes.js
│   ├── scripts/
│   │   └── seedAdmin.js
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env                   ← YOUR ENVIRONMENT VARIABLES
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── server.js
│   ├── README.md
│   └── SETUP_INSTRUCTIONS.txt
│
├── frontend/                  ← Frontend (React Application)
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   ├── FormInput.js
│   │   │   ├── Modal.js
│   │   │   ├── StatCard.js
│   │   │   ├── PriorityBadge.js
│   │   │   ├── RatingStars.js
│   │   │   ├── StatusTimeline.js
│   │   │   ├── ThemeToggle.js
│   │   │   └── ChartComponent.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── LodgeComplaint.js
│   │   │   ├── TrackComplaint.js
│   │   │   ├── AdminLogin.js
│   │   │   └── AdminDashboard.js
│   │   ├── styles/
│   │   │   └── (all CSS files)
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── data/
│   │   │   └── mockData.js
│   │   ├── hooks/
│   │   │   └── useTheme.js
│   │   ├── App.js
│   │   └── index.js
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── Documentation Files/       ← All documentation
│   ├── READ_ME_FIRST.md
│   ├── FIX_ERROR_NOW.md
│   ├── MONGODB_SETUP.md
│   ├── START_HERE.md
│   ├── SETUP_GUIDE.md
│   ├── QUICK_REFERENCE.md
│   ├── ARCHITECTURE.md
│   ├── PROJECT_COMPLETE.md
│   ├── FINAL_CHECKLIST.md
│   ├── CONGRATULATIONS.md
│   └── PROJECT_STRUCTURE.md (this file)
│
└── README.md                  ← Main project README
```

---

## 🚀 How to Run the Project

### Step 1: Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create/Update .env file with your MongoDB connection string
# (See MONGODB_SETUP.md for details)

# Seed admin user
npm run seed:admin

# Start backend server
npm run dev
```

**Backend will run on:** http://localhost:5000

---

### Step 2: Setup Frontend

Open a **NEW terminal** window:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm start
```

**Frontend will run on:** http://localhost:3000

---

## 📝 Updated Commands

### Backend Commands

```bash
cd backend
npm install              # Install dependencies
npm run seed:admin       # Create admin user
npm run dev              # Start development server
npm start                # Start production server
```

### Frontend Commands

```bash
cd frontend
npm install              # Install dependencies
npm start                # Start development server
npm run build            # Build for production
npm test                 # Run tests
```

---

## 🔧 Configuration Files

### Backend Configuration

**File:** `backend/.env`

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:3000
```

### Frontend Configuration

**File:** `frontend/package.json`

The proxy is already configured:
```json
"proxy": "http://localhost:5000"
```

---

## 🌐 URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

---

## 📦 Dependencies

### Backend Dependencies
- express
- mongoose
- bcryptjs
- jsonwebtoken
- cors
- dotenv
- nodemon (dev)

### Frontend Dependencies
- react
- react-dom
- react-router-dom
- axios
- react-scripts

---

## 🔐 Default Credentials

**Admin Account:**
- Email: admin@complaint.com
- Password: admin123

---

## 📚 Documentation

All documentation files are in the root directory:

- **[READ_ME_FIRST.md](READ_ME_FIRST.md)** - Start here
- **[FIX_ERROR_NOW.md](FIX_ERROR_NOW.md)** - Fix MongoDB error
- **[MONGODB_SETUP.md](MONGODB_SETUP.md)** - MongoDB Atlas setup
- **[START_HERE.md](START_HERE.md)** - Quick start guide
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete setup
- **[QUICK_REFERENCE.md](QUICK_REFERENCE.md)** - Commands reference

---

## 🎯 Quick Start Checklist

- [ ] Navigate to `backend` folder
- [ ] Run `npm install` in backend
- [ ] Update `backend/.env` with MongoDB URI
- [ ] Run `npm run seed:admin` in backend
- [ ] Run `npm run dev` in backend
- [ ] Open new terminal
- [ ] Navigate to `frontend` folder
- [ ] Run `npm install` in frontend
- [ ] Run `npm start` in frontend
- [ ] Open http://localhost:3000

---

## 🚨 Important Notes

1. **Two Terminals Required:**
   - Terminal 1: Backend (runs on port 5000)
   - Terminal 2: Frontend (runs on port 3000)

2. **Start Backend First:**
   - Always start the backend before the frontend
   - Frontend needs backend API to be running

3. **MongoDB Required:**
   - Backend needs MongoDB connection
   - Use MongoDB Atlas (free) or local MongoDB
   - See [MONGODB_SETUP.md](MONGODB_SETUP.md)

4. **Environment Variables:**
   - Backend: `backend/.env` (you need to create/update this)
   - Frontend: Uses proxy to backend

---

## 📊 Folder Sizes

- **Backend:** ~160 packages, ~50MB
- **Frontend:** ~1400 packages, ~300MB
- **Total:** ~350MB (with node_modules)

---

## 🔄 Git Ignore

Both folders have `.gitignore` files:

**Backend:**
- node_modules/
- .env
- uploads/
- *.log

**Frontend:**
- node_modules/
- build/
- .env.local
- *.log

---

## 🚀 Deployment

### Backend Deployment
- Heroku, Railway, Render
- Set environment variables
- Deploy from `backend` folder

### Frontend Deployment
- Vercel, Netlify
- Build: `npm run build`
- Deploy `build` folder
- Set API URL environment variable

---

## ✅ Benefits of This Structure

1. **Clear Separation:** Backend and frontend are completely separate
2. **Independent Deployment:** Deploy each separately
3. **Better Organization:** Easy to navigate and maintain
4. **Team Collaboration:** Different teams can work on each
5. **Scalability:** Easy to add microservices later

---

**This is the standard industry structure for full-stack applications!**

*Last Updated: 2024*
