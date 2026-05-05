# Complaint System Backend API

Professional Node.js + Express + MongoDB backend for the Smart Public Complaint Redressal System.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Setup MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account or login
3. Create a new cluster (Free tier M0 is sufficient)
4. Click "Connect" → "Connect your application"
5. Copy the connection string

### 3. Configure Environment Variables

Create a `.env` file in the `server` directory:

```bash
cp .env.example .env
```

Edit `.env` and add your MongoDB Atlas connection string:

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/complaint-system?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_here
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### 4. Create Admin User

```bash
npm run seed:admin
```

This creates an admin account:
- Email: `admin@complaint.com`
- Password: `admin123`

### 5. Start the Server

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

## 📡 API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | Login user | Public |
| GET | `/profile` | Get user profile | Private |
| PUT | `/profile` | Update user profile | Private |

### Complaint Routes (`/api/complaints`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/` | Create new complaint | Private |
| GET | `/my-complaints` | Get user's complaints | Private |
| GET | `/track/:complaintId` | Track complaint (public) | Public |
| GET | `/analytics/public` | Get public analytics | Public |
| GET | `/:id` | Get complaint by ID | Private |
| PUT | `/:id/rating` | Submit rating | Private |

### Admin Routes (`/api/admin`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/complaints` | Get all complaints | Admin |
| PUT | `/complaints/:id/status` | Update status | Admin |
| PUT | `/complaints/:id/priority` | Update priority | Admin |
| DELETE | `/complaints/:id` | Delete complaint | Admin |
| GET | `/dashboard/stats` | Get dashboard stats | Admin |
| GET | `/users` | Get all users | Admin |

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication.

### Register/Login Response:
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "role": "user",
  "token": "jwt_token_here"
}
```

### Using the Token:

Include the token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📊 Database Models

### User Model
- name, email, phone, password
- role: 'user' | 'admin'
- isActive: boolean

### Complaint Model
- complaintId (auto-generated: CMP0001)
- user (reference to User)
- name, phone, email, category, description, location
- priority: 'Low' | 'Medium' | 'High'
- status: 'Pending' | 'Reviewing' | 'In Progress' | 'Resolved' | 'Rejected'
- timeline (array of status updates)
- rating (1-5 stars)
- feedback, assignedOfficer
- timestamps

## 🧪 Testing the API

### Using cURL:

**Register User:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "password": "password123"
  }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

**Create Complaint:**
```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "name": "John Doe",
    "phone": "9876543210",
    "email": "john@example.com",
    "category": "Road Maintenance",
    "description": "Pothole on main street",
    "location": "Main Street, Sector 12",
    "priority": "High"
  }'
```

## 🛠️ Project Structure

```
server/
├── config/
│   └── db.js              # MongoDB connection
├── controllers/
│   ├── authController.js  # Auth logic
│   ├── complaintController.js
│   └── adminController.js
├── middleware/
│   ├── authMiddleware.js  # JWT verification
│   └── errorMiddleware.js
├── models/
│   ├── User.js
│   └── Complaint.js
├── routes/
│   ├── authRoutes.js
│   ├── complaintRoutes.js
│   └── adminRoutes.js
├── scripts/
│   └── seedAdmin.js       # Create admin user
├── utils/
│   └── generateToken.js
├── .env.example
├── .gitignore
├── package.json
├── server.js              # Entry point
└── README.md
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT authentication
- Protected routes
- Role-based access control (RBAC)
- Input validation
- CORS configuration
- Environment variables for sensitive data

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| MONGODB_URI | MongoDB Atlas connection string | Yes |
| JWT_SECRET | Secret key for JWT | Yes |
| JWT_EXPIRE | Token expiration (default: 7d) | No |
| PORT | Server port (default: 5000) | No |
| NODE_ENV | Environment (development/production) | No |
| FRONTEND_URL | Frontend URL for CORS | No |

## 🚨 Common Issues

### MongoDB Connection Error
- Check your MongoDB Atlas connection string
- Ensure your IP is whitelisted in MongoDB Atlas
- Verify username and password are correct

### JWT Error
- Make sure JWT_SECRET is set in .env
- Check if token is being sent in Authorization header
- Verify token format: "Bearer YOUR_TOKEN"

### Port Already in Use
- Change PORT in .env file
- Or kill the process using port 5000

## 📈 Next Steps

1. ✅ Setup MongoDB Atlas
2. ✅ Configure environment variables
3. ✅ Create admin user
4. ✅ Start the server
5. ✅ Test API endpoints
6. ✅ Connect frontend to backend

## 🤝 Support

For issues or questions, please check:
- MongoDB Atlas documentation
- Express.js documentation
- JWT documentation

---

**Built with ❤️ for better civic engagement**
