const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

// Import routes
const authRoutes = require('./routes/auth.routes');
const incidentRoutes = require('./routes/incident.routes');
const hazardRoutes = require('./routes/hazard.routes');
const emergencyRoutes = require('./routes/emergency.routes');
const adminRoutes = require('./routes/admin.routes');

// Import middleware
const errorMiddleware = require('./middleware/error.middleware');
const rateLimit = require('./middleware/rateLimit');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
app.use('/api/', rateLimit);

// Swagger setup
const swaggerSetup = require('./config/swagger');
swaggerSetup(app);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/incidents', incidentRoutes);
app.use('/api/hazards', hazardRoutes);
app.use('/api/emergencies', emergencyRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// Error handling middleware
app.use(errorMiddleware);

module.exports = app;