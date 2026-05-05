# 🏗️ System Architecture

## Smart Public Complaint Redressal System

---

## 📊 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         CLIENT SIDE                          │
│                    (React Application)                       │
│                   http://localhost:3000                      │
├─────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Home   │  │  Login   │  │ Register │  │  Lodge   │   │
│  │   Page   │  │   Page   │  │   Page   │  │Complaint │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                 │
│  │  Track   │  │  Admin   │  │  Admin   │                 │
│  │Complaint │  │  Login   │  │Dashboard │                 │
│  └──────────┘  └──────────┘  └──────────┘                 │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │           AuthContext (Global State)                │    │
│  │  - User info  - Token  - Login/Logout functions    │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ HTTP Requests (Axios)
                            │ JWT Token in Headers
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                        SERVER SIDE                           │
│                  (Express.js Application)                    │
│                   http://localhost:5000                      │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────────────────────────────────────────┐    │
│  │              API Routes & Middleware                │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │    │
│  │  │   Auth   │  │Complaint │  │  Admin   │         │    │
│  │  │  Routes  │  │  Routes  │  │  Routes  │         │    │
│  │  └──────────┘  └──────────┘  └──────────┘         │    │
│  │                                                      │    │
│  │  ┌──────────────────────────────────────┐          │    │
│  │  │     Authentication Middleware         │          │    │
│  │  │  - Verify JWT  - Check Role           │          │    │
│  │  └──────────────────────────────────────┘          │    │
│  └────────────────────────────────────────────────────┘    │
│                            │                                 │
│  ┌────────────────────────────────────────────────────┐    │
│  │                  Controllers                        │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐         │    │
│  │  │   Auth   │  │Complaint │  │  Admin   │         │    │
│  │  │Controller│  │Controller│  │Controller│         │    │
│  │  └──────────┘  └──────────┘  └──────────┘         │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                            │
                            │ Mongoose ODM
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                       DATABASE LAYER                         │
│                      (MongoDB Atlas)                         │
│                    Cloud-hosted Database                     │
├─────────────────────────────────────────────────────────────┤
│  ┌────────────────────┐      ┌────────────────────┐        │
│  │   Users Collection │      │Complaints Collection│        │
│  │                    │      │                     │        │
│  │  - _id             │      │  - _id              │        │
│  │  - name            │      │  - complaintId      │        │
│  │  - email           │      │  - user (ref)       │        │
│  │  - phone           │      │  - category         │        │
│  │  - password (hash) │      │  - description      │        │
│  │  - role            │      │  - status           │        │
│  │  - isActive        │      │  - priority         │        │
│  │  - createdAt       │      │  - timeline[]       │        │
│  └────────────────────┘      │  - rating           │        │
│                               │  - createdAt        │        │
│                               └────────────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Request Flow

### User Registration Flow
```
1. User fills registration form
   ↓
2. Frontend validates input
   ↓
3. POST /api/auth/register
   ↓
4. Backend validates data
   ↓
5. Hash password with bcrypt
   ↓
6. Save user to MongoDB
   ↓
7. Generate JWT token
   ↓
8. Return user data + token
   ↓
9. Frontend stores token in localStorage
   ↓
10. Redirect to home page
```

### Lodge Complaint Flow
```
1. User fills complaint form
   ↓
2. AI suggests category (frontend)
   ↓
3. Priority auto-detected (frontend)
   ↓
4. POST /api/complaints (with JWT token)
   ↓
5. Middleware verifies JWT
   ↓
6. Controller validates data
   ↓
7. Generate complaint ID (CMP0001)
   ↓
8. Create timeline array
   ↓
9. Save to MongoDB
   ↓
10. Return complaint data
   ↓
11. Show success modal with ID
```

### Admin Update Status Flow
```
1. Admin selects new status
   ↓
2. PUT /api/admin/complaints/:id/status
   ↓
3. Middleware verifies JWT
   ↓
4. Middleware checks admin role
   ↓
5. Controller finds complaint
   ↓
6. Update status field
   ↓
7. Update timeline array
   ↓
8. Save to MongoDB
   ↓
9. Return updated complaint
   ↓
10. Frontend refreshes data
```

---

## 🔐 Authentication Flow

```
┌──────────────┐
│    Login     │
│    Request   │
└──────┬───────┘
       │
       ▼
┌──────────────────────┐
│  Verify Credentials  │
│  (email + password)  │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Generate JWT Token  │
│  (includes user ID)  │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Return Token to     │
│  Frontend            │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Store in            │
│  localStorage        │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│  Include in All      │
│  API Requests        │
│  (Authorization      │
│   Header)            │
└──────────────────────┘
```

---

## 📦 Component Hierarchy

### Frontend Component Tree
```
App
├── AuthProvider (Context)
│   └── AppRoutes
│       ├── Navbar
│       │   ├── ThemeToggle
│       │   └── User Menu
│       │
│       ├── Routes
│       │   ├── Home
│       │   │   └── StatCard (x4)
│       │   │
│       │   ├── Login
│       │   │   └── FormInput (x2)
│       │   │
│       │   ├── Register
│       │   │   └── FormInput (x5)
│       │   │
│       │   ├── LodgeComplaint
│       │   │   ├── FormInput (x4)
│       │   │   ├── PriorityBadge
│       │   │   └── Modal
│       │   │
│       │   ├── TrackComplaint
│       │   │   ├── StatusTimeline
│       │   │   ├── PriorityBadge
│       │   │   └── RatingStars
│       │   │
│       │   ├── AdminLogin
│       │   │   └── FormInput (x2)
│       │   │
│       │   └── AdminDashboard
│       │       ├── StatCard (x6)
│       │       ├── Filters
│       │       ├── Table
│       │       └── Modal
│       │
│       └── Footer
```

---

## 🗄️ Database Relationships

```
┌─────────────────┐
│      User       │
│                 │
│  _id (ObjectId) │◄─────┐
│  name           │      │
│  email          │      │
│  password       │      │
│  role           │      │
└─────────────────┘      │
                         │
                         │ References
                         │
                         │
┌─────────────────┐      │
│   Complaint     │      │
│                 │      │
│  _id (ObjectId) │      │
│  complaintId    │      │
│  user ──────────┼──────┘
│  category       │
│  description    │
│  status         │
│  priority       │
│  timeline[]     │
│  rating         │
└─────────────────┘
```

---

## 🔌 API Layer Architecture

```
┌────────────────────────────────────────┐
│           API Endpoints                 │
├────────────────────────────────────────┤
│                                         │
│  /api/auth                              │
│  ├── POST /register                     │
│  ├── POST /login                        │
│  ├── GET  /profile      [Protected]    │
│  └── PUT  /profile      [Protected]    │
│                                         │
│  /api/complaints                        │
│  ├── POST /             [Protected]    │
│  ├── GET  /my-complaints [Protected]   │
│  ├── GET  /track/:id    [Public]       │
│  ├── GET  /:id          [Protected]    │
│  └── PUT  /:id/rating   [Protected]    │
│                                         │
│  /api/admin                             │
│  ├── GET  /complaints   [Admin]        │
│  ├── PUT  /complaints/:id/status [Admin]│
│  ├── PUT  /complaints/:id/priority [Admin]│
│  ├── DELETE /complaints/:id [Admin]    │
│  └── GET  /dashboard/stats [Admin]     │
│                                         │
└────────────────────────────────────────┘
```

---

## 🛡️ Security Layers

```
┌─────────────────────────────────────────┐
│         Security Measures               │
├─────────────────────────────────────────┤
│                                          │
│  Layer 1: Input Validation              │
│  ├── Frontend form validation           │
│  └── Backend schema validation          │
│                                          │
│  Layer 2: Authentication                │
│  ├── Password hashing (bcrypt)          │
│  ├── JWT token generation               │
│  └── Token verification                 │
│                                          │
│  Layer 3: Authorization                 │
│  ├── Protected routes                   │
│  ├── Role-based access (User/Admin)     │
│  └── Resource ownership check           │
│                                          │
│  Layer 4: Data Protection               │
│  ├── Environment variables              │
│  ├── CORS configuration                 │
│  └── HTTPS (production)                 │
│                                          │
└─────────────────────────────────────────┘
```

---

## 📊 Data Flow Diagram

### Create Complaint
```
User Input
    │
    ▼
Frontend Validation
    │
    ▼
AI Category Suggestion
    │
    ▼
Priority Detection
    │
    ▼
API Request (POST)
    │
    ▼
JWT Verification
    │
    ▼
Data Validation
    │
    ▼
Generate Complaint ID
    │
    ▼
Create Timeline
    │
    ▼
Save to MongoDB
    │
    ▼
Return Response
    │
    ▼
Update UI
    │
    ▼
Show Success Modal
```

---

## 🔄 State Management

```
┌─────────────────────────────────────┐
│        AuthContext (Global)         │
├─────────────────────────────────────┤
│  State:                              │
│  ├── user (object)                   │
│  ├── loading (boolean)               │
│  └── isAuthenticated (boolean)       │
│                                      │
│  Functions:                          │
│  ├── login(email, password)          │
│  ├── register(data)                  │
│  └── logout()                        │
└─────────────────────────────────────┘
         │
         │ Provides to all components
         ▼
┌─────────────────────────────────────┐
│      Component Local State          │
├─────────────────────────────────────┤
│  - Form data                         │
│  - Loading states                    │
│  - Error messages                    │
│  - Modal visibility                  │
│  - Filters                           │
└─────────────────────────────────────┘
```

---

## 🎨 UI Component Structure

```
┌──────────────────────────────────────┐
│           Reusable Components        │
├──────────────────────────────────────┤
│                                       │
│  FormInput                            │
│  ├── Label                            │
│  ├── Input field                      │
│  └── Error message                    │
│                                       │
│  StatCard                             │
│  ├── Icon                             │
│  ├── Value                            │
│  ├── Label                            │
│  └── Trend indicator                  │
│                                       │
│  Modal                                │
│  ├── Overlay                          │
│  ├── Content                          │
│  ├── Header                           │
│  └── Close button                     │
│                                       │
│  StatusTimeline                       │
│  ├── Timeline items                   │
│  ├── Status indicators                │
│  └── Dates                            │
│                                       │
│  PriorityBadge                        │
│  └── Colored badge                    │
│                                       │
│  RatingStars                          │
│  └── Interactive stars                │
│                                       │
└──────────────────────────────────────┘
```

---

## 🚀 Deployment Architecture

```
┌─────────────────────────────────────────┐
│            Production Setup             │
├─────────────────────────────────────────┤
│                                          │
│  Frontend (Vercel/Netlify)              │
│  ├── React build                        │
│  ├── Static files                       │
│  └── CDN distribution                   │
│                                          │
│  Backend (Heroku/Railway/Render)        │
│  ├── Node.js server                     │
│  ├── Express API                        │
│  └── Environment variables              │
│                                          │
│  Database (MongoDB Atlas)               │
│  ├── Cloud-hosted                       │
│  ├── Automatic backups                  │
│  └── Global distribution                │
│                                          │
└─────────────────────────────────────────┘
```

---

## 📈 Scalability Considerations

### Current Architecture
- Monolithic backend
- Single database instance
- Session-based auth (JWT)

### Future Enhancements
- Microservices architecture
- Database sharding
- Redis caching
- Load balancing
- CDN for static assets
- Message queues
- Real-time updates (WebSockets)

---

## 🔧 Technology Stack Details

```
Frontend Stack
├── React 18.2.0
├── React Router DOM 6.20.0
├── Axios 1.6.2
├── CSS3 (Custom Properties)
└── Context API

Backend Stack
├── Node.js (v16+)
├── Express.js 4.18.2
├── Mongoose 8.0.3
├── JWT (jsonwebtoken 9.0.2)
├── bcryptjs 2.4.3
└── CORS 2.8.5

Database
└── MongoDB Atlas
    ├── Free tier (M0)
    ├── 512MB storage
    └── Shared cluster
```

---

**This architecture provides a solid foundation for a scalable, secure, and maintainable application!**

*Last Updated: 2024*
