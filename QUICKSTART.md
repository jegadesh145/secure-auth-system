# Quick Start Guide

Get the Secure Authentication System running in 5 minutes!

## Prerequisites
- PostgreSQL running on localhost:5432
- Database `auth_system_db` created
- Node.js installed

## Step 1: Start Backend Server

Open a terminal and run:

```bash
cd backend
npm run dev
```

You should see:
```
✅ Database connected successfully
🚀 Server running on port 5000
```

**Keep this terminal running!**

## Step 2: Start Frontend Server

Open a **new** terminal window and run:

```bash
cd frontend
npm start
```

Your browser should automatically open to `http://localhost:3000`

## Step 3: Test the Application

### Register a New User
1. Click "Sign up" on the login page
2. Fill in your details:
   - Name: John Doe
   - Email: john@example.com
   - Password: password123
3. Click "Sign Up"

### Login
1. Use your credentials to login
2. You'll be redirected to the dashboard

### Explore Features
- **Dashboard**: View your account overview
- **Profile**: Update your information, change password, or delete account
- **Forgot Password**: Test the password reset flow

### Test Admin Features (Optional)
To test admin features, you need to make a user an admin:

**Option 1: Using Prisma Studio**
```bash
cd backend
npx prisma studio
```
- Open http://localhost:5555
- Go to "users" table
- Find your user and change role from "user" to "admin"
- Save

**Option 2: Using PostgreSQL**
```bash
psql -U postgres -d auth_system_db
UPDATE users SET role = 'admin' WHERE email = 'john@example.com';
```

After setting admin role:
- Refresh the page
- You'll see "Admin" link in the navbar
- Visit `/admin` for admin dashboard
- Visit `/admin/users` to manage users

## Troubleshooting

### Backend won't start
- Ensure PostgreSQL is running
- Check that database `auth_system_db` exists
- Verify credentials in `backend/.env`

### Frontend won't start
- Make sure backend is running first
- Check that port 3000 is not in use

### Can't register/login
- Check browser console for errors
- Verify backend is running on port 5000
- Check network tab for API errors

## Next Steps

1. Configure email service in `backend/.env` for password reset
2. Change JWT secrets for production
3. Customize the UI in `frontend/src/index.css`
4. Add more features as needed

## Support

Check the main README.md and SETUP.md for detailed documentation.

---

**Enjoy your new authentication system!** 🎉