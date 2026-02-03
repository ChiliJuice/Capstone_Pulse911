// Admin authentication logic
import authApi from '../api/auth.api.js';
import adminCode from './admin-code.js';

class Auth {
    constructor() {
        this.init();
    }

    init() {
        // Check if already logged in
        const token = localStorage.getItem('adminToken');
        if (token && window.location.pathname.includes('login')) {
            window.location.href = '../dashboard/dashboard.html';
            return;
        }

        // Initialize forms
        this.initLoginForm();
        this.initRegisterForm();
    }

    // Initialize login form
    initLoginForm() {
        const loginForm = document.getElementById('loginForm');
        if (!loginForm) return;

        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const adminCodeValue = document.getElementById('adminCode').value;

            try {
                // Validate admin code first
                if (!adminCode.validate(adminCodeValue)) {
                    throw new Error('Invalid admin code');
                }

                Utils.showLoader();

                const response = await authApi.login({
                    email,
                    password,
                    adminCode: adminCodeValue
                });

                // Store token
                localStorage.setItem('adminToken', response.token);

                Utils.showAlert('Login successful!', 'success');
                window.location.href = '../dashboard/dashboard.html';

            } catch (error) {
                Utils.showAlert(error.message, 'danger');
            } finally {
                Utils.hideLoader();
            }
        });
    }

    // Initialize register form
    initRegisterForm() {
        const registerForm = document.getElementById('registerForm');
        if (!registerForm) return;

        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const adminCodeValue = document.getElementById('adminCode').value;

            try {
                // Validate passwords match
                if (password !== confirmPassword) {
                    throw new Error('Passwords do not match');
                }

                // Validate admin code
                if (!adminCode.validate(adminCodeValue)) {
                    throw new Error('Invalid admin code');
                }

                Utils.showLoader();

                const response = await authApi.register({
                    name,
                    email,
                    password,
                    adminCode: adminCodeValue
                });

                Utils.showAlert('Registration successful! Please login.', 'success');
                setTimeout(() => {
                    window.location.href = 'admin-login.html';
                }, 2000);

            } catch (error) {
                Utils.showAlert(error.message, 'danger');
            } finally {
                Utils.hideLoader();
            }
        });
    }

    // Logout
    static async logout() {
        try {
            await authApi.logout();
        } catch (error) {
            console.error('Logout error:', error);
        }

        localStorage.removeItem('adminToken');
        window.location.href = 'admin-login.html';
    }
}

// Initialize auth when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Auth();
});

export default Auth;