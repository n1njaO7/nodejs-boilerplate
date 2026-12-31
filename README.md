# Node.js Backend Boilerplate

A modular backend boilerplate built with Node.js, Express.js,
TypeScript, and MongoDB, providing reusable configurations, security
middleware, authentication, authorization, and centralized utilities.

## Tech Stack

- Node.js, Express.js, TypeScript
- MongoDB and Mongoose
- Zod, Pino, JWT, bcrypt
- Multer and Swagger/OpenAPI

## Topics Covered

### Project Foundation

- Modular project architecture
- TypeScript strict mode and path aliases
- Environment configuration and validation
- ESLint, Prettier, Husky, and lint-staged
- Development and production scripts

### Database Management

- MongoDB connection using Mongoose
- Database connection retry mechanism
- Graceful shutdown

### Core Utilities

- Centralized logging using Pino
- Custom AppError class, global error handling, and async handler
- Standardized API responses
- Password hashing and JWT token utilities

### Middleware and Security

- Helmet, CORS, and rate limiting
- Request logging and validation
- MongoDB query sanitization
- Authentication and role-based authorization

### Authentication and User Management

- User registration and login
- Password hashing using bcrypt
- JWT access and refresh tokens
- Refresh token rotation and reuse detection
- HTTP-only refresh token cookies
- Logout and refresh session revocation
- Role-based protected routes

### Common Utilities and API Documentation

- Pagination and date utilities
- Multer file upload middleware (memory storage, image type
  validation, and 5 MB size limit)
- Swagger/OpenAPI documentation
- Postman collection

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB (local or Atlas)
- Git
- Postman (optional)

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <repository-folder>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root using `.env.example` as a
reference.

Linux/macOS:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure the server port, MongoDB URI, client URL, and JWT secrets
according to `.env.example`. Do not commit real secrets.

### 4. Run the Application

```bash
npm run dev
```

Default server URL: `http://localhost:5000`

### Available Scripts

Command Description

---

`npm run dev` Start development server
`npm run build` Build TypeScript application
`npm start` Build and start application
`npm run typecheck` Run TypeScript type checking
`npm run lint` Run ESLint
`npm run lint:fix` Fix supported ESLint issues
`npm run format` Format project
`npm run format:check` Check formatting

## API Usage

Method Endpoint Description

---

POST `/api/auth/register` Register a user
POST `/api/auth/login` Authenticate a user
POST `/api/auth/refresh` Refresh access token
POST `/api/auth/logout` Revoke refresh session and clear cookie
GET `/api/users/me` Get authenticated user
GET `/api/admin/dashboard` Admin-only dashboard

Protected routes require:

```text
Authorization: Bearer <access_token>
```

The refresh token is stored in an HTTP-only cookie.

## Swagger Documentation

Start the server and open `http://localhost:5000/api-docs` to explore
and test the APIs.

## Postman Collection

Location: `postman/NodeJS-Boilerplate.postman_collection.json`

1.  Import the JSON file into Postman.
2.  Start the backend server and ensure MongoDB is connected.
3.  Set `baseUrl` to `http://localhost:5000`.
4.  Register a test user or use existing local test credentials.
5.  Login; the collection saves the access token automatically.
6.  Test protected routes, refresh the token, and logout.

## Testing Status

Manually verified using Postman:

- User registration and login
- Authenticated user access
- Refresh token flow
- Admin route rejection for a normal user
- Logout and refresh rejection after logout

Admin-role successful access, Multer runtime testing, and automated
tests are pending.

## Code Quality

ESLint, Prettier, Husky, and lint-staged help maintain consistent code
quality and formatting.
