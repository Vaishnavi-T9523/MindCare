const Feedback = require('../models/Feedback');

// @desc    Submit user feedback (no sensitive mental health info)
// @route   POST /api/feedback
// @access  Public
const submitFeedback = async (req, res) => {
  try {
    const { name, email, category, message } = req.body;

    if (!category || !message) {
      return res.status(400).json({
        success: false,
        message: 'Feedback category and message are required'
      });
    }

    if (message.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Feedback message must be at least 10 characters long'
      });
    }

    const feedback = await Feedback.create({
      name: name && name.trim() ? name.trim() : 'Anonymous Community Member',
      email: email && email.trim() ? email.trim() : undefined,
      category,
      message: message.trim()
    });

    res.status(201).json({
      success: true,
      message: 'Thank you for your valuable feedback! MindCare administrators will review your submission.',
      data: {
        id: feedback._id,
        category: feedback.category,
        createdAt: feedback.createdAt
      }
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: 'Failed to submit feedback',
      error: err.message
    });
  }
};

// @desc    Get all feedback submissions
// @route   GET /api/feedback
// @access  Private (Admin)
const getFeedbacks = async (req, res) => {
  try {
    const { status, category } = req.query;
    let query = {};

    if (status && status !== 'All') {
      query.status = status;
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    const feedbacks = await Feedback.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: feedbacks.length,
      data: feedbacks
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error fetching feedback submissions',
      error: err.message
    });
  }
};

// @desc    Update feedback status and admin notes
// @route   PUT /api/feedback/:id/status
// @access  Private (Admin)
const updateFeedbackStatus = async (req, res) => {
  try {
    const { status, adminNotes } = req.body;
    let feedback = await Feedback.findById(req.params.id);

    if (!feedback) {
      return res.status(404).json({
        success: false,
        message: 'Feedback submission not found'
      });
    }

    if (status) feedback.status = status;
    if (adminNotes !== undefined) feedback.adminNotes = adminNotes;

    await feedback.save();

    res.status(200).json({
      success: true,
      message: 'Feedback status updated',
      data: feedback
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      message: 'Failed to update feedback status',
      error: err.message
    });
  }
};

// @desc    Delete feedback entry
// @route   DELETE /api/feedback/:id
// @access  Private (Admin)
const deleteFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) {
      return res.status(404).json({
        success: false,
        message: 'Feedback submission not found'
      });
    }

    await Feedback.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Feedback entry deleted successfully'
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: 'Error deleting feedback entry',
      error: err.message
    });
  }
};

module.exports = {
  submitFeedback,
  getFeedbacks,
  updateFeedbackStatus,
  deleteFeedback
};
