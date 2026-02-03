// Socket.IO service for real-time communication in admin panel
class SocketService {
    constructor() {
        this.socket = null;
        this.isConnected = false;
        this.incidentUpdateCallbacks = [];
        this.newIncidentCallbacks = [];
    }

    // Initialize socket connection
    init() {
        const token = Storage.getAdminToken();
        if (!token) {
            console.warn('No admin token available for socket connection');
            return;
        }

        this.socket = io('http://localhost:5000', {
            auth: {
                token: token
            },
            transports: ['websocket', 'polling']
        });

        this.setupEventListeners();
    }

    // Set up socket event listeners
    setupEventListeners() {
        if (!this.socket) return;

        // Connection events
        this.socket.on('connect', () => {
            console.log('Admin socket connected');
            this.isConnected = true;
        });

        this.socket.on('disconnect', () => {
            console.log('Admin socket disconnected');
            this.isConnected = false;
        });

        this.socket.on('connect_error', (error) => {
            console.error('Admin socket connection error:', error);
            this.isConnected = false;
        });

        // Incident update events
        this.socket.on('incident:update', (data) => {
            console.log('Incident update received:', data);
            this.incidentUpdateCallbacks.forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error('Error in incident update callback:', error);
                }
            });
        });

        // New incident notification
        this.socket.on('new-incident', (data) => {
            console.log('New incident reported:', data);
            this.newIncidentCallbacks.forEach(callback => {
                try {
                    callback(data);
                } catch (error) {
                    console.error('Error in new incident callback:', error);
                }
            });
        });

        // Error handling
        this.socket.on('error', (error) => {
            console.error('Socket error:', error);
        });
    }

    // Register callback for incident updates
    onIncidentUpdate(callback) {
        this.incidentUpdateCallbacks.push(callback);
    }

    // Register callback for new incidents
    onNewIncident(callback) {
        this.newIncidentCallbacks.push(callback);
    }

    // Update incident status (admin only)
    updateIncidentStatus(incidentId, newStatus, message = null) {
        if (!this.socket || !this.isConnected) {
            console.warn('Socket not connected, cannot update incident status');
            return false;
        }

        this.socket.emit('update-incident-status', {
            incidentId: incidentId,
            newStatus: newStatus,
            message: message || `Status changed to ${newStatus}`
        });

        return true;
    }

    // Disconnect socket
    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
            this.isConnected = false;
        }
    }

    // Reconnect socket (useful after token refresh)
    reconnect() {
        this.disconnect();
        this.init();
    }
}

// Create singleton instance
const socketService = new SocketService();

export default socketService;