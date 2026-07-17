require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cookieParser = require('cookie-parser');
const path = require('path');

const prisma = require('./config/database');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();

// Trust proxy (for Render and other proxy services)
app.set('trust proxy', 1);

// ==============================
// Security Middleware
// ==============================
app.use(helmet());

// ==============================
// CORS Configuration
// ==============================
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// ==============================
// Rate Limiting
// ==============================
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// ==============================
// Body Parser
// ==============================
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ==============================
// Cookie Parser
// ==============================
app.use(cookieParser());

// ==============================
// Static Files
// ==============================
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ==============================
// Root Route
// ==============================
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: '🚀 Secure Authentication API is running successfully!',
  });
});

// ==============================
// Health Check
// ==============================
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

// ==============================
// API Routes
// ==============================
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/admin', adminRoutes);

// ==============================
// 404 Handler
// ==============================
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// ==============================
// Global Error Handler
// ==============================
app.use((error, req, res, next) => {
  console.error(error);

  if (error.type === 'entity.too.large') {
    return res.status(400).json({
      success: false,
      message: 'File too large. Maximum size is 5MB.',
    });
  }

  if (error.message === 'Only image files are allowed (JPEG, JPG, PNG, GIF)') {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined,
  });
});

// ==============================
// Start Server
// ==============================
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await prisma.$connect();
    console.log('✅ Database connected successfully');

    app.listen(PORT, () => {
      console.log('===================================');
      console.log('🚀 Secure Authentication API Started');
      console.log(`🌍 Environment : ${process.env.NODE_ENV}`);
      console.log(`📡 Port        : ${PORT}`);
      console.log('===================================');
    });
  } catch (error) {
    console.error('❌ Failed to connect to database:', error);
    process.exit(1);
  }
};

// ==============================
// Graceful Shutdown
// ==============================
process.on('SIGINT', async () => {
  console.log('\n🛑 Server shutting down...');
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Server shutting down...');
  await prisma.$disconnect();
  process.exit(0);
});

startServer();