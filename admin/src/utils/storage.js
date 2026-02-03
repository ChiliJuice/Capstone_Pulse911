// Local storage management utilities
export class Storage {
    // Set item in localStorage
    static set(key, value) {
        try {
            const serializedValue = JSON.stringify(value);
            localStorage.setItem(key, serializedValue);
            return true;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return false;
        }
    }

    // Get item from localStorage
    static get(key, defaultValue = null) {
        try {
            const item = localStorage.getItem(key);
            if (item === null) {
                return defaultValue;
            }
            return JSON.parse(item);
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return defaultValue;
        }
    }

    // Remove item from localStorage
    static remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from localStorage:', error);
            return false;
        }
    }

    // Clear all localStorage
    static clear() {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    }

    // Check if key exists
    static has(key) {
        return localStorage.getItem(key) !== null;
    }

    // Get admin token
    static getAdminToken() {
        return this.get('adminToken');
    }

    // Set admin token
    static setAdminToken(token) {
        return this.set('adminToken', token);
    }

    // Remove admin token
    static removeAdminToken() {
        return this.remove('adminToken');
    }

    // Get admin code
    static getAdminCode() {
        return this.get('adminCode');
    }

    // Set admin code
    static setAdminCode(code) {
        return this.set('adminCode', code);
    }

    // Remove admin code
    static removeAdminCode() {
        return this.remove('adminCode');
    }

    // Get theme preference
    static getTheme() {
        return this.get('theme', 'light');
    }

    // Set theme preference
    static setTheme(theme) {
        return this.set('theme', theme);
    }

    // Get user preferences
    static getUserPreferences() {
        return this.get('userPreferences', {});
    }

    // Set user preferences
    static setUserPreferences(preferences) {
        return this.set('userPreferences', preferences);
    }

    // Update user preference
    static updateUserPreference(key, value) {
        const preferences = this.getUserPreferences();
        preferences[key] = value;
        return this.setUserPreferences(preferences);
    }

    // Get dashboard settings
    static getDashboardSettings() {
        return this.get('dashboardSettings', {
            refreshInterval: 30000, // 30 seconds
            itemsPerPage: 10,
            autoRefresh: true
        });
    }

    // Set dashboard settings
    static setDashboardSettings(settings) {
        return this.set('dashboardSettings', settings);
    }

    // Get table settings for a specific page
    static getTableSettings(page) {
        const allSettings = this.get('tableSettings', {});
        return allSettings[page] || {
            pageSize: 10,
            sortBy: 'createdAt',
            sortOrder: 'desc',
            filters: {}
        };
    }

    // Set table settings for a specific page
    static setTableSettings(page, settings) {
        const allSettings = this.get('tableSettings', {});
        allSettings[page] = settings;
        return this.set('tableSettings', allSettings);
    }

    // Clear all user data (logout)
    static clearUserData() {
        const keysToRemove = [
            'adminToken',
            'adminCode',
            'userPreferences',
            'dashboardSettings',
            'tableSettings'
        ];

        keysToRemove.forEach(key => this.remove(key));
        return true;
    }

    // Get storage size in bytes
    static getStorageSize() {
        let total = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                total += localStorage[key].length + key.length;
            }
        }
        return total;
    }

    // Check if storage is available
    static isStorageAvailable() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch {
            return false;
        }
    }
}