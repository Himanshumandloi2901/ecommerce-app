# Production-Ready Full-Stack Setup Guide

This guide covers the complete setup for a production-ready e-commerce product management application with authentication, CRUD operations, and comprehensive testing.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Prerequisites](#prerequisites)
3. [Environment Setup](#environment-setup)
4. [Backend Setup](#backend-setup)
5. [Frontend Setup](#frontend-setup)
6. [Testing](#testing)
7. [API Documentation](#api-documentation)
8. [Authentication Flow](#authentication-flow)
9. [Deployment](#deployment)
10. [Troubleshooting](#troubleshooting)

## Project Overview

### Tech Stack

**Backend:**
- Node.js + Express
- MongoDB with Mongoose
- JWT for authentication
- Zod for validation
- Jest + Supertest for testing

**Frontend:**
- React 19 with Vite
- React Router for navigation
- Axios for API calls
- React Testing Library + Vitest for testing
- Tailwind CSS for styling

### Features

- User authentication (Login/Signup)
- JWT-based authorization
- Product CRUD operations
- Search and filter functionality
- Protected routes
- Comprehensive error handling
- Full test coverage

## Prerequisites

- Node.js (v18+)
- npm or yarn
- MongoDB (local or Atlas)
- Git

## Environment Setup

### Backend Environment Variables

Create `.env` file in `/backend`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_very_secure_jwt_secret_key_change_this
NODE_ENV=development
MONGO_TEST_URI=mongodb://localhost:27017/ecommerce_test
```

**Important:**
- Change `JWT_SECRET` to a strong random string in production
- Use MongoDB Atlas for cloud database
- For production, use separate database for testing

### Frontend Environment Variables

Create `.env.local` file in `/frontend`:

```env
VITE_API_URL=http://localhost:5000/api
```

For production, update to your deployed backend URL:

```env
VITE_API_URL=https://api.yourdomain.com/api
```

## Backend Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Start MongoDB

**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Atlas:**
- Create account at https://www.mongodb.com/cloud/atlas
- Copy connection string and set `MONGO_URI` in `.env`

### 3. Start Development Server

```bash
npm run dev
```

Server runs on `http://localhost:5000`

### 4. API Endpoints

#### Authentication

- **POST** `/api/auth/register`
  - Body: `{ email, password }`
  - Response: `{ token }`

- **POST** `/api/auth/login`
  - Body: `{ email, password }`
  - Response: `{ token }`

#### Products (Public - GET only, Protected - POST/PUT/DELETE)

- **GET** `/api/products` - Fetch all products (with search & pagination)
- **GET** `/api/products/:id` - Fetch single product
- **POST** `/api/products` - Create product (protected)
- **PUT** `/api/products/:id` - Update product (protected)
- **DELETE** `/api/products/:id` - Delete product (protected)

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Application runs on `http://localhost:5173`

### 3. Build for Production

```bash
npm run build
```

Optimized build in `/dist` directory

## Testing

### Backend Testing

#### Install Test Dependencies

```bash
cd backend
npm install --save-dev jest supertest
```

#### Run Tests

```bash
# Run all tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

#### Test Files

- `tests/auth.test.js` - Authentication endpoints
- `tests/product.test.js` - Product CRUD endpoints

### Frontend Testing

#### Install Test Dependencies

```bash
cd frontend
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom
```

#### Run Tests

```bash
# Run all tests
npm test

# Watch mode
npm test -- --watch

# UI Dashboard
npm run test:ui

# Coverage report
npm run test:coverage
```

#### Test Files

- `src/tests/AuthContext.test.jsx` - Auth context functionality
- `src/tests/Login.test.jsx` - Login page behavior
- `src/tests/ProtectedRoute.test.jsx` - Protected route logic

## Authentication Flow

### 1. User Registration

```
User → Frontend (Signup Form)
     → Backend (POST /api/auth/register)
     → MongoDB (Create User)
     → JWT Token Generated
     ← Frontend (Store Token in localStorage)
     ← Redirect to Dashboard
```

### 2. User Login

```
User → Frontend (Login Form)
     → Backend (POST /api/auth/login)
     → MongoDB (Find User, Verify Password)
     → JWT Token Generated
     ← Frontend (Store Token in localStorage)
     ← Redirect to Dashboard
```

### 3. Protected Actions

```
User Action (Add/Edit/Delete Product)
     → Frontend adds "Authorization: Bearer <token>" header
     → Backend (Verify Token in Middleware)
     ↓ Valid → Execute Action
     ↓ Invalid → Return 401 Unauthorized
```

### 4. Token Expiration

```
Token Expires
     → Axios Interceptor detects 401
     → Clear localStorage
     → Redirect to Login
```

## Common API Errors

| Status | Meaning | Solution |
|--------|---------|----------|
| 400 | Bad Request | Check validation errors in response |
| 401 | Unauthorized | Add valid JWT token in Authorization header |
| 404 | Not Found | Verify resource ID is correct |
| 500 | Server Error | Check backend logs |

## Frontend Architecture

### Folder Structure

```
frontend/src/
├── api/
│   ├── axios.js           # Axios instance with interceptors
│   ├── authApi.js         # Auth API calls
│   └── productApi.js      # Product API calls
├── context/
│   └── AuthContext.jsx    # Global auth state management
├── routes/
│   └── ProtectedRoute.jsx # Protected route wrapper
├── pages/
│   ├── Login.jsx
│   ├── Signup.jsx
│   └── Dashboard.jsx
├── components/
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   ├── ProductModal.jsx
│   ├── SearchFilter.jsx
│   └── ProductDetailsModal.jsx
├── tests/
│   ├── setup.js
│   ├── AuthContext.test.jsx
│   ├── Login.test.jsx
│   └── ProtectedRoute.test.jsx
└── App.jsx
```

### Key Components

#### AuthContext
- Manages global authentication state
- Provides login, logout, register methods
- Persists token in localStorage
- Handles token expiration

#### ProtectedRoute
- Wraps routes that require authentication
- Redirects to login if not authenticated
- Shows loading state while checking auth

#### API Interceptors
- Auto-attach JWT token to requests
- Handle 401 errors and logout
- Centralized error handling

## Deployment

### Backend Deployment (Heroku/Railway/Vercel)

1. Add `Procfile`:
```
web: node src/app.js
```

2. Set environment variables on platform

3. Deploy:
```bash
git push heroku main
```

### Frontend Deployment (Vercel/Netlify)

1. Update `VITE_API_URL` to production backend URL

2. Build:
```bash
npm run build
```

3. Deploy:
```bash
# Vercel
vercel

# Netlify
netlify deploy
```

## Security Best Practices

### JWT Secret Management
- Use strong random string (minimum 32 characters)
- Rotate in production regularly
- Never commit to version control

### CORS Configuration
```javascript
// backend/src/app.js
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}))
```

### Rate Limiting
Already configured in backend to prevent brute force attacks

### Password Hashing
- Using bcryptjs with salt rounds: 10
- Never store plain text passwords

### HTTPS
- Use HTTPS in production (not HTTP)
- Set secure cookie flags

## Troubleshooting

### MongoDB Connection Error

```
MongoServerSelectionError: connect ECONNREFUSED
```

**Solution:**
- Ensure MongoDB is running
- Check MONGO_URI in .env
- Verify connection string format

### CORS Error

```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
- Check CORS configuration in backend
- Verify frontend URL matches allowed origins
- Ensure credentials flag is set if needed

### Token Expired

```
Invalid token / Token expired
```

**Solution:**
- Token interceptor should handle logout
- Check JWT_SECRET matches between frontend/backend
- Verify token format in Authorization header

### Port Already in Use

```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:**
```bash
# Kill process using port
lsof -i :5000
kill -9 <PID>

# Or change PORT in .env
```

### Tests Failing

```
Cannot find module
```

**Solution:**
- Run `npm install`
- Check test file imports match actual file paths
- Clear test cache: `npm test -- --clearCache`

## Performance Optimization

### Frontend
- Code splitting with React.lazy()
- Image optimization
- Debounce search input
- Memoize components with React.memo()

### Backend
- Database indexing on frequently queried fields
- Implement caching (Redis for sessions)
- Use connection pooling
- Optimize queries with select()

## Next Steps

1. **Add Features:**
   - Product categories
   - User profiles
   - Product reviews
   - Order management
   - Payment integration

2. **Monitoring:**
   - Add error logging (Sentry)
   - Performance monitoring (New Relic)
   - Analytics (Google Analytics)

3. **CI/CD:**
   - GitHub Actions workflow (included)
   - Automated testing on push
   - Automatic deployment

## Support & Documentation

- Express.js: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- React: https://react.dev
- Axios: https://axios-http.com
- Testing Library: https://testing-library.com
- Vitest: https://vitest.dev
- Jest: https://jestjs.io

