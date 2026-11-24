const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  name: {
    type: String,
    default: 'Anonymous',
    trim: true,
    maxlength: [100, 'Name cannot exceed 100 characters']
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    maxlength: [150, 'Email cannot exceed 150 characters']
  },
  category: {
    type: String,
    required: [true, 'Feedback category is required'],
    enum: [
      'Helpline Information Correction',
      'Suggest New Helpline / Service',
      'Resource & Article Suggestion',
      'Website Experience / Usability',
      'General Feedback',
      'Bug Report'
    ]
  },
  message: {
    type: String,
    required: [true, 'Feedback message is required'],
    trim: true,
    minlength: [10, 'Message must be at least 10 characters long'],
    maxlength: [1500, 'Message cannot exceed 1500 characters']
  },
  status: {
    type: String,
    enum: ['New', 'Under Review', 'Resolved', 'Archived'],
    default: 'New',
    index: true
  },
  adminNotes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Feedback', feedbackSchema);
