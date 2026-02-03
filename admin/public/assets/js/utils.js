// Utility functions for admin panel
const Utils = {
    // Format date to readable string
    formatDate: (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
    },

    // Show loading spinner
    showLoader: () => {
        const loader = document.getElementById('loader');
        if (loader) loader.style.display = 'block';
    },

    // Hide loading spinner
    hideLoader: () => {
        const loader = document.getElementById('loader');
        if (loader) loader.style.display = 'none';
    },

    // Show alert message
    showAlert: (message, type = 'info') => {
        const alertDiv = document.createElement('div');
        alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
        alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.insertBefore(alertDiv, document.body.firstChild);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.remove();
            }
        }, 5000);
    }
};

// Export for modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Utils;
}