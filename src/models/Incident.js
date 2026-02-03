const mongoose = require('mongoose');

// Global incident status enum as per specification
const INCIDENT_STATUSES = {
  SUBMITTED: 'SUBMITTED',
  INVESTIGATING: 'INVESTIGATING',
  IN_PROGRESS: 'IN_PROGRESS',
  RESOLVED: 'RESOLVED',
  REJECTED: 'REJECTED'
};

const incidentSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['fire', 'flood', 'earthquake', 'accident', 'medical', 'crime', 'other'],
  },
  severity: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium',
  },
  status: {
    type: String,
    enum: Object.values(INCIDENT_STATUSES), // Use the global enum values
    default: INCIDENT_STATUSES.SUBMITTED, // Start with SUBMITTED status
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
  // Media is MANDATORY - at least one image or video required
  images: [{
    type: String, // Cloudinary URLs for images
    validate: {
      validator: function(images) {
        // Ensure at least one media file exists (either image or video)
        return this.images.length > 0 || (this.videos && this.videos.length > 0);
      },
      message: 'At least one image or video is required'
    }
  }],
  videos: [{
    type: String, // Cloudinary URLs for videos
  }],
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Reporter is required'],
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Admin who handles it
  },
  resolution: {
    type: String, // Resolution details when status is RESOLVED
  },
  updates: [{
    message: {
      type: String,
      required: true,
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  }],
}, {
  timestamps: true,
});

// Index for location queries
incidentSchema.index({ location: '2dsphere' });
incidentSchema.index({ status: 1, createdAt: -1 });
incidentSchema.index({ 'location.town': 1 });

// Pre-save middleware to ensure media requirement
incidentSchema.pre('save', function(next) {
  const hasImages = this.images && this.images.length > 0;
  const hasVideos = this.videos && this.videos.length > 0;

  if (!hasImages && !hasVideos) {
    const error = new Error('At least one image or video is required for incident reporting');
    return next(error);
  }

  next();
});

// Static method to get status enum for external use
incidentSchema.statics.getStatuses = function() {
  return INCIDENT_STATUSES;
};

module.exports = mongoose.model('Incident', incidentSchema);
module.exports.INCIDENT_STATUSES = INCIDENT_STATUSES;