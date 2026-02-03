const User = require('../models/User');
const Incident = require('../models/Incident');
const Hazard = require('../models/Hazard');

// @desc    Get dashboard stats
// @route   GET /api/admin/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalIncidents = await Incident.countDocuments();
    const activeIncidents = await Incident.countDocuments({ status: { $ne: 'resolved' } });
    const totalHazards = await Hazard.countDocuments();
    const activeHazards = await Hazard.countDocuments({ status: 'active' });

    // Recent incidents
    const recentIncidents = await Incident.find()
      .populate('reportedBy', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    // Recent hazards
    const recentHazards = await Hazard.find()
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      stats: {
        totalUsers,
        totalIncidents,
        activeIncidents,
        totalHazards,
        activeHazards,
      },
      recentIncidents,
      recentHazards,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, role } = req.query;

    const query = {};
    if (role) query.role = role;

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await User.countDocuments(query);

    res.json({
      users,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update incident status (Admin only)
// @route   PUT /api/admin/incidents/:id/status
// @access  Private/Admin
const updateIncidentStatus = async (req, res) => {
  try {
    const { status, message, assignedTo } = req.body;
    const incidentId = req.params.id;

    // Validate status against allowed enum values
    const validStatuses = Object.values(require('../models/Incident').getStatuses());
    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed values: ${validStatuses.join(', ')}`
      });
    }

    // Build update object
    const updateData = {
      status,
      updatedAt: new Date()
    };

    // Add assignment if provided
    if (assignedTo) {
      updateData.assignedTo = assignedTo;
    }

    // Add resolution if status is RESOLVED
    if (status === 'RESOLVED' && message) {
      updateData.resolution = message;
    }

    // Create update log entry
    const updateEntry = {
      message: message || `Status changed to ${status}`,
      updatedBy: req.user.id,
      timestamp: new Date()
    };

    // Update incident
    const incident = await Incident.findByIdAndUpdate(
      incidentId,
      {
        ...updateData,
        $push: { updates: updateEntry }
      },
      { new: true, runValidators: true }
    ).populate('reportedBy', 'name email')
      .populate('assignedTo', 'name email')
      .populate('updates.updatedBy', 'name email');

    if (!incident) {
      return res.status(404).json({
        success: false,
        message: 'Incident not found'
      });
    }

    // Emit real-time update via Socket.IO
    const io = req.app.get('io');
    if (io) {
      const updateData = {
        incidentId,
        incident: {
          id: incident._id,
          title: incident.title,
          status: incident.status,
          category: incident.category,
          location: incident.location,
          assignedTo: incident.assignedTo,
          updatedAt: incident.updatedAt,
          updates: incident.updates.slice(-1) // Only the latest update
        }
      };

      // Notify the user who reported the incident
      io.to(`user:${incident.reportedBy._id}`).emit('incident:update', updateData);

      // Notify all admins
      io.to('admin').emit('incident:update', updateData);

      // Notify users in the same town
      if (incident.location && incident.location.town) {
        io.to(`town:${incident.location.town}`).emit('incident:update', updateData);
      }
    }

    res.json({
      success: true,
      message: 'Incident status updated successfully',
      incident
    });
  } catch (error) {
    console.error('Error updating incident status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update incident status',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

module.exports = {
  getDashboardStats,
  getUsers,
  updateUserRole,
  deleteUser,
  getIncidentStats,
  updateIncidentStatus,
};