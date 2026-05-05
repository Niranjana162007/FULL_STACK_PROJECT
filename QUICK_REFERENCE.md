# 🚀 Quick Reference Card

## Smart Public Complaint Redressal System

---

## ⚡ Quick Start Commands

### Backend
```bash
cd server
npm install
npm run seed:admin
npm run dev
```

### Frontend
```bash
npm install
npm start
```

---

## 🔑 Default Credentials

**Admin:**
- Email: `admin@complaint.com`
- Password: `admin123`

**Test User:**
- Register at `/register`

---

## 🌐 URLs

- **Frontend:** http://localhost:3000
- **Backend:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

---

## 📡 API Endpoints

### Auth
- `POST /api/auth/register` - Register
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Profile

### Complaints
- `POST /api/complaints` - Create
- `GET /api/complaints/my-complaints` - My complaints
- `GET /api/complaints/track/:id` - Track
- `PUT /api/complaints/:id/rating` - Rate

### Admin
- `GET /api/admin/complaints` - All complaints
- `PUT /api/admin/complaints/:id/status` - Update status
- `DELETE /api/admin/complaints/:id` - Delete

---

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=your_connection_string
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:3000
```

---

## 📁 Key Files

### Backend
- `server/server.js` - Entry point
- `server/config/db.js` - Database
- `server/models/` - Schemas
- `server/controllers/` - Logic
- `server/routes/` - Endpoints

### Frontend
- `src/App.js` - Main app
- `src/context/AuthContext.js` - Auth state
- `src/utils/api.js` - API client
- `src/pages/` - Page components

---

## 🐛 Common Issues

### MongoDB Connection Error
```bash
# Check .env file
# Whitelist IP: 0.0.0.0/0
# Verify password
```

### Port Already in Use
```bash
npx kill-port 5000
npx kill-port 3000
```

### CORS Error
```bash
# Check FRONTEND_URL in backend .env
# Restart both servers
```

---

## 🧪 Testing Flow

1. **Register** → Create account
2. **Login** → Get token
3. **Lodge Complaint** → Submit
4. **Track** → View status
5. **Admin Login** → Manage
6. **Update Status** → Change state

---

## 📦 NPM Scripts

### Backend
```bash
npm start          # Production
npm run dev        # Development
npm run seed:admin # Create admin
```

### Frontend
```bash
npm start          # Development
npm run build      # Production build
npm test           # Run tests
```

---

## 🎨 Features

- ✅ User Authentication
- ✅ Complaint Management
- ✅ AI Category Suggestion
- ✅ Priority Auto-Tag
- ✅ Status Timeline
- ✅ Rating System
- ✅ Admin Dashboard
- ✅ Public Analytics
- ✅ Dark Mode

---

## 🔒 Security

- JWT Authentication
- Password Hashing (bcrypt)
- Protected Routes
- Role-Based Access
- Input Validation
- CORS Configuration

---

## 📊 Tech Stack

**Frontend:** React, React Router, Axios  
**Backend:** Node.js, Express, MongoDB  
**Database:** MongoDB Atlas  
**Auth:** JWT, bcrypt

---

## 📚 Documentation

- `README.md` - Overview
- `SETUP_GUIDE.md` - Detailed setup
- `PROJECT_COMPLETE.md` - Full docs
- `server/README.md` - API docs
- `FINAL_CHECKLIST.md` - Checklist

---

## 🚀 Deployment

### Backend
- Heroku, Railway, Render
- Set environment variables
- Deploy from Git

### Frontend
- Vercel, Netlify
- Build: `npm run build`
- Deploy `build/` folder

---

## 💡 Quick Tips

1. Keep both servers running
2. Check console for errors
3. Use browser DevTools
4. Test with Postman
5. Clear localStorage if issues
6. Restart servers after .env changes

---

## 📞 Support

1. Check SETUP_GUIDE.md
2. Review error messages
3. Verify environment variables
4. Test API endpoints
5. Check MongoDB connection

---

## ✅ Status

**Project:** COMPLETE  
**Backend:** ✅ Working  
**Frontend:** ✅ Working  
**Database:** ✅ Connected  
**Auth:** ✅ Functional  
**Features:** ✅ Implemented

---

**Last Updated:** 2024

**Quick Access:** Keep this file handy for reference!
