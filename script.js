/* ========================================================================
   PREMIUM LANDING PAGE - COMPLETE JAVASCRIPT
   Advanced Interactions | Animations | Conversions
   ======================================================================== */

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializePageLoad();
    setupIntersectionObserver();
    setupNavigation();
    setupThemeToggle();
    setupCarousel();
    setupFAQ();
    setupCounters();
    setupScrollAnimations();
    setupButtonInteractions();
    setupParallax();
});

// ==================== PAGE LOAD ANIMATION ====================
function initializePageLoad() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (loadingScreen) {
        // Hide loading screen after 1.8 seconds
        setTimeout(() => {
            loadingScreen.style.transition = 'opacity 0.6s ease-out';
            loadingScreen.style.opacity = '0';
            // Then remove it completely after fade
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                loadingScreen.style.pointerEvents = 'none';
                loadingScreen.style.visibility = 'hidden';
            }, 600);
        }, 1800);
    }
}

// ==================== SCROLL ANIMATIONS ====================
function setupScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe feature cards and other elements
    document.querySelectorAll('.feature-card, .pricing-card, .faq-item').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Add animation styles
const animations = document.createElement('style');
animations.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(animations);

// ==================== INTERSECTION OBSERVER ====================
function setupIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    });

    document.querySelectorAll('[data-observe]').forEach(el => {
        observer.observe(el);
    });
}

// ==================== NAVIGATION SETUP ====================
function setupNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const navbar = document.getElementById('navbar');

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Close menu when link is clicked
    if (navLinks) {
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // Sticky navbar with blur effect
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
        lastScrollY = window.scrollY;
        if (navbar) {
            if (lastScrollY > 50) {
                navbar.style.background = 'rgba(15, 23, 42, 0.95)';
                navbar.style.backdropFilter = 'blur(20px) brightness(1.05)';
                navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
            } else {
                navbar.style.background = 'rgba(15, 23, 42, 0.8)';
                navbar.style.backdropFilter = 'blur(20px)';
                navbar.style.boxShadow = 'none';
            }
        }
    }, { passive: true });

    // Smooth scroll for hash links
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
}

// ==================== DARK/LIGHT MODE TOGGLE ====================
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    const savedTheme = localStorage.getItem('theme') || 'dark';

    // Apply saved theme
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        updateThemeIcon(true);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isLightMode = document.body.classList.toggle('light-mode');
            localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
            updateThemeIcon(isLightMode);
            
            // Add animation
            themeToggle.style.animation = 'spin 0.6s ease-out';
            setTimeout(() => {
                themeToggle.style.animation = '';
            }, 600);
        });
    }
}

function updateThemeIcon(isLight) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }
}

// ==================== ANIMATED COUNTERS ====================
function setupCounters() {
    const counters = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                animateCounters(counters);
                counterObserver.disconnect();
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
}

function animateCounters(counters) {
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const increment = target / 60;
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.ceil(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };

        updateCounter();
    });
}

// ==================== TESTIMONIALS CAROUSEL ====================
function setupCarousel() {
    const carousel = document.getElementById('testimonialsCarousel');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const indicatorsContainer = document.getElementById('carouselIndicators');
    
    if (!carousel) return;

    const cards = carousel.querySelectorAll('.testimonial-card');
    let currentIndex = 0;

    // Create indicators
    cards.forEach((_, index) => {
        const indicator = document.createElement('button');
        indicator.className = 'indicator' + (index === 0 ? ' active' : '');
        indicator.setAttribute('aria-label', `Go to testimonial ${index + 1}`);
        indicator.addEventListener('click', () => showSlide(index));
        indicatorsContainer.appendChild(indicator);
    });

    function showSlide(index) {
        currentIndex = (index + cards.length) % cards.length;
        
        cards.forEach((card, i) => {
            card.classList.remove('active');
            if (i === currentIndex) {
                card.classList.add('active');
            }
        });

        // Update indicators
        document.querySelectorAll('.indicator').forEach((ind, i) => {
            ind.classList.toggle('active', i === currentIndex);
        });
    }

    // Show first slide
    cards[0].classList.add('active');

    // Button listeners
    if (prevBtn) {
        prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));
    }

    // Auto-advance carousel
    setInterval(() => showSlide(currentIndex + 1), 6000);
}

// ==================== FAQ ACCORDION ====================
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        if (question) {
            question.addEventListener('click', () => {
                // Close other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('open');
                        const otherQuestion = otherItem.querySelector('.faq-question');
                        if (otherQuestion) {
                            otherQuestion.setAttribute('aria-expanded', 'false');
                        }
                    }
                });

                // Toggle current item
                item.classList.toggle('open');
                question.setAttribute('aria-expanded', item.classList.contains('open'));
            });
        }
    });
}

// ==================== BUTTON INTERACTIONS ====================
function setupButtonInteractions() {
    const buttons = document.querySelectorAll('.cta-button');

    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.position = 'absolute';
            ripple.style.width = size + 'px';
            ripple.style.height = size + 'px';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.border = 'none';
            ripple.style.borderRadius = '50%';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.pointerEvents = 'none';
            ripple.style.animation = 'rippleAnimation 0.6s ease-out';

            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });

        // Hover effect
        button.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-3px)';
        });

        button.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleAnimation {
        from {
            transform: scale(1);
            opacity: 1;
        }
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// ==================== PARALLAX SCROLLING ====================
function setupParallax() {
    const scrollElements = document.querySelectorAll('[data-parallax]');

    window.addEventListener('scroll', () => {
        scrollElements.forEach(el => {
            const scrollPosition = window.scrollY;
            const parallaxSpeed = el.getAttribute('data-parallax') || 0.5;
            el.style.transform = `translateY(${scrollPosition * parallaxSpeed}px)`;
        });
    }, { passive: true });

    // Apply parallax to hero background
    const heroBackground = document.querySelector('.hero-background');
    if (heroBackground) {
        window.addEventListener('scroll', () => {
            const scrollPosition = window.scrollY;
            if (scrollPosition < window.innerHeight) {
                heroBackground.style.transform = `translateY(${scrollPosition * 0.5}px)`;
            }
        }, { passive: true });
    }
}

// ==================== FEATURE CARD ANIMATIONS ====================
function setupFeatureCardAnimations() {
    const featureCards = document.querySelectorAll('.feature-card');

    featureCards.forEach((card, index) => {
        card.addEventListener('mouseenter', function () {
            // Add glow effect
            this.style.boxShadow = '0 25px 60px rgba(102, 126, 234, 0.25)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.boxShadow = '0 0 0 rgba(102, 126, 234, 0)';
        });
    });
}

document.addEventListener('DOMContentLoaded', setupFeatureCardAnimations);

// ==================== PRICING CARD HOVER ====================
function setupPricingCards() {
    const pricingCards = document.querySelectorAll('.pricing-card');

    pricingCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            pricingCards.forEach(c => {
                if (c !== this) {
                    c.style.opacity = '0.7';
                }
            });
        });

        card.addEventListener('mouseleave', function () {
            pricingCards.forEach(c => {
                c.style.opacity = '1';
            });
        });
    });
}

document.addEventListener('DOMContentLoaded', setupPricingCards);

// ==================== SCROLL REVEAL WITH STAGGER ====================
function setupScrollReveal() {
    const revealElements = document.querySelectorAll('[data-reveal]');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease-out';
        revealObserver.observe(el);
    });
}

document.addEventListener('DOMContentLoaded', setupScrollReveal);

// ==================== PERFORMANCE: DEBOUNCE ====================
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

// ==================== ACCESSIBILITY ====================
window.addEventListener('keydown', (e) => {
    // Close menu on Escape
    if (e.key === 'Escape') {
        const navLinks = document.getElementById('navLinks');
        if (navLinks) {
            navLinks.classList.remove('active');
        }
    }
});

// ==================== PERFORMANCE OPTIMIZATION ====================
// Lazy load images (optional, for future image integration)
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ==================== LOG INITIALIZATION ====================
console.log('%c✨ Premium Landing Page Loaded', 'color: #667eea; font-size: 16px; font-weight: bold;');
console.log('%c🚀 All features active', 'color: #764ba2; font-size: 14px;');
