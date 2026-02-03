// Admin authentication API calls
import api from './api.js';

class AuthApi {
    // Admin login
    async login(credentials) {
        return api.post('/auth/admin/login', credentials);
    }

    // Admin registration with code
    async register(adminData) {
        return api.post('/auth/admin/register', adminData);
    }

    // Validate admin code
    async validateCode(code) {
        return api.post('/auth/admin/validate-code', { code });
    }

    // Get current admin profile
    async getProfile() {
        return api.get('/auth/admin/profile');
    }

    // Update admin profile
    async updateProfile(profileData) {
        return api.put('/auth/admin/profile', profileData);
    }

    // Logout
    async logout() {
        return api.post('/auth/admin/logout');
    }
}

const authApi = new AuthApi();
export default authApi;