# Secure Authentication System

A production-ready full-stack authentication system built with React.js, Node.js, Express.js, PostgreSQL, and Prisma ORM.

## Project Title

**Secure Authentication System using React, Node.js, Express, PostgreSQL & Prisma**

## Features

### Authentication & Authorization
- User Registration
- User Login
- JWT Authentication (Access & Refresh Tokens)
- Password Hashing with bcrypt
- Protected Routes
- Role-Based Access Control (Admin/User)

### User Management
- Update Profile
- Upload Profile Picture
- Change Password
- Delete Account

### Password Management
- Forgot Password
- Reset Password with Email Token
- Password Change

### Admin Features
- View All Users
- Update User Roles
- Block/Unblock Users
- Delete Users
- Dashboard Statistics

### Security
- Helmet Security Headers
- CORS Protection
- Rate Limiting
- Input Validation
- SQL Injection Protection (Prisma ORM)
- Password Hashing (bcrypt)
- JWT Token Authentication

## Tech Stack

### Backend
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

### Frontend
- **Framework**: React.js 18
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **Styling**: Custom CSS

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd secure-auth-system
```

### 2. Database Setup

Create a PostgreSQL database named `auth_system_db`:

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE auth_system_db;

# Exit PostgreSQL
\q
```

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# The .env file is already configured with your database credentials
# DATABASE_URL="postgresql://postgres:1234@localhost:5432/auth_system_db?schema=public"

# Generate Prisma Client
npx prisma generate

# Run database migrations
npx prisma migrate dev --name init

# Start the backend server
npm run dev
```

The backend server will start on `http://localhost:5000`

### 4. Frontend Setup

Open a new terminal window:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm start
```

The frontend will start on `http://localhost:3000`

## Project Structure

```
secure-auth-system/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma          # Prisma schema definition
│   │   └── migrations/            # Database migrations
│   ├── controllers/
│   │   ├── authController.js      # Authentication controllers
│   │   ├── profileController.js   # Profile management controllers
│   │   ├── passwordController.js  # Password reset controllers
│   │   └── adminController.js     # Admin controllers
│   ├── middleware/
│   │   ├── authMiddleware.js      # JWT authentication middleware
│   │   └── adminMiddleware.js     # Admin authorization middleware
│   ├── routes/
│   │   ├── authRoutes.js          # Authentication routes
│   │   └── adminRoutes.js         # Admin routes
│   ├── services/
│   │   └── emailService.js        # Email service (Nodemailer)
│   ├── utils/
│   │   └── generateToken.js       # JWT token generation utilities
│   ├── config/
│   │   └── database.js            # Prisma client configuration
│   ├── uploads/                   # Uploaded profile pictures
│   ├── .env                       # Environment variables
│   ├── .gitignore                 # Git ignore file
│   ├── server.js                  # Express server entry point
│   ├── package.json               # Dependencies and scripts
│   └── README.md                  # Backend documentation
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── ProtectedRoute.js
│   │   │   ├── AdminRoute.js
│   │   │   └── LoadingSpinner.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Profile.js
│   │   │   ├── ForgotPassword.js
│   │   │   ├── ResetPassword.js
│   │   │   ├── AdminDashboard.js
│   │   │   └── AdminUsers.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── README.md                  # Frontend documentation
└── README.md                      # This file
```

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

## Database Schema

### User Model
- `id` (UUID, Primary Key)
- `name` (String)
- `email` (String, Unique)
- `password` (String, Hashed)
- `role` (String: "user" or "admin")
- `profileImage` (String, Optional)
- `isVerified` (Boolean)
- `isActive` (Boolean)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### PasswordReset Model
- `id` (UUID, Primary Key)
- `token` (String, Unique, Hashed)
- `expiresAt` (DateTime)
- `userId` (Foreign Key to User)
- `createdAt` (DateTime)

### RefreshToken Model
- `id` (UUID, Primary Key)
- `token` (String, Unique)
- `userId` (Foreign Key to User)
- `expiresAt` (DateTime)
- `createdAt` (DateTime)

## Environment Variables

### Backend (.env)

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

## Security Features

1. **Password Hashing**: bcrypt with salt rounds of 10
2. **JWT Tokens**: Secure access and refresh tokens
3. **Helmet**: Security headers
4. **CORS**: Configured for specific origins
5. **Rate Limiting**: Prevents brute force attacks
6. **Input Validation**: Express Validator for all inputs
7. **SQL Injection Protection**: Prisma ORM parameterized queries
8. **Token Expiration**: Access tokens expire in 7 days, refresh tokens in 30 days

## Development

### Backend Scripts

```bash
npm start          # Start server in production mode
npm run dev        # Start server with nodemon (development)
npm run prisma:generate  # Generate Prisma Client
npm run prisma:migrate   # Run database migrations
npm run prisma:studio    # Open Prisma Studio (database GUI)
```

### Frontend Scripts

```bash
npm start          # Start development server
npm run build      # Build for production
npm test           # Run tests
npm run eject      # Eject from Create React App
```

## Testing the Application

1. **Start the backend server** (port 5000)
2. **Start the frontend server** (port 3000)
3. **Open browser** and navigate to `http://localhost:3000`

### Test Accounts

After registration, you can create admin users by:
1. Register a new user
2. Update the user's role to "admin" via the admin panel or directly in the database

### Test Flow

1. **Register** a new account at `/register`
2. **Login** with credentials at `/login`
3. **View Dashboard** at `/dashboard`
4. **Update Profile** at `/profile`
5. **Change Password** in Profile settings
6. **Test Forgot Password** at `/forgot-password`
7. **Admin Features** (if admin):
   - View admin dashboard at `/admin`
   - Manage users at `/admin/users`

## Production Deployment

### Backend

1. Set `NODE_ENV=production` in `.env`
2. Use strong JWT secrets
3. Configure proper email service
4. Set up PostgreSQL with strong credentials
5. Use environment variables for all sensitive data
6. Enable HTTPS
7. Configure proper CORS origins
8. Set up logging and monitoring
9. Use a process manager like PM2

### Frontend

1. Build the frontend: `npm run build`
2. Serve the build folder with a web server like Nginx
3. Configure reverse proxy to backend API
4. Enable HTTPS

## Troubleshooting

### Database Connection Issues

- Ensure PostgreSQL is running
- Verify database credentials in `.env`
- Check if database `auth_system_db` exists

### Port Already in Use

- Backend: Change `PORT` in `.env`
- Frontend: Run `PORT=3001 npm start` (Linux/Mac) or `set PORT=3001 && npm start` (Windows)

### Email Not Sending

- Verify email credentials in `.env`
- For Gmail, use App Passwords if 2FA is enabled
- Check spam folder

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For support, please open an issue in the repository.