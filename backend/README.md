# Secure Authentication System - Backend

A production-ready backend API for a secure authentication system built with Node.js, Express, PostgreSQL, and Prisma ORM.

## Features

- **Authentication & Authorization**
  - User Registration
  - User Login
  - JWT Authentication (Access & Refresh Tokens)
  - Password Hashing with bcrypt
  - Protected Routes
  - Role-Based Access Control (Admin/User)

- **User Management**
  - Update Profile
  - Upload Profile Picture
  - Change Password
  - Delete Account

- **Password Management**
  - Forgot Password
  - Reset Password with Email Token
  - Password Change

- **Admin Features**
  - View All Users
  - Update User Roles
  - Block/Unblock Users
  - Delete Users
  - Dashboard Statistics

- **Security**
  - Helmet Security Headers
  - CORS Protection
  - Rate Limiting
  - Input Validation
  - SQL Injection Protection (Prisma ORM)
  - Password Hashing (bcrypt)
  - JWT Token Authentication

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Validation**: Express Validator
- **Security**: Helmet, CORS, Rate Limiter
- **File Upload**: Multer
- **Email**: Nodemailer

## Prerequisites

- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the backend directory:
   ```env
   # Database Configuration
   DATABASE_URL="postgresql://postgres:1234@localhost:5432/auth_system_db?schema=public"
   
   # JWT Configuration
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   JWT_EXPIRE="7d"
   JWT_REFRESH_SECRET="your-refresh-token-secret-change-this-in-production"
   JWT_REFRESH_EXPIRE="30d"
   
   # Server Configuration
   PORT=5000
   NODE_ENV="development"
   
   # Frontend URL (for CORS)
   FRONTEND_URL="http://localhost:3000"
   
   # Email Configuration (for forgot password)
   EMAIL_HOST="smtp.gmail.com"
   EMAIL_PORT=587
   EMAIL_USER="your-email@gmail.com"
   EMAIL_PASS="your-email-password"
   EMAIL_FROM="noreply@authenticationsystem.com"
   
   # File Upload Configuration
   MAX_FILE_SIZE=5000000
   UPLOAD_PATH="./uploads"
   ```

4. **Set up PostgreSQL database**
   
   Create a database named `auth_system_db`:
   ```bash
   psql -U postgres
   CREATE DATABASE auth_system_db;
   ```

5. **Run Prisma migrations**
   ```bash
   npx prisma migrate dev --name init
   ```

6. **Generate Prisma Client**
   ```bash
   npx prisma generate
   ```

7. **Start the server**
   ```bash
   # Development mode (with nodemon)
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register a new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| POST | `/api/auth/logout` | Logout user | Private |
| POST | `/api/auth/refresh-token` | Refresh access token | Public |
| GET | `/api/auth/profile` | Get current user profile | Private |

### Profile Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| PUT | `/api/auth/profile` | Update user profile | Private |
| PUT | `/api/auth/profile/picture` | Upload profile picture | Private |
| PUT | `/api/auth/change-password` | Change password | Private |
| DELETE | `/api/auth/delete-account` | Delete user account | Private |

### Password Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/forgot-password` | Request password reset | Public |
| POST | `/api/auth/reset-password` | Reset password with token | Public |

### Admin Routes

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/admin/dashboard` | Get dashboard statistics | Admin |
| GET | `/api/admin/users` | Get all users | Admin |
| GET | `/api/admin/users/:id` | Get user by ID | Admin |
| PUT | `/api/admin/users/:id/role` | Update user role | Admin |
| PUT | `/api/admin/users/:id/block` | Block/Unblock user | Admin |
| DELETE | `/api/admin/users/:id` | Delete user | Admin |

## Request/Response Examples

### Register User

**Request:**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "profileImage": null,
      "isVerified": false,
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Login User

**Request:**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "profileImage": null,
      "isVerified": false,
      "isActive": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Get Profile (Protected Route)

**Request:**
```bash
GET /api/auth/profile
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "profileImage": null,
    "isVerified": false,
    "isActive": true,
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Project Structure

```
backend/
├── prisma/
│   ├── schema.prisma          # Prisma schema definition
│   └── migrations/            # Database migrations
├── controllers/
│   ├── authController.js      # Authentication controllers
│   ├── profileController.js   # Profile management controllers
│   ├── passwordController.js  # Password reset controllers
│   └── adminController.js     # Admin controllers
├── middleware/
│   ├── authMiddleware.js      # JWT authentication middleware
│   └── adminMiddleware.js     # Admin authorization middleware
├── routes/
│   ├── authRoutes.js          # Authentication routes
│   └── adminRoutes.js         # Admin routes
├── services/
│   └── emailService.js        # Email service (Nodemailer)
├── utils/
│   └── generateToken.js       # JWT token generation utilities
├── config/
│   └── database.js            # Prisma client configuration
├── uploads/                   # Uploaded profile pictures
├── .env                       # Environment variables
├── .gitignore                 # Git ignore file
├── server.js                  # Express server entry point
└── package.json               # Dependencies and scripts
```

## Database Schema

### User Model
- id (UUID, Primary Key)
- name (String)
- email (String, Unique)
- password (String, Hashed)
- role (String: "user" or "admin")
- profileImage (String, Optional)
- isVerified (Boolean)
- isActive (Boolean)
- createdAt (DateTime)
- updatedAt (DateTime)

### PasswordReset Model
- id (UUID, Primary Key)
- token (String, Unique, Hashed)
- expiresAt (DateTime)
- userId (Foreign Key to User)
- createdAt (DateTime)

### RefreshToken Model
- id (UUID, Primary Key)
- token (String, Unique)
- userId (Foreign Key to User)
- expiresAt (DateTime)
- createdAt (DateTime)

## Security Features

1. **Password Hashing**: bcrypt with salt rounds of 10
2. **JWT Tokens**: Secure access and refresh tokens
3. **Helmet**: Security headers
4. **CORS**: Configured for specific origins
5. **Rate Limiting**: Prevents brute force attacks
6. **Input Validation**: Express Validator for all inputs
7. **SQL Injection Protection**: Prisma ORM parameterized queries
8. **Token Expiration**: Access tokens expire in 7 days, refresh tokens in 30 days

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Optional, for validation errors
}
```

## Development

### Run Prisma Studio (Database GUI)
```bash
npm run prisma:studio
```

### Create New Migration
```bash
npm run prisma:migrate
```

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Use strong JWT secrets
3. Configure proper email service
4. Set up PostgreSQL with strong credentials
5. Use environment variables for all sensitive data
6. Enable HTTPS
7. Configure proper CORS origins
8. Set up logging and monitoring

## License

MIT