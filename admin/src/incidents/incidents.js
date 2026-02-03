// Incidents page logic
import incidentsApi from '../api/incidents.api.js';
import { SocketService } from '../utils/index.js';
import Sidebar from '../components/sidebar.js';
import Navbar from '../components/navbar.js';
import Footer from '../components/footer.js';
import StatusBadge from '../components/status-badge.js';
import Modal from '../components/modal.js';

class IncidentsPage {
    constructor() {
        this.sidebar = new Sidebar();
        this.navbar = new Navbar();
        this.footer = new Footer();
        this.currentPage = 1;
        this.pageSize = 10;
        this.currentFilter = '';
        this.searchQuery = '';
        this.init();
    }

    async init() {
        this.initEventListeners();
        this.initSocketListeners();
        await this.loadIncidents();
    }

    // Initialize socket listeners for real-time updates
    initSocketListeners() {
        // Listen for incident updates
        SocketService.onIncidentUpdate((data) => {
            this.handleIncidentUpdate(data);
        });

        // Listen for new incidents
        SocketService.onNewIncident((data) => {
            this.handleNewIncident(data);
        });
    }

    // Handle real-time incident status updates
    handleIncidentUpdate(data) {
        const incidentId = data.incidentId;
        const updatedIncident = data.incident;

        // Find and update the incident in the current view
        const incidentRow = document.querySelector(`[data-incident-id="${incidentId}"]`);
        if (incidentRow) {
            // Update status badge
            const statusCell = incidentRow.querySelector('.status-badge');
            if (statusCell) {
                statusCell.outerHTML = StatusBadge.render(updatedIncident.status);
            }

            // Update updated time
            const timeCell = incidentRow.querySelector('.updated-time');
            if (timeCell) {
                timeCell.textContent = Utils.formatDate(updatedIncident.updatedAt);
            }

            // Show notification
            Utils.showNotification(
                `Incident "${updatedIncident.title}" status updated to ${updatedIncident.status}`,
                'info'
            );
        }
    }

    // Handle new incident notifications
    handleNewIncident(data) {
        const incident = data.incident;

        // Show notification for new incident
        Utils.showNotification(
            `New incident reported: "${incident.title}" in ${incident.town}`,
            'warning'
        );

        // Optionally refresh the incidents list if we're on the first page
        if (this.currentPage === 1) {
            this.loadIncidents();
        }
    }

    initEventListeners() {
        // Status filter
        document.getElementById('statusFilter').addEventListener('change', (e) => {
            this.currentFilter = e.target.value;
            this.currentPage = 1;
            this.loadIncidents();
        });

        // Search input
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchQuery = e.target.value;
            this.currentPage = 1;
            this.loadIncidents();
        });
    }

    async loadIncidents() {
        try {
            Utils.showLoader();

            const params = {
                page: this.currentPage,
                limit: this.pageSize
            };

            if (this.currentFilter) params.status = this.currentFilter;
            if (this.searchQuery) params.search = this.searchQuery;

            const response = await incidentsApi.getIncidents(params);
            const { incidents, total, totalPages } = response.data || response;

            this.renderIncidents(incidents);
            this.renderPagination(totalPages);

        } catch (error) {
            Utils.showAlert('Failed to load incidents: ' + error.message, 'danger');
        } finally {
            Utils.hideLoader();
        }
    }

    renderIncidents(incidents) {
        const tbody = document.querySelector('#incidentsTable tbody');
        tbody.innerHTML = '';

        if (!incidents || incidents.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">No incidents found</td></tr>';
            return;
        }

        incidents.forEach(incident => {
            const row = `
                <tr>
                    <td>${incident.id || incident._id}</td>
                    <td>${incident.title}</td>
                    <td>${StatusBadge.create(incident.status)}</td>
                    <td>${incident.town || 'N/A'}</td>
                    <td>${incident.createdBy || 'Anonymous'}</td>
                    <td>${Utils.formatDate(incident.createdAt)}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary me-1" onclick="viewIncident('${incident.id || incident._id}')">
                            View
                        </button>
                        <button class="btn btn-sm btn-outline-warning me-1" onclick="updateStatus('${incident.id || incident._id}', '${incident.status}')">
                            Update
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteIncident('${incident.id || incident._id}')">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
            tbody.insertAdjacentHTML('beforeend', row);
        });
    }

    renderPagination(totalPages) {
        const pagination = document.getElementById('pagination');
        pagination.innerHTML = '';

        for (let i = 1; i <= totalPages; i++) {
            const li = document.createElement('li');
            li.className = `page-item ${i === this.currentPage ? 'active' : ''}`;

            const link = document.createElement('a');
            link.className = 'page-link';
            link.href = '#';
            link.textContent = i;
            link.addEventListener('click', (e) => {
                e.preventDefault();
                this.currentPage = i;
                this.loadIncidents();
            });

            li.appendChild(link);
            pagination.appendChild(li);
        }
    }
}

// Global functions for actions
window.viewIncident = (id) => {
    window.location.href = `incident-detail.html?id=${id}`;
};

window.updateStatus = async (id, currentStatus) => {
    const newStatus = prompt('Enter new status (submitted/investigating/resolved/closed):', currentStatus);
    if (!newStatus || newStatus === currentStatus) return;

    try {
        Utils.showLoader();
        await incidentsApi.updateStatus(id, newStatus);
        Utils.showAlert('Status updated successfully', 'success');
        // Reload incidents
        window.location.reload();
    } catch (error) {
        Utils.showAlert('Failed to update status: ' + error.message, 'danger');
    } finally {
        Utils.hideLoader();
    }
};

window.deleteIncident = async (id) => {
    if (!confirm('Are you sure you want to delete this incident?')) return;

    try {
        Utils.showLoader();
        await incidentsApi.deleteIncident(id);
        Utils.showAlert('Incident deleted successfully', 'success');
        // Reload incidents
        window.location.reload();
    } catch (error) {
        Utils.showAlert('Failed to delete incident: ' + error.message, 'danger');
    } finally {
        Utils.hideLoader();
    }
};

// Initialize incidents page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new IncidentsPage();
});