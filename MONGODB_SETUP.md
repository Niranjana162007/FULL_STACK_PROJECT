# 🗄️ MongoDB Atlas Setup Guide

## Step-by-Step Instructions to Fix the Error

---

## ❌ Current Error

```
MongoDB Connection Error: The `uri` parameter to `openUri()` must be a string, got "undefined"
```

**Cause:** The `.env` file doesn't have your MongoDB connection string yet.

---

## ✅ Solution: Setup MongoDB Atlas (5 Minutes)

### Step 1: Create MongoDB Atlas Account

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with:
   - Email
   - Google account
   - GitHub account
3. Verify your email

### Step 2: Create a Free Cluster

1. After login, click **"Build a Database"**
2. Choose **"M0 FREE"** tier
3. Select:
   - **Cloud Provider:** AWS (or any)
   - **Region:** Choose closest to you
4. **Cluster Name:** Leave as "Cluster0" or choose your own
5. Click **"Create Cluster"** (takes 3-5 minutes)

### Step 3: Create Database User

1. On the left sidebar, click **"Database Access"**
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication method
4. Fill in:
   - **Username:** `complaintuser` (or your choice)
   - **Password:** Click "Autogenerate Secure Password" and **COPY IT!**
   - Or create your own password (no special characters recommended)
5. **Database User Privileges:** Select "Read and write to any database"
6. Click **"Add User"**

**⚠️ IMPORTANT:** Save your password somewhere safe!

### Step 4: Whitelist Your IP Address

1. On the left sidebar, click **"Network Access"**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"**
   - This adds `0.0.0.0/0` (good for development)
4. Click **"Confirm"**

**Note:** For production, you should whitelist specific IPs only.

### Step 5: Get Your Connection String

1. Go back to **"Database"** in the left sidebar
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Select:
   - **Driver:** Node.js
   - **Version:** 4.1 or later
5. **Copy the connection string** - it looks like:
   ```
   mongodb+srv://complaintuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update Your .env File

1. Open `server/.env` file
2. Find the line with `MONGODB_URI=`
3. Replace it with your connection string
4. **Replace `<password>`** with your actual password
5. **Add database name** after `.net/`:
   ```
   mongodb+srv://complaintuser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/complaint-system?retryWrites=true&w=majority
   ```

**Example:**
```env
MONGODB_URI=mongodb+srv://complaintuser:MyPass123@cluster0.abc123.mongodb.net/complaint-system?retryWrites=true&w=majority
```

### Step 7: Test the Connection

```bash
# In server directory
npm run seed:admin
```

**Expected Output:**
```
✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
📦 Database: complaint-system
✅ Admin user created successfully
📧 Email: admin@complaint.com
🔑 Password: admin123
```

---

## 🎯 Quick Fix Checklist

- [ ] Created MongoDB Atlas account
- [ ] Created free cluster (M0)
- [ ] Created database user with password
- [ ] Whitelisted IP address (0.0.0.0/0)
- [ ] Copied connection string
- [ ] Updated `server/.env` file
- [ ] Replaced `<password>` with actual password
- [ ] Added database name: `complaint-system`
- [ ] Saved the `.env` file
- [ ] Ran `npm run seed:admin`
- [ ] Saw success message

---

## 🔧 Common Issues & Solutions

### Issue 1: "Authentication failed"
**Solution:**
- Check if password is correct
- Ensure no special characters in password
- Try creating a new user with simpler password

### Issue 2: "Network timeout"
**Solution:**
- Check if IP is whitelisted (0.0.0.0/0)
- Check your internet connection
- Try different network

### Issue 3: "Connection string is undefined"
**Solution:**
- Make sure `.env` file exists in `server/` folder
- Check if `MONGODB_URI=` line has the connection string
- No spaces before or after `=`
- Save the file after editing

### Issue 4: "Database name not found"
**Solution:**
- Add `/complaint-system` after `.net/` in connection string
- Example: `...mongodb.net/complaint-system?retryWrites=true...`

---

## 📝 Your Connection String Format

```
mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/DATABASE?retryWrites=true&w=majority
```

**Replace:**
- `USERNAME` → Your database username (e.g., complaintuser)
- `PASSWORD` → Your database password
- `CLUSTER` → Your cluster address (e.g., cluster0.abc123)
- `DATABASE` → complaint-system

---

## ✅ Verification Steps

After updating `.env`:

1. **Check file exists:**
   ```bash
   ls server/.env
   ```

2. **Verify content (without showing password):**
   ```bash
   cat server/.env | grep MONGODB_URI
   ```

3. **Test connection:**
   ```bash
   cd server
   npm run seed:admin
   ```

4. **Start server:**
   ```bash
   npm run dev
   ```

**Success indicators:**
- ✅ MongoDB Connected message
- ✅ Server running on port 5000
- ✅ No error messages

---

## 🎯 Next Steps After Success

1. **Start Backend:**
   ```bash
   cd server
   npm run dev
   ```
   Keep this terminal running!

2. **Start Frontend (new terminal):**
   ```bash
   # From project root
   npm install
   npm start
   ```

3. **Access Application:**
   - Frontend: http://localhost:3000
   - Backend: http://localhost:5000/api/health

4. **Login as Admin:**
   - Email: admin@complaint.com
   - Password: admin123

---

## 💡 Pro Tips

1. **Save your credentials:**
   - Username
   - Password
   - Connection string
   - Keep them secure!

2. **Free tier limits:**
   - 512MB storage
   - Shared CPU
   - Perfect for development

3. **Monitor usage:**
   - Check MongoDB Atlas dashboard
   - View metrics and logs
   - Set up alerts

4. **Backup:**
   - MongoDB Atlas has automatic backups
   - Upgrade to paid tier for more features

---

## 📞 Still Having Issues?

### Check These:

1. **Internet connection** - MongoDB Atlas is cloud-based
2. **Firewall** - May block MongoDB ports
3. **VPN** - Try disabling if connection fails
4. **Browser** - Use Chrome/Firefox for Atlas dashboard
5. **Account verification** - Check email for verification link

### Get Help:

1. MongoDB Atlas Documentation: https://docs.atlas.mongodb.com/
2. MongoDB Community Forums: https://www.mongodb.com/community/forums/
3. Check error messages carefully
4. Google the specific error message

---

## 🎉 Success!

Once you see:
```
✅ MongoDB Connected
✅ Admin user created successfully
🚀 Server running on port 5000
```

You're all set! Your backend is now connected to MongoDB Atlas!

---

**Last Updated: 2024**
