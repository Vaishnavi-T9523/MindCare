const mongoose = require('mongoose');

const verificationHistorySchema = new mongoose.Schema({
  verifiedAt: {
    type: Date,
    default: Date.now
  },
  verifiedBy: {
    type: String,
    default: 'Admin Staff'
  },
  notes: {
    type: String,
    trim: true
  },
  sourceUrl: {
    type: String,
    trim: true
  },
  statusRecorded: {
    type: String,
    enum: ['Verified', 'Needs Verification', 'Under Review', 'Outdated']
  }
}, { _id: false });

const helplineSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Helpline name is required'],
    trim: true,
    index: true
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
    index: true
  },
  phone: {
    type: String,
    required: [true, 'Contact number is required'],
    trim: true
  },
  alternatePhone: {
    type: String,
    trim: true
  },
  tollFree: {
    type: Boolean,
    default: false
  },
  email: {
    type: String,
    trim: true,
    lowercase: true
  },
  website: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true
  },
  operatingHours: {
    type: String,
    required: [true, 'Operating hours are required'],
    default: '24/7'
  },
  is24x7: {
    type: Boolean,
    default: false
  },
  languages: [{
    type: String,
    trim: true
  }],
  coverageArea: {
    type: String,
    default: 'Pan-India',
    trim: true
  },
  servicesAvailable: [{
    type: String,
    trim: true
  }],
  officialSourceUrl: {
    type: String,
    required: [true, 'Official source link is required'],
    trim: true
  },
  verificationStatus: {
    type: String,
    enum: ['Verified', 'Needs Verification', 'Under Review', 'Outdated'],
    default: 'Verified',
    index: true
  },
  lastVerifiedDate: {
    type: Date,
    required: [true, 'Last verified date is required'],
    default: Date.now
  },
  isEmergencyCrisis: {
    type: Boolean,
    default: false,
    index: true
  },
  verificationNotes: {
    type: String,
    trim: true
  },
  verificationHistory: [verificationHistorySchema]
}, {
  timestamps: true
});

// Text index for search across name, description, services, and category
helplineSchema.index({
  name: 'text',
  description: 'text',
  category: 'text',
  coverageArea: 'text'
});

module.exports = mongoose.model('Helpline', helplineSchema);
