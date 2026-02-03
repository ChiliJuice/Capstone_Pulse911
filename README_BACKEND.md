# Pulse Backend API

Backend API for the Pulse disaster management mobile application and web admin dashboard.

## Features

- ✅ User authentication with OTP verification (email)
- ✅ JWT-based authorization with role-based access control
- ✅ Incident reporting with mandatory media uploads (images/videos)
- ✅ Hazard mapping with location-based filtering
- ✅ Emergency hotline directory
- ✅ Admin dashboard with statistics and incident management
- ✅ Cloudinary integration for media storage
- ✅ Rate limiting and security middleware
- ✅ Comprehensive Swagger API documentation
- ✅ Input validation and error handling

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with geospatial indexing
- **Mongoose** - ODM with schema validation
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Cloudinary** - Media storage and optimization
- **Multer** - Multipart file handling
- **Nodemailer** - OTP email delivery
- **Express Rate Limit** - DDoS protection
- **Swagger** - API documentation
- **Helmet** - Security headers
- **Morgan** - Request logging
- **CORS** - Cross-origin resource sharing

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user with OTP verification
- `POST /api/auth/verify-otp` - Verify email with OTP
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/forgot-password` - Request password reset OTP
- `POST /api/auth/reset-password` - Reset password with OTP

### Incidents (Core Feature)
- `POST /api/incidents` - Create incident report (media required)
- `GET /api/incidents` - Get all incidents with filtering
- `GET /api/incidents/user` - Get user's reported incidents
- `GET /api/incidents/town/:town` - Get incidents by town
- `GET /api/incidents/:id` - Get single incident
- `PATCH /api/incidents/:id/status` - Update incident status (Admin only)
- `PUT /api/incidents/:id` - Update incident details (Admin only)
- `DELETE /api/incidents/:id` - Delete incident (Admin only)

### Hazards
- `GET /api/hazards` - Get hazards with location/town filtering
- `GET /api/hazards/:id` - Get single hazard
- `POST /api/hazards` - Create hazard (Admin only)
- `PUT /api/hazards/:id` - Update hazard (Admin only)
- `DELETE /api/hazards/:id` - Delete hazard (Admin only)
- `POST /api/hazards/:id/news` - Add news to hazard (Admin only)

### Emergency Contacts
- `GET /api/emergencies` - Get emergency hotline numbers

### Admin Dashboard
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/users` - Get all users with pagination
- `PUT /api/admin/users/:id/role` - Update user role
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/incidents/stats` - Get incident statistics

## Security Features

- **JWT Authentication**: Bearer token-based auth with expiration
- **Role-Based Access**: USER and ADMIN roles with middleware enforcement
- **Password Security**: bcrypt hashing with salt rounds
- **OTP Verification**: 6-digit codes with 10-minute expiration
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Validation**: Comprehensive validation with custom error messages
- **Security Headers**: Helmet.js for XSS and security headers
- **CORS Protection**: Configured cross-origin policies
- **Request Logging**: Morgan for development logging

## Data Models

### User
- Personal info (name, email, phone)
- Authentication (password hash, verification status)
- Location (geospatial coordinates)
- Role (user/admin)
- Profile image URL

### Incident
- Report details (title, description, category, severity)
- Location (geospatial Point with address and town)
- Media (images and videos arrays from Cloudinary)
- Status tracking (reported → investigating → resolved)
- Reporter and assignee references
- Update history with timestamps

### Hazard
- Hazard details (type, severity, description)
- Location (geospatial with radius)
- Time range (start/end dates)
- Status (active/warning/resolved)
- News integration array

### OTP
- Email verification codes
- Type (verification/reset)
- Expiration (TTL indexed)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Cloudinary account for media storage
- Email service for OTP delivery

### Installation

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd pulse-backend
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Required Environment Variables**
   ```env
   NODE_ENV=development
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/pulse
   JWT_SECRET=your_secure_jwt_secret
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Access API Documentation**
   - Server: `http://localhost:5000`
   - API Docs: `http://localhost:5000/api-docs`

## Project Architecture

```
src/
├── app.js                 # Express app configuration
├── server.js              # Server entry point with DB connection
├── config/
│   ├── db.js              # MongoDB connection
│   ├── cloudinary.js      # Media storage configuration
│   └── swagger.js         # API documentation setup
├── models/                # Mongoose schemas
│   ├── User.js
│   ├── Incident.js
│   ├── Hazard.js
│   └── Otp.js
├── controllers/           # Business logic
│   ├── auth.controller.js
│   ├── incident.controller.js
│   ├── hazard.controller.js
│   ├── emergency.controller.js
│   └── admin.controller.js
├── routes/                # API route definitions
│   ├── auth.routes.js
│   ├── incident.routes.js
│   ├── hazard.routes.js
│   ├── emergency.routes.js
│   └── admin.routes.js
├── middleware/            # Custom middleware
│   ├── auth.middleware.js
│   ├── role.middleware.js
│   ├── rateLimit.js
│   └── error.middleware.js
└── utils/                 # Helper utilities
    ├── generateOtp.js
    ├── sendOtp.js
    └── upload.js
```

## Available Scripts

- `npm start` - Production server
- `npm run dev` - Development server with auto-reload
- `npm test` - Run test suite

## API Response Format

All API responses follow a consistent format:

**Success Response:**
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

## Deployment

1. Set `NODE_ENV=production` in environment
2. Configure production MongoDB URI
3. Set up Cloudinary production credentials
4. Configure production email service
5. Use process manager like PM2 for production

## License

ISC License - See LICENSE file for details.