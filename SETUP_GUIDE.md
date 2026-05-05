# 🚀 Complete Setup Guide - Smart Public Complaint Redressal System

This guide will help you set up the complete project with both frontend and backend connected to MongoDB Atlas.

## 📋 Prerequisites

Before you begin, ensure you have:
- Node.js (v16 or higher) installed
- npm or yarn package manager
- MongoDB Atlas account (free tier works perfectly)
- Git (optional, for version control)

## 🗂️ Project Structure

```
complaint-system/
├── server/              # Backend (Node.js + Express + MongoDB)
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── utils/
│   ├── .env           # Environment variables (create this)
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── src/                # Frontend (React)
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── styles/
│   ├── utils/
│   └── App.js
├── public/
├── package.json
└── README.md
```

---

## 🔧 Part 1: MongoDB Atlas Setup

### Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account
3. Verify your email

### Step 2: Create a Cluster

1. Click "Build a Database"
2. Choose **FREE** tier (M0 Sandbox)
3. Select a cloud provider and region (choose closest to you)
4. Name your cluster (e.g., "Cluster0")
5. Click "Create Cluster" (takes 3-5 minutes)

### Step 3: Create Database User

1. Go to "Database Access" in left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `complaintuser` (or your choice)
5. Password: Generate a secure password (SAVE THIS!)
6. Database User Privileges: "Read and write to any database"
7. Click "Add User"

### Step 4: Whitelist IP Address

1. Go to "Network Access" in left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
   - IP: `0.0.0.0/0`
4. Click "Confirm"

### Step 5: Get Connection String

1. Go to "Database" in left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Driver: Node.js, Version: 4.1 or later
5. Copy the connection string (looks like):
   ```
   mongodb+srv://complaintuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual password
7. Add database name: `complaint-system` after `.net/`
   ```
   mongodb+srv://complaintuser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/complaint-system?retryWrites=true&w=majority
   ```

---

## 🖥️ Part 2: Backend Setup

### Step 1: Install Backend Dependencies

Open terminal in project root:

```bash
cd server
npm install
```

This installs:
- express (web framework)
- mongoose (MongoDB ODM)
- bcryptjs (password hashing)
- jsonwebtoken (authentication)
- cors (cross-origin requests)
- dotenv (environment variables)
- nodemon (dev server)

### Step 2: Create Environment File

Create `.env` file in `server/` directory:

```bash
# In server directory
cp .env.example .env
```

Edit `.env` file with your details:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB Atlas Connection (REPLACE WITH YOUR CONNECTION STRING)
MONGODB_URI=mongodb+srv://complaintuser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/complaint-system?retryWrites=true&w=majority

# JWT Secret (Generate a random string)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345

# JWT Expiration
JWT_EXPIRE=7d

# Frontend URL
FRONTEND_URL=http://localhost:3000
```

**Important:** Replace `YOUR_PASSWORD` and `cluster0.xxxxx` with your actual MongoDB Atlas credentials!

### Step 3: Create Admin User

```bash
# In server directory
npm run seed:admin
```

You should see:
```
✅ Admin user created successfully
📧 Email: admin@complaint.com
🔑 Password: admin123
```

### Step 4: Start Backend Server

```bash
# In server directory
npm run dev
```

You should see:
```
✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
📦 Database: complaint-system
🚀 Server running on port 5000
📊 Environment: development
```

**Keep this terminal running!**

---

## 🎨 Part 3: Frontend Setup

### Step 1: Install Frontend Dependencies

Open a **NEW terminal** (keep backend running):

```bash
# In project root directory
npm install
```

This installs:
- react & react-dom
- react-router-dom (routing)
- axios (HTTP client)
- react-scripts (build tools)

### Step 2: Start Frontend Development Server

```bash
# In project root directory
npm start
```

The app will open automatically at `http://localhost:3000`

You should see:
```
Compiled successfully!

You can now view the app in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

---

## ✅ Part 4: Verify Everything Works

### Test 1: Check Backend Health

Open browser: `http://localhost:5000/api/health`

Should see:
```json
{
  "status": "OK",
  "message": "Server is running",
  "timestamp": "2024-01-20T10:30:00.000Z"
}
```

### Test 2: Register a User

1. Go to `http://localhost:3000`
2. Click "Register" or navigate to `/register`
3. Fill in the form:
   - Name: Test User
   - Email: test@example.com
   - Phone: 9876543210
   - Password: test123
4. Click "Register"
5. You should be redirected to home page

### Test 3: Login

1. Click "Login" in navbar
2. Email: test@example.com
3. Password: test123
4. Click "Login"
5. You should see your name in navbar

### Test 4: Lodge a Complaint

1. Click "Lodge Complaint"
2. Fill in the form (fields auto-filled with your info)
3. Type description: "urgent pothole on main road"
4. Watch AI suggest "Road Maintenance" category
5. Submit complaint
6. Note the Complaint ID (e.g., CMP0001)

### Test 5: Track Complaint

1. Click "Track Complaint"
2. Enter your Complaint ID
3. View the timeline and details

### Test 6: Admin Login

1. Click "Logout" if logged in
2. Navigate to `/admin-login`
3. Email: admin@complaint.com
4. Password: admin123
5. Click "Login as Admin"
6. You should see the Admin Dashboard

---

## 🎯 Default Credentials

### Admin Account
- Email: `admin@complaint.com`
- Password: `admin123`

### Test User (after registration)
- Email: Your registered email
- Password: Your chosen password

---

## 🐛 Troubleshooting

### Backend Issues

**Problem:** "MongoDB Connection Error"
- Check your connection string in `.env`
- Verify password is correct (no special characters issues)
- Ensure IP is whitelisted in MongoDB Atlas
- Check internet connection

**Problem:** "Port 5000 already in use"
- Change PORT in `.env` to 5001 or another port
- Kill process using port 5000

**Problem:** "JWT Error"
- Ensure JWT_SECRET is set in `.env`
- Try logging out and logging in again

### Frontend Issues

**Problem:** "Cannot connect to backend"
- Ensure backend server is running on port 5000
- Check `proxy` in `package.json` points to correct port
- Clear browser cache

**Problem:** "Module not found"
- Run `npm install` again
- Delete `node_modules` and run `npm install`

**Problem:** "CORS Error"
- Check FRONTEND_URL in backend `.env`
- Restart backend server

### MongoDB Atlas Issues

**Problem:** "Authentication failed"
- Double-check username and password
- Ensure user has correct permissions
- Password might contain special characters - try simpler password

**Problem:** "Network timeout"
- Check if IP is whitelisted (0.0.0.0/0 for development)
- Check firewall settings
- Try different network

---

## 📱 Features to Test

1. **User Registration & Login**
   - Register new account
   - Login with credentials
   - Logout

2. **Lodge Complaint**
   - AI category suggestion
   - Priority auto-detection
   - Form validation

3. **Track Complaint**
   - Search by complaint ID
   - View timeline
   - Submit rating (for resolved complaints)

4. **Admin Dashboard**
   - View all complaints
   - Update complaint status
   - Change priority
   - View analytics

5. **Public Analytics**
   - Live statistics on home page
   - Category distribution
   - Resolution rates

6. **Dark Mode**
   - Toggle theme in navbar
   - Persistent across sessions

---

## 🚀 Production Deployment

### Backend (Heroku/Railway/Render)

1. Set environment variables in hosting platform
2. Change `NODE_ENV` to `production`
3. Update `FRONTEND_URL` to your deployed frontend URL
4. Deploy backend code

### Frontend (Vercel/Netlify)

1. Build the app: `npm run build`
2. Deploy `build` folder
3. Set environment variable for API URL if needed

### MongoDB Atlas

- Already production-ready
- Upgrade to paid tier for better performance
- Enable backups
- Set up monitoring

---

## 📚 API Documentation

Full API documentation available in `server/README.md`

Quick reference:
- Auth: `/api/auth/*`
- Complaints: `/api/complaints/*`
- Admin: `/api/admin/*`

---

## 🎓 Learning Resources

- [MongoDB Atlas Docs](https://docs.atlas.mongodb.com/)
- [Express.js Guide](https://expressjs.com/en/guide/routing.html)
- [React Documentation](https://react.dev/)
- [JWT Introduction](https://jwt.io/introduction)

---

## 💡 Tips

1. **Development:**
   - Keep both terminals running (backend + frontend)
   - Use browser DevTools for debugging
   - Check Network tab for API calls

2. **Security:**
   - Never commit `.env` file
   - Change default admin password
   - Use strong JWT_SECRET in production

3. **Database:**
   - MongoDB Atlas free tier: 512MB storage
   - Monitor usage in Atlas dashboard
   - Create indexes for better performance

---

## 🆘 Need Help?

If you encounter issues:

1. Check terminal for error messages
2. Review this guide step-by-step
3. Verify all environment variables
4. Check MongoDB Atlas connection
5. Clear browser cache and restart servers

---

## ✨ You're All Set!

Your professional complaint management system is now running with:
- ✅ React frontend with modern UI
- ✅ Node.js + Express backend
- ✅ MongoDB Atlas database
- ✅ JWT authentication
- ✅ Real-time analytics
- ✅ Admin dashboard

**Happy coding! 🎉**
