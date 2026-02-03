// Users page logic
import Sidebar from '../components/sidebar.js';
import Navbar from '../components/navbar.js';
import Footer from '../components/footer.js';

class UsersPage {
    constructor() {
        this.sidebar = new Sidebar();
        this.navbar = new Navbar();
        this.footer = new Footer();
        this.currentPage = 1;
        this.pageSize = 10;
        this.searchQuery = '';
        this.init();
    }

    async init() {
        this.initEventListeners();
        await this.loadUsers();
    }

    initEventListeners() {
        // Search input
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.searchQuery = e.target.value;
            this.currentPage = 1;
            this.loadUsers();
        });
    }

    async loadUsers() {
        try {
            Utils.showLoader();

            // Mock data for demo - in real app, this would call an API
            const mockUsers = [
                {
                    id: '1',
                    name: 'John Doe',
                    email: 'john@example.com',
                    role: 'USER',
                    createdAt: new Date().toISOString(),
                    isActive: true
                },
                {
                    id: '2',
                    name: 'Jane Smith',
                    email: 'jane@example.com',
                    role: 'USER',
                    createdAt: new Date().toISOString(),
                    isActive: true
                },
                {
                    id: '3',
                    name: 'Admin User',
                    email: 'admin@pulse911.com',
                    role: 'ADMIN',
                    createdAt: new Date().toISOString(),
                    isActive: true
                }
            ];

            // Filter users based on search
            let filteredUsers = mockUsers;
            if (this.searchQuery) {
                filteredUsers = mockUsers.filter(user =>
                    user.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                    user.email.toLowerCase().includes(this.searchQuery.toLowerCase())
                );
            }

            this.renderUsers(filteredUsers);
            this.renderPagination(Math.ceil(filteredUsers.length / this.pageSize));

        } catch (error) {
            Utils.showAlert('Failed to load users: ' + error.message, 'danger');
        } finally {
            Utils.hideLoader();
        }
    }

    renderUsers(users) {
        const tbody = document.querySelector('#usersTable tbody');
        tbody.innerHTML = '';

        if (!users || users.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">No users found</td></tr>';
            return;
        }

        const startIndex = (this.currentPage - 1) * this.pageSize;
        const endIndex = startIndex + this.pageSize;
        const pageUsers = users.slice(startIndex, endIndex);

        pageUsers.forEach(user => {
            const statusBadge = user.isActive ?
                '<span class="badge bg-success">Active</span>' :
                '<span class="badge bg-danger">Inactive</span>';

            const roleBadge = user.role === 'ADMIN' ?
                '<span class="badge bg-warning">Admin</span>' :
                '<span class="badge bg-info">User</span>';

            const row = `
                <tr>
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>${roleBadge}</td>
                    <td>${Utils.formatDate(user.createdAt)}</td>
                    <td>${statusBadge}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary me-1" onclick="viewUser('${user.id}')">
                            View
                        </button>
                        <button class="btn btn-sm btn-outline-warning me-1" onclick="editUser('${user.id}')">
                            Edit
                        </button>
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteUser('${user.id}')">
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
                this.loadUsers();
            });

            li.appendChild(link);
            pagination.appendChild(li);
        }
    }
}

// Global functions for actions
window.viewUser = (id) => {
    Utils.showAlert(`View user ${id} - Feature coming soon!`, 'info');
};

window.editUser = (id) => {
    Utils.showAlert(`Edit user ${id} - Feature coming soon!`, 'info');
};

window.deleteUser = (id) => {
    if (confirm('Are you sure you want to delete this user?')) {
        Utils.showAlert(`Delete user ${id} - Feature coming soon!`, 'info');
    }
};

// Initialize users page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new UsersPage();
});