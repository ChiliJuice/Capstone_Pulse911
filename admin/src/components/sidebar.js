// Sidebar component
class Sidebar {
    constructor() {
        this.createSidebar();
        this.initNavigation();
    }

    createSidebar() {
        const sidebarHTML = `
            <nav id="sidebar" class="sidebar">
                <div class="sidebar-header p-3">
                    <img src="../../public/assets/images/logo.png" alt="PULSE 911" class="img-fluid mb-2">
                    <h5>Admin Panel</h5>
                </div>
                <ul class="list-unstyled components">
                    <li class="active">
                        <a href="../dashboard/dashboard.html">
                            <i class="fas fa-tachometer-alt"></i> Dashboard
                        </a>
                    </li>
                    <li>
                        <a href="../incidents/incidents.html">
                            <i class="fas fa-exclamation-triangle"></i> Incidents
                        </a>
                    </li>
                    <li>
                        <a href="../users/users.html">
                            <i class="fas fa-users"></i> Users
                        </a>
                    </li>
                    <li>
                        <a href="#adminSubmenu" data-bs-toggle="collapse" aria-expanded="false">
                            <i class="fas fa-cog"></i> Admin
                        </a>
                        <ul class="collapse list-unstyled" id="adminSubmenu">
                            <li>
                                <a href="#">Settings</a>
                            </li>
                            <li>
                                <a href="#">Logs</a>
                            </li>
                        </ul>
                    </li>
                </ul>
            </nav>
        `;

        document.body.insertAdjacentHTML('afterbegin', sidebarHTML);
    }

    initNavigation() {
        // Highlight current page in sidebar
        const currentPath = window.location.pathname;
        const sidebarLinks = document.querySelectorAll('#sidebar a');

        sidebarLinks.forEach(link => {
            if (link.getAttribute('href') && currentPath.includes(link.getAttribute('href'))) {
                link.parentElement.classList.add('active');
            }
        });
    }
}

export default Sidebar;