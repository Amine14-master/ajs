// ===================================
// GLOBAL VARIABLES
// ===================================

let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');

// ===================================
// LOADING SCREEN
// ===================================

function hideSplash() {
    const el = document.querySelector('.loading-screen');
    if (!el || el.classList.contains('hidden')) return;
    el.classList.add('hidden');
}

// Hide as early as possible (avoid showing "loading" to client)
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(hideSplash, 120);
});

// Safety: ensure it hides on full load too (images/fonts)
window.addEventListener('load', () => {
    hideSplash();
    // Initialize animations after loading
    try { initHeroAnimations(); } catch (e) {}
});

// Hard fallback: never keep splash longer than ~1.2s
setTimeout(hideSplash, 1200);

// ===================================
// NAVIGATION SCROLL EFFECT
// ===================================

$(window).on('scroll', function() {
    const scroll = $(window).scrollTop();
    
    // Navbar scroll effect
    if (scroll >= 100) {
        $('#mainNav').addClass('scrolled');
    } else {
        $('#mainNav').removeClass('scrolled');
    }
    
    // Back to top button
    if (scroll >= 500) {
        $('#backToTop').addClass('visible');
    } else {
        $('#backToTop').removeClass('visible');
    }
    
    // Scroll progress bar
    const windowHeight = $(document).height() - $(window).height();
    const progress = (scroll / windowHeight) * 100;
    $('.scroll-progress').css('width', progress + '%');
    
    // Active link highlight based on scroll position
    updateActiveNavLink();
});

// ===================================
// SMOOTH SCROLL NAVIGATION
// ===================================

$('a[href^="#"]').on('click', function(e) {
    e.preventDefault();
    
    const target = $(this.getAttribute('href'));
    
    if (target.length) {
        $('html, body').stop().animate({
            scrollTop: target.offset().top - 80
        }, 1000, 'easeInOutExpo');
        
        // Close mobile menu if open
        $('.navbar-collapse').collapse('hide');
    }
});

// jQuery easing function
$.extend($.easing, {
    easeInOutExpo: function(x, t, b, c, d) {
        if (t == 0) return b;
        if (t == d) return b + c;
        if ((t /= d / 2) < 1) return c / 2 * Math.pow(2, 10 * (t - 1)) + b;
        return c / 2 * (-Math.pow(2, -10 * --t) + 2) + b;
    }
});

// ===================================
// ACTIVE NAV LINK UPDATE
// ===================================

function updateActiveNavLink() {
    const sections = $('section[id]');
    const scrollPos = $(window).scrollTop() + 100;
    
    sections.each(function() {
        const section = $(this);
        const sectionTop = section.offset().top;
        const sectionBottom = sectionTop + section.outerHeight();
        const sectionId = section.attr('id');
        
        if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
            $('.nav-link').removeClass('active');
            $(`.nav-link[href="#${sectionId}"]`).addClass('active');
        }
    });
}

// ===================================
// BACK TO TOP BUTTON
// ===================================

$('#backToTop').on('click', function() {
    $('html, body').animate({
        scrollTop: 0
    }, 1000, 'easeInOutExpo');
});

// ===================================
// GSAP HERO ANIMATIONS
// ===================================

function initHeroAnimations() {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    
    // Hero title animation
    gsap.from('.hero-title', {
        duration: 1,
        y: 100,
        opacity: 0,
        ease: 'power4.out',
        delay: 0.3
    });
    
    gsap.from('.hero-subtitle', {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power4.out',
        delay: 0.5
    });
    
    gsap.from('.hero-buttons .btn', {
        duration: 0.8,
        y: 50,
        opacity: 0,
        stagger: 0.2,
        ease: 'power4.out',
        delay: 0.7
    });
    
    // Floating shapes animation
    gsap.to('.shape-1', {
        y: -30,
        x: 20,
        rotation: 45,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
    
    gsap.to('.shape-2', {
        y: 40,
        x: -30,
        rotation: -60,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
    
    gsap.to('.shape-3', {
        y: -40,
        x: 30,
        rotation: 90,
        duration: 7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
    
    gsap.to('.shape-4', {
        y: 35,
        x: -20,
        rotation: -45,
        duration: 9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
    
    gsap.to('.shape-5', {
        y: -25,
        x: -35,
        rotation: 120,
        duration: 11,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
    
    // Parallax effect for hero shapes
    gsap.to('.floating-shapes', {
        scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: 200,
        opacity: 0
    });
}

// ===================================
// ANIMATED COUNTERS
// ===================================

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + (target >= 1000 ? '+' : '');
    }, 16);
}

// Trigger counters when in viewport
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counters = entry.target.querySelectorAll('.counter-number');
            counters.forEach(counter => {
                if (!counter.classList.contains('animated')) {
                    counter.classList.add('animated');
                    animateCounter(counter);
                }
            });
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const heroCounters = document.querySelector('.hero-counters');
    if (heroCounters) {
        counterObserver.observe(heroCounters);
    }
});

// ===================================
// AOS (ANIMATE ON SCROLL) INITIALIZATION
// ===================================

AOS.init({
    duration: 1000,
    easing: 'ease-out-cubic',
    once: true,
    offset: 100,
    delay: 100
});

// Refresh AOS on window resize
$(window).on('resize', function() {
    AOS.refresh();
});

// ===================================
// SCHEDULE TABS ANIMATION
// ===================================

$('#scheduleTab button[data-bs-toggle="pill"]').on('shown.bs.tab', function(e) {
    // Animate tab content
    gsap.from('.tab-pane.active .schedule-item', {
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    });
});

// ===================================
// TESTIMONIALS SLIDER
// ===================================

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.remove('active');
        if (i === index) {
            card.classList.add('active');
        }
    });
    
    testimonialDots.forEach((dot, i) => {
        dot.classList.remove('active');
        if (i === index) {
            dot.classList.add('active');
        }
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

// Testimonial controls
document.addEventListener('DOMContentLoaded', () => {
    const nextBtn = document.querySelector('.testimonial-next');
    const prevBtn = document.querySelector('.testimonial-prev');
    
    if (nextBtn) {
        nextBtn.addEventListener('click', nextTestimonial);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevTestimonial);
    }
    
    // Dot navigation
    testimonialDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentTestimonial = index;
            showTestimonial(currentTestimonial);
        });
    });
    
    // Auto-play testimonials
    setInterval(nextTestimonial, 5000);
});

// ===================================
// FORM VALIDATION & SUBMISSION
// ===================================

// Contact form validation
$('#contactForm').on('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = $(this).find('input[type="text"]').first().val();
    const email = $(this).find('input[type="email"]').val();
    const message = $(this).find('textarea').val();
    
    // Basic validation
    if (!name || !email || !message) {
        alert('Please fill in all required fields');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    // Show success message
    showNotification('Success! Your message has been sent. We\'ll get back to you soon.', 'success');
    
    // Reset form
    this.reset();
});

// CTA form subscription
$('.cta-form').on('submit', function(e) {
    e.preventDefault();
    
    const email = $(this).find('input[type="email"]').val();
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    showNotification('Thank you for subscribing! Check your email for confirmation.', 'success');
    this.reset();
});

// Newsletter form
$('.newsletter-form').on('submit', function(e) {
    e.preventDefault();
    
    const email = $(this).find('input[type="email"]').val();
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    showNotification('Successfully subscribed to our newsletter!', 'success');
    this.reset();
});

// ===================================
// NOTIFICATION SYSTEM
// ===================================

function showNotification(message, type) {
    // Create notification element
    const notification = $(`
        <div class="notification ${type}">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
    `);
    
    // Append to body
    $('body').append(notification);
    
    // Show notification
    setTimeout(() => {
        notification.addClass('show');
    }, 100);
    
    // Hide and remove notification
    setTimeout(() => {
        notification.removeClass('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

// Add notification styles dynamically
$('<style>')
    .prop('type', 'text/css')
    .html(`
        .notification {
            position: fixed;
            top: 100px;
            right: 30px;
            background: rgba(10, 10, 15, 0.95);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 16px;
            padding: 20px 30px;
            display: flex;
            align-items: center;
            gap: 15px;
            z-index: 10000;
            transform: translateX(400px);
            opacity: 0;
            transition: all 0.3s ease;
            max-width: 400px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        }
        
        .notification.show {
            transform: translateX(0);
            opacity: 1;
        }
        
        .notification i {
            font-size: 24px;
        }
        
        .notification.success {
            border-color: rgba(46, 213, 115, 0.3);
        }
        
        .notification.success i {
            color: #2ed573;
        }
        
        .notification.error {
            border-color: rgba(255, 71, 87, 0.3);
        }
        
        .notification.error i {
            color: #ff4757;
        }
        
        .notification span {
            color: white;
            font-size: 14px;
            line-height: 1.5;
        }
        
        @media (max-width: 576px) {
            .notification {
                right: 15px;
                left: 15px;
                max-width: none;
            }
        }
    `)
    .appendTo('head');

// ===================================
// BUTTON RIPPLE EFFECT
// ===================================

$('.btn-hero, .btn-ticket, .btn-cta').on('click', function(e) {
    const btn = $(this);
    const ripple = $('<span class="ripple"></span>');
    
    const diameter = Math.max(btn.width(), btn.height());
    const radius = diameter / 2;
    
    ripple.css({
        width: diameter,
        height: diameter,
        left: e.pageX - btn.offset().left - radius,
        top: e.pageY - btn.offset().top - radius
    });
    
    btn.append(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
});

// Add ripple styles
$('<style>')
    .prop('type', 'text/css')
    .html(`
        .btn-hero, .btn-ticket, .btn-cta {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `)
    .appendTo('head');

// ===================================
// FORM INPUT FOCUS EFFECTS
// ===================================

$('.form-control').on('focus', function() {
    $(this).parent().addClass('focused');
});

$('.form-control').on('blur', function() {
    if ($(this).val() === '') {
        $(this).parent().removeClass('focused');
    }
});

// ===================================
// TICKET CARD INTERACTIVE TILT
// ===================================

$('.ticket-card').on('mousemove', function(e) {
    const card = $(this);
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    card.css({
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`
    });
});

$('.ticket-card').on('mouseleave', function() {
    $(this).css({
        transform: 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)'
    });
});

// ===================================
// SPEAKER CARD HOVER EFFECTS
// ===================================

$('.speaker-card').each(function() {
    const card = $(this);
    
    card.on('mouseenter', function() {
        gsap.to(card.find('.speaker-overlay'), {
            duration: 0.3,
            opacity: 1,
            ease: 'power2.out'
        });
        
        gsap.to(card.find('.social-icon'), {
            duration: 0.4,
            y: 0,
            opacity: 1,
            stagger: 0.1,
            ease: 'back.out(1.7)'
        });
    });
    
    card.on('mouseleave', function() {
        gsap.to(card.find('.speaker-overlay'), {
            duration: 0.3,
            opacity: 0,
            ease: 'power2.in'
        });
        
        gsap.to(card.find('.social-icon'), {
            duration: 0.2,
            y: 20,
            opacity: 0,
            ease: 'power2.in'
        });
    });
});

// ===================================
// SCHEDULE CARD HOVER EFFECTS
// ===================================

$('.schedule-card').on('mouseenter', function() {
    gsap.to($(this), {
        duration: 0.3,
        x: 10,
        ease: 'power2.out'
    });
});

$('.schedule-card').on('mouseleave', function() {
    gsap.to($(this), {
        duration: 0.3,
        x: 0,
        ease: 'power2.out'
    });
});

// ===================================
// PARALLAX EFFECTS
// ===================================

$(window).on('scroll', function() {
    const scroll = $(window).scrollTop();
    
    // About image parallax
    $('.about-image img').css({
        transform: `translateY(${scroll * 0.05}px)`
    });
    
    // CTA shapes parallax
    $('.cta-shape-1').css({
        transform: `translate(${scroll * 0.02}px, ${scroll * 0.03}px)`
    });
    
    $('.cta-shape-2').css({
        transform: `translate(${-scroll * 0.02}px, ${scroll * 0.03}px)`
    });
});

// ===================================
// MOBILE MENU CLOSE ON CLICK OUTSIDE
// ===================================

$(document).on('click', function(e) {
    const navbar = $('.navbar-collapse');
    const toggler = $('.navbar-toggler');
    
    if (navbar.hasClass('show') && !navbar.is(e.target) && navbar.has(e.target).length === 0 
        && !toggler.is(e.target) && toggler.has(e.target).length === 0) {
        navbar.collapse('hide');
    }
});

// ===================================
// PREVENT BODY SCROLL WHEN MOBILE MENU IS OPEN
// ===================================

$('.navbar-toggler').on('click', function() {
    if ($('.navbar-collapse').hasClass('show')) {
        $('body').removeClass('menu-open');
    } else {
        $('body').addClass('menu-open');
    }
});

$('<style>')
    .prop('type', 'text/css')
    .html(`
        body.menu-open {
            overflow: hidden;
        }
    `)
    .appendTo('head');

// ===================================
// LAZY LOAD IMAGES
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Debounce function for scroll and resize events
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

// Optimized scroll handler
const optimizedScroll = debounce(() => {
    // Your scroll-intensive operations here
}, 10);

// Optimized resize handler
const optimizedResize = debounce(() => {
    AOS.refresh();
}, 250);

window.addEventListener('scroll', optimizedScroll);
window.addEventListener('resize', optimizedResize);

// ===================================
// SCROLL REVEAL FOR SECTIONS
// ===================================

gsap.utils.toArray('.section-padding').forEach(section => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power2.out'
    });
});

// ===================================
// KEYBOARD NAVIGATION
// ===================================

document.addEventListener('keydown', (e) => {
    // Arrow keys for testimonial navigation
    if (e.key === 'ArrowLeft') {
        prevTestimonial();
    } else if (e.key === 'ArrowRight') {
        nextTestimonial();
    }
    
    // Escape key to close mobile menu
    if (e.key === 'Escape') {
        $('.navbar-collapse').collapse('hide');
        $('body').removeClass('menu-open');
    }
});

// ===================================
// GLOBAL SCROLL REVEAL (IntersectionObserver)
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    const initReveal = () => {
        document.querySelectorAll('[data-reveal]').forEach(el => {
            revealObserver.observe(el);
        });
    };

    // Initial run
    initReveal();

    // ===================================
    // BACKGROUND IMAGE LAZY LOADING
    // ===================================
    const bgCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bg = entry.target.dataset.bg;
                if (bg) {
                    // Preload then reveal for smooth fade-in
                    const img = new Image();
                    img.onload = () => {
                        entry.target.style.backgroundImage = `url('${bg}')`;
                        requestAnimationFrame(() => entry.target.classList.add('bg-loaded'));
                    };
                    img.src = bg;
                }
                observer.unobserve(entry.target);
            }
        });
    };

    const bgObserver = new IntersectionObserver(bgCallback, {
        threshold: 0.05,
        rootMargin: '150px'
    });

    const initBgLazy = () => {
        document.querySelectorAll('[data-bg]').forEach(el => {
            bgObserver.observe(el);
        });
    };

    initBgLazy();
    window.refreshBgLazy = initBgLazy;

    // ===================================
    // NATIVE IMG LAZY LOAD FADE-IN
    // ===================================
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', () => img.classList.add('loaded'));
        }
    });

    // ===================================
    // ADD SHINE CLASS TO CARDS
    // ===================================
    document.querySelectorAll('.grid-card, .news-card, .faq-item').forEach(el => {
        el.classList.add('shine-card');
    });
});

// ===================================
// UTILS
// ===================================

function toggleFAQ(btn) {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-answer');
    const isOpen = item.classList.contains('open');

    // Close all
    document.querySelectorAll('.faq-item.open').forEach(el => {
        el.classList.remove('open');
        el.querySelector('.faq-answer').classList.remove('open');
    });

    // Open clicked if it was closed
    if (!isOpen) {
        item.classList.add('open');
        answer.classList.add('open');
    }
}

// Add focus styles for keyboard navigation
$('<style>')
    .prop('type', 'text/css')
    .html(`
        a:focus,
        button:focus,
        input:focus,
        textarea:focus {
            outline: 2px solid #fc8d06;
            outline-offset: 2px;
        }
        
        .nav-link:focus {
            outline-color: #fc8d06;
        }
    `)
    .appendTo('head');

// ===================================
// CONSOLE MESSAGE
// ===================================

console.log('%c TechConf 2026 ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 20px; padding: 10px 20px; border-radius: 10px;');
console.log('%c Built with ❤️ using HTML5, CSS3, Bootstrap 5, jQuery, GSAP & AOS ', 'color: #667eea; font-size: 14px; padding: 5px;');

// ===================================
// INITIALIZE ON DOM READY
// ===================================

$(document).ready(function() {
    // Add smooth class to body after everything loads
    setTimeout(() => {
        $('body').addClass('loaded');
    }, 100);
    
    // Trigger initial scroll check
    $(window).trigger('scroll');
    
    console.log('✅ All systems initialized successfully');
});


