<section class="sponsors-section" id="sponsors">
    <div class="container container-sponsor">
        <!-- Section Header -->
        <div class="ajs-sponsor-header text-center" data-aos="fade-up">
            <div class="ajs-sponsor-eyebrow" data-i18n="sponsors_over_eyebrow">AJS Global Network</div>
            <h2 class="ajs-sponsor-title">
                <span data-i18n="sponsors_over_title">NOS PARTENAIRES & SPONSORS</span>
            </h2>
            <p class="ajs-sponsor-subtitle" data-i18n="sponsors_over_text">
                Ils nous font confiance pour accompagner l'écosystème de l'emploi en Algérie.
            </p>
        </div>

        <!-- Sponsors Grid -->
        <div class="ajs-sponsor-grid" id="sponsor-track">
            <!-- Dynamically loaded sponsors -->
        </div>

        <div class="text-center mt-5" data-aos="fade-up">
            <a href="sponsor.php" class="ajs-sponsor-btn">
                <span data-i18n="all_partners">Voir tous les sponsors</span>
                <i class="bi bi-arrow-right"></i>
            </a>
        </div>
    </div>
</section>

<style>
    /* Cleanup old styles */
    .logo-grid { display: none; }
    .ajs-sponsor-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 24px;
        justify-content: center;
    }
    @media (max-width: 576px) {
        .ajs-sponsor-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
        }
    }
</style>

<script>
$(document).ready(function() {
    function loadSponsors() {
        const $container = $("#sponsor-track");
        
        $.ajax({
            url: "assets/php/partners/get_partners_front.php",
            method: "GET",
            dataType: "json"
        }).done(function(data) {
            if (!Array.isArray(data) || data.length === 0) {
                // Fallback to simpler sponsors endpoint
                $.ajax({
                    url: "assets/php/sponsors/get_sponsors_front.php",
                    method: "GET",
                    dataType: "json"
                }).done(renderSponsors).fail(handleError);
                return;
            }
            renderSponsors(data);
        }).fail(function(xhr, status, error) {
            // Absolute fallback
            $.ajax({
                url: "assets/php/sponsors/get_sponsors_front.php",
                method: "GET",
                dataType: "json"
            }).done(renderSponsors).fail(handleError);
        });
    }

    function renderSponsors(data) {
        const $container = $("#sponsor-track");
        let html = "";
        
        if (!data || data.length === 0) {
            $container.html('<div class="col-12 text-center py-5 text-muted">Nos sponsors arrivent bientôt.</div>');
            return;
        }

        data.forEach(function(s, index) {
            const imgPath = s.logo_url || (s.logo ? `assets/images/${s.logo}` : "");
            
            // If image is still empty or evaluates to just path prefix, skip rendering image tag to show text instead
            const hasValidImage = imgPath && imgPath !== 'assets/images/' && imgPath !== 'assets/images/sponsors/';
            
            const logo = hasValidImage 
                ? `<img src="${imgPath}" alt="${s.name || 'Sponsor'}" loading="lazy" style="max-height: 70px; object-fit: contain;" onerror="this.style.display='none'; this.nextElementSibling ? this.nextElementSibling.style.display='block' : null;">` 
                : `<span>${s.name || 'Sponsor'}</span>`;
            
            // For cases where img exists but fails to load (onerror), we can provide a fallback span inside the tile
            const logoHtml = hasValidImage 
                ? `${logo}<span style="display:none;">${s.name || 'Sponsor'}</span>`
                : logo;

            html += `
                <div class="ajs-sponsor-tile" data-aos="zoom-in" data-aos-delay="${(index % 8) * 50}">
                    ${s.website && s.website !== '#' ? `<a href="${s.website}" target="_blank" rel="noopener">${logoHtml}</a>` : logoHtml}
                </div>`;
        });
        
        $container.html(html);
        if (window.AOS) AOS.refresh();
    }

    function handleError() {
        $("#sponsor-track").html('<div class="col-12 text-center py-5 text-muted">Prêt pour l\'édition 2026.</div>');
    }

    // Load immediately
    loadSponsors();

    // Intersection Observer for lazy-loading data + refined reveal
    const sponsorObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            // loadSponsors(); // already called
            sponsorObserver.disconnect();
        }
    }, { threshold: 0.1, rootMargin: '200px' });

    const sponsorsSection = document.getElementById('sponsors');
    if (sponsorsSection) sponsorObserver.observe(sponsorsSection);
});
</script>

