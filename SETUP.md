# Setup Guide - Secure Authentication System

This guide will walk you through setting up the complete authentication system from scratch.

## Prerequisites

Before starting, make sure you have installed:
- Node.js (v14 or higher) - [Download here](https://nodejs.org/)
- PostgreSQL (v12 or higher) - [Download here](https://www.postgresql.org/download/)
- npm (comes with Node.js)

## Step 1: Database Setup

### 1.1 Start PostgreSQL Service

**Windows:**
- PostgreSQL should start automatically after installation
- Or use Services app to start "PostgreSQL" service

**Mac:**
```bash
# Start PostgreSQL
brew services start postgresql
```

**Linux:**
```bash
# Start PostgreSQL
sudo systemctl start postgresql
```

### 1.2 Create Database

Open your terminal/command prompt and run:

```bash
# Login to PostgreSQL as postgres user
psql -U postgres

# Create the database
CREATE DATABASE auth_system_db;

# Verify the database was created
\l

# Exit PostgreSQL
\q
```

**Note:** The database name is `auth_system_db` and the password is `1234` as configured in the `.env` file.

## Step 2: Backend Setup

### 2.1 Navigate to Backend Directory

```bash
cd backend
```

### 2.2 Install Dependencies

```bash
npm install
```

This will install all required packages including:
- express
- prisma & @prisma/client
- bcrypt
- jsonwebtoken
- dotenv
- cors
- express-validator
- multer
- cookie-parser
- helmet
- express-rate-limit
- nodemailer
- nodemon (dev dependency)

### 2.3 Verify Environment Variables

Check that `backend/.env` file exists with the following content:

```env
DATABASE_URL="postgresql://postgres:1234@localhost:5432/auth_system_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production-123456789"
JWT_EXPIRE="7d"
JWT_REFRESH_SECRET="your-refresh-token-secret-change-this-in-production-987654321"
JWT_REFRESH_EXPIRE="30d"
PORT=5000
NODE_ENV="development"
FRONTEND_URL="http://localhost:3000"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-email-password"
EMAIL_FROM="noreply@authenticationsystem.com"
MAX_FILE_SIZE=5000000
UPLOAD_PATH="./uploads"
```

**Important:** The database credentials are already configured for your system.

### 2.4 Generate Prisma Client

```bash
npx prisma generate
```

This generates the Prisma Client based on your schema.

### 2.5 Run Database Migrations

```bash
npx prisma migrate dev --name init
```

This will:
- Create the database tables (users, password_resets, refresh_tokens)
- Apply the migration
- Generate Prisma Client

You should see output like:
```
Database migrations:
  Applied 1 migration: init
```

### 2.6 (Optional) Open Prisma Studio

To view and edit your database visually:

```bash
npx prisma studio
```

This opens a web interface at `http://localhost:5555` where you can view your data.

### 2.7 Start Backend Server

```bash
npm run dev
```

You should see:
```
✅ Database connected successfully
🚀 Server running on port 5000
📝 Environment: development
🔗 API URL: http://localhost:5000
🌐 Frontend URL: http://localhost:3000
```

**Keep this terminal running!**

## Step 3: Frontend Setup

### 3.1 Open a New Terminal

Open a new terminal window/tab and navigate to the frontend directory:

```bash
cd frontend
```

### 3.2 Install Dependencies

```bash
npm install
```

This will install all required packages including:
- react & react-dom
- react-router-dom
- axios
- react-hot-toast
- react-dropzone
- react-scripts

### 3.3 Start Frontend Development Server

```bash
npm start
```

You should see:
```
Compiled successfully!
You can now view frontend in the browser.
  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

**Keep this terminal running too!**

## Step 4: Test the Application

### 4.1 Open Browser

Navigate to: `http://localhost:3000`

You should be redirected to the login page.

### 4.2 Register a New User

1. Click "Sign up" link
2. Fill in the registration form:
   - Name: Your name
   - Email: your-email@example.com
   - Password: password123
   - Confirm Password: password123
3. Click "Sign Up"

You should be redirected to the dashboard with a success message.

### 4.3 Test Login

1. Logout from the navbar dropdown
2. Enter your credentials on the login page
3. Click "Sign In"

You should be redirected to the dashboard.

### 4.4 Test Profile Management

1. Go to "Profile" in the navbar
2. Try updating your name/email
3. Try changing your password
4. View your account information

### 4.5 Test Password Reset (Optional)

1. Logout
2. Go to "Forgot password?" link on login page
3. Enter your email
4. Check the email (requires email configuration)
5. Click the reset link
6. Enter new password

**Note:** Email functionality requires configuring a real email service in `.env`.

### 4.6 Test Admin Features

To test admin features, you need to make a user an admin:

**Option 1: Using Prisma Studio**
```bash
npx prisma studio
```
- Navigate to "users" table
- Find your user
- Change the "role" field from "user" to "admin"
- Save

**Option 2: Using PostgreSQL**
```bash
psql -U postgres -d auth_system_db
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```

After making yourself an admin:
1. Refresh the page
2. You should see "Admin" link in the navbar
3. Go to `/admin` to see the admin dashboard
4. Go to `/admin/users` to manage users

## Step 5: Verify All Features

### User Features
- ✅ Registration
- ✅ Login
- ✅ Logout
- ✅ View Dashboard
- ✅ Update Profile
- ✅ Change Password
- ✅ Forgot Password
- ✅ Reset Password
- ✅ Delete Account

### Admin Features
- ✅ View Dashboard Statistics
- ✅ View All Users
- ✅ Search Users
- ✅ Update User Roles
- ✅ Block/Unblock Users
- ✅ Delete Users

### Security Features
- ✅ Password Hashing (bcrypt)
- ✅ JWT Authentication
- ✅ Protected Routes
- ✅ Role-Based Access Control
- ✅ Input Validation
- ✅ Rate Limiting
- ✅ CORS Protection
- ✅ Helmet Security Headers

## Troubleshooting

### Database Connection Error

**Error:** `Can't reach database server`

**Solution:**
1. Ensure PostgreSQL is running
2. Verify database credentials in `.env`
3. Check if database `auth_system_db` exists
4. Try connecting manually: `psql -U postgres -d auth_system_db`

### Port Already in Use

**Error:** `Port 5000 is already in use`

**Solution:**
1. Change the port in `backend/.env`:
   ```
   PORT=5001
   ```
2. Update the frontend proxy in `frontend/package.json`:
   ```json
   {
     "proxy": "http://localhost:5001"
   }
   ```
3. Restart both servers

### Prisma Migration Errors

**Error:** `Migration failed`

**Solution:**
1. Reset the database (WARNING: This deletes all data):
   ```bash
   npx prisma migrate reset
   ```
2. Or manually create the database again:
   ```bash
   psql -U postgres
   DROP DATABASE auth_system_db;
   CREATE DATABASE auth_system_db;
   \q
   npx prisma migrate dev --name init
   ```

### Email Not Sending

**Error:** `Failed to send password reset email`

**Solution:**
1. For Gmail, enable 2-Factor Authentication
2. Generate an App Password
3. Use the App Password in `.env` instead of your regular password
4. Or use a different email service (see Nodemailer documentation)

### Frontend Can't Connect to Backend

**Error:** `Network Error` or `Proxy error`

**Solution:**
1. Ensure backend server is running on port 5000
2. Check `frontend/package.json` has the proxy configured
3. Restart the frontend server after changing proxy

### CORS Errors

**Error:** `Access-Control-Allow-Origin`

**Solution:**
1. Verify `FRONTEND_URL` in `backend/.env` is set to `http://localhost:3000`
2. Restart the backend server after changing `.env`

## Next Steps

1. **Configure Email Service** (Optional)
   - Update email credentials in `backend/.env`
   - Use Gmail App Passwords or another SMTP service

2. **Change JWT Secrets** (Production)
   - Generate strong random secrets
   - Update in `backend/.env`

3. **Deploy to Production**
   - Follow the deployment guide in the main README.md
   - Use environment variables for all sensitive data
   - Enable HTTPS
   - Set up proper database backups

4. **Add More Features**
   - Email verification
   - Two-factor authentication
   - Social login (Google, GitHub)
   - Password strength meter
   - User activity logs
   - API documentation with Swagger

## Support

If you encounter any issues:
1. Check the console logs for error messages
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Check that PostgreSQL is running
5. Review the main README.md for additional information

## Success Checklist

- [ ] PostgreSQL is running
- [ ] Database `auth_system_db` is created
- [ ] Backend dependencies are installed
- [ ] Backend server starts successfully
- [ ] Frontend dependencies are installed
- [ ] Frontend server starts successfully
- [ ] Can access `http://localhost:3000`
- [ ] Can register a new user
- [ ] Can login with credentials
- [ ] Can view dashboard
- [ ] Can update profile
- [ ] Can change password
- [ ] Admin features work (after setting admin role)

Congratulations! You now have a fully functional authentication system! 🎉