# Project Structure & Quick Start

## Complete Project Structure

```
ecommerce/
├── backend/
│   ├── src/
│   │   ├── app.js                          # Main Express app
│   │   ├── config/
│   │   │   └── db.js                       # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── auth.controller.js          # Auth logic
│   │   │   └── product.controller.js       # Product CRUD logic
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js          # JWT verification
│   │   │   ├── error.middleware.js         # Error handling
│   │   │   ├── rateLimiter.js              # Rate limiting
│   │   │   └── validate.middleware.js      # Input validation
│   │   ├── models/
│   │   │   ├── User.js                     # User schema
│   │   │   └── Product.js                  # Product schema
│   │   ├── routes/
│   │   │   ├── auth.routes.js              # Auth endpoints
│   │   │   └── product.routes.js           # Product endpoints
│   │   ├── utils/
│   │   │   ├── apiResponse.js              # Response formatting
│   │   │   └── generateToken.js            # JWT generation
│   │   └── validations/
│   │       ├── auth.validation.js          # Auth schemas
│   │       └── product.validation.js       # Product schemas
│   ├── tests/
│   │   ├── auth.test.js                    # Auth tests
│   │   └── product.test.js                 # Product tests
│   ├── .env                                # Environment variables
│   ├── .env.example                        # Example env file
│   ├── .gitignore
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js                    # Axios config + interceptors
│   │   │   ├── authApi.js                  # Auth API calls
│   │   │   └── productApi.js               # Product API calls
│   │   ├── components/
│   │   │   ├── Navbar.jsx                  # Navigation bar
│   │   │   ├── ProductCard.jsx             # Product card
│   │   │   ├── ProductModal.jsx            # Add/Edit modal
│   │   │   ├── ProductDetailsModal.jsx     # View details modal
│   │   │   └── SearchFilter.jsx            # Search & filter
│   │   ├── context/
│   │   │   └── AuthContext.jsx             # Global auth state
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── routes/
│   │   │   └── ProtectedRoute.jsx          # Route guard
│   │   ├── tests/
│   │   │   ├── setup.js                    # Test setup
│   │   │   ├── AuthContext.test.jsx
│   │   │   ├── Login.test.jsx
│   │   │   └── ProtectedRoute.test.jsx
│   │   ├── App.jsx                         # Main app component
│   │   ├── App.css
│   │   ├── main.jsx                        # Entry point
│   │   ├── index.css
│   │   └── assets/
│   ├── public/
│   ├── .env.local                          # Local env variables
│   ├── .env.example
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── vite.config.js
│   ├── vitest.config.js                    # Test config
│   ├── package.json
│   └── index.html
│
├── .github/
│   └── workflows/
│       └── ci-cd.yml                       # GitHub Actions workflow
│
├── .gitignore
├── SETUP.md                                # Setup guide
├── API.md                                  # API documentation
├── IMPLEMENTATION_NOTES.md                 # Best practices
└── README.md                               # Project overview

```

## Quick Start Guide

### 1. Initial Setup

```bash
# Clone repository
git clone <repo-url>
cd ecommerce

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
cd ..
```

### 2. Environment Configuration

**Backend (.env):**
```bash
cd backend
cp .env.example .env

# Edit .env with your values:
# PORT=5000
# MONGO_URI=mongodb://localhost:27017/ecommerce
# JWT_SECRET=generate_strong_secret_here
```

**Frontend (.env.local):**
```bash
cd frontend
cp .env.example .env.local

# VITE_API_URL=http://localhost:5000/api
```

### 3. Start Services

**Terminal 1 - MongoDB (if local):**
```bash
mongod
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
# Server running on http://localhost:5000
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
# App running on http://localhost:5173
```

### 4. Access the Application

- **Frontend:** http://localhost:5173
- **API:** http://localhost:5000/api
- **MongoDB:** mongodb://localhost:27017/ecommerce

## Key Features Implemented

### ✅ Authentication
- [x] User registration with validation
- [x] User login with JWT
- [x] Password hashing with bcryptjs
- [x] Token-based authorization
- [x] Auto-logout on token expiration

### ✅ Product Management
- [x] Create products (authenticated users)
- [x] Read all products (public)
- [x] Search products by name
- [x] Pagination support
- [x] Update products (authenticated)
- [x] Delete products (authenticated)

### ✅ Frontend Integration
- [x] Axios API layer with interceptors
- [x] Global auth context
- [x] Protected route wrapper
- [x] Conditional UI rendering
- [x] Form validation
- [x] Error handling & display
- [x] Loading states

### ✅ Testing
- [x] Backend: Jest + Supertest
- [x] Frontend: Vitest + React Testing Library
- [x] Auth tests
- [x] Product CRUD tests
- [x] Component tests
- [x] Mock API calls

### ✅ DevOps
- [x] GitHub Actions CI/CD
- [x] Automated testing
- [x] Code coverage reporting
- [x] Environment configuration
- [x] Error tracking setup

## Development Workflows

### Adding a New Feature

1. **Create backend endpoint:**
   ```javascript
   // routes/feature.routes.js
   router.post('/feature', protect, validate(schema), controller)
   
   // controllers/feature.controller.js
   exports.createFeature = async (req, res) => { ... }
   ```

2. **Create API service:**
   ```javascript
   // api/featureApi.js
   export const createFeature = (data) => 
     axiosInstance.post('/feature', data)
   ```

3. **Create component:**
   ```jsx
   // components/FeatureComponent.jsx
   import featureApi from '../api/featureApi'
   ```

4. **Add tests:**
   ```javascript
   // tests/feature.test.js
   describe('Feature API', () => { ... })
   ```

### Running Tests

```bash
# Backend
cd backend
npm test                  # Run all
npm run test:watch       # Watch mode
npm run test:coverage    # With coverage

# Frontend
cd frontend
npm test                 # Run all
npm test -- --watch     # Watch mode
npm run test:ui         # UI dashboard
npm run test:coverage   # With coverage
```

### Building for Production

```bash
# Backend
cd backend
npm run build  # If using TypeScript
npm start      # Run production server

# Frontend
cd frontend
npm run build
# Deploy /dist folder to CDN/Vercel/Netlify
```

## Common Commands

| Command | Location | Purpose |
|---------|----------|---------|
| `npm run dev` | backend | Start dev server |
| `npm test` | backend/frontend | Run tests |
| `npm run build` | frontend | Build for production |
| `npm run lint` | frontend | Lint code |
| `npm start` | backend | Start production server |

## Database Schemas

### User
```javascript
{
  email: String (unique, required),
  password: String (hashed, required),
  createdAt: Date,
  updatedAt: Date
}
```

### Product
```javascript
{
  name: String (required),
  description: String,
  price: Number (required, > 0),
  category: String,
  stock: Number (>= 0),
  createdBy: ObjectId (User),
  createdAt: Date,
  updatedAt: Date
}
```

## API Response Format

All responses follow this structure:

```json
{
  "success": boolean,
  "message": "Description",
  "data": {} or [],
  "errors": [] (only on errors)
}
```

## Troubleshooting

### Port Already in Use
```bash
# Kill process on port
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Failed
```bash
# Check if running
ps aux | grep mongod

# Start MongoDB
mongod --dbpath /data/db
```

### CORS Error
```bash
# Check backend CORS config
# Verify frontend URL is allowed
# Use correct Authorization header
```

### Token Expired
```
401 Invalid token / Token expired
↓
Check if token exists in localStorage
↓
Login again to get new token
```

### Tests Failing
```bash
# Clear cache
npm test -- --clearCache

# Install dependencies
npm install

# Check file paths in imports
```

## Performance Tips

### Frontend
- Use React.lazy() for code splitting
- Implement pagination (avoid loading all items)
- Debounce search input
- Memoize expensive computations

### Backend
- Add database indexes on frequently queried fields
- Use pagination for list endpoints
- Implement caching for GET requests
- Use connection pooling

## Security Checklist

- [ ] JWT_SECRET is strong (32+ chars)
- [ ] Using HTTPS in production
- [ ] CORS configured correctly
- [ ] Rate limiting enabled
- [ ] Input validation on backend
- [ ] No console.logs in production
- [ ] Error messages don't leak sensitive info
- [ ] Dependencies updated (npm audit)

## Next Steps

1. **Deploy to production**
   - Set up CI/CD pipeline
   - Configure environment variables
   - Deploy backend (Heroku, Railway, AWS)
   - Deploy frontend (Vercel, Netlify)

2. **Add features**
   - User profiles
   - Product categories
   - User reviews
   - Order management
   - Payment integration

3. **Monitor & maintain**
   - Set up error tracking (Sentry)
   - Monitor performance
   - Set up logging
   - Regular dependency updates

## Support

For issues, questions, or contributions:
- Check SETUP.md for detailed setup
- Check API.md for API documentation
- Check IMPLEMENTATION_NOTES.md for best practices
- Review test files for usage examples

## License

MIT

