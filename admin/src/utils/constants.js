// Application constants
const Constants = {
    // API endpoints
    API_BASE_URL: 'http://localhost:5000/api',

    // Status enums - Updated to match specification
    INCIDENT_STATUSES: {
        SUBMITTED: 'SUBMITTED',
        INVESTIGATING: 'INVESTIGATING',
        IN_PROGRESS: 'IN_PROGRESS',
        RESOLVED: 'RESOLVED',
        REJECTED: 'REJECTED'
    },

    USER_ROLES: {
        USER: 'USER',
        ADMIN: 'ADMIN'
    },

    // Pagination
    DEFAULT_PAGE_SIZE: 10,
    MAX_PAGE_SIZE: 100,

    // File upload - Updated to match specification
    MAX_IMAGE_SIZE: 5 * 1024 * 1024, // 5MB for images
    MAX_VIDEO_SIZE: 50 * 1024 * 1024, // 50MB for videos
    ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/jpg', 'image/png'],
    ALLOWED_VIDEO_TYPES: ['video/mp4', 'video/mov', 'video/avi'],
    MEDIA_FIELD_NAME: 'media', // Field name must be "media" as per spec

    // Local storage keys
    STORAGE_KEYS: {
        ADMIN_TOKEN: 'adminToken',
        ADMIN_CODE: 'adminCode',
        THEME: 'theme'
    },

    // Chart colors
    CHART_COLORS: [
        'rgb(255, 99, 132)',
        'rgb(54, 162, 235)',
        'rgb(255, 205, 86)',
        'rgb(75, 192, 192)',
        'rgb(153, 102, 255)',
        'rgb(255, 159, 64)'
    ]
};

export default Constants;