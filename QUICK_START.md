# Quick Start Guide

## 1. Setup Environment Files

### Frontend (.env.local in root)
```
VITE_NEWS_API_KEY=your_news_api_key
VITE_API_URL=http://localhost:5000/api
```

### Backend (backend/.env)
```
MONGODB_URI=mongodb://localhost:27017/news4you
JWT_SECRET=create_a_random_secret_key_here
PORT=5000
FRONTEND_URL=http://localhost:5173
```

## 2. Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
```

## 3. Start MongoDB

```bash
# Make sure MongoDB is running
mongod
```

Or use MongoDB Atlas cloud instead.

## 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## 5. Test It Out

1. Open `http://localhost:5173`
2. You'll be redirected to login
3. Click "Sign up" to create an account
4. Enter username, email, password (8+ chars, 1+ special char like !@#$), confirm password
5. After sign up/in, you'll see the news feed!

## Password Requirements
- ✓ At least 8 characters
- ✓ At least one special character (!@#$%^&*()_+-=[]{}';:"\\|,.<>/?

## Features
- ✓ Sign up with username/email/password
- ✓ Sign in with email/password
- ✓ Protected home page
- ✓ News feed display
- ✓ Sign out functionality

## Troubleshooting

**Can't sign up?**
- MongoDB must be running
- Check password meets requirements
- Email might already be in use

**CORS errors?**
- Make sure backend is running on port 5000
- Frontend should be on port 5173
- Check FRONTEND_URL in backend/.env

## File Structure

```
News4You/
├── src/
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   └── Home.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── components/
│   │   └── ProtectedRoute.jsx
│   ├── App.jsx (routing setup)
│   └── ...
├── backend/
│   ├── routes/
│   │   └── auth.js (login, signup endpoints)
│   ├── models/
│   │   └── User.js
│   └── server.js
└── ...
```

## What's Implemented

### Authentication
- ✓ Username/password registration
- ✓ Email/password login
- ✓ JWT token management
- ✓ Protected routes

### Frontend
- ✓ Login page
- ✓ Sign up form with password validation
- ✓ Home page (news feed)
- ✓ User profile display
- ✓ Logout functionality
- ✓ Auto-redirect based on auth state

### Backend
- ✓ User registration with validation
- ✓ Login with credentials
- ✓ JWT token generation
- ✓ Route protection middleware

## That's It!

Your authentication system is now ready. Users can sign up, sign in, and enjoy the news feed! 🎉

