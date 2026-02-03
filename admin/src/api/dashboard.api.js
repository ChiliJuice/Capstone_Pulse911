// Dashboard API calls for stats and analytics
import api from './api.js';

class DashboardApi {
    // Get dashboard statistics
    async getStats() {
        return api.get('/admin/stats');
    }

    // Get recent incidents
    async getRecentIncidents(limit = 10) {
        return api.get('/admin/recent-incidents', { limit });
    }

    // Get incidents by status
    async getIncidentsByStatus() {
        return api.get('/admin/incidents-by-status');
    }

    // Get incidents over time (for charts)
    async getIncidentsOverTime(days = 30) {
        return api.get('/admin/incidents-over-time', { days });
    }

    // Get top reporting towns
    async getTopTowns(limit = 10) {
        return api.get('/admin/top-towns', { limit });
    }
}

const dashboardApi = new DashboardApi();
export default dashboardApi;