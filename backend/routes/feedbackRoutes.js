const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const {
  submitFeedback,
  getFeedbacks,
  updateFeedbackStatus,
  deleteFeedback
} = require('../controllers/feedbackController');
const { protectAdmin } = require('../middleware/auth');

// Rate limiter for feedback submission: max 10 submissions per 15 minutes per IP
const feedbackLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: {
    success: false,
    message: 'Too many feedback submissions from this IP. Please try again after 15 minutes.'
  }
});

router.route('/')
  .post(feedbackLimiter, submitFeedback)
  .get(protectAdmin, getFeedbacks);

router.route('/:id/status')
  .put(protectAdmin, updateFeedbackStatus);

router.route('/:id')
  .delete(protectAdmin, deleteFeedback);

module.exports = router;
