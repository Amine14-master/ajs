<?php
 include('includes/header.php')

?>

<link href="assets/css/all_news.css"  rel="stylesheet" />
<!-- ================================
     HERO
================================ -->
<section class="ajs-news-page-hero">
  <div class="ajs-news-page-hero-dots"></div>
  <div class="ajs-news-page-hero-deco"></div>
  <div class="container">
    <div class="ajs-news-page-hero-inner">

      <div class="ajs-news-page-hero-eyebrow">
        <i class="bi bi-broadcast-pin"></i> Espace Médias
      </div>

      <h1 class="ajs-news-page-hero-title">
        Toutes les <em>Actualités</em>
      </h1>

      <p class="ajs-news-page-hero-subtitle">
        Restez informé des dernières annonces et nouveautés du Algeria Job Summit.
      </p>

      <div class="ajs-news-page-stats">
        <div class="ajs-news-page-stat">
          <div>
            <div class="ajs-news-page-stat-num">18</div>
            <div>Articles publiés</div>
          </div>
        </div>
        <div class="ajs-news-page-stat-line"></div>
        <div class="ajs-news-page-stat">
          <div>
            <div class="ajs-news-page-stat-num">5</div>
            <div>Catégories</div>
          </div>
        </div>
        <div class="ajs-news-page-stat-line"></div>
        <div class="ajs-news-page-stat">
          <div>
            <div class="ajs-news-page-stat-num">2025</div>
            <div>Édition en cours</div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

<!-- ================================
     FILTER BAR
================================ -->
<div class="ajs-news-page-filterbar">
  <div class="container">
    <div class="ajs-news-page-filterbar-inner">
      <button class="ajs-news-page-filter-btn active" data-filter="all">Tout</button>
      <button class="ajs-news-page-filter-btn" data-filter="annonce">Annonces</button>
      <button class="ajs-news-page-filter-btn" data-filter="partenariat">Partenariat</button>
      <button class="ajs-news-page-filter-btn" data-filter="programme">Programme</button>
      <button class="ajs-news-page-filter-btn" data-filter="evenement">Événement</button>
      <button class="ajs-news-page-filter-btn" data-filter="presse">Presse</button>
      <div class="ajs-news-page-filter-sep"></div>
      <span class="ajs-news-page-filter-count" id="ajs-result-count">18 articles</span>
    </div>
  </div>
</div>

<!-- ================================
     MAIN
================================ -->
<section class="ajs-news-page-section">
  <div class="container">

    <!-- FEATURED -->
    <div class="ajs-news-page-featured" id="ajs-featured-wrap">
      <a href="ajs-news-detail-section.html" class="ajs-news-page-featured-card">
        <div class="ajs-news-page-featured-img-wrap">
          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=900&q=80"
            alt="À la une"
            class="ajs-news-page-featured-img"
          />
          <div class="ajs-news-page-featured-overlay"></div>
          <div class="ajs-news-page-featured-tag">
            <span class="ajs-news-badge ajs-news-badge-orange">
              <i class="bi bi-star-fill"></i> À la une
            </span>
          </div>
        </div>
        <div class="ajs-news-page-featured-body">
          <div class="ajs-news-page-featured-label">
            <i class="bi bi-megaphone me-1"></i> Annonce Officielle
          </div>
          <h2 class="ajs-news-page-featured-title">
            Algeria Job Summit 2025 : Ouverture officielle des inscriptions pour les exposants
          </h2>
          <p class="ajs-news-page-featured-desc">
            Le comité organisateur annonce l'ouverture des dossiers de candidature pour les entreprises souhaitant participer à la plus grande rencontre emploi d'Algérie, prévue les 15 et 16 Octobre 2025 au Palais des Expositions d'Alger.
          </p>
          <div class="ajs-news-meta mb-3">
            <i class="bi bi-calendar3"></i>
            <span>12 Juillet 2025</span>
            <span class="ajs-news-meta-dot"></span>
            <i class="bi bi-clock"></i>
            <span>5 min de lecture</span>
          </div>
          <span class="ajs-news-btn">
            Lire l'article complet <i class="bi bi-arrow-right"></i>
          </span>
        </div>
      </a>
    </div>

    <!-- DIVIDER -->
    <div class="ajs-news-page-divider"></div>

    <!-- SECTION LABEL -->
    <div class="ajs-news-page-section-label">
      <span class="ajs-news-page-section-label-text">Tous les articles</span>
      <div class="ajs-news-page-section-label-line"></div>
    </div>

    <!-- GRID -->
    <div class="ajs-news-page-grid" id="ajs-news-grid">

      <!-- 1 -->
      <a href="ajs-news-detail-section.html" class="ajs-news-card" data-cat="partenariat">
        <div class="ajs-news-card-img-wrap">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&q=80" alt="" class="ajs-news-card-img"/>
          <div class="ajs-news-card-img-overlay"></div>
          <span class="ajs-news-badge ajs-news-badge-blue">Partenariat</span>
        </div>
        <div class="ajs-news-card-body">
          <h3 class="ajs-news-card-title">L'ANEM rejoint le Algeria Job Summit comme partenaire stratégique</h3>
          <p class="ajs-news-card-desc">L'Agence Nationale de l'Emploi confirme sa participation officielle et son soutien au sommet national de l'emploi.</p>
          <div class="ajs-news-meta">
            <i class="bi bi-calendar3"></i><span>8 Juillet 2025</span>
            <span class="ajs-news-meta-dot"></span><span>3 min</span>
          </div>
          <span class="ajs-news-btn">Lire la suite <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>

      <!-- 2 -->
      <a href="ajs-news-detail-section.html" class="ajs-news-card" data-cat="programme">
        <div class="ajs-news-card-img-wrap">
          <img src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80" alt="" class="ajs-news-card-img"/>
          <div class="ajs-news-card-img-overlay"></div>
          <span class="ajs-news-badge ajs-news-badge-blue">Programme</span>
        </div>
        <div class="ajs-news-card-body">
          <h3 class="ajs-news-card-title">Programme complet des conférences et ateliers 2025</h3>
          <p class="ajs-news-card-desc">Plus de 30 sessions enrichissantes sur l'emploi, l'entrepreneuriat et la transformation digitale.</p>
          <div class="ajs-news-meta">
            <i class="bi bi-calendar3"></i><span>5 Juillet 2025</span>
            <span class="ajs-news-meta-dot"></span><span>4 min</span>
          </div>
          <span class="ajs-news-btn">Lire la suite <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>

      <!-- 3 -->
      <a href="ajs-news-detail-section.html" class="ajs-news-card" data-cat="evenement">
        <div class="ajs-news-card-img-wrap">
          <img src="https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80" alt="" class="ajs-news-card-img"/>
          <div class="ajs-news-card-img-overlay"></div>
          <span class="ajs-news-badge ajs-news-badge-orange">Événement</span>
        </div>
        <div class="ajs-news-card-body">
          <h3 class="ajs-news-card-title">Retour sur l'édition 2024 : chiffres clés et moments forts</h3>
          <p class="ajs-news-card-desc">L'édition 2024 a réuni plus de 8 000 visiteurs et 150 entreprises participantes sur deux jours intenses.</p>
          <div class="ajs-news-meta">
            <i class="bi bi-calendar3"></i><span>29 Juin 2025</span>
            <span class="ajs-news-meta-dot"></span><span>6 min</span>
          </div>
          <span class="ajs-news-btn">Lire la suite <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>

      <!-- 4 -->
      <a href="ajs-news-detail-section.html" class="ajs-news-card" data-cat="annonce">
        <div class="ajs-news-card-img-wrap">
          <img src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80" alt="" class="ajs-news-card-img"/>
          <div class="ajs-news-card-img-overlay"></div>
          <span class="ajs-news-badge ajs-news-badge-orange">Annonce</span>
        </div>
        <div class="ajs-news-card-body">
          <h3 class="ajs-news-card-title">Appel à candidatures : Startup Village — inscrivez votre startup</h3>
          <p class="ajs-news-card-desc">Un espace dédié aux startups algériennes leur permettra de pitcher devant des investisseurs.</p>
          <div class="ajs-news-meta">
            <i class="bi bi-calendar3"></i><span>22 Juin 2025</span>
            <span class="ajs-news-meta-dot"></span><span>2 min</span>
          </div>
          <span class="ajs-news-btn">Lire la suite <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>

      <!-- 5 -->
      <a href="ajs-news-detail-section.html" class="ajs-news-card" data-cat="partenariat">
        <div class="ajs-news-card-img-wrap">
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" alt="" class="ajs-news-card-img"/>
          <div class="ajs-news-card-img-overlay"></div>
          <span class="ajs-news-badge ajs-news-badge-blue">Partenariat</span>
        </div>
        <div class="ajs-news-card-body">
          <h3 class="ajs-news-card-title">Sonatrach et Sonelgaz confirment leur présence comme exposants premium</h3>
          <p class="ajs-news-card-desc">Les deux géants de l'énergie algérienne seront présents avec des stands d'envergure pour recruter.</p>
          <div class="ajs-news-meta">
            <i class="bi bi-calendar3"></i><span>18 Juin 2025</span>
            <span class="ajs-news-meta-dot"></span><span>3 min</span>
          </div>
          <span class="ajs-news-btn">Lire la suite <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>

      <!-- 6 -->
      <a href="ajs-news-detail-section.html" class="ajs-news-card" data-cat="presse">
        <div class="ajs-news-card-img-wrap">
          <img src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600&q=80" alt="" class="ajs-news-card-img"/>
          <div class="ajs-news-card-img-overlay"></div>
          <span class="ajs-news-badge ajs-news-badge-blue">Presse</span>
        </div>
        <div class="ajs-news-card-body">
          <h3 class="ajs-news-card-title">Accréditation presse : comment couvrir le Algeria Job Summit 2025</h3>
          <p class="ajs-news-card-desc">Les journalistes et médias souhaitant couvrir l'événement peuvent soumettre leurs demandes en ligne.</p>
          <div class="ajs-news-meta">
            <i class="bi bi-calendar3"></i><span>10 Juin 2025</span>
            <span class="ajs-news-meta-dot"></span><span>2 min</span>
          </div>
          <span class="ajs-news-btn">Lire la suite <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>

      <!-- 7 -->
      <a href="ajs-news-detail-section.html" class="ajs-news-card" data-cat="programme">
        <div class="ajs-news-card-img-wrap">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80" alt="" class="ajs-news-card-img"/>
          <div class="ajs-news-card-img-overlay"></div>
          <span class="ajs-news-badge ajs-news-badge-blue">Programme</span>
        </div>
        <div class="ajs-news-card-body">
          <h3 class="ajs-news-card-title">Les intervenants confirmés pour les keynotes d'ouverture</h3>
          <p class="ajs-news-card-desc">Découvrez les profils des experts et personnalités qui prendront la parole lors des sessions plénières.</p>
          <div class="ajs-news-meta">
            <i class="bi bi-calendar3"></i><span>3 Juin 2025</span>
            <span class="ajs-news-meta-dot"></span><span>5 min</span>
          </div>
          <span class="ajs-news-btn">Lire la suite <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>

      <!-- 8 -->
      <a href="ajs-news-detail-section.html" class="ajs-news-card" data-cat="annonce">
        <div class="ajs-news-card-img-wrap">
          <img src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?w=600&q=80" alt="" class="ajs-news-card-img"/>
          <div class="ajs-news-card-img-overlay"></div>
          <span class="ajs-news-badge ajs-news-badge-orange">Annonce</span>
        </div>
        <div class="ajs-news-card-body">
          <h3 class="ajs-news-card-title">Le Algeria Job Summit lance son application mobile officielle</h3>
          <p class="ajs-news-card-desc">Planifiez vos rendez-vous, consultez le programme et naviguez dans le salon depuis votre smartphone.</p>
          <div class="ajs-news-meta">
            <i class="bi bi-calendar3"></i><span>28 Mai 2025</span>
            <span class="ajs-news-meta-dot"></span><span>3 min</span>
          </div>
          <span class="ajs-news-btn">Lire la suite <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>

      <!-- 9 -->
      <a href="ajs-news-detail-section.html" class="ajs-news-card" data-cat="evenement">
        <div class="ajs-news-card-img-wrap">
          <img src="https://images.unsplash.com/photo-1493723843671-1d655e66ac1c?w=600&q=80" alt="" class="ajs-news-card-img"/>
          <div class="ajs-news-card-img-overlay"></div>
          <span class="ajs-news-badge ajs-news-badge-orange">Événement</span>
        </div>
        <div class="ajs-news-card-body">
          <h3 class="ajs-news-card-title">Speed recruiting : 400 entretiens en 2 jours, mode d'emploi</h3>
          <p class="ajs-news-card-desc">La formule speed recruiting revient en force avec un format amélioré et plus d'entreprises participantes.</p>
          <div class="ajs-news-meta">
            <i class="bi bi-calendar3"></i><span>20 Mai 2025</span>
            <span class="ajs-news-meta-dot"></span><span>4 min</span>
          </div>
          <span class="ajs-news-btn">Lire la suite <i class="bi bi-arrow-right"></i></span>
        </div>
      </a>

    </div><!-- /grid -->

    <!-- NO RESULTS MESSAGE -->
    <div id="ajs-no-results" style="display:none; text-align:center; padding: 60px 0;">
      <div style="font-size:48px; margin-bottom:16px;">🔍</div>
      <h3 style="font-family:'Syne',sans-serif; color:var(--ajs-blue); margin-bottom:8px;">Aucun article trouvé</h3>
      <p style="color:var(--ajs-muted);">Essayez une autre catégorie.</p>
    </div>

    <!-- PAGINATION -->
    <div class="ajs-news-page-pagination" id="ajs-pagination"></div>

  </div>
</section>

<!-- Bootstrap JS -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>

<script>
  const PER_PAGE     = 6;
  const filterBtns   = document.querySelectorAll('.ajs-news-page-filter-btn');
  const allCards     = Array.from(document.querySelectorAll('#ajs-news-grid .ajs-news-card'));
  const featuredWrap = document.getElementById('ajs-featured-wrap');
  const noResults    = document.getElementById('ajs-no-results');
  const countEl      = document.getElementById('ajs-result-count');
  const paginationEl = document.getElementById('ajs-pagination');

  let currentFilter = 'all';
  let currentPage   = 1;

  /* ── core render ── */
  function render() {
    // 1. which cards match the active filter?
    const matched = allCards.filter(c =>
      currentFilter === 'all' || c.dataset.cat === currentFilter
    );

    // 2. featured: show only on page 1 when filter is 'all' or 'annonce'
    const showFeatured = currentPage === 1 &&
      (currentFilter === 'all' || currentFilter === 'annonce');
    featuredWrap.style.display = showFeatured ? '' : 'none';

    // 3. paginate matched cards
    const totalPages = Math.ceil(matched.length / PER_PAGE);
    if (currentPage > totalPages) currentPage = Math.max(1, totalPages);

    const start = (currentPage - 1) * PER_PAGE;
    const end   = start + PER_PAGE;

    allCards.forEach(card => { card.style.display = 'none'; });
    matched.slice(start, end).forEach((card, i) => {
      card.style.display   = '';
      card.style.animation = 'none';
      // force reflow then re-apply animation
      void card.offsetWidth;
      card.style.animation = `ajs-news-fadeUp .45s ${i * 0.07}s ease both`;
    });

    // 4. total count label
    const totalArticles = matched.length + (currentFilter === 'all' || currentFilter === 'annonce' ? 1 : 0);
    countEl.textContent = totalArticles + ' article' + (totalArticles > 1 ? 's' : '');

    // 5. no results
    noResults.style.display    = matched.length === 0 ? 'block' : 'none';
    paginationEl.style.display = matched.length === 0 ? 'none'  : '';

    // 6. rebuild pagination buttons
    buildPagination(totalPages);
  }

  /* ── build pagination ── */
  function buildPagination(totalPages) {
    paginationEl.innerHTML = '';
    if (totalPages <= 1) return;

    // prev arrow
    const prev = pageBtn('', true, currentPage === 1);
    prev.innerHTML = '<i class="bi bi-chevron-left"></i>';
    prev.addEventListener('click', e => { e.preventDefault(); if (currentPage > 1) { currentPage--; render(); scrollUp(); } });
    paginationEl.appendChild(prev);

    // page numbers with smart ellipsis
    const pages = smartPages(currentPage, totalPages);
    pages.forEach(p => {
      if (p === '…') {
        const dots = document.createElement('span');
        dots.className = 'ajs-news-page-pg-dots';
        dots.textContent = '···';
        paginationEl.appendChild(dots);
      } else {
        const btn = pageBtn(p, false, false);
        if (p === currentPage) btn.classList.add('active');
        btn.addEventListener('click', e => { e.preventDefault(); currentPage = p; render(); scrollUp(); });
        paginationEl.appendChild(btn);
      }
    });

    // next arrow
    const next = pageBtn('', true, currentPage === totalPages);
    next.innerHTML = '<i class="bi bi-chevron-right"></i>';
    next.addEventListener('click', e => { e.preventDefault(); if (currentPage < totalPages) { currentPage++; render(); scrollUp(); } });
    paginationEl.appendChild(next);
  }

  function pageBtn(label, isArrow, disabled) {
    const a = document.createElement('a');
    a.href = '#';
    a.className = 'ajs-news-page-pg-btn' + (isArrow ? ' arrow' : '');
    if (label) a.textContent = label;
    if (disabled) { a.style.opacity = '.35'; a.style.pointerEvents = 'none'; }
    return a;
  }

  function smartPages(cur, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    if (cur <= 4)   return [1, 2, 3, 4, 5, '…', total];
    if (cur >= total - 3) return [1, '…', total-4, total-3, total-2, total-1, total];
    return [1, '…', cur - 1, cur, cur + 1, '…', total];
  }

  function scrollUp() {
    document.querySelector('.ajs-news-page-filterbar')
      .scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ── filter buttons ── */
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      currentPage   = 1;
      render();
    });
  });

  /* ── initial render ── */
  render();
</script>

<?php
 include('includes/footer.php')

?>
