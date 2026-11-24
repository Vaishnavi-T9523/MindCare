const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Resource title is required'],
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Breathing & Grounding',
      'Stress Management',
      'Sleep Hygiene',
      'Emotional Regulation',
      'Daily Routine',
      'General Wellness'
    ],
    index: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  steps: [{
    type: String,
    required: true,
    trim: true
  }],
  keyBenefits: [{
    type: String,
    trim: true
  }],
  interactiveType: {
    type: String,
    enum: ['none', 'breathing_timer', 'grounding_54321', 'checklist', 'routine_builder'],
    default: 'none'
  },
  readTime: {
    type: String,
    default: '3 min read'
  },
  icon: {
    type: String,
    default: 'Shield'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Resource', resourceSchema);
