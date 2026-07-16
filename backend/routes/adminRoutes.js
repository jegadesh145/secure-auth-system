const express = require('express');
const router = express.Router();
const { adminOnly } = require('../middleware/adminMiddleware');
const adminController = require('../controllers/adminController');

// All routes in this file require admin authentication

// @route   GET /api/admin/dashboard
// @desc    Get dashboard statistics
// @access  Private/Admin
router.get('/dashboard', adminOnly, adminController.getDashboardStats);

// @route   GET /api/admin/users
// @desc    Get all users
// @access  Private/Admin
router.get('/users', adminOnly, adminController.getAllUsers);

// @route   GET /api/admin/users/:id
// @desc    Get user by ID
// @access  Private/Admin
router.get('/users/:id', adminOnly, adminController.getUserById);

// @route   PUT /api/admin/users/:id/role
// @desc    Update user role
// @access  Private/Admin
router.put('/users/:id/role', adminOnly, adminController.updateUserRole);

// @route   PUT /api/admin/users/:id/block
// @desc    Block/Unblock user
// @access  Private/Admin
router.put('/users/:id/block', adminOnly, adminController.toggleUserBlock);

// @route   DELETE /api/admin/users/:id
// @desc    Delete user
// @access  Private/Admin
router.delete('/users/:id', adminOnly, adminController.deleteUser);

module.exports = router;