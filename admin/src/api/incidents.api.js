// Incidents API calls
import api from './api.js';

class IncidentsApi {
    // Get all incidents with filters
    async getIncidents(params = {}) {
        return api.get('/incidents', params);
    }

    // Get incident by ID
    async getIncident(id) {
        return api.get(`/incidents/${id}`);
    }

    // Update incident status
    async updateStatus(id, status, notes = '') {
        return api.put(`/incidents/${id}/status`, { status, notes });
    }

    // Delete incident
    async deleteIncident(id) {
        return api.delete(`/incidents/${id}`);
    }

    // Get incidents by town
    async getIncidentsByTown(town) {
        return api.get('/incidents/town', { town });
    }

    // Get incident statistics
    async getStats() {
        return api.get('/incidents/stats');
    }
}

const incidentsApi = new IncidentsApi();
export default incidentsApi;