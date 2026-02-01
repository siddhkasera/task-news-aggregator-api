# News Aggregator API

A RESTful API for user authentication, preference management, and news aggregation based on user preferences.

## Features

- User Authentication: Signup and login with JWT tokens
- Password Security: Bcrypt hashing for password storage
- Preference Management: Get and update user news preferences
- News Aggregation: Fetch personalized news articles from GNews API based on user preferences

## Project Structure

```
news-aggregator-api/
├── app.js                 # Express app configuration
├── controllers/           # Business logic
│   ├── authController.js
│   ├── preferencesController.js
│   └── newsController.js
├── models/                # Data models
│   └── User.js
├── routes/                # Route handlers and middleware
│   ├── userRoutes.js
│   ├── newsRoutes.js
│   └── authMiddleware.js
└── test/                  # Test files
    └── server.test.js
```

## Installation

1. Clone the repository

2. Install dependencies
   ```bash
   npm install
   ```

3. Configure News API Key (Optional)
   - Get a free API key from [GNews.io](https://gnews.io/)
   - Update `NEWS_API_KEY` in `controllers/newsController.js` or set environment variable
   - If no API key is provided, the app will use mock data

## API Endpoints

### Authentication

- POST `/users/signup` - Register a new user
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "preferences": ["movies", "comics"]
  }
  ```

- POST `/users/login` - Login and get JWT token
  ```json
  {
    "email": "john@example.com",
    "password": "password123"
  }
  ```
  Returns: `{ "token": "jwt_token_here" }`

### Preferences
- GET: `/users/preferences` - Get user preferences (requires authentication)
- Headers: `Authorization: Bearer <token>`

- PUT `/users/preferences` - Update user preferences (requires authentication)
  ```json
  {
    "preferences": ["movies", "comics", "games"]
  }
  ```

### News
- **GET** `/news` - Get news articles based on user preferences (requires authentication)
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ "news": [...] }`

## Testing
Run the test suite:
```bash
npm test
```

This will run all 15 test cases covering:
- User signup (with validation)
- User login (with error handling)
- Preferences management (GET/PUT)
- News fetching (with authentication)
- Authentication middleware

**Test Coverage:**
- ✅ 15/15 tests passing
- Authentication flows
- Preference CRUD operations
- News aggregation with external API
- Error handling and validation


## Requirements
- Node.js >= 18.0.0
- npm or yarn

## Running the Server
```bash
node app.js
```

Server runs on `http://localhost:3000`
