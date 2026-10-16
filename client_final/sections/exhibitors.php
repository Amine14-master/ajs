<section class="expo-section" id="exhibitors">
    <style>
        .sponsor-logo-box{
            background: rgba(255,255,255,.92);
            border: 1px solid rgba(31,58,86,.12);
            border-radius: 18px;
            min-height: 146px;
            display:flex; align-items:center; justify-content:center;
            padding: 18px;
            box-shadow: 0 10px 26px rgba(31,58,86,.08);
            transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
            width: 100%;
        }
        .sponsor-logo-box:hover{
            transform: translateY(-6px);
            border-color: rgba(31,58,86,.25);
            box-shadow: 0 20px 42px rgba(31,58,86,.14);
        }
        .sponsor-logo-box img{
            max-width: 100%;
            max-height: 92px;
            object-fit: contain;
            filter: none;
            opacity: 1;
            transition: all .28s ease;
        }
        .sponsor-logo-box:hover img{ filter: none; opacity: 1; transform: scale(1.04); }
    </style>
    <div class="container">
        <!-- Section Header -->
        <div class="text-center mb-5" data-aos="fade-up">
            <div class="expo-section-badge">
                <i class="bi bi-briefcase-fill"></i>
                <span data-i18n="exhibitors_badge">Algeria Jobs Exhibitors</span>
            </div>
            <h2 class="expo-section-title">
                <span class="expo-title-accent" data-i18n="exhibitors_title">NOS EXPOSANTS COMMENÇANT PAR</span>
            </h2>
            <p class="expo-section-subtitle text-muted mt-3" data-i18n="exhibitors_subtitle">
                Découvrez les entreprises leaders qui recrutent et innovent lors de cette édition.
            </p>
        </div>

        <!-- Exhibitors Grid -->
        <div class="row g-4 justify-content-center" id="home-exhibitor-list">
            <!-- Dynamically injected exhibitors -->
        </div>

        <!-- CTA -->
        <div class="text-center mt-5" data-aos="fade-up">
            <a href="exposants.php" class="ajs-sponsor-btn">
                <span data-i18n="all_exhibitors">Voir tous les exposants</span>
                <i class="bi bi-arrow-right"></i>
            </a>
        </div>
    </div>
</section>

<script>
$(document).ready(function() {
    function loadExhibitorsHome() {
        const $container = $("#home-exhibitor-list");
        if (!$container.length) return;
        $container.html('<div class="col-12 text-center py-4 text-muted">Chargement...</div>');

        $.ajax({
            url: "assets/php/exposants/get_exposants.php",
            method: "POST",
            dataType: "json"
        }).done(function(res) {
            const data = Array.isArray(res) ? res : (res && Array.isArray(res.data) ? res.data : []);
            if (!data.length) {
                $container.html('<div class="col-12 text-center py-4 text-muted">Aucun exposant trouvé.</div>');
                return;
            }
            let html = "";
            data.slice(0, 12).forEach(function(ex) {
                const logo = ex.logo_url || "";
                const name = ex.name || ex.entreprise_nom || ex.denomination || "Exposant";
                html += `<div class="col-6 col-md-4 col-lg-3 col-xl-2 d-flex align-items-stretch">
                    <div class="sponsor-logo-box" style="min-height: 146px;">
                        ${logo ? `<img src="${logo}" alt="${name}" loading="lazy" onerror="this.onerror=null; this.src='assets/images/exposant.png';">` : `<span>${name}</span>`}
                    </div>
                </div>`;
            });
            $container.html(html);
            if (window.AOS) AOS.refresh();
        }).fail(function(xhr) {
            $container.html('<div class="col-12 text-center py-4 text-danger">Erreur de chargement.</div>');
            console.log("Exhibitors AJAX error:", xhr.responseText);
        });
    }

    // Load immediately instead of waiting for observer
    loadExhibitorsHome();
});
</script>

