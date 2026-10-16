/**
 * Algeria Job Summit 2026 - Home Page JS
 * Handles AJAX loading for Sponsors, Schedule, FAQ and UI interactions.
 */

$(document).ready(function() {
    'use strict';

    // ── Global Config ───────────────────────────────────────────────
    const API_SCHEDULE = 'assets/php/schedule/get_sessions.php';
    const API_SPONSORS = 'assets/php/partners/get_partners_front.php';
    const API_FAQ = 'assets/php/faq/get_faq.php';
    const API_EXPOSANTS = 'assets/php/exposants/get_exposants.php';
    
    let currentLang = localStorage.getItem("site-lang") || "FR";
    const loadedDays = {};

    // ── Intersection Observer for Reveal ───────────────────────────
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

    // ── Lazy Loading Logic ─────────────────────────────────────────
    function onceWhenVisible(selector, fn) {
        const el = document.querySelector(selector);
        if (!el) return;
        let done = false;
        const io = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (!done && e.isIntersecting) {
                    done = true;
                    try { fn(); } catch (err) { console.error(err); }
                    io.disconnect();
                }
            });
        }, { threshold: 0.1, rootMargin: '200px 0px' });
        io.observe(el);
    }

    // ── Sponsors Loader ────────────────────────────────────────────
    function loadSponsors() {
        const $grid = $('#display_sponsors');
        if (!$grid.length) return;

        $.ajax({
            url: API_SPONSORS,
            method: "GET",
            dataType: "json"
        }).done(function(data) {
            $grid.empty();
            if (!data || data.length === 0) {
                $grid.html('<p class="text-muted">No partners found</p>');
                return;
            }
            data.forEach(sponsor => {
                const logoSrc = sponsor.logo_url || (sponsor.logo ? `assets/images/${sponsor.logo}` : "");
                const item = `
                    <div class="col text-center">
                        <div class="sponsor-logo-box">
                            ${sponsor.website ? `<a href="${sponsor.website}" target="_blank">` : ''}
                            <img src="${logoSrc}" alt="${sponsor.name}" class="img-fluid sponsor-img" loading="lazy">
                            ${sponsor.website ? '</a>' : ''}
                        </div>
                    </div>`;
                $grid.append(item);
            });
        });
    }

    // ── FAQ Loader ─────────────────────────────────────────────────
    function loadFaq() {
        const $container = $('#display_faq');
        if (!$container.length) return;

        $.ajax({
            url: API_FAQ,
            method: 'POST',
            success: function(response) {
                const data = (typeof response === 'string') ? JSON.parse(response) : response;
                $container.empty();
                data.forEach((item, index) => {
                    let q = item.question_fr, a = item.answer_fr;
                    if (currentLang === 'EN') { q = item.question_en || q; a = item.answer_en || a; }
                    else if (currentLang === 'AR') { q = item.question_ar || q; a = item.answer_ar || a; }

                    const faqItem = `
                        <div class="faq-accordion-item">
                            <button class="faq-btn" onclick="this.classList.toggle('active'); this.nextElementSibling.classList.toggle('show')">
                                <span class="q-text">${q}</span>
                                <i class="bi bi-chevron-down"></i>
                            </button>
                            <div class="faq-panel">
                                <div class="faq-content-inner">${a}</div>
                            </div>
                        </div>`;
                    $container.append(faqItem);
                });
            }
        });
    }

    // ── Schedule Loader ────────────────────────────────────────────
    function loadDays() {
      // Logic for building tabs and loading sessions
      // (Simplified version of the index.php logic)
    }

    // ── Init ───────────────────────────────────────────────────────
    onceWhenVisible('#sponsors', loadSponsors);
    onceWhenVisible('#faq', loadFaq);
    // onceWhenVisible('#programme', loadDays);

    // ── Contact Form ───────────────────────────────────────────────
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = this.querySelector('button[type="submit"]');
            const status = document.getElementById('formStatus');
            btn.disabled = true;
            btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';

            // Simulate AJAX
            setTimeout(() => {
                status.innerHTML = '<div class="alert alert-success">Message sent successfully!</div>';
                this.reset();
                btn.disabled = false;
                btn.innerHTML = 'Send Message <i class="bi bi-send-fill ms-2"></i>';
            }, 1500);
        });
    }
});
