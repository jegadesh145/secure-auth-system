const { authenticate } = require('./authMiddleware');

// Admin Middleware - Check if user has admin role
const adminOnly = async (req, res, next) => {
  try {
    // First authenticate the user
    await new Promise((resolve, reject) => {
      authenticate(req, res, (err) => {
        if (err) return reject(err);
        if (res.headersSent) return reject(new Error('Response already sent'));
        resolve();
      });
    });

    // Check if user has admin role
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.',
      });
    }

    next();
  } catch (error) {
    console.error('Admin middleware error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during authorization.',
    });
  }
};

// Check if user is admin or the owner of the resource
const adminOrSelf = async (req, res, next) => {
  try {
    // First authenticate the user
    await new Promise((resolve, reject) => {
      authenticate(req, res, (err) => {
        if (err) return reject(err);
        if (res.headersSent) return reject(new Error('Response already sent'));
        resolve();
      });
    });

    const requestedUserId = req.params.id || req.body.userId;

    // Allow if user is admin or accessing their own data
    if (req.user.role === 'admin' || req.user.id === requestedUserId) {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: 'Access denied. You can only access your own data.',
    });
  } catch (error) {
    console.error('Admin or self middleware error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error during authorization.',
    });
  }
};

module.exports = {
  adminOnly,
  adminOrSelf,
};