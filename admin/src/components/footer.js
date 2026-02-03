// Footer component
class Footer {
    constructor() {
        this.createFooter();
    }

    createFooter() {
        const footerHTML = `
            <footer class="bg-white text-center text-muted py-3 mt-5 border-top">
                <div class="container">
                    <p class="mb-0">&copy; 2024 PULSE 911 Admin Panel. All rights reserved.</p>
                </div>
            </footer>
        `;

        document.body.insertAdjacentHTML('beforeend', footerHTML);
    }
}

export default Footer;