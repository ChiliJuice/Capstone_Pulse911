// Authentication guard middleware
import api from '../api/api.js';

class AuthGuard {
    // Check if user is authenticated
    static isAuthenticated() {
        const token = localStorage.getItem('adminToken');
        return !!token;
    }

    // Check if user has admin role (if needed)
    static isAdmin() {
        // In a real app, you'd decode the JWT and check the role
        // For now, just check if token exists
        return this.isAuthenticated();
    }

    // Redirect to login if not authenticated
    static requireAuth() {
        if (!this.isAuthenticated()) {
            window.location.href = '../auth/admin-login.html';
            return false;
        }
        return true;
    }

    // Redirect to login if not admin
    static requireAdmin() {
        if (!this.isAdmin()) {
            window.location.href = '../auth/admin-login.html';
            return false;
        }
        return true;
    }

    // Logout and redirect
    static logout() {
        localStorage.removeItem('adminToken');
        window.location.href = '../auth/admin-login.html';
    }

    // Get current user info from token (simplified)
    static getCurrentUser() {
        const token = localStorage.getItem('adminToken');
        if (!token) return null;

        try {
            // In a real app, decode JWT
            // For demo, return mock data
            return {
                id: 'admin1',
                name: 'Admin User',
                email: 'admin@pulse911.com',
                role: 'ADMIN'
            };
        } catch (error) {
            console.error('Error parsing token:', error);
            return null;
        }
    }
}

export default AuthGuard;