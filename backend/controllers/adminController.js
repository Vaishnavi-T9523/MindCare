const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Helpline = require('../models/Helpline');
const Article = require('../models/Article');
const Resource = require('../models/Resource');
const Feedback = require('../models/Feedback');

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || 'mindcare_secure_jwt_secret_key_2026_mental_health_platform',
    { expiresIn: '7d' }
  );
};

// @desc    Admin login
// @route   POST /api/admin/login
// @access  Public
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password'
      });
    }

    const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email credentials or administrative authorization'
      });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid password. Please verify your credentials.'
      });
    }

    // Update last login
    admin.lastLogin = new Date();
    await admin.save();

    res.status(200).json({
      success: true,
      message: 'Administrative authentication successful',
      token: generateToken(admin._id),
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLogin: admin.lastLogin
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({
      success: false,
      message: 'Server error during authentication',
      error: err.message
    });
  }
};

// @desc    Get current admin profile
// @route   GET /api/admin/me
// @access  Private (Admin)
const getAdminProfile = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin._id).select('-password');
    res.status(200).json({
      success: true,
      admin
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error fetching profile'
    });
  }
};

// @desc    Get dashboard metrics & verification statistics
// @route   GET /api/admin/stats
// @access  Private (Admin)
const getDashboardStats = async (req, res) => {
  try {
    const totalHelplines = await Helpline.countDocuments();
    const verifiedHelplines = await Helpline.countDocuments({ verificationStatus: 'Verified' });
    const needsVerification = await Helpline.countDocuments({
      $or: [
        { verificationStatus: { $ne: 'Verified' } },
        // Outdated if older than 90 days
        { lastVerifiedDate: { $lt: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) } }
      ]
    });
    const emergencyCount = await Helpline.countDocuments({ isEmergencyCrisis: true });
    const totalArticles = await Article.countDocuments();
    const totalResources = await Resource.countDocuments();
    const totalFeedback = await Feedback.countDocuments();
    const unreadFeedback = await Feedback.countDocuments({ status: 'New' });

    // Recent 5 verified or updated helplines
    const recentHelplines = await Helpline.find()
      .sort({ updatedAt: -1 })
      .limit(5)
      .select('name category phone verificationStatus lastVerifiedDate updatedAt');

    // Recent 5 feedback submissions
    const recentFeedbacks = await Feedback.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name category message status createdAt');

    res.status(200).json({
      success: true,
      stats: {
        totalHelplines,
        verifiedHelplines,
        needsVerification,
        emergencyCount,
        totalArticles,
        totalResources,
        totalFeedback,
        unreadFeedback
      },
      recentHelplines,
      recentFeedbacks
    });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({
      success: false,
      message: 'Error computing dashboard metrics',
      error: err.message
    });
  }
};

module.exports = {
  loginAdmin,
  getAdminProfile,
  getDashboardStats
};
