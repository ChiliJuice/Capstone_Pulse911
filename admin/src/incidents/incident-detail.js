// Incident detail page logic
import incidentsApi from '../api/incidents.api.js';
import { SocketService } from '../utils/index.js';
import Sidebar from '../components/sidebar.js';
import Navbar from '../components/navbar.js';
import Footer from '../components/footer.js';
import StatusBadge from '../components/status-badge.js';

class IncidentDetailPage {
    constructor() {
        this.sidebar = new Sidebar();
        this.navbar = new Navbar();
        this.footer = new Footer();
        this.incidentId = this.getIncidentId();
        this.incident = null;
        this.init();
    }

    getIncidentId() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('id');
    }

    async init() {
        if (!this.incidentId) {
            Utils.showAlert('No incident ID provided', 'danger');
            window.location.href = 'incidents.html';
            return;
        }

        // Initialize socket listeners for real-time updates
        this.initSocketListeners();

        try {
            Utils.showLoader();
            await this.loadIncident();
        } catch (error) {
            Utils.showAlert('Failed to load incident: ' + error.message, 'danger');
        } finally {
            Utils.hideLoader();
        }
    }

    // Initialize socket listeners for real-time updates
    initSocketListeners() {
        SocketService.onIncidentUpdate((data) => {
            if (data.incidentId === this.incidentId) {
                this.handleIncidentUpdate(data);
            }
        });
    }

    // Handle real-time incident updates
    handleIncidentUpdate(data) {
        const updatedIncident = data.incident;

        // Update the incident data
        this.incident.status = updatedIncident.status;
        this.incident.updatedAt = updatedIncident.updatedAt;

        // Add the new update to the updates array
        if (updatedIncident.updates && updatedIncident.updates.length > 0) {
            this.incident.updates.push(updatedIncident.updates[0]);
        }

        // Update UI elements
        this.updateStatusDisplay();
        this.updateTimeline();

        // Show notification
        Utils.showNotification(
            `Incident status updated to ${updatedIncident.status}`,
            'info'
        );
    }

    // Update status display in the UI
    updateStatusDisplay() {
        const statusContainer = document.getElementById('incidentStatus');
        if (statusContainer) {
            statusContainer.innerHTML = StatusBadge.render(this.incident.status);
        }

        const updatedTime = document.getElementById('updatedTime');
        if (updatedTime) {
            updatedTime.textContent = Utils.formatDate(this.incident.updatedAt);
        }
    }

    // Update the timeline with new updates
    updateTimeline() {
        const timeline = document.getElementById('incidentTimeline');
        if (timeline && this.incident.updates.length > 0) {
            const latestUpdate = this.incident.updates[this.incident.updates.length - 1];
            const timelineItem = this.createTimelineItem(latestUpdate);
            timeline.insertBefore(timelineItem, timeline.firstChild);
        }
    }

    async loadIncident() {
        const response = await incidentsApi.getIncident(this.incidentId);
        this.incident = response.data || response;

        this.renderIncident();
        this.renderMedia();
    }

    renderIncident() {
        document.getElementById('incidentTitle').textContent = this.incident.title;

        const detailsHTML = `
            <div class="row mb-3">
                <div class="col-md-6">
                    <strong>Status:</strong> ${StatusBadge.create(this.incident.status)}
                </div>
                <div class="col-md-6">
                    <strong>Town:</strong> ${this.incident.town || 'N/A'}
                </div>
            </div>
            <div class="row mb-3">
                <div class="col-md-6">
                    <strong>Reported By:</strong> ${this.incident.createdBy || 'Anonymous'}
                </div>
                <div class="col-md-6">
                    <strong>Reported:</strong> ${Utils.formatDate(this.incident.createdAt)}
                </div>
            </div>
            <div class="mb-3">
                <strong>Description:</strong>
                <p class="mt-2">${this.incident.description}</p>
            </div>
            <div class="mb-3">
                <strong>Category:</strong> ${this.incident.category || 'N/A'}
            </div>
            <div class="mb-3">
                <strong>Location:</strong> ${this.incident.location || 'N/A'}
            </div>
            ${this.incident.address ? `<div class="mb-3"><strong>Address:</strong> ${this.incident.address}</div>` : ''}
        `;

        document.getElementById('incidentDetails').innerHTML = detailsHTML;

        // Set current status in select
        document.getElementById('statusSelect').value = this.incident.status;
    }

    renderMedia() {
        const mediaContainer = document.getElementById('mediaContainer');

        if (!this.incident.media || this.incident.media.length === 0) {
            mediaContainer.innerHTML = '<p class="text-muted">No media attached</p>';
            return;
        }

        let mediaHTML = '';
        this.incident.media.forEach(media => {
            if (media.type === 'image') {
                mediaHTML += `<img src="${media.url}" class="img-fluid mb-2" alt="Incident media">`;
            } else if (media.type === 'video') {
                mediaHTML += `
                    <video controls class="w-100 mb-2">
                        <source src="${media.url}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                `;
            }
        });

        mediaContainer.innerHTML = mediaHTML;
    }

    async updateStatus() {
        const newStatus = document.getElementById('statusSelect').value;
        const notes = document.getElementById('statusNotes').value;

        if (newStatus === this.incident.status) {
            Utils.showAlert('Status unchanged', 'warning');
            return;
        }

        try {
            Utils.showLoader();
            await incidentsApi.updateStatus(this.incidentId, newStatus, notes);
            Utils.showAlert('Status updated successfully', 'success');

            // Reload incident
            await this.loadIncident();
        } catch (error) {
            Utils.showAlert('Failed to update status: ' + error.message, 'danger');
        } finally {
            Utils.hideLoader();
        }
    }
}

// Global functions
window.goBack = () => {
    window.location.href = 'incidents.html';
};

window.updateIncidentStatus = () => {
    // Get the instance and call updateStatus
    // This is a bit hacky, but works for this demo
    const page = window.incidentDetailPage;
    if (page) {
        page.updateStatus();
    }
};

// Initialize incident detail page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.incidentDetailPage = new IncidentDetailPage();
});