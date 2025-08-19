// Student Registration Form JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Get form elements
    const form = document.getElementById('registrationForm');
    const submitBtn = form.querySelector('.btn-submit');
    const inputs = form.querySelectorAll('input, select');
    
    // Initialize form validation
    initializeFormValidation();
    
    // Add real-time validation
    addRealTimeValidation();
    
    // Add form submission handling
    addFormSubmissionHandling();
    
    // Add accessibility improvements
    addAccessibilityFeatures();
    
    /**
     * Initialize Bootstrap form validation
     */
    function initializeFormValidation() {
        // Add Bootstrap validation classes
        form.classList.add('needs-validation');
        
        // Custom validation messages
        const validationMessages = {
            student_name: 'Please enter your full name (at least 2 characters)',
            email: 'Please enter a valid email address',
            phone: 'Please enter a valid phone number',
            course: 'Please select a course from the dropdown',
            age: 'Please enter a valid age between 16 and 100'
        };
        
        // Set custom validation messages
        inputs.forEach(input => {
            const fieldName = input.name;
            if (validationMessages[fieldName]) {
                const feedback = input.parentElement.querySelector('.invalid-feedback');
                if (feedback) {
                    feedback.textContent = validationMessages[fieldName];
                }
            }
        });
    }
    
    /**
     * Add real-time validation to form fields
     */
    function addRealTimeValidation() {
        inputs.forEach(input => {
            // Validate on blur (when user leaves the field)
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            // Validate on input for immediate feedback
            input.addEventListener('input', function() {
                if (this.classList.contains('is-invalid')) {
                    validateField(this);
                }
            });
            
            // Special handling for select elements
            if (input.type === 'select-one') {
                input.addEventListener('change', function() {
                    validateField(this);
                });
            }
        });
    }
    
    /**
     * Validate individual field
     */
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';
        
        // Check if field is required and empty
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        } else if (value) {
            // Field-specific validation
            switch (field.name) {
                case 'student_name':
                    if (value.length < 2) {
                        isValid = false;
                        errorMessage = 'Name must be at least 2 characters long';
                    } else if (!/^[a-zA-Z\s\-\.\']+$/.test(value)) {
                        isValid = false;
                        errorMessage = 'Name can only contain letters, spaces, hyphens, dots, and apostrophes';
                    }
                    break;
                    
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(value)) {
                        isValid = false;
                        errorMessage = 'Please enter a valid email address';
                    }
                    break;
                    
                case 'phone':
                    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
                    if (!phoneRegex.test(value)) {
                        isValid = false;
                        errorMessage = 'Please enter a valid phone number (at least 10 digits)';
                    }
                    break;
                    
                case 'age':
                    const age = parseInt(value);
                    if (isNaN(age) || age < 16 || age > 100) {
                        isValid = false;
                        errorMessage = 'Age must be between 16 and 100';
                    }
                    break;
            }
        }
        
        // Update field validation state
        updateFieldValidationState(field, isValid, errorMessage);
        
        return isValid;
    }
    
    /**
     * Update field validation visual state
     */
    function updateFieldValidationState(field, isValid, errorMessage) {
        const feedback = field.parentElement.querySelector('.invalid-feedback');
        
        if (isValid) {
            field.classList.remove('is-invalid');
            field.classList.add('is-valid');
        } else {
            field.classList.remove('is-valid');
            field.classList.add('is-invalid');
            
            if (feedback && errorMessage) {
                feedback.textContent = errorMessage;
            }
        }
    }
    
    /**
     * Add form submission handling
     */
    function addFormSubmissionHandling() {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            event.stopPropagation();
            
            // Validate all fields
            let isFormValid = true;
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isFormValid = false;
                }
            });
            
            if (isFormValid) {
                // Show loading state
                showLoadingState();
                
                // Submit form after a brief delay for better UX
                setTimeout(() => {
                    form.submit();
                }, 500);
            } else {
                // Focus on first invalid field
                const firstInvalidField = form.querySelector('.is-invalid');
                if (firstInvalidField) {
                    firstInvalidField.focus();
                    firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
            
            form.classList.add('was-validated');
        });
    }
    
    /**
     * Show loading state during form submission
     */
    function showLoadingState() {
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;
        
        // Change button text
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Submitting...';
        
        // Disable all form inputs
        inputs.forEach(input => {
            input.disabled = true;
        });
        
        // Add loading overlay to form
        form.classList.add('form-loading');
    }
    
    /**
     * Add accessibility features
     */
    function addAccessibilityFeatures() {
        // Add ARIA labels and descriptions
        inputs.forEach(input => {
            const label = input.parentElement.querySelector('.form-label');
            const feedback = input.parentElement.querySelector('.invalid-feedback');
            
            if (label) {
                const labelText = label.textContent.replace(/\s*\*\s*$/, '').trim();
                input.setAttribute('aria-label', labelText);
            }
            
            if (feedback) {
                const feedbackId = input.id + '-feedback';
                feedback.id = feedbackId;
                input.setAttribute('aria-describedby', feedbackId);
            }
            
            // Add required indicator for screen readers
            if (input.hasAttribute('required')) {
                input.setAttribute('aria-required', 'true');
            }
        });
        
        // Announce form errors to screen readers
        const announceErrors = () => {
            const invalidFields = form.querySelectorAll('.is-invalid');
            if (invalidFields.length > 0) {
                const announcement = `Form has ${invalidFields.length} error${invalidFields.length === 1 ? '' : 's'}. Please review and correct.`;
                announceToScreenReader(announcement);
            }
        };
        
        // Add error announcement to form validation
        form.addEventListener('invalid', announceErrors, true);
    }
    
    /**
     * Announce message to screen readers
     */
    function announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.style.position = 'absolute';
        announcement.style.left = '-10000px';
        announcement.style.width = '1px';
        announcement.style.height = '1px';
        announcement.style.overflow = 'hidden';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        setTimeout(() => {
            document.body.removeChild(announcement);
        }, 1000);
    }
    
    /**
     * Auto-dismiss alerts after 5 seconds
     */
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(alert => {
        setTimeout(() => {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }, 5000);
    });
    
    /**
     * Enhanced phone number formatting
     */
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            
            // Format US phone numbers
            if (value.length >= 6) {
                value = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
            } else if (value.length >= 3) {
                value = value.replace(/(\d{3})(\d{0,3})/, '($1) $2');
            }
            
            e.target.value = value;
        });
    }
    
    /**
     * Auto-capitalize name field
     */
    const nameInput = document.getElementById('student_name');
    if (nameInput) {
        nameInput.addEventListener('input', function(e) {
            const words = e.target.value.split(' ');
            const capitalizedWords = words.map(word => {
                if (word.length > 0) {
                    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
                }
                return word;
            });
            e.target.value = capitalizedWords.join(' ');
        });
    }
    
    // Initialize tooltips if any
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Utility function to check if device is mobile
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Add smooth scrolling for better mobile experience
if (isMobileDevice()) {
    document.addEventListener('focusin', function(e) {
        if (e.target.matches('input, select, textarea')) {
            setTimeout(() => {
                e.target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300);
        }
    });
}
