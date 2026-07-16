# Secure Authentication System - Frontend

A modern, responsive React frontend for the Secure Authentication System built with React.js, React Router, and Axios.

## Features

- **User Authentication**
  - User Registration
  - User Login
  - Logout
  - JWT Token Management

- **User Features**
  - Dashboard with statistics
  - Profile Management
  - Update Profile Information
  - Change Password
  - Delete Account

- **Password Management**
  - Forgot Password
  - Reset Password with Token

- **Admin Features**
  - Admin Dashboard with statistics
  - User Management
  - View All Users
  - Update User Roles
  - Block/Unblock Users
  - Delete Users

- **UI/UX**
  - Responsive Design
  - Modern UI with clean aesthetics
  - Loading Spinners
  - Toast Notifications
  - Form Validation
  - Protected Routes
  - Role-Based Access Control

## Tech Stack

- **Framework**: React.js 18
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast
- **File Upload**: React Dropzone
- **Styling**: Custom CSS with modern design

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running on http://localhost:5000

## Installation

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

The frontend will start on `http://localhost:3000`

## Project Structure

```
frontend/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navbar.js              # Navigation bar component
│   │   ├── ProtectedRoute.js      # Route protection for authenticated users
│   │   ├── AdminRoute.js          # Route protection for admin users
│   │   └── LoadingSpinner.js      # Loading spinner component
│   ├── pages/
│   │   ├── Login.js               # Login page
│   │   ├── Register.js            # Registration page
│   │   ├── Dashboard.js           # User dashboard
│   │   ├── Profile.js             # Profile settings page
│   │   ├── ForgotPassword.js      # Forgot password page
│   │   ├── ResetPassword.js       # Reset password page
│   │   ├── AdminDashboard.js      # Admin dashboard
│   │   └── AdminUsers.js          # Admin user management page
│   ├── context/
│   │   └── AuthContext.js         # Authentication context and state management
│   ├── services/                  # API service files (if needed)
│   ├── utils/                     # Utility functions (if needed)
│   ├── App.js                     # Main app component with routing
│   ├── index.js                   # App entry point
│   └── index.css                  # Global styles
├── package.json
└── README.md
```

## Routing

### Public Routes
- `/login` - Login page
- `/register` - Registration page
- `/forgot-password` - Forgot password page
- `/reset-password/:token` - Reset password page

### Protected Routes (Requires Authentication)
- `/dashboard` - User dashboard
- `/profile` - Profile settings

### Admin Routes (Requires Admin Role)
- `/admin` - Admin dashboard
- `/admin/users` - User management

## Authentication Flow

1. **Registration**
   - User fills registration form
   - Frontend validates input
   - Calls `/api/auth/register`
   - Stores access and refresh tokens
   - Redirects to dashboard

2. **Login**
   - User enters credentials
   - Frontend validates input
   - Calls `/api/auth/login`
   - Stores tokens in localStorage
   - Sets Authorization header for future requests
   - Redirects to dashboard

3. **Token Management**
   - Access token stored in localStorage
   - Refresh token stored in localStorage
   - Authorization header automatically set for API calls
   - Token validation on app load

4. **Logout**
   - Calls `/api/auth/logout`
   - Clears tokens from localStorage
   - Removes Authorization header
   - Redirects to login page

## State Management

The app uses React Context API for global state management:

- **AuthContext**: Manages authentication state
  - `user`: Current user data
  - `loading`: Loading state
  - `isAuthenticated`: Authentication status
  - `login()`: Login function
  - `register()`: Registration function
  - `logout()`: Logout function
  - `updateProfile()`: Update profile function
  - `changePassword()`: Change password function
  - `deleteAccount()`: Delete account function
  - `refreshAccessToken()`: Refresh token function

## API Integration

The frontend communicates with the backend API using Axios:

- Base URL: `http://localhost:5000` (proxied via package.json)
- All API calls include Authorization header with Bearer token
- Error handling with toast notifications
- Loading states for better UX

## Styling

The app uses custom CSS with:
- Modern, clean design
- Responsive layout
- CSS Grid and Flexbox
- Consistent color scheme
- Hover effects and transitions
- Mobile-friendly navigation

## Key Components

### Navbar
- Displays app branding
- Navigation links
- User dropdown with profile info
- Logout functionality
- Admin link (only for admin users)

### ProtectedRoute
- Wraps protected routes
- Checks authentication status
- Redirects to login if not authenticated
- Shows loading spinner while checking

### AdminRoute
- Wraps admin routes
- Checks authentication and admin role
- Redirects to dashboard if not admin
- Shows loading spinner while checking

## Form Validation

All forms include:
- Client-side validation
- Error messages
- Real-time validation feedback
- Required field checks
- Email format validation
- Password strength checks

## Error Handling

- Toast notifications for success/error messages
- Form validation errors
- API error handling
- Network error handling
- User-friendly error messages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Production Build

To create a production build:

```bash
npm run build
```

The build folder will contain the optimized production build.

## Environment Variables

The frontend uses the following proxy configuration in package.json:

```json
{
  "proxy": "http://localhost:5000"
}
```

This proxies all API requests to the backend server during development.

## License

MIT