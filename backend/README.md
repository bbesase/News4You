# News4You Backend

Backend API for News4You with user authentication and saved news query management.

## Features

- **User Authentication**: Register, login, and user profile management with JWT tokens
- **Saved News Queries**: Save and manage news search queries instead of individual articles
- **Fresh Results**: Execute saved queries anytime to get the latest articles matching your search
- **MongoDB Storage**: Persist user data and saved queries securely

## Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in the backend directory:
```
MONGODB_URI=mongodb://localhost:27017/news4you
JWT_SECRET=your_secret_key_here
PORT=5000
NEWS_API_KEY=your_news_api_key
FRONTEND_URL=http://localhost:5173
```

Use MongoDB Atlas for cloud database:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/news4you
```

### 3. Start the Server
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication (`/api/auth`)

**Register**
```
POST /api/auth/register
Body: { username, email, password, passwordConfirm }
Returns: { token, user }
```

**Login**
```
POST /api/auth/login
Body: { email, password }
Returns: { token, user }
```

**Get Current User**
```
GET /api/auth/me
Headers: Authorization: Bearer <token>
Returns: { user }
```

### Saved Queries (`/api/queries`)

**Get All Saved Queries**
```
GET /api/queries
Headers: Authorization: Bearer <token>
Returns: { queries }
```

**Create New Saved Query**
```
POST /api/queries
Headers: Authorization: Bearer <token>
Body: { 
  queryName: "Tech News",
  searchTerm: "technology",
  country: "us",
  sortBy: "publishedAt",
  pageSize: 20
}
Returns: { query }
```

**Execute Saved Query (Get Fresh Articles)**
```
GET /api/queries/:id/execute
Headers: Authorization: Bearer <token>
Returns: { query, articles }
```

**Update Saved Query**
```
PUT /api/queries/:id
Headers: Authorization: Bearer <token>
Body: { queryName, searchTerm, country, sortBy, pageSize }
Returns: { query }
```

**Delete Saved Query**
```
DELETE /api/queries/:id
Headers: Authorization: Bearer <token>
Returns: { message }
```

## Query Types

### Top Headlines Query
- No `searchTerm` (empty string)
- Uses `country` parameter
- Examples: Queries for "US Top Headlines", "UK Top Headlines"

### Search Query
- Has `searchTerm` (what to search for)
- Uses `sortBy` parameter (publishedAt, relevancy, popularity)
- Examples: Queries for "Technology", "Climate Change"

## Database Schema

### User
- username (unique)
- email (unique)
- password (hashed)
- createdAt

### SavedQuery
- userId (reference to User)
- queryName
- searchTerm (optional)
- country (default: 'us')
- sortBy (publishedAt, relevancy, popularity)
- pageSize
- createdAt
- updatedAt
