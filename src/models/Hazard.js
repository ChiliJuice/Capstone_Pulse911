const mongoose = require('mongoose');

const hazardSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  type: {
    type: String,
    required: [true, 'Type is required'],
    enum: ['flood', 'earthquake', 'fire', 'storm', 'landslide', 'drought', 'other'],
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium',
  },
  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point',
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: [true, 'Location coordinates are required'],
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
    },
    town: {
      type: String,
      required: [true, 'Town is required'],
    },
  },
  radius: {
    type: Number, // Affected radius in meters
    default: 1000,
  },
  startDate: {
    type: Date,
    required: [true, 'Start date is required'],
  },
  endDate: {
    type: Date,
  },
  status: {
    type: String,
    enum: ['active', 'resolved', 'warning'],
    default: 'active',
  },
  news: [{
    title: String,
    content: String,
    source: String,
    url: String,
    publishedAt: Date,
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Creator is required'],
  },
}, {
  timestamps: true,
});

// Index for location queries
hazardSchema.index({ location: '2dsphere' });
hazardSchema.index({ town: 1, status: 1 });

module.exports = mongoose.model('Hazard', hazardSchema);