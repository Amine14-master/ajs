<!-- Hero Section with Scroll Effect -->
<section class="hero-v2" id="home">
    <div class="hero-bg-container">
        <img src="assets/images/hero-bg.jpg" alt="Summit Background" class="hero-scroll-image">
        <div class="hero-overlay"></div>
    </div>
    
    <div class="container hero-content">
        <div class="hero-title-group" data-reveal="fade-up">
            <span class="hero-badge">
                <i class="bi bi-stars"></i>
                <span data-i18n="hero_pill">20th Edition • Algeria Jobs Summit 2026</span>
            </span>
            <h1 class="hero-main-title">
                <span data-i18n="hero_title">Algeria Job Summit 2026</span>
            </h1>
            <p class="hero-subtitle" data-i18n="hero_subtitle">
                Salon De L'Emploi, De La Formation Et De L'Entrepreneuriat
            </p>
            <div class="hero-desc" data-i18n="hero_description">
                Be part of Algeria’s biggest gathering of talents and recruiters
            </div>
            
            <div class="hero-location">
                <div class="location-pill">
                    <i class="bi bi-geo-alt-fill"></i>
                    <span data-i18n="hero_description_second">Moufdi Zakaria Palace of Culture – Algiers, Algeria</span>
                </div>
            </div>
        </div>

        <div class="hero-date-wrapper" data-reveal="fade-up" data-delay="300">
            <div class="date-card-main">
                <div class="date-number">20</div>
                <div class="date-info">
                    <div class="date-month">MAY</div>
                    <div class="date-year">2026</div>
                </div>
                <div class="date-label">SAVE THE DATE</div>
            </div>
        </div>

        <div class="hero-cta-group" data-reveal="fade-up" data-delay="500">
            <a href="#register" class="btn-summit-primary">
                <span>BECOME EXHIBITOR</span>
                <i class="bi bi-plus-circle"></i>
            </a>
            <a href="#visitor" class="btn-summit-outline">
                <span>GET VISITOR TICKET</span>
                <i class="bi bi-ticket-perforated"></i>
            </a>
        </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="scroll-indicator">
        <div class="mouse">
            <div class="wheel"></div>
        </div>
        <span>SCROLL DOWN</span>
    </div>
</section>

<script>
    // Hero Scroll Scale Effect
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const heroImg = document.querySelector('.hero-scroll-image');
        const heroContent = document.querySelector('.hero-content');
        
        if (heroImg) {
            // Shrink effect as requested: "reduced by hero effect behind the event date"
            // We'll scale it down slightly and increase blur/dimming
            const scale = 1.1 - (scrolled * 0.0005);
            const opacity = 1 - (scrolled * 0.002);
            const blur = scrolled * 0.05;
            
            if (scale >= 1) {
                heroImg.style.transform = `scale(${scale})`;
            }
            if (opacity >= 0.3) {
                // heroImg.style.opacity = opacity;
            }
            // heroImg.style.filter = `blur(${blur}px)`;
        }
        
        if (heroContent) {
            heroContent.style.opacity = 1 - (scrolled * 0.003);
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
</script>
