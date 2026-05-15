# API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <jwt_token>
```

Tokens are obtained from login/register endpoints and are valid for 7 days.

## Response Format

All responses follow this format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

## Error Responses

```json
{
  "success": false,
  "message": "Error description",
  "errors": []
}
```

---

## Authentication Endpoints

### Register User

**Endpoint:** `POST /auth/register`

**Description:** Create a new user account

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Validation:**
- Email must be valid email format
- Password must be at least 6 characters

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**

| Status | Error | Cause |
|--------|-------|-------|
| 400 | User already exists | Email already registered |
| 400 | Validation failed | Invalid email or password |
| 500 | Internal Server Error | Server issue |

---

### Login User

**Endpoint:** `POST /auth/login`

**Description:** Authenticate user and get JWT token

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Responses:**

| Status | Error | Cause |
|--------|-------|-------|
| 401 | Invalid credentials | Wrong email or password |
| 400 | Validation failed | Invalid email format |
| 500 | Internal Server Error | Server issue |

---

## Product Endpoints

### Get All Products

**Endpoint:** `GET /products`

**Description:** Retrieve all products with optional search, filter, and pagination (Public endpoint)

**Query Parameters:**
- `page` (number, optional): Page number (default: 1)
- `limit` (number, optional): Items per page (default: 10)
- `search` (string, optional): Search by product name

**Example Request:**
```
GET /products?page=1&limit=10&search=iPhone
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Products fetched successfully",
  "data": {
    "products": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "name": "iPhone 15",
        "description": "Latest Apple smartphone",
        "price": 120000,
        "category": "electronics",
        "stock": 10,
        "createdBy": "507f1f77bcf86cd799439010",
        "createdAt": "2024-05-14T10:30:00Z",
        "updatedAt": "2024-05-14T10:30:00Z"
      }
    ],
    "total": 1,
    "page": 1,
    "pages": 1
  }
}
```

**Error Responses:**

| Status | Error | Cause |
|--------|-------|-------|
| 400 | Validation failed | Invalid query parameters |

---

### Get Single Product

**Endpoint:** `GET /products/:id`

**Description:** Retrieve a specific product by ID (Public endpoint)

**Parameters:**
- `id` (string, required): Product MongoDB ID

**Example Request:**
```
GET /products/507f1f77bcf86cd799439011
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product fetched successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "iPhone 15",
    "description": "Latest Apple smartphone",
    "price": 120000,
    "category": "electronics",
    "stock": 10,
    "createdBy": "507f1f77bcf86cd799439010",
    "createdAt": "2024-05-14T10:30:00Z",
    "updatedAt": "2024-05-14T10:30:00Z"
  }
}
```

**Error Responses:**

| Status | Error | Cause |
|--------|-------|-------|
| 400 | Invalid product ID | Malformed MongoDB ID |
| 404 | Product not found | ID doesn't exist |

---

### Create Product

**Endpoint:** `POST /products`

**Description:** Create a new product (Protected - requires authentication)

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "iPhone 15",
  "description": "Latest Apple smartphone",
  "price": 120000,
  "category": "electronics",
  "stock": 10
}
```

**Validation:**
- `name` (string, required): 2-100 characters
- `price` (number, required): Must be > 0
- `description` (string, optional): Max 1000 characters
- `category` (string, optional): Max 50 characters
- `stock` (number, required): Must be >= 0

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "iPhone 15",
    "description": "Latest Apple smartphone",
    "price": 120000,
    "category": "electronics",
    "stock": 10,
    "createdBy": "507f1f77bcf86cd799439010",
    "createdAt": "2024-05-14T10:30:00Z",
    "updatedAt": "2024-05-14T10:30:00Z"
  }
}
```

**Error Responses:**

| Status | Error | Cause |
|--------|-------|-------|
| 400 | Validation failed | Missing required fields |
| 401 | Unauthorized | No/invalid token |
| 500 | Internal Server Error | Server issue |

---

### Update Product

**Endpoint:** `PUT /products/:id`

**Description:** Update a product (Protected - requires authentication)

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Parameters:**
- `id` (string, required): Product MongoDB ID

**Request Body (all fields optional):**
```json
{
  "name": "iPhone 15 Pro",
  "description": "Updated description",
  "price": 150000,
  "category": "electronics",
  "stock": 5
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "iPhone 15 Pro",
    "description": "Updated description",
    "price": 150000,
    "category": "electronics",
    "stock": 5,
    "createdBy": "507f1f77bcf86cd799439010",
    "createdAt": "2024-05-14T10:30:00Z",
    "updatedAt": "2024-05-14T11:00:00Z"
  }
}
```

**Error Responses:**

| Status | Error | Cause |
|--------|-------|-------|
| 400 | Validation failed | Invalid field values |
| 400 | Invalid product ID | Malformed MongoDB ID |
| 401 | Unauthorized | No/invalid token |
| 404 | Product not found | ID doesn't exist |

---

### Delete Product

**Endpoint:** `DELETE /products/:id`

**Description:** Delete a product (Protected - requires authentication)

**Headers:**
```
Authorization: Bearer <token>
```

**Parameters:**
- `id` (string, required): Product MongoDB ID

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Product deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "iPhone 15",
    "description": "Latest Apple smartphone",
    "price": 120000,
    "category": "electronics",
    "stock": 10,
    "createdBy": "507f1f77bcf86cd799439010",
    "createdAt": "2024-05-14T10:30:00Z",
    "updatedAt": "2024-05-14T10:30:00Z"
  }
}
```

**Error Responses:**

| Status | Error | Cause |
|--------|-------|-------|
| 400 | Invalid product ID | Malformed MongoDB ID |
| 401 | Unauthorized | No/invalid token |
| 404 | Product not found | ID doesn't exist |

---

## Example Requests (cURL)

### Register

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepassword123"
  }'
```

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securepassword123"
  }'
```

### Create Product

```bash
curl -X POST http://localhost:5000/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "name": "iPhone 15",
    "description": "Latest Apple smartphone",
    "price": 120000,
    "category": "electronics",
    "stock": 10
  }'
```

### Get Products

```bash
curl -X GET "http://localhost:5000/api/products?page=1&limit=10&search=iPhone"
```

---

## Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - No/invalid token |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Internal issue |

---

## Rate Limiting

API implements rate limiting to prevent abuse:
- **Default:** 100 requests per 15 minutes per IP
- **Configured in:** `src/middleware/rateLimiter.js`

When rate limited, you'll receive:
```
HTTP 429 Too Many Requests
```

---

## Common Integration Examples

### JavaScript/Axios

```javascript
import axios from 'axios'

const API_URL = 'http://localhost:5000/api'

// Create instance with token
const api = axios.create({
  baseURL: API_URL,
  headers: {
    Authorization: `Bearer ${localStorage.getItem('token')}`
  }
})

// Get products
api.get('/products?search=iPhone')
  .then(res => console.log(res.data))
  .catch(err => console.error(err.response?.data))

// Create product
api.post('/products', {
  name: 'iPhone 15',
  price: 120000,
  category: 'electronics',
  stock: 10
})
```

### Python/Requests

```python
import requests
import json

API_URL = 'http://localhost:5000/api'
TOKEN = 'your_jwt_token'

headers = {
    'Authorization': f'Bearer {TOKEN}',
    'Content-Type': 'application/json'
}

# Get products
response = requests.get(
    f'{API_URL}/products?search=iPhone',
    headers=headers
)
print(response.json())

# Create product
data = {
    'name': 'iPhone 15',
    'price': 120000,
    'category': 'electronics',
    'stock': 10
}
response = requests.post(
    f'{API_URL}/products',
    headers=headers,
    json=data
)
print(response.json())
```

---

## Notes

1. All timestamps are in ISO 8601 format (UTC)
2. Product IDs are MongoDB ObjectIds (24-character hex strings)
3. Price values are stored as numbers (not strings)
4. Tokens expire after 7 days
5. Search is case-insensitive
6. Pagination is optional (defaults provided)
