const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const {
  loginAdmin,
  getAdminProfile,
  getDashboardStats
} = require('../controllers/adminController');
const { protectAdmin } = require('../middleware/auth');

// Rate limiter for login: max 10 attempts per 15 mins to prevent brute-force
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: 'Too many login attempts. Please wait 15 minutes before trying again.'
  }
});

router.post('/login', loginLimiter, loginAdmin);
router.get('/me', protectAdmin, getAdminProfile);
router.get('/stats', protectAdmin, getDashboardStats);

module.exports = router;
