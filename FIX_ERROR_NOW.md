# 🚨 QUICK FIX - MongoDB Connection Error

## Your Error:
```
❌ MongoDB Connection Error: The `uri` parameter to `openUri()` must be a string, got "undefined"
```

---

## ⚡ Quick Fix (2 Options)

### Option 1: Use MongoDB Atlas (Recommended - 5 minutes)

#### Step 1: Get MongoDB Atlas Connection String

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Create FREE account
3. Create cluster (M0 Free)
4. Create database user
5. Whitelist IP: 0.0.0.0/0
6. Get connection string

**Detailed guide:** See [MONGODB_SETUP.md](MONGODB_SETUP.md)

#### Step 2: Update .env File

Open `server/.env` and replace this line:
```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/complaint-system?retryWrites=true&w=majority
```

With your actual connection string from MongoDB Atlas.

**Example:**
```env
MONGODB_URI=mongodb+srv://myuser:mypass123@cluster0.abc123.mongodb.net/complaint-system?retryWrites=true&w=majority
```

#### Step 3: Test It

```bash
cd server
npm run seed:admin
```

**Expected:** ✅ Admin user created successfully

---

### Option 2: Use Local MongoDB (If you have it installed)

If you have MongoDB installed locally:

Open `server/.env` and change:
```env
MONGODB_URI=mongodb://localhost:27017/complaint-system
```

Then:
```bash
# Make sure MongoDB is running locally
cd server
npm run seed:admin
npm run dev
```

---

## 🎯 What You Need to Do RIGHT NOW

1. **Open file:** `server/.env`

2. **Find this line:**
   ```env
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/complaint-system?retryWrites=true&w=majority
   ```

3. **Replace with YOUR connection string from MongoDB Atlas**

4. **Save the file**

5. **Run:**
   ```bash
   cd server
   npm run seed:admin
   ```

---

## 📋 Checklist

- [ ] I have a MongoDB Atlas account
- [ ] I created a cluster
- [ ] I created a database user
- [ ] I whitelisted my IP (0.0.0.0/0)
- [ ] I copied my connection string
- [ ] I updated `server/.env` file
- [ ] I replaced `<password>` with my actual password
- [ ] I saved the `.env` file
- [ ] I ran `npm run seed:admin`

---

## 🆘 Need Help with MongoDB Atlas?

**See detailed guide:** [MONGODB_SETUP.md](MONGODB_SETUP.md)

It has:
- Step-by-step screenshots guide
- Common issues and solutions
- Verification steps
- Troubleshooting tips

---

## ✅ How to Know It's Fixed

You should see:
```
✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
📦 Database: complaint-system
✅ Admin user created successfully
📧 Email: admin@complaint.com
🔑 Password: admin123
```

Then you can run:
```bash
npm run dev
```

And see:
```
✅ MongoDB Connected
🚀 Server running on port 5000
📊 Environment: development
```

---

## 🎉 After It's Fixed

1. **Keep backend running:**
   ```bash
   cd server
   npm run dev
   ```

2. **Start frontend (new terminal):**
   ```bash
   npm install
   npm start
   ```

3. **Open browser:**
   http://localhost:3000

4. **Login as admin:**
   - Email: admin@complaint.com
   - Password: admin123

---

**The issue is simple: You just need to add your MongoDB connection string to the `.env` file!**

**Get it from MongoDB Atlas → See [MONGODB_SETUP.md](MONGODB_SETUP.md) for detailed steps**
