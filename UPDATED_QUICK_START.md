# 🚀 Updated Quick Start Guide

## ✅ New Project Structure

Your project is now properly organized:

```
PUBLIC COMPLAINT REDRESSAL SYSTEM/
│
├── backend/           ← Backend (Node.js + Express + MongoDB)
├── frontend/          ← Frontend (React)
└── Documentation/     ← All .md files
```

---

## 🎯 How to Run the Project

### Step 1: Setup Backend (5 minutes)

```bash
# Navigate to backend folder
cd backend

# Install dependencies (if not already installed)
npm install

# Update .env file with your MongoDB connection string
# Open backend/.env and add your MongoDB Atlas URI

# Create admin user
npm run seed:admin

# Start backend server
npm run dev
```

**Expected output:**
```
✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
📦 Database: complaint-system
🚀 Server running on port 5000
```

**Backend URL:** http://localhost:5000

---

### Step 2: Setup Frontend (2 minutes)

Open a **NEW terminal** window:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies (if not already installed)
npm install

# Start frontend development server
npm start
```

**Expected output:**
```
Compiled successfully!
Local: http://localhost:3000
```

**Frontend URL:** http://localhost:3000

---

## 🔑 Default Credentials

**Admin Login:**
- Email: `admin@complaint.com`
- Password: `admin123`

---

## 🐛 Still Have MongoDB Error?

If you see:
```
❌ MongoDB Connection Error: The `uri` parameter to `openUri()` must be a string
```

**Fix it:**
1. Read: [FIX_ERROR_NOW.md](FIX_ERROR_NOW.md)
2. Follow: [MONGODB_SETUP.md](MONGODB_SETUP.md)
3. Update: `backend/.env` with your MongoDB Atlas connection string

---

## 📝 Quick Commands Reference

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
```

---

## 🔧 Configuration Files

### Backend Configuration
**File:** `backend/.env`

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:3000
```

### Frontend Configuration
**File:** `frontend/package.json`

Already configured with proxy:
```json
"proxy": "http://localhost:5000"
```

---

## ✅ Verification Checklist

After starting both servers:

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:3000
- [ ] Can access frontend in browser
- [ ] Can login as admin
- [ ] No errors in terminals

---

## 🌐 URLs

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health
- **Admin Dashboard:** http://localhost:3000/admin-dashboard

---

## 📚 Documentation

All documentation is in the root folder:

| File | Purpose |
|------|---------|
| [READ_ME_FIRST.md](READ_ME_FIRST.md) | Start here |
| [FIX_ERROR_NOW.md](FIX_ERROR_NOW.md) | Fix MongoDB error |
| [MONGODB_SETUP.md](MONGODB_SETUP.md) | MongoDB Atlas setup |
| [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) | Folder structure |
| [QUICK_REFERENCE.md](QUICK_REFERENCE.md) | Commands reference |

---

## 🎯 What to Do Now

1. **Fix MongoDB Error (if you have it):**
   - Read [FIX_ERROR_NOW.md](FIX_ERROR_NOW.md)
   - Follow [MONGODB_SETUP.md](MONGODB_SETUP.md)
   - Update `backend/.env`

2. **Start Backend:**
   ```bash
   cd backend
   npm run seed:admin
   npm run dev
   ```

3. **Start Frontend (new terminal):**
   ```bash
   cd frontend
   npm start
   ```

4. **Access Application:**
   - Open http://localhost:3000
   - Login as admin

---

## 💡 Important Notes

1. **Two Terminals Required:**
   - Terminal 1: Backend (port 5000)
   - Terminal 2: Frontend (port 3000)

2. **Start Backend First:**
   - Frontend needs backend API running

3. **MongoDB Required:**
   - Get free MongoDB Atlas account
   - See [MONGODB_SETUP.md](MONGODB_SETUP.md)

4. **Keep Both Running:**
   - Don't close the terminals
   - Both servers must run simultaneously

---

## 🆘 Common Issues

### Issue: "Cannot find module"
**Solution:**
```bash
# In backend folder
cd backend
npm install

# In frontend folder
cd frontend
npm install
```

### Issue: "Port already in use"
**Solution:**
```bash
# Kill port 5000
npx kill-port 5000

# Kill port 3000
npx kill-port 3000
```

### Issue: "MongoDB connection error"
**Solution:**
- Read [FIX_ERROR_NOW.md](FIX_ERROR_NOW.md)
- Update `backend/.env` with MongoDB URI

---

## 🎉 Success!

When everything is running, you should see:

**Backend Terminal:**
```
✅ MongoDB Connected
🚀 Server running on port 5000
```

**Frontend Terminal:**
```
Compiled successfully!
Local: http://localhost:3000
```

**Browser:**
- Application loads at http://localhost:3000
- Can login and use all features

---

## 🚀 Next Steps

1. ✅ Get MongoDB Atlas connection string
2. ✅ Update `backend/.env`
3. ✅ Run `npm run seed:admin` in backend
4. ✅ Start backend server
5. ✅ Start frontend server
6. ✅ Access http://localhost:3000
7. ✅ Login and explore!

---

**You're all set! Happy coding! 🎊**

*Last Updated: 2024*
