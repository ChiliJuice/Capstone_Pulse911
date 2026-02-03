// Dashboard page logic
import dashboardApi from '../api/dashboard.api.js';
import Sidebar from '../components/sidebar.js';
import Navbar from '../components/navbar.js';
import Footer from '../components/footer.js';
import StatusBadge from '../components/status-badge.js';

class Dashboard {
    constructor() {
        this.sidebar = new Sidebar();
        this.navbar = new Navbar();
        this.footer = new Footer();
        this.incidentsChart = null;
        this.statusChart = null;
        this.init();
    }

    async init() {
        try {
            Utils.showLoader();

            // Load dashboard data
            await Promise.all([
                this.loadStats(),
                this.loadRecentIncidents(),
                this.loadCharts()
            ]);

            // Set current date
            this.setCurrentDate();

        } catch (error) {
            Utils.showAlert('Failed to load dashboard data: ' + error.message, 'danger');
        } finally {
            Utils.hideLoader();
        }
    }

    async loadStats() {
        try {
            const response = await dashboardApi.getStats();
            const stats = response.data || response;

            const statsHTML = `
                <div class="col-md-3">
                    <div class="card text-center">
                        <div class="card-body">
                            <h3 class="text-primary">${stats.totalIncidents || 0}</h3>
                            <p class="mb-0">Total Incidents</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card text-center">
                        <div class="card-body">
                            <h3 class="text-warning">${stats.pendingIncidents || 0}</h3>
                            <p class="mb-0">Pending</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card text-center">
                        <div class="card-body">
                            <h3 class="text-info">${stats.resolvedIncidents || 0}</h3>
                            <p class="mb-0">Resolved</p>
                        </div>
                    </div>
                </div>
                <div class="col-md-3">
                    <div class="card text-center">
                        <div class="card-body">
                            <h3 class="text-success">${stats.activeUsers || 0}</h3>
                            <p class="mb-0">Active Users</p>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('statsCards').innerHTML = statsHTML;
        } catch (error) {
            console.error('Failed to load stats:', error);
        }
    }

    async loadRecentIncidents() {
        try {
            const response = await dashboardApi.getRecentIncidents(5);
            const incidents = response.data || response;

            const tbody = document.querySelector('#recentIncidentsTable tbody');
            tbody.innerHTML = '';

            incidents.forEach(incident => {
                const row = `
                    <tr>
                        <td>${incident.id || incident._id}</td>
                        <td>${incident.title}</td>
                        <td>${StatusBadge.create(incident.status)}</td>
                        <td>${incident.town || 'N/A'}</td>
                        <td>${Utils.formatDate(incident.createdAt)}</td>
                        <td>
                            <button class="btn btn-sm btn-outline-primary" onclick="viewIncident('${incident.id || incident._id}')">
                                View
                            </button>
                        </td>
                    </tr>
                `;
                tbody.insertAdjacentHTML('beforeend', row);
            });
        } catch (error) {
            console.error('Failed to load recent incidents:', error);
        }
    }

    async loadCharts() {
        try {
            // Load incidents over time
            const timeData = await dashboardApi.getIncidentsOverTime();
            this.createIncidentsChart(timeData.data || timeData);

            // Load incidents by status
            const statusData = await dashboardApi.getIncidentsByStatus();
            this.createStatusChart(statusData.data || statusData);
        } catch (error) {
            console.error('Failed to load charts:', error);
        }
    }

    createIncidentsChart(data) {
        const ctx = document.getElementById('incidentsChart').getContext('2d');
        this.incidentsChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels || [],
                datasets: [{
                    label: 'Incidents',
                    data: data.values || [],
                    borderColor: 'rgb(75, 192, 192)',
                    tension: 0.1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    createStatusChart(data) {
        const ctx = document.getElementById('statusChart').getContext('2d');
        this.statusChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: data.labels || [],
                datasets: [{
                    data: data.values || [],
                    backgroundColor: [
                        'rgb(255, 99, 132)',
                        'rgb(54, 162, 235)',
                        'rgb(255, 205, 86)',
                        'rgb(75, 192, 192)'
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        });
    }

    setCurrentDate() {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('currentDate').textContent = now.toLocaleDateString('en-US', options);
    }
}

// Global function for viewing incidents
window.viewIncident = (id) => {
    window.location.href = `../incidents/incident-detail.html?id=${id}`;
};

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Dashboard();
});