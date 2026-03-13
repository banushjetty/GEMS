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
    if (!validateForm(event.target, data)) {
        return;
    }

    postJsonForm(event.target, '/api/admissions', data, 'Application submitted successfully! We will contact you soon.');
}

function handleContactForm(event) {
    event.preventDefault();

    // Get form data
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);

    // Validate form
    if (!validateForm(event.target, data)) {
        return;
    }

    postJsonForm(event.target, '/api/contact', data, 'Message sent successfully! We will get back to you soon.');
}

// ===== VALIDATION FUNCTIONS =====
function validateForm(formElement, data) {
    if (!formElement.checkValidity()) {
        formElement.reportValidity();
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

function postJsonForm(formElement, endpoint, data, successMessage) {
    fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
        .then(async (response) => {
            if (!response.ok) {
                const payload = await response.json().catch(() => null);
                const errorMessage = payload && payload.error ? payload.error : 'Unable to submit the form.';
                throw new Error(errorMessage);
            }
            return response.json();
        })
        .then(() => {
            showSuccessMessage(formElement, successMessage);
            formElement.reset();
        })
        .catch((error) => {
            showErrorMessage(error.message || 'Unable to submit the form.');
        });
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

// ===== NOTICE BOARD (HOME PAGE) =====
// Renders a modern, scrollable Notice Board with a "New" badge for recent items.
document.addEventListener('DOMContentLoaded', function () {
    renderNoticeBoard();
});

function renderNoticeBoard() {
    const noticeList = document.getElementById('noticeList');
    if (!noticeList) return; // Notice board exists only on selected pages (e.g., Home)

    // How many days a notice stays marked as "New"
    const recentDays = Number.parseInt(noticeList.dataset.recentDays || '14', 10);

    // Notice data (edit titles/descriptions/dates anytime).
    // Date format: YYYY-MM-DD (local date)
    const notices = [
        {
            title: 'Final Examinations (Annual) – Timetable Released',
            date: '2026-03-12',
            description: 'Final examination timetable for Classes 1–10 is shared with students and available at the school office.'
        },
        {
            title: 'PTM: Final Progress Review',
            date: '2026-03-08',
            description: 'Parents are requested to meet class teachers to discuss progress, attendance, and exam preparedness.'
        },
        {
            title: 'Science Exhibition: Project Guidelines',
            date: '2026-03-05',
            description: 'Project themes and submission checklist are issued to students. Teams must register with class teachers.'
        },
        {
            title: 'Library Week: Reading Challenge',
            date: '2026-03-03',
            description: 'Participate in the reading challenge and book review activity. Prizes will be awarded to top performers.'
        },
        {
            title: 'School Transport: Route Updates',
            date: '2026-02-24',
            description: 'Minor route timing updates are effective from next week. Please contact the transport coordinator for details.'
        },
        {
            title: 'Admissions Open (2026–2027): Enquiry Window',
            date: '2026-02-12',
            description: 'Admissions enquiry and document verification support is available on working days at the office.'
        },
        {
            title: 'Sports Day: House-wise Practice Schedule',
            date: '2026-01-28',
            description: 'Practice schedules are circulated. Students should report in sports uniform on assigned days.'
        },
        {
            title: 'Safety Drill: Emergency Preparedness',
            date: '2026-01-15',
            description: 'A safety drill will be conducted to ensure emergency readiness. Students must follow staff instructions.'
        }
    ];

    const sortedNotices = [...notices].sort((a, b) => {
        const dateA = parseLocalIsoDate(a.date);
        const dateB = parseLocalIsoDate(b.date);
        return dateB.getTime() - dateA.getTime();
    });

    noticeList.innerHTML = '';

    sortedNotices.forEach((notice) => {
        const noticeDate = parseLocalIsoDate(notice.date);
        const isRecent = isRecentNotice(noticeDate, recentDays);

        const item = document.createElement('li');
        item.className = 'notice-item';

        const title = escapeHtml(notice.title);
        const desc = escapeHtml(notice.description);
        const displayDate = formatDisplayDate(noticeDate);

        item.innerHTML = `
            <div class="notice-top">
                <h3 class="notice-title">${title}</h3>
                <div class="notice-badges">
                    ${isRecent ? '<span class="badge badge-new" aria-label="New notice">New</span>' : ''}
                </div>
            </div>
            <div class="notice-meta">
                <span class="sr-only">Date:</span>
                <time datetime="${notice.date}">${displayDate}</time>
            </div>
            <p class="notice-desc">${desc}</p>
        `;

        noticeList.appendChild(item);
    });
}

function parseLocalIsoDate(value) {
    // Treat date-only strings as local midnight to avoid timezone shift.
    const parsed = new Date(`${value}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return new Date();
    return parsed;
}

function startOfLocalDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isRecentNotice(noticeDate, recentDays) {
    const today = startOfLocalDay(new Date());
    const noticeDay = startOfLocalDay(noticeDate);
    const diffDays = Math.floor((today.getTime() - noticeDay.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays >= 0 && diffDays <= recentDays;
}

function formatDisplayDate(date) {
    try {
        return new Intl.DateTimeFormat('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        }).format(date);
    } catch (_) {
        // Fallback (very old browsers)
        return date.toDateString();
    }
}

function escapeHtml(value) {
    return String(value)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

// ===== UTILITY FUNCTIONS =====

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
