// Navbar component
class Navbar {
    constructor() {
        this.createNavbar();
        this.initDropdown();
    }

    createNavbar() {
        const navbarHTML = `
            <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
                <div class="container-fluid">
                    <button class="btn btn-outline-secondary" id="sidebarToggle">
                        <i class="fas fa-bars"></i>
                    </button>

                    <div class="ms-auto d-flex align-items-center">
                        <div class="dropdown">
                            <button class="btn btn-outline-secondary dropdown-toggle" type="button" id="userDropdown" data-bs-toggle="dropdown">
                                <img src="../../public/assets/images/admin-avatar.png" alt="Admin" class="rounded-circle me-2" style="width: 30px; height: 30px;">
                                Admin
                            </button>
                            <ul class="dropdown-menu">
                                <li><a class="dropdown-item" href="#">Profile</a></li>
                                <li><a class="dropdown-item" href="#">Settings</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item" href="#" id="logoutBtn">Logout</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>
        `;

        document.body.insertAdjacentHTML('afterbegin', navbarHTML);
    }

    initDropdown() {
        // Handle logout
        document.getElementById('logoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                // Import Auth and call logout
                import('../auth/auth.js').then(module => {
                    module.default.logout();
                });
            }
        });

        // Toggle sidebar
        document.getElementById('sidebarToggle').addEventListener('click', () => {
            const sidebar = document.getElementById('sidebar');
            sidebar.classList.toggle('active');
        });
    }
}

export default Navbar;