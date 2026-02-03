// Status badge component
class StatusBadge {
    static create(status) {
        const badgeClass = this.getBadgeClass(status);
        return `<span class="status-badge ${badgeClass}">${status}</span>`;
    }

    static getBadgeClass(status) {
        const statusMap = {
            'submitted': 'status-submitted',
            'investigating': 'status-investigating',
            'resolved': 'status-resolved',
            'closed': 'status-closed',
            'active': 'status-submitted',
            'pending': 'status-investigating'
        };

        return statusMap[status.toLowerCase()] || 'status-closed';
    }
}

export default StatusBadge;