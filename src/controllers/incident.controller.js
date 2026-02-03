const Incident = require('../models/Incident');
const { uploadToCloudinary } = require('../utils/upload');

// Media upload limits as per specification
const MEDIA_LIMITS = {
  IMAGE_MAX_SIZE: 5 * 1024 * 1024, // 5MB for images
  VIDEO_MAX_SIZE: 50 * 1024 * 1024, // 50MB for videos
  ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/jpg', 'image/png'],
  ALLOWED_VIDEO_TYPES: ['video/mp4', 'video/mov', 'video/avi']
};

// @desc    Create incident report
// @route   POST /api/incidents
// @access  Private
const createIncident = async (req, res) => {
  try {
    const { title, description, category, severity, location, address, town } = req.body;

    // Validate required fields
    if (!title || !description || !category || !location || !address || !town) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required (title, description, category, location, address, town)'
      });
    }

    // Check if media files are uploaded (MANDATORY as per spec)
    // The field name MUST be "media" as per specification
    if (!req.files || !req.files.media || req.files.media.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one media file (image or video) is required. Use field name "media"'
      });
    }

    const mediaFiles = req.files.media;
    let images = [];
    let videos = [];

    // Process each media file
    for (const file of mediaFiles) {
      // Validate file size
      if (file.size > MEDIA_LIMITS.VIDEO_MAX_SIZE) {
        return res.status(400).json({
          success: false,
          message: `File ${file.originalname} exceeds maximum size limit (50MB for videos, 5MB for images)`
        });
      }

      // Determine file type and validate
      const isImage = MEDIA_LIMITS.ALLOWED_IMAGE_TYPES.includes(file.mimetype);
      const isVideo = MEDIA_LIMITS.ALLOWED_VIDEO_TYPES.includes(file.mimetype);

      if (!isImage && !isVideo) {
        return res.status(400).json({
          success: false,
          message: `File ${file.originalname} has invalid type. Allowed: images (jpg, jpeg, png) or videos (mp4, mov, avi)`
        });
      }

      // Additional size check for images
      if (isImage && file.size > MEDIA_LIMITS.IMAGE_MAX_SIZE) {
        return res.status(400).json({
          success: false,
          message: `Image ${file.originalname} exceeds maximum size limit (5MB)`
        });
      }

      // Upload to Cloudinary
      const folder = isImage ? 'images' : 'videos';
      const result = await uploadToCloudinary(file.path, folder);

      // Store URL in appropriate array
      if (isImage) {
        images.push(result.secure_url);
      } else {
        videos.push(result.secure_url);
      }
    }

    // Create incident with SUBMITTED status (as per spec)
    const incident = await Incident.create({
      title: title.trim(),
      description: description.trim(),
      category,
      severity: severity || 'medium',
      status: Incident.getStatuses().SUBMITTED, // Start with SUBMITTED status
      location: {
        type: 'Point',
        coordinates: location.split(',').map(coord => parseFloat(coord.trim())),
        address: address.trim(),
        town: town.trim(),
      },
      images,
      videos,
      reportedBy: req.user.id,
    });

    // Populate user details for response
    await incident.populate('reportedBy', 'name email');

    // Emit real-time notification to admins
    const io = req.app.get('io');
    if (io) {
      io.to('admin').emit('new-incident', {
        incident: {
          id: incident._id,
          title: incident.title,
          category: incident.category,
          status: incident.status,
          town: incident.location.town,
          reportedBy: incident.reportedBy.name,
          createdAt: incident.createdAt
        }
      });
    }

    res.status(201).json({
      success: true,
      message: 'Incident reported successfully',
      incident
    });
  } catch (error) {
    console.error('Error creating incident:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create incident report',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// @desc    Get all incidents
// @route   GET /api/incidents
// @access  Private
const getIncidents = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, category, town } = req.query;

    const query = {};
    if (status) query.status = status;
    if (category) query.category = category;
    if (town) query['location.town'] = town;

    const incidents = await Incident.find(query)
      .populate('reportedBy', 'name email')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Incident.countDocuments(query);

    res.json({
      incidents,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single incident
// @route   GET /api/incidents/:id
// @access  Private
const getIncident = async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id)
      .populate('reportedBy', 'name email')
      .populate('assignedTo', 'name email');

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    res.json(incident);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update incident
// @route   PUT /api/incidents/:id
// @access  Private/Admin
const updateIncident = async (req, res) => {
  try {
    const { status, assignedTo, message, resolution } = req.body;

    const incident = await Incident.findById(req.params.id);
    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    if (status) incident.status = status;
    if (assignedTo) incident.assignedTo = assignedTo;
    if (resolution) incident.resolution = resolution;

    if (message) {
      incident.updates.push({
        message,
        updatedBy: req.user.id,
      });
    }

    await incident.save();

    res.json(incident);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user incidents
// @route   GET /api/incidents/user
// @access  Private
const getUserIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find({ reportedBy: req.user.id })
      .populate('reportedBy', 'name email')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });

    res.json({ incidents });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get incidents by town
// @route   GET /api/incidents/town/:town
// @access  Private
const getIncidentsByTown = async (req, res) => {
  try {
    const { town } = req.params;
    const { page = 1, limit = 10, status, category } = req.query;

    const query = { 'location.town': town };
    if (status) query.status = status;
    if (category) query.category = category;

    const incidents = await Incident.find(query)
      .populate('reportedBy', 'name email')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Incident.countDocuments(query);

    res.json({
      incidents,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update incident status
// @route   PATCH /api/incidents/:id/status
// @access  Private/Admin
const updateIncidentStatus = async (req, res) => {
  try {
    const { status, message } = req.body;

    const incident = await Incident.findById(req.params.id);
    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    incident.status = status;

    if (message) {
      incident.updates.push({
        message,
        updatedBy: req.user.id,
      });
    }

    await incident.save();

    res.json({
      success: true,
      incident
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createIncident,
  getIncidents,
  getIncident,
  getUserIncidents,
  getIncidentsByTown,
  updateIncident,
  updateIncidentStatus,
  deleteIncident,
};