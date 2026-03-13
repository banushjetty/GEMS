// ===== NAVIGATION ACTIVE LINK =====
document.addEventListener('DOMContentLoaded', function() {
    updateActiveNavLink();

    // Add click event listeners to nav links
    const navLinks = document.querySelectorAll('nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', updateActiveNavLink);
    });
});

function updateActiveNavLink() {
    const currentLocation = location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentLocation) {
            link.classList.add('active');
        }
    });
}

// ===== FORM SUBMISSION HANDLERS =====
function handleFormSubmit(event) {
    event.preventDefault();

    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    // Validate form
    if (!validateForm(data)) {
        return;
    }

    // Show success message
    showSuccessMessage(event.target, 'Application submitted successfully! We will contact you soon.');

    // Reset form
    event.target.reset();

    // Optional: Send data to server (uncomment when backend is ready)
    // sendFormDataToServer(data);
}

function handleContactForm(event) {
    event.preventDefault();

    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    // Validate form
    if (!validateForm(data)) {
        return;
    }

    // Show success message
    showSuccessMessage(event.target, 'Message sent successfully! We will get back to you soon.');

    // Reset form
    event.target.reset();

    // Optional: Send data to server (uncomment when backend is ready)
    // sendFormDataToServer(data);
}

// ===== VALIDATION FUNCTIONS =====
function validateForm(data) {
    // Check required fields
    if (!data.name || !data.email) {
        showErrorMessage('Please fill in all required fields');
        return false;
    }

    // Validate email
    if (!isValidEmail(data.email)) {
        showErrorMessage('Please enter a valid email address');
        return false;
    }

    // Validate phone if provided
    if (data.phone && !isValidPhone(data.phone)) {
        showErrorMessage('Please enter a valid phone number');
        return false;
    }

    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// ===== MESSAGE DISPLAY FUNCTIONS =====
function showSuccessMessage(formElement, message) {
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        background-color: #d4edda;
        color: #155724;
        padding: 15px;
        margin: 15px 0;
        border: 1px solid #c3e6cb;
        border-radius: 5px;
        animation: slideDown 0.3s ease-out;
    `;
    successDiv.textContent = '✓ ' + message;

    // Insert before form
    formElement.parentNode.insertBefore(successDiv, formElement);

    // Remove message after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

function showErrorMessage(message) {
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
        background-color: #f8d7da;
        color: #721c24;
        padding: 15px;
        margin: 15px 0;
        border: 1px solid #f5c6cb;
        border-radius: 5px;
        animation: slideDown 0.3s ease-out;
        position: fixed;
        top: 80px;
        right: 20px;
        z-index: 999;
        max-width: 400px;
    `;
    errorDiv.textContent = '✗ ' + message;

    document.body.appendChild(errorDiv);

    // Remove message after 5 seconds
    setTimeout(() => {
        errorDiv.remove();
    }, 5000);
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            // observer.unobserve(entry.target); // Uncomment to animate only once
        }
    });
}, observerOptions);

// Observe all cards and highlight cards
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.highlight-card, .card, .stat-item, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== HEADER STICKY EFFECT =====
let lastScrollTop = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', function() {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scrolling down
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.2)';
    } else {
        // Scrolling up
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ===== DROPDOWN MENU FUNCTIONALITY =====
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });

    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===== BUTTON ANIMATIONS =====
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.98)';
    });

    button.addEventListener('mouseup', function() {
        this.style.transform = 'scale(1)';
    });
});

// ===== RESPONSIVENESS CHECK =====
function checkMobileView() {
    return window.innerWidth <= 768;
}

// ===== ANIMATE NUMBERS ON SCROLL =====
function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach(element => {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const finalValue = parseInt(element.textContent);
                    let currentValue = 0;
                    const increment = finalValue / 30;

                    const incrementCounter = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= finalValue) {
                            element.textContent = element.textContent; // Keep original text
                            clearInterval(incrementCounter);
                        } else {
                            element.textContent = Math.floor(currentValue) + '+';
                        }
                    }, 30);

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(element);
    });
}

document.addEventListener('DOMContentLoaded', animateNumbers);

// ===== GALLERY HOVER EFFECT =====
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });

    item.addEventListener('click', function() {
        const description = this.querySelector('.gallery-overlay').textContent;
        showImageModal(description);
    });
});

function showImageModal(description) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        animation: fadeIn 0.3s ease-out;
    `;

    modal.innerHTML = `
        <div style="
            background: white;
            padding: 2rem;
            border-radius: 10px;
            text-align: center;
            max-width: 500px;
            animation: slideUp 0.3s ease-out;
        ">
            <h2 style="color: #1a5490; margin-bottom: 1rem;">${description}</h2>
            <p style="color: #666; margin-bottom: 1.5rem;">A memorable moment from Modern Academy</p>
            <button onclick="this.closest('div').parentElement.remove()" style="
                background: #1a5490;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 5px;
                cursor: pointer;
                font-size: 1rem;
            ">Close</button>
        </div>
    `;

    document.body.appendChild(modal);

    // Close on backdrop click
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.remove();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.parentElement) {
            modal.remove();
        }
    });
}

// ===== FORM INPUT ANIMATIONS =====
const formInputs = document.querySelectorAll('input, textarea, select');
formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = '#ffc107';
        this.style.boxShadow = '0 0 10px rgba(255, 193, 7, 0.2)';
    });

    input.addEventListener('blur', function() {
        this.style.borderColor = '#ddd';
        this.style.boxShadow = 'none';
    });
});

// ===== KEYBOARD ACCESSIBILITY =====
document.addEventListener('keydown', function(e) {
    // Escape key closes any open modal
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('[style*="position: fixed"]');
        modals.forEach(modal => modal.remove());
    }
});

// ===== DOCUMENT READY =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('Modern Academy Website Loaded Successfully!');

    // Initialize tooltips and other features
    initializeFeatures();
});

function initializeFeatures() {
    // Add any additional initialization code here
    // This function is called when DOM is fully loaded
}

// ===== UTILITY FUNCTIONS =====

/**
 * Send form data to server
 * Uncomment and modify this when you have a backend API
 */
function sendFormDataToServer(data) {
    // Example using fetch API
    /*
    fetch('/api/submit-form', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(data => {
        console.log('Success:', data);
    })
    .catch((error) => {
        console.error('Error:', error);
    });
    */
}

// ===== CSS ANIMATIONS =====
// Add these animations to the document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);
