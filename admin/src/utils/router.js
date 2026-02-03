// Simple client-side router
export class Router {
    constructor() {
        this.routes = [];
    }

    // Add a route
    addRoute(path, handler) {
        // Convert route with parameters (e.g., /incidents/:id) to regex
        const paramNames = [];
        const regexPath = path.replace(/:([^\/]+)/g, (match, paramName) => {
            paramNames.push(paramName);
            return '([^\/]+)';
        });

        this.routes.push({
            path,
            regex: new RegExp(`^${regexPath}$`),
            paramNames,
            handler
        });
    }

    // Navigate to a route
    navigate(path) {
        window.history.pushState(null, null, path);
        this.handleRoute();
    }

    // Handle current route
    handleRoute() {
        const currentPath = window.location.pathname.replace('/admin/public', '') || '/';
        const route = this.findRoute(currentPath);

        if (route) {
            const params = this.extractParams(currentPath, route);
            route.handler(params);
        } else {
            this.handle404();
        }
    }

    // Find matching route
    findRoute(path) {
        return this.routes.find(route => route.regex.test(path));
    }

    // Extract parameters from path
    extractParams(path, route) {
        const matches = path.match(route.regex);
        if (!matches) return {};

        const params = {};
        route.paramNames.forEach((paramName, index) => {
            params[paramName] = matches[index + 1];
        });

        return params;
    }

    // Handle 404
    handle404() {
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = `
            <div class="text-center mt-5">
                <h1 class="display-1">404</h1>
                <p class="lead">Page not found</p>
                <a href="/" class="btn btn-primary">Go Home</a>
            </div>
        `;
    }

    // Get current path
    getCurrentPath() {
        return window.location.pathname.replace('/admin/public', '') || '/';
    }

    // Check if path matches current route
    isActive(path) {
        const currentPath = this.getCurrentPath();
        return currentPath === path;
    }
}