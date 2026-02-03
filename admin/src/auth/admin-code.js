// Admin code validation
class AdminCode {
    constructor() {
        // In production, this should be fetched from server or environment
        this.validCodes = [
            'PULSE911ADMIN2024',
            'ADMINCODE123',
            'LIFETIMEADMIN'
        ];
    }

    // Validate admin code
    validate(code) {
        return this.validCodes.includes(code.toUpperCase());
    }

    // Add new admin code (for testing)
    addCode(code) {
        if (!this.validCodes.includes(code.toUpperCase())) {
            this.validCodes.push(code.toUpperCase());
            return true;
        }
        return false;
    }

    // Remove admin code
    removeCode(code) {
        const index = this.validCodes.indexOf(code.toUpperCase());
        if (index > -1) {
            this.validCodes.splice(index, 1);
            return true;
        }
        return false;
    }
}

const adminCode = new AdminCode();
export default adminCode;