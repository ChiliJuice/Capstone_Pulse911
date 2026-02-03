// Form validation utilities
export class Validators {
    // Required field validation
    static required(value, fieldName = 'Field') {
        if (!value || (typeof value === 'string' && value.trim() === '')) {
            return `${fieldName} is required`;
        }
        return null;
    }

    // Email validation
    static email(value) {
        if (!value) return null;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            return 'Please enter a valid email address';
        }
        return null;
    }

    // Minimum length validation
    static minLength(value, minLength, fieldName = 'Field') {
        if (!value) return null;
        if (value.length < minLength) {
            return `${fieldName} must be at least ${minLength} characters long`;
        }
        return null;
    }

    // Maximum length validation
    static maxLength(value, maxLength, fieldName = 'Field') {
        if (!value) return null;
        if (value.length > maxLength) {
            return `${fieldName} must be no more than ${maxLength} characters long`;
        }
        return null;
    }

    // Password strength validation
    static password(value) {
        if (!value) return null;
        const errors = [];

        if (value.length < 8) {
            errors.push('at least 8 characters');
        }
        if (!/[A-Z]/.test(value)) {
            errors.push('one uppercase letter');
        }
        if (!/[a-z]/.test(value)) {
            errors.push('one lowercase letter');
        }
        if (!/\d/.test(value)) {
            errors.push('one number');
        }
        if (!/[!@#$%^&*]/.test(value)) {
            errors.push('one special character (!@#$%^&*)');
        }

        if (errors.length > 0) {
            return `Password must contain ${errors.join(', ')}`;
        }
        return null;
    }

    // Confirm password validation
    static confirmPassword(value, originalPassword) {
        if (!value) return null;
        if (value !== originalPassword) {
            return 'Passwords do not match';
        }
        return null;
    }

    // Phone number validation
    static phone(value) {
        if (!value) return null;
        const phoneRegex = /^\+?[\d\s\-\(\)]+$/;
        if (!phoneRegex.test(value)) {
            return 'Please enter a valid phone number';
        }
        return null;
    }

    // URL validation
    static url(value) {
        if (!value) return null;
        try {
            new URL(value);
            return null;
        } catch {
            return 'Please enter a valid URL';
        }
    }

    // Numeric validation
    static numeric(value, fieldName = 'Field') {
        if (!value) return null;
        if (isNaN(value) || value === '') {
            return `${fieldName} must be a number`;
        }
        return null;
    }

    // Range validation
    static range(value, min, max, fieldName = 'Field') {
        if (!value) return null;
        const num = parseFloat(value);
        if (isNaN(num)) {
            return `${fieldName} must be a number`;
        }
        if (num < min || num > max) {
            return `${fieldName} must be between ${min} and ${max}`;
        }
        return null;
    }

    // File size validation
    static fileSize(file, maxSize, fieldName = 'File') {
        if (!file) return null;
        if (file.size > maxSize) {
            const maxSizeMB = (maxSize / (1024 * 1024)).toFixed(1);
            return `${fieldName} size must be less than ${maxSizeMB}MB`;
        }
        return null;
    }

    // File type validation
    static fileType(file, allowedTypes, fieldName = 'File') {
        if (!file) return null;
        if (!allowedTypes.includes(file.type)) {
            return `${fieldName} must be one of: ${allowedTypes.join(', ')}`;
        }
        return null;
    }

    // Validate entire form
    static validateForm(formData, rules) {
        const errors = {};

        Object.keys(rules).forEach(field => {
            const fieldRules = rules[field];
            const value = formData[field];

            for (const rule of fieldRules) {
                const error = rule.validator(value, rule.fieldName || field);
                if (error) {
                    errors[field] = error;
                    break; // Stop at first error for this field
                }
            }
        });

        return {
            isValid: Object.keys(errors).length === 0,
            errors
        };
    }

    // Common validation rules
    static get rules() {
        return {
            required: (fieldName) => ({ validator: (value) => this.required(value, fieldName), fieldName }),
            email: () => ({ validator: this.email }),
            password: () => ({ validator: this.password }),
            phone: () => ({ validator: this.phone }),
            url: () => ({ validator: this.url }),
            minLength: (min, fieldName) => ({ validator: (value) => this.minLength(value, min, fieldName), fieldName }),
            maxLength: (max, fieldName) => ({ validator: (value) => this.maxLength(value, max, fieldName), fieldName }),
            numeric: (fieldName) => ({ validator: (value) => this.numeric(value, fieldName), fieldName }),
            range: (min, max, fieldName) => ({ validator: (value) => this.range(value, min, max, fieldName), fieldName })
        };
    }
}