// Main application entry point
import { AuthService } from '../../src/auth/auth.service.js';
import { Router } from '../../src/utils/router.js';
import { Navbar } from '../../src/components/navbar.js';
import { Sidebar } from '../../src/components/sidebar.js';
import { Footer } from '../../src/components/footer.js';
import { Loader } from '../../src/components/loader.js';
import { Storage } from '../../src/utils/storage.js';
import { SocketService } from '../../src/utils/socket.js';

class App {
    constructor() {
        this.authService = new AuthService();
        this.router = new Router();
        this.navbar = new Navbar();
        this.sidebar = new Sidebar();
        this.footer = new Footer();
        this.loader = new Loader();
        this.socketService = SocketService;

        this.init();
    }

    async init() {
        try {
            // Show loading spinner
            this.loader.show('Initializing PULSE Admin Panel...');

            // Check authentication
            const isAuthenticated = await this.checkAuthentication();

            if (!isAuthenticated) {
                // Redirect to login
                window.location.href = './admin-login.html';
                return;
            }

            // Initialize socket service for real-time updates
            this.socketService.init();

            // Initialize components
            await this.initializeComponents();

            // Initialize router
            this.initializeRouter();

            // Hide loading spinner
            this.loader.hide();

            // Show main app
            document.getElementById('main-app').classList.remove('d-none');

        } catch (error) {
            console.error('Error initializing app:', error);
            this.loader.hide();
            this.showError('Failed to initialize application. Please refresh the page.');
        }
    }

    async checkAuthentication() {
        const token = Storage.getAdminToken();
        if (!token) {
            return false;
        }

        try {
            // Verify token with backend
            const response = await fetch('/api/auth/verify', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (response.ok) {
                return true;
            } else {
                // Token invalid, clear it
                Storage.removeAdminToken();
                return false;
            }
        } catch (error) {
            console.error('Error verifying authentication:', error);
            return false;
        }
    }

    async initializeComponents() {
        // Initialize navbar
        await this.navbar.init();

        // Initialize sidebar
        await this.sidebar.init();

        // Initialize footer
        await this.footer.init();
    }

    initializeRouter() {
        // Define routes
        this.router.addRoute('/', () => this.loadDashboard());
        this.router.addRoute('/dashboard', () => this.loadDashboard());
        this.router.addRoute('/incidents', () => this.loadIncidents());
        this.router.addRoute('/incidents/:id', (params) => this.loadIncidentDetail(params.id));
        this.router.addRoute('/users', () => this.loadUsers());
        this.router.addRoute('/profile', () => this.loadProfile());

        // Handle browser back/forward
        window.addEventListener('popstate', () => {
            this.router.handleRoute();
        });

        // Initial route
        this.router.handleRoute();
    }

    async loadDashboard() {
        const { DashboardPage } = await import('../../src/dashboard/dashboard.js');
        const dashboard = new DashboardPage();
        await dashboard.render();
    }

    async loadIncidents() {
        const { IncidentsPage } = await import('../../src/incidents/incidents.js');
        const incidents = new IncidentsPage();
        await incidents.render();
    }

    async loadIncidentDetail(id) {
        const { IncidentDetailPage } = await import('../../src/incidents/incident-detail.js');
        const incidentDetail = new IncidentDetailPage(id);
        await incidentDetail.render();
    }

    async loadUsers() {
        const { UsersPage } = await import('../../src/users/users.js');
        const users = new UsersPage();
        await users.render();
    }

    async loadProfile() {
        // Profile page would be implemented here
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = '<h1>Profile</h1><p>Profile page coming soon...</p>';
    }

    showError(message) {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="alert alert-danger m-4" role="alert">
                <h4 class="alert-heading">Error</h4>
                <p>${message}</p>
                <hr>
                <button class="btn btn-outline-danger" onclick="location.reload()">Refresh Page</button>
            </div>
        `;
    }

    // Global logout function
    static async logout() {
        try {
            await fetch('/api/auth/logout', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${Storage.getAdminToken()}`,
                    'Content-Type': 'application/json'
                }
            });
        } catch (error) {
            console.error('Error during logout:', error);
        }

        // Clear local storage
        Storage.clearUserData();

        // Redirect to login
        window.location.href = './admin-login.html';
    }
}

// Global logout function for navbar
window.logout = App.logout;

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new App();
});

// Export for potential use in other modules
export default App;