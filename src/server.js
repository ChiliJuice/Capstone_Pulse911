require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const http = require('http');
const socketIo = require('socket.io');
const jwt = require('jsonwebtoken');

// Create HTTP server
const server = http.createServer(app);

// Initialize Socket.IO with CORS configuration
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Store connected users and their socket IDs
const connectedUsers = new Map(); // userId -> socketId
const connectedAdmins = new Set(); // Set of admin socket IDs

// Socket.IO middleware for authentication
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    if (!token) {
      return next(new Error('Authentication token required'));
    }

    // Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    socket.userId = decoded.id;
    socket.userRole = decoded.role;
    next();
  } catch (error) {
    next(new Error('Invalid authentication token'));
  }
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log(`User ${socket.userId} connected with role: ${socket.userRole}`);

  // Store user connection
  connectedUsers.set(socket.userId, socket.id);

  // Join user-specific room
  socket.join(`user:${socket.userId}`);

  // Join admin room if user is admin
  if (socket.userRole === 'ADMIN') {
    socket.join('admin');
    connectedAdmins.add(socket.id);
    console.log(`Admin ${socket.userId} joined admin room`);
  }

  // Join town-specific room if user has location context
  socket.on('join-town', (townName) => {
    socket.join(`town:${townName}`);
    console.log(`User ${socket.userId} joined town: ${townName}`);
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log(`User ${socket.userId} disconnected`);
    connectedUsers.delete(socket.userId);
    connectedAdmins.delete(socket.id);
  });

  // Handle incident status updates (admin only)
  socket.on('update-incident-status', async (data) => {
    try {
      if (socket.userRole !== 'ADMIN') {
        socket.emit('error', { message: 'Unauthorized: Admin access required' });
        return;
      }

      const { incidentId, newStatus, message } = data;

      // Import Incident model dynamically to avoid circular dependencies
      const Incident = require('./models/Incident');

      // Update incident status
      const incident = await Incident.findByIdAndUpdate(
        incidentId,
        {
          status: newStatus,
          $push: {
            updates: {
              message: message || `Status changed to ${newStatus}`,
              updatedBy: socket.userId,
              timestamp: new Date()
            }
          }
        },
        { new: true }
      ).populate('reportedBy', 'name email');

      if (!incident) {
        socket.emit('error', { message: 'Incident not found' });
        return;
      }

      // Emit real-time update to relevant parties
      const updateData = {
        incidentId,
        incident: {
          id: incident._id,
          title: incident.title,
          status: incident.status,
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

      // Confirm update to the admin who made the change
      socket.emit('incident-status-updated', {
        success: true,
        incidentId,
        newStatus
      });

    } catch (error) {
      console.error('Error updating incident status:', error);
      socket.emit('error', { message: 'Failed to update incident status' });
    }
  });
});

// Make io instance available to routes/controllers
app.set('io', io);

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

server.listen(PORT, () => {
  console.log(`🚀 PULSE 911 Server running on port ${PORT}`);
  console.log(`📚 API Documentation available at http://localhost:${PORT}/api-docs`);
  console.log(`🔴 Socket.IO server initialized for real-time updates`);
});