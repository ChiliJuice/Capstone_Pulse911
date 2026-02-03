# PULSE 911 Admin Panel

A comprehensive web-based administrative interface for managing the PULSE 911 emergency reporting system.

## Features

- **Dashboard**: Real-time analytics and system overview
- **Incident Management**: View, update, and manage emergency incidents
- **User Management**: Administer user accounts and permissions
- **Authentication**: Secure admin login with JWT tokens
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Updates**: Live data synchronization

## Project Structure

```
admin/
├── public/                 # Static web files
│   ├── index.html         # Main HTML entry point
│   ├── admin-login.html   # Admin login page
│   ├── admin-register.html # Admin registration page
│   └── assets/            # Static assets
│       ├── css/           # Stylesheets
│       ├── js/            # Client-side JavaScript
│       ├── images/        # Images and icons
│       └── fonts/         # Font files
├── src/                   # Source code
│   ├── api/               # API layer
│   ├── auth/              # Authentication modules
│   ├── components/        # Reusable UI components
│   ├── dashboard/         # Dashboard page
│   ├── incidents/         # Incident management
│   ├── users/             # User management
│   ├── middleware/        # Client-side middleware
│   └── utils/             # Utility functions
└── README.md             # This file
```

## Setup Instructions

### Prerequisites

- Node.js 16+ and npm
- Running PULSE backend API server
- Modern web browser with ES6 modules support

### Installation

1. **Clone or navigate to the admin directory:**
   ```bash
   cd pulse/admin
   ```

2. **Install dependencies (if using a build system):**
   ```bash
   npm install
   ```

3. **Configure API endpoint:**
   - Open `src/utils/constants.js`
   - Update `API_BASE_URL` to match your backend server URL

4. **Start a local web server:**
   ```bash
   # Using Python (if available)
   python -m http.server 8080

   # Using Node.js http-server
   npx http-server public -p 8080

   # Using PHP
   php -S localhost:8080 -t public
   ```

5. **Access the admin panel:**
   - Open your browser and navigate to `http://localhost:8080`
   - You will be redirected to the login page

### Backend Configuration

Ensure your PULSE backend server is running and configured with:

- CORS enabled for the admin panel domain
- JWT authentication endpoints
- Admin-specific API routes
- File upload handling for incident media

## Usage

### Admin Registration

1. Navigate to the admin registration page
2. Enter your admin code (provided by system administrator)
3. Create your admin account with email and password
4. Log in using your credentials

### Dashboard

- View real-time statistics
- Monitor system health
- Access quick actions for common tasks

### Incident Management

- Browse all incidents with filtering and search
- View detailed incident information
- Update incident status and priority
- Assign incidents to responders
- View incident media and location data

### User Management

- View all registered users
- Manage user permissions
- Deactivate/reactivate accounts
- View user activity logs

## API Integration

The admin panel communicates with the backend through RESTful APIs:

### Authentication Endpoints
- `POST /api/auth/admin/login` - Admin login
- `POST /api/auth/admin/register` - Admin registration
- `GET /api/auth/verify` - Token verification
- `POST /api/auth/logout` - Logout

### Incident Endpoints
- `GET /api/incidents` - List incidents
- `GET /api/incidents/:id` - Get incident details
- `PUT /api/incidents/:id` - Update incident
- `DELETE /api/incidents/:id` - Delete incident

### User Endpoints
- `GET /api/users` - List users
- `GET /api/users/:id` - Get user details
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Dashboard Endpoints
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/dashboard/charts` - Chart data

## Development

### Adding New Features

1. **Create new page:**
   - Add HTML file in `public/`
   - Create corresponding JS module in `src/pages/`
   - Update router in `public/assets/js/app.js`

2. **Add new component:**
   - Create component class in `src/components/`
   - Export from `src/components/index.js`

3. **Add new API endpoint:**
   - Create API function in `src/api/`
   - Export from `src/api/index.js`

### Code Style

- Use ES6 modules for all JavaScript files
- Follow async/await pattern for API calls
- Use Bootstrap 5 classes for styling
- Implement proper error handling
- Add JSDoc comments for functions

### Building for Production

1. **Minify JavaScript and CSS files**
2. **Optimize images**
3. **Update API URLs for production**
4. **Enable service worker for caching (optional)**

## Security Considerations

- All API calls require valid JWT tokens
- Admin codes are required for registration
- Passwords must meet complexity requirements
- Session tokens expire after inactivity
- CORS is properly configured on the backend

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Troubleshooting

### Common Issues

1. **Login fails:**
   - Check backend server is running
   - Verify API_BASE_URL in constants.js
   - Check admin credentials

2. **Page not loading:**
   - Ensure web server is serving from `public/` directory
   - Check browser console for JavaScript errors
   - Verify ES6 module support

3. **API calls failing:**
   - Check network tab in browser dev tools
   - Verify CORS configuration on backend
   - Check JWT token validity

### Debug Mode

Enable debug logging by opening browser console and setting:
```javascript
localStorage.setItem('debug', 'true');
```

## Contributing

1. Follow the established code structure
2. Test all changes thoroughly
3. Update documentation as needed
4. Ensure responsive design works on mobile

## License

This project is part of the PULSE 911 system. See main project license for details.