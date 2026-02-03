// Rate limiting middleware (client-side)
class RateLimit {
    constructor(maxRequests = 10, windowMs = 60000) {
        this.maxRequests = maxRequests;
        this.windowMs = windowMs;
        this.requests = [];
    }

    // Check if request should be allowed
    canMakeRequest() {
        const now = Date.now();

        // Remove old requests outside the window
        this.requests = this.requests.filter(time => now - time < this.windowMs);

        // Check if under limit
        if (this.requests.length < this.maxRequests) {
            this.requests.push(now);
            return true;
        }

        return false;
    }

    // Get remaining requests
    getRemainingRequests() {
        const now = Date.now();
        this.requests = this.requests.filter(time => now - time < this.windowMs);
        return Math.max(0, this.maxRequests - this.requests.length);
    }

    // Get time until reset
    getTimeUntilReset() {
        if (this.requests.length === 0) return 0;

        const now = Date.now();
        const oldestRequest = Math.min(...this.requests);
        return Math.max(0, this.windowMs - (now - oldestRequest));
    }
}

// Create rate limiter instance
const rateLimit = new RateLimit();
export default rateLimit;