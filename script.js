// Global variables
let currentSlide = 1;
let currentStep = 1;
let selectedPlan = '';

// DOM Elements
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeScrollEffects();
    initializeCarousel();
    initializeAnimations();
});

// Navigation functionality
function initializeNavigation() {
    // Handle navigation link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            navigateToSection(targetId);
        });
    });

    // Handle hamburger menu
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Navigate to specific section
function navigateToSection(sectionId) {
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Update active nav link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });

        // Scroll to top
        window.scrollTo(0, 0);
    }
}

// Scroll effects
function initializeScrollEffects() {
    window.addEventListener('scroll', function() {
        const scrolled = window.scrollY > 50;
        
        if (scrolled) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Carousel functionality
function initializeCarousel() {
    showSlide(currentSlide);
    
    // Auto-advance carousel
    setInterval(() => {
        nextSlide();
    }, 5000);
}

function showSlide(n) {
    const slides = document.querySelectorAll('.achievement-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (n > slides.length) currentSlide = 1;
    if (n < 1) currentSlide = slides.length;
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (slides[currentSlide - 1] && dots[currentSlide - 1]) {
        slides[currentSlide - 1].classList.add('active');
        dots[currentSlide - 1].classList.add('active');
    }
}

function nextSlide() {
    currentSlide++;
    showSlide(currentSlide);
}

function previousSlide() {
    currentSlide--;
    showSlide(currentSlide);
}

function currentSlideSet(n) {
    currentSlide = n;
    showSlide(currentSlide);
}

// Initialize animations
function initializeAnimations() {
    // Animate elements when they come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and sections for animations
    const animatedElements = document.querySelectorAll('.problem-card, .feature-card, .team-member, .patent-card, .pricing-card');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// Purchase Modal Functions
function openPurchaseModal(plan) {
    selectedPlan = plan;
    const modal = document.getElementById('purchaseModal');
    const modalTitle = document.getElementById('modalTitle');
    
    modalTitle.textContent = `Purchase Envision ${plan.charAt(0).toUpperCase() + plan.slice(1)}`;
    
    // Reset to first step
    currentStep = 1;
    showStep(currentStep);
    
    // Show product details
    showProductDetails(plan);
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closePurchaseModal() {
    const modal = document.getElementById('purchaseModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showProductDetails(plan) {
    const productDetails = document.getElementById('productDetails');
    
    const details = {
        lite: {
            name: 'Envision Lite',
            price: '$29/month',
            features: [
                'Basic object recognition',
                'Text-to-speech conversion', 
                'Email support',
                'Mobile app access',
                '5 supported languages'
            ]
        },
        pro: {
            name: 'Envision Pro',
            price: '$59/month',
            features: [
                'Advanced AI recognition',
                'Real-time navigation',
                '24/7 priority support',
                'Multi-device sync',
                'Social features',
                'Custom voice training',
                '20+ supported languages'
            ]
        }
    };

    const planDetails = details[plan];
    
    productDetails.innerHTML = `
        <h4>${planDetails.name}</h4>
        <p class="price" style="font-size: 2rem; color: var(--primary-blue); font-weight: 700; margin: 1rem 0;">${planDetails.price}</p>
        <ul style="list-style: none; padding: 0;">
            ${planDetails.features.map(feature => `
                <li style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                    <i class="fas fa-check" style="color: var(--success);"></i>
                    <span>${feature}</span>
                </li>
            `).join('')}
        </ul>
    `;
}

function nextStep(step) {
    if (validateCurrentStep()) {
        currentStep = step;
        showStep(currentStep);
        
        if (step === 3) {
            updateOrderSummary();
        }
    }
}

function previousStep(step) {
    currentStep = step;
    showStep(currentStep);
}

function showStep(step) {
    const steps = document.querySelectorAll('.purchase-step');
    steps.forEach(stepEl => stepEl.classList.remove('active'));
    
    const targetStep = document.getElementById(`step${step}`);
    if (targetStep) {
        targetStep.classList.add('active');
    }
}

function validateCurrentStep() {
    if (currentStep === 2) {
        const form = document.getElementById('billingForm');
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        
        for (let input of inputs) {
            if (!input.value.trim()) {
                input.focus();
                showNotification('Please fill in all required fields', 'error');
                return false;
            }
        }
    }
    
    return true;
}

function updateOrderSummary() {
    const plans = {
        lite: { name: 'Envision Lite', price: '$29/month' },
        pro: { name: 'Envision Pro', price: '$59/month' }
    };
    
    const plan = plans[selectedPlan];
    
    document.getElementById('confirmProduct').textContent = plan.name;
    document.getElementById('confirmPrice').textContent = plan.price;
    document.getElementById('confirmTotal').textContent = plan.price;
}

function confirmPurchase() {
    // Simulate purchase process
    showNotification('Processing your purchase...', 'info');
    
    setTimeout(() => {
        showNotification('Purchase successful! Welcome to Envision!', 'success');
        closePurchaseModal();
        
        // You would typically redirect to a success page or dashboard here
        setTimeout(() => {
            navigateToSection('home');
        }, 2000);
    }, 2000);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--error)' : 'var(--primary-blue)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: var(--radius-lg);
        box-shadow: var(--shadow-lg);
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `;
    
    notification.querySelector('button').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Add CSS for notification animation
const notificationStyles = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Utility Functions
function viewCertificate() {
    showNotification('Certificate viewer would open here', 'info');
}

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    const modal = document.getElementById('purchaseModal');
    if (e.target === modal) {
        closePurchaseModal();
    }
});

// Handle escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closePurchaseModal();
    }
});

// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        
        // If it's a navigation link, use our navigation function
        if (document.getElementById(targetId)) {
            navigateToSection(targetId);
        }
    });
});

// Add loading states to buttons
function addLoadingState(button) {
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
    button.disabled = true;
    
    return function removeLoadingState() {
        button.innerHTML = originalText;
        button.disabled = false;
    };
}

// Form validation helpers
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

// Accessibility improvements
function initializeAccessibility() {
    // Add ARIA labels where needed
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        if (!button.getAttribute('aria-label') && !button.textContent.trim()) {
            const icon = button.querySelector('i');
            if (icon) {
                button.setAttribute('aria-label', 'Button');
            }
        }
    });
    
    // Add focus management for modal
    const modal = document.getElementById('purchaseModal');
    const focusableElements = modal.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length > 0) {
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        e.preventDefault();
                        lastElement.focus();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        e.preventDefault();
                        firstElement.focus();
                    }
                }
            }
        });
    }
}

// Initialize accessibility features when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeAccessibility);

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll handler
const debouncedScrollHandler = debounce(function() {
    const scrolled = window.scrollY > 50;
    
    if (scrolled) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Preload critical images
function preloadImages() {
    const criticalImages = [
        // Add any critical image URLs here
    ];
    
    criticalImages.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// Initialize preloading
document.addEventListener('DOMContentLoaded', preloadImages);

// Add support for keyboard navigation
document.addEventListener('keydown', function(e) {
    // Allow keyboard navigation through sections
    if (e.altKey) {
        const sectionIds = ['home', 'solution', 'purchase', 'collaboration', 'achievement', 'about'];
        const currentSectionIndex = sectionIds.findIndex(id => 
            document.getElementById(id).classList.contains('active')
        );
        
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            const nextIndex = (currentSectionIndex + 1) % sectionIds.length;
            navigateToSection(sectionIds[nextIndex]);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const prevIndex = (currentSectionIndex - 1 + sectionIds.length) % sectionIds.length;
            navigateToSection(sectionIds[prevIndex]);
        }
    }
});

// Add visual feedback for loading states
function showLoadingOverlay() {
    const overlay = document.createElement('div');
    overlay.id = 'loadingOverlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
    `;
    
    overlay.innerHTML = `
        <div style="text-align: center;">
            <i class="fas fa-spinner fa-spin" style="font-size: 2rem; color: var(--primary-blue); margin-bottom: 1rem;"></i>
            <p style="color: var(--gray-600); margin: 0;">Loading...</p>
        </div>
    `;
    
    document.body.appendChild(overlay);
    return overlay;
}

function hideLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.remove();
    }
}

// Export functions for global access
window.navigateToSection = navigateToSection;
window.nextSlide = nextSlide;
window.previousSlide = previousSlide;
window.currentSlide = currentSlideSet;
window.openPurchaseModal = openPurchaseModal;
window.closePurchaseModal = closePurchaseModal;
window.showProductDetails = showProductDetails;
window.nextStep = nextStep;
window.previousStep = previousStep;
window.confirmPurchase = confirmPurchase;
window.viewCertificate = viewCertificate;