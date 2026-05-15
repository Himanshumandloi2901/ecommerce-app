# Implementation Notes & Best Practices

## Overview of Changes Made

This document outlines all the integration and testing implementation for production-ready full-stack setup.

## Backend Changes

### 1. Fixed Middleware Naming
- **Issue:** Auth middleware file had space in name: ` auth.middleware.js`
- **Fix:** Renamed to `auth.middleware.js`
- **Updated:** Product routes import path

### 2. Added Error Middleware
- **File:** `src/middleware/error.middleware.js`
- **Features:**
  - Centralized error handling
  - Specific handling for MongoDB errors
  - JWT error handling
  - Consistent error responses

### 3. Updated App Configuration
- **Added:** Error middleware to app.js
- **Order:** Error middleware must be last
- **Priority:** Routes → Middleware → Error handler

### 4. Database Configuration
- **Connection:** MongoDB Atlas or local
- **Test Database:** Separate test database URL
- **Connection Pooling:** Handled by Mongoose

### 5. Added Testing Infrastructure
- **Jest Configuration:** in package.json
- **Test Database:** Uses MONGO_TEST_URI
- **Test Files:**
  - `tests/auth.test.js` - Auth endpoint tests
  - `tests/product.test.js` - Product CRUD tests

## Frontend Changes

### 1. API Layer Architecture
- **File:** `src/api/axios.js`
  - Axios instance with interceptors
  - Token auto-attachment to requests
  - 401 error handling (logout)

- **File:** `src/api/authApi.js`
  - Login/Register functions
  - Token management
  - Authentication state helpers

- **File:** `src/api/productApi.js`
  - CRUD operations for products
  - Pagination support
  - Search/filter parameters

### 2. Global State Management
- **File:** `src/context/AuthContext.jsx`
- **Features:**
  - useAuth() hook for components
  - Login/Logout/Register methods
  - Error state management
  - Persistence in localStorage
  - Auto-logout on 401

### 3. Route Protection
- **File:** `src/routes/ProtectedRoute.jsx`
- **Features:**
  - Wraps protected pages
  - Shows loading state
  - Redirects to login if not authenticated
  - Used with React Router

### 4. Component Updates

#### Navbar Component
- **Before:** Static buttons, always showed all controls
- **After:**
  - Conditional rendering based on auth state
  - Shows user email when logged in
  - Only shows Logout for authenticated users
  - Shows Login/Signup for guests

#### ProductCard Component
- **Before:** Always showed edit/delete buttons
- **After:**
  - Edit/Delete buttons only shown to logged-in users
  - Uses MongoDB `_id` instead of local `id`
  - Updated field names (name instead of title)

#### SearchFilter Component
- **Before:** Static search, always showed Add button
- **After:**
  - Functional search with onChange handlers
  - Add button only visible to authenticated users
  - Category filter support
  - Callbacks for parent component

#### Dashboard Component
- **Before:** Local state with mock data
- **After:**
  - Fetches products from API
  - Real CRUD operations
  - Search and filter functionality
  - Loading and error states
  - Confirmation dialogs for destructive actions

#### ProductModal Component
- **Before:** Used "title" field
- **After:**
  - Changed to "name" field
  - Proper number conversion for price/stock
  - Enhanced validation
  - Matches backend schema

#### Login & Signup Pages
- **Before:** No API integration, console.log
- **After:**
  - Full authentication flow
  - Error handling and display
  - Loading states
  - Validation
  - Success redirects

### 5. Updated App Entry Point
- **Wrapped with:** AuthProvider
- **Added:** ProtectedRoute wrapper for Dashboard
- **Loading State:** While checking authentication

### 6. Testing Infrastructure
- **Vitest Configuration:** vitest.config.js
- **Setup File:** src/tests/setup.js
- **Test Files:**
  - AuthContext.test.jsx
  - Login.test.jsx
  - ProtectedRoute.test.jsx

## Environment Configuration

### Backend (.env)
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secure_secret
NODE_ENV=development
MONGO_TEST_URI=mongodb://localhost:27017/ecommerce_test
```

### Frontend (.env.local)
```env
VITE_API_URL=http://localhost:5000/api
```

## Common Mistakes to Avoid

### 1. Authentication & Authorization

❌ **Wrong:**
```javascript
// Storing plaintext password
localStorage.setItem('password', password)

// Using token in URL
window.location = `/?token=${token}`

// No token refresh mechanism
// Token sits in localStorage forever
```

✅ **Right:**
```javascript
// Store only token
localStorage.setItem('token', token)

// Use Authorization header
axios.defaults.headers.common['Authorization'] = `Bearer ${token}`

// Implement token refresh
// Check expiration and refresh if needed
```

### 2. Protected Routes

❌ **Wrong:**
```javascript
// No protection, anyone can access
<Route path="/dashboard" element={<Dashboard />} />

// Check auth after render (too late)
function Dashboard() {
  if (!isAuthenticated) return <div>Loading...</div>
  return <Content />
}
```

✅ **Right:**
```javascript
// Wrap with ProtectedRoute before render
<Route
  path="/dashboard"
  element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
/>

// Check auth during route render
if (!isAuthenticated && !isLoading) {
  return <Navigate to="/login" replace />
}
```

### 3. API Calls

❌ **Wrong:**
```javascript
// No error handling
async function login(email, password) {
  const res = await api.post('/auth/login', { email, password })
  localStorage.setItem('token', res.data.token)
}

// No loading states
<button onClick={handleLogin}>Login</button>

// Mixed API calls
fetch('/api/products') // sometimes
axiosInstance.get('/products') // sometimes
```

✅ **Right:**
```javascript
// Full error handling
try {
  const res = await api.post('/auth/login', { email, password })
  if (res.data.token) {
    localStorage.setItem('token', res.data.token)
  }
} catch (err) {
  setError(err.response?.data?.message || 'Login failed')
}

// Consistent loading states
const [loading, setLoading] = useState(false)
<button disabled={loading} onClick={handleLogin}>
  {loading ? 'Loading...' : 'Login'}
</button>

// Single API layer
// Use axiosInstance everywhere
productApi.getProducts()
authApi.login()
```

### 4. State Management

❌ **Wrong:**
```javascript
// State in multiple places
const [user, setUser] = useState(null) // In Dashboard
const [user, setUser] = useState(null) // In Navbar
// They get out of sync!

// No persistence
const [isLoggedIn, setIsLoggedIn] = useState(false)
// Lost on page refresh
```

✅ **Right:**
```javascript
// Single source of truth
<AuthProvider>
  <App />
</AuthProvider>

// Use context hook
const { user, isAuthenticated } = useAuth()

// Persist to localStorage
localStorage.setItem('token', token)
localStorage.setItem('user', JSON.stringify(user))
```

### 5. Form Validation

❌ **Wrong:**
```javascript
// No validation
<form onSubmit={handleSubmit}>
  <input type="email" />
  <input type="password" />
  <button>Login</button>
</form>

// Client-side only
if (email && password) {
  api.post('/login', { email, password })
}
```

✅ **Right:**
```javascript
// Client-side validation
if (!email || !isValidEmail(email)) {
  setErrors({...errors, email: 'Invalid email'})
  return
}

// Server-side validation via Zod
// Server returns detailed validation errors

// Display all errors
{errors.email && <span className="error">{errors.email}</span>}
```

### 6. API Error Handling

❌ **Wrong:**
```javascript
// Catching everything the same way
try {
  await api.post('/login', data)
} catch (err) {
  console.log('Error')
}

// Ignoring error details
if (err) {
  alert('Error occurred')
}
```

✅ **Right:**
```javascript
// Specific error handling
try {
  await api.post('/login', data)
} catch (err) {
  const status = err.response?.status
  const message = err.response?.data?.message

  if (status === 401) {
    setError('Invalid credentials')
  } else if (status === 400) {
    setError('Validation failed')
  } else {
    setError(message || 'An error occurred')
  }
}

// Axios interceptor for global 401 handling
axiosInstance.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      logout()
      navigate('/login')
    }
    return Promise.reject(error)
  }
)
```

### 7. Testing

❌ **Wrong:**
```javascript
// No tests
// Hope nothing breaks

// Only test happy path
test('login works', () => {
  // Only test successful login
})

// Mock nothing
// Tests depend on real API
```

✅ **Right:**
```javascript
// Comprehensive tests
// Happy path + error cases
// Edge cases

// Mock external dependencies
vi.mock('../api/authApi')

// Test isolated components
// Don't test entire flow in one test

test('should display error on failed login', () => {
  authApi.login.mockRejectedValueOnce({
    response: { data: { message: 'Invalid credentials' } }
  })
  // Assert error is shown
})
```

### 8. Performance

❌ **Wrong:**
```javascript
// Search on every keystroke without debounce
<input onChange={(e) => handleSearch(e.target.value)} />

// Fetch all products without pagination
api.get('/products') // Gets all 10000 products

// Re-fetch on every render
useEffect(() => {
  fetchProducts()
}, []) // Missing dependency array

// Component re-renders unnecessarily
function Navbar() {
  const [time, setTime] = useState(new Date())
  setInterval(() => setTime(new Date()), 1000)
  return <div>{time}</div> // Triggers parent re-render too
}
```

✅ **Right:**
```javascript
// Debounce search
const debouncedSearch = useMemo(
  () => debounce(handleSearch, 500),
  []
)
<input onChange={(e) => debouncedSearch(e.target.value)} />

// Use pagination
api.get('/products?page=1&limit=10')

// Proper dependencies
useEffect(() => {
  fetchProducts()
}, [userId, search])

// Isolate state
function Clock() {
  const [time, setTime] = useState(new Date())
  // Only this component re-renders
}
```

### 9. Security

❌ **Wrong:**
```javascript
// Storing sensitive data in localStorage
localStorage.setItem('password', password)
localStorage.setItem('apiKey', apiKey)

// Token in URL
window.location = `/?token=${token}`

// No HTTPS in production
api.baseURL = 'http://api.example.com'

// Hardcoded secrets
const JWT_SECRET = 'my_secret_key'
```

✅ **Right:**
```javascript
// Store only token (JWT is self-contained)
localStorage.setItem('token', token)

// Token in Authorization header
headers: { Authorization: `Bearer ${token}` }

// HTTPS in production
api.baseURL = process.env.VITE_API_URL
// Set to https://api.example.com in production

// Secrets in environment variables
const JWT_SECRET = process.env.JWT_SECRET
// Never commit .env file
```

### 10. Debugging

❌ **Wrong:**
```javascript
// Unclear error messages
alert('Error')

// Logs everywhere
console.log('debug1', data)
console.log('debug2', result)
console.log('debug3', response)

// Can't trace errors
```

✅ **Right:**
```javascript
// Clear error messages
setError('Invalid email or password. Please try again.')

// Structured logging
console.error('[Auth Error]', {
  endpoint: '/auth/login',
  status: error.response?.status,
  message: error.response?.data?.message,
})

// Use browser DevTools
// Use React DevTools
// Use Redux DevTools (if using Redux)
```

## File Organization Best Practices

### API Layer
```
api/
├── axios.js          # Axios instance + interceptors
├── authApi.js        # Auth endpoints
├── productApi.js     # Product endpoints
└── errorHandler.js   # Centralized error handling
```

### Context & Providers
```
context/
├── AuthContext.jsx   # Auth state + methods
├── useAuth.js        # Auth hook
└── index.js          # Barrel export
```

### Routes
```
routes/
├── ProtectedRoute.jsx    # Route guard
├── index.js              # Route configuration
└── routeConfig.js        # Route paths constant
```

## Testing Best Practices

### Structure
```
tests/
├── setup.js                    # Global setup
├── mocks/
│   └── api.js                  # API mocks
├── AuthContext.test.jsx
├── Login.test.jsx
└── ProtectedRoute.test.jsx
```

### Naming Convention
```javascript
describe('Feature Name', () => {
  test('should do X when Y happens', () => {
    // Arrange
    // Act
    // Assert
  })
})
```

### Coverage Goals
- Overall: 80%+
- Critical paths: 100%
- Utils: 100%
- Components: 70%+

## Production Checklist

- [ ] Remove console.logs
- [ ] Set NODE_ENV=production
- [ ] Update API_URL to production backend
- [ ] Enable HTTPS
- [ ] Set secure JWT_SECRET (min 32 chars)
- [ ] Configure CORS properly
- [ ] Set up error tracking (Sentry)
- [ ] Enable rate limiting
- [ ] Set up logging
- [ ] Database backups configured
- [ ] Environment variables set in CI/CD
- [ ] Tests passing 100%
- [ ] No vulnerabilities in dependencies
- [ ] Performance metrics in place
- [ ] Security headers configured

## Resources

- [React Best Practices](https://react.dev/learn)
- [Express.js Security](https://expressjs.com/en/advanced/best-practice-security.html)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Axios Documentation](https://axios-http.com/docs/intro)
- [Testing Library](https://testing-library.com/docs/react-testing-library/intro/)

