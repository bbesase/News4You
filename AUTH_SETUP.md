# Authentication Setup Guide

This guide explains how to set up the sign in/sign up workflow with username and password authentication.

## Frontend Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```
VITE_NEWS_API_KEY=your_news_api_key
VITE_API_URL=http://localhost:5000/api
```

## Backend Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```
MONGODB_URI=mongodb://localhost:27017/news4you
JWT_SECRET=your_super_secret_jwt_key
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### 3. Start MongoDB

Make sure MongoDB is running on your system:

```bash
mongod
```

Or use MongoDB Atlas for cloud hosting.

## Running the Application

### Start Backend

```bash
cd backend
npm run dev
```

The API will be available at `http://localhost:5000`

### Start Frontend (in a new terminal)

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Features

### Sign Up Form
- **Username**: Required, minimum 3 characters
- **Email**: Required, must be a valid email
- **Password**: 
  - Minimum 8 characters
  - Must contain at least one special character (!@#$%^&*)
- **Password Confirmation**: Must match the password

### Sign In
- Sign in with email and password

### After Authentication
- User is redirected to the home page
- User information is displayed in the header
- Click "Sign Out" to logout and return to login page

## Password Validation

The system enforces the following password requirements:
- **Minimum 8 characters**
- **At least one special character**: !@#$%^&*()_+-=[]{}';:"\\|,.<>/?

The frontend provides real-time feedback as the user types, showing which requirements are met.

## Database Schema

### User Model
```javascript
{
  username: String (unique, min 3 chars),
  email: String (unique, valid email),
  password: String (hashed),
  createdAt: Date
}
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register with username/email/password
- `POST /api/auth/login` - Login with email/password
- `GET /api/auth/me` - Get current user (requires Bearer token)

## Troubleshooting

### Authentication Issues
- Check that JWT_SECRET is set in backend `.env`
- Make sure MongoDB is running and connected
- Check browser console for detailed error messages

### CORS Errors
- Make sure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Check that the backend server is running

