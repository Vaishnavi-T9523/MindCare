const mongoose = require('mongoose');

const mythFactSchema = new mongoose.Schema({
  myth: {
    type: String,
    required: true,
    trim: true
  },
  fact: {
    type: String,
    required: true,
    trim: true
  }
}, { _id: false });

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Article title is required'],
    trim: true
  },
  slug: {
    type: String,
    required: [true, 'Article slug is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
    index: true
  },
  summary: {
    type: String,
    required: [true, 'Summary is required'],
    trim: true
  },
  content: {
    type: String,
    required: [true, 'Content is required']
  },
  readingTime: {
    type: String,
    default: '4 min read'
  },
  mythsAndFacts: [mythFactSchema],
  author: {
    type: String,
    default: 'MindCare Editorial & Clinical Review Team'
  },
  isFeatured: {
    type: Boolean,
    default: false
  },
  tags: [{
    type: String,
    trim: true
  }]
}, {
  timestamps: true
});

articleSchema.index({ title: 'text', summary: 'text', content: 'text', category: 'text' });

module.exports = mongoose.model('Article', articleSchema);
