<?php
/**
 * Why Participate Section (Global Section)
 * Algeria Job Summit 2026
 */
?>
<section class="global-section" id="participate">
    <div class="glass-stats-bar">
        <div class="container d-flex justify-content-center">
            <div id="stat-text" class="stat-container">
                <!-- Data injected by JS -->
            </div>
        </div>
    </div>

    <div class="container content-container">
        <div class="row align-items-center">
            <!-- Left text -->
            <div class="col-lg-6 text-side" data-reveal="fade-right">
                <div class="text-side-eyebrow">
                    <i class="bi bi-award-fill"></i>
                    <span data-i18n="global_event_name">Algeria Job Summit 2026</span>
                </div>

                <h3>
                    <span data-i18n="global_title_line1">This is where</span><br>
                    <span class="accent-text" data-i18n="global_title_line2">companies meet talents</span>
                </h3>

                <p class="section-desc" data-i18n="global_description">
                    Join Algeria's premier gathering for professional growth and networking.
                </p>

                <div class="cta-wrapper">
                    <a href="#register" class="btn-summit-primary">
                        <span data-i18n="global_cta_btn">Join Now</span>
                        <i class="bi bi-arrow-right"></i>
                    </a>
                </div>
            </div>

            <!-- Right list -->
            <div class="col-lg-6 scroll-area" data-reveal="fade-left">
                <!-- Card 1 -->
                <div class="glass-card">
                    <div class="card-icon"><i class="bi bi-person-walking"></i></div>
                    <div class="card-info">
                        <h4 data-i18n="global_card_attendees_title">Attendees</h4>
                        <p data-i18n="global_card_attendees_text">
                            Explore career opportunities and connect with leading recruiters.
                        </p>
                    </div>
                    <span class="card-num">01</span>
                </div>

                <!-- Card 2 -->
                <div class="glass-card">
                    <div class="card-icon"><i class="bi bi-buildings-fill"></i></div>
                    <div class="card-info">
                        <h4 data-i18n="global_card_exhibitors_title">Exhibitors</h4>
                        <p data-i18n="global_card_exhibitors_text">
                            Showcase your organization and recruit Algeria's top talents.
                        </p>
                    </div>
                    <span class="card-num">02</span>
                </div>

                <!-- Card 3 -->
                <div class="glass-card">
                    <div class="card-icon"><i class="bi bi-briefcase-fill"></i></div>
                    <div class="card-info">
                        <h4 data-i18n="global_card_partners_title">Partners</h4>
                        <p data-i18n="global_card_partners_text">
                            Gain strategic visibility among 100,000+ professionals.
                        </p>
                    </div>
                    <span class="card-num">03</span>
                </div>
            </div>
        </div>
    </div>

    <div class="text-side-ghost">SUMMIT</div>
</section>

<script>
/**
 * Local Stats Animation Script
 */
(function() {
    const stats = {
        FR: ["100 000 Participants", "180 Partenaires", "1500 Exposants"],
        EN: ["100,000 Attendees", "180 Partners", "1500 Exhibitors"],
        AR: ["100,000 مشارك", "180 شريك", "1500 عارض"]
    };

    let currentIndex = 0;
    const container = document.getElementById('stat-text');

    function renderText(text) {
        if (!container) return;
        container.innerHTML = '';
        text.split('').forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.className = 'letter';
            span.style.animationDelay = `${index * 0.05}s`;
            container.appendChild(span);
        });
    }

    function rotateStats() {
        const lang = localStorage.getItem("site-lang") || "FR";
        const currentStats = stats[lang] || stats.FR;
        if (!currentStats) return;
        renderText(currentStats[currentIndex]);
        currentIndex = (currentIndex + 1) % currentStats.length;
    }

    // Expose for i18n switcher
    window.updateStatsLang = function(lang) {
        currentIndex = 0;
        rotateStats();
    };

    document.addEventListener('DOMContentLoaded', () => {
        if (container) {
            rotateStats();
            setInterval(rotateStats, 5000);
        }
    });
})();
</script>
