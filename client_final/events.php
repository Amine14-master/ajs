<?php
include 'includes/header.php';
?>
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap" rel="stylesheet"/>
<link href="assets/css/events02.css" rel="stylesheet"/>


<!-- HERO -->
<!-- <section class="page-hero">
  <div class="container">
    <h1 class="hero-title">Événements <span class="gradient-text">à Venir</span></h1>
    <p class="hero-subtitle">Explorez toutes les sessions, ateliers et rencontres du Algeria Job Summit 2026.</p>
  </div>
</section> -->
<section class="page-hero">
  <div class="container position-relative">
    <div class="page-hero-badge" data-aos="fade-down"><i class="fas fa-store"></i>Événements – Algeria Job Summit 2026</div>
    <h1 data-aos="fade-up" data-aos-delay="100">Événements à Venir</h1>
    <p data-aos="fade-up" data-aos-delay="200">Explorez toutes les sessions, ateliers et rencontres du Algeria Job Summit 2026.</p>
    <div class="mt-4 d-flex flex-wrap justify-content-center gap-3" data-aos="fade-up" data-aos-delay="300">
      <!-- <a href="#packs" class="btn btn-cta"><i class="fas fa-box-open me-2"></i> Voir les packs</a> -->
      <!-- <a href="#inscription" class="btn btn-outline-light"><i class="fas fa-file-alt me-2"></i> Demander un devis</a> -->
    </div>
  </div>
</section>


<!-- MAIN -->
<main class="container" style="position:relative;z-index:1;padding-bottom:60px">

  <br/>

  <!-- FILTER + SEARCH BAR -->
  <div class="filter-bar fade-up">
    <div class="search-wrap">
      <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <circle cx="11" cy="11" r="8"/>
        <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35"/>
      </svg>
      <input type="text" id="searchInput" placeholder="Rechercher un événement..." />
    </div>
    <div class="d-flex flex-wrap gap-2 align-items-center">
      <button class="filter-btn active" data-filter="all">Tous</button>
      <button class="filter-btn" data-filter="conference">Conférence</button>
      <button class="filter-btn" data-filter="workshop">Atelier</button>
      <button class="filter-btn" data-filter="networking">Networking</button>
      <button class="filter-btn" data-filter="panel">Panel</button>
      <button class="filter-btn" data-filter="keynote">Keynote</button>
      <button class="filter-btn" data-filter="social">Social</button>
    </div>
  </div>

  <!-- RESULTS INFO -->
  <div class="results-info" id="resultsInfo">
    <strong id="visibleCount">9</strong> événements trouvés
  </div>

  <!-- EMPTY STATE -->
  <div class="empty-state" id="emptyState" style="display:none">
    <div class="empty-state-icon">📭</div>
    <div class="empty-state-title">Aucun événement trouvé</div>
    <p>Essayez de modifier vos filtres ou votre recherche.</p>
    <button class="btn-event mt-4" style="width:auto;padding:10px 24px" onclick="resetFilters()">
      Réinitialiser les filtres
    </button>
  </div>

  <!-- SKELETON LOADERS -->
  <div class="row g-4" id="skeletonGrid">
    <?php for ($s = 0; $s < 3; $s++): ?>
    <div class="col-12 col-md-6 col-lg-4">
      <div class="skeleton-card">
        <div class="sk-header skeleton"></div>
        <div class="sk-body">
          <div class="sk-badge skeleton mb-3"></div>
          <div class="sk-title skeleton mb-2"></div>
          <div class="sk-line long skeleton mb-1"></div>
          <div class="sk-line medium skeleton mb-3"></div>
          <div class="d-flex align-items-center gap-2 mb-3">
            <div class="sk-avatar skeleton"></div>
            <div>
              <div class="sk-name skeleton mb-1"></div>
              <div class="sk-line short skeleton"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <?php endfor; ?>
  </div>

  <!-- EVENTS GRID -->
  <div class="row g-4" id="eventsGrid" style="display:none">
  </div>

</main>

<!-- FOOTER -->
<?php include 'includes/footer.php'; ?>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script>

  /* ── Scroll progress ── */
  const progressBar = document.getElementById('scrollProgress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (window.scrollY / total * 100) + '%';
    });
  }

  /* ── Stats counter ── */
  document.querySelectorAll('[data-target]').forEach(el => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const target = parseInt(el.dataset.target);
          let cur = 0, step = target / 40;
          const t = setInterval(() => {
            cur = Math.min(cur + step, target);
            el.textContent = Math.floor(cur).toLocaleString();
            if (cur >= target) clearInterval(t);
          }, 30);
          obs.unobserve(el);
        }
      });
    }, { threshold: 0.5 });
    obs.observe(el);
  });

  /* ── Skeleton → grid ── */
  setTimeout(() => {
    document.getElementById('skeletonGrid').style.display = 'none';
    document.getElementById('eventsGrid').style.display = '';
    updateCount();
  }, 900);

  /* ── Fade-up observer ── */
  const fadeObs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 60);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => fadeObs.observe(el));

  /* ── Filter state ── */
  let currentFilter = 'all';
  let currentSearch = '';

  function updateCount() {
    const items = document.querySelectorAll('.event-col');
    let visible = 0;
    items.forEach(i => { if (i.style.display !== 'none') visible++; });
    document.getElementById('visibleCount').textContent = visible;
    document.getElementById('emptyState').style.display = visible === 0 ? 'block' : 'none';
    document.getElementById('eventsGrid').style.display  = visible === 0 ? 'none'  : '';
  }

  function applyFilters() {
    document.querySelectorAll('.event-col').forEach(el => {
      const typeMatch   = currentFilter === 'all' || el.dataset.type === currentFilter;
      const titleEl     = el.querySelector('.event-title');
      const searchMatch = !currentSearch || (titleEl && titleEl.textContent.toLowerCase().includes(currentSearch));
      el.style.display  = (typeMatch && searchMatch) ? '' : 'none';
    });
    updateCount();
  }

  function resetFilters() {
    currentFilter = 'all';
    currentSearch = '';
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
    applyFilters();
  }

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      applyFilters();
    });
  });

  document.getElementById('searchInput').addEventListener('input', e => {
    currentSearch = e.target.value.toLowerCase().trim();
    applyFilters();
  });

</script>

<script>
  /* =====================================================
     SHORT LABEL MAP  (used as ghost text in header)
  ===================================================== */
  const typeLabel = {
    conference:  'CONF',
    workshop:    'WRK',
    keynote:     'KEY',
    panel:       'PNL',
    networking:  'NET',
    social:      'SOC',
    talk:        'TALK',
    default:     'EVT'
  };

  /* =====================================================
     GET EVENTS
  ===================================================== */
  function getEvents() {
    $.ajax({
      url: 'assets/php/events/get_events.php',
      method: 'POST',
      dataType: 'json',

      success: function (data) {
        console.log("Events:", data);

        let events = "";

        $.each(data, function (i, event) {

          const type    = event.type ? event.type.toLowerCase() : "default";
          const abbr    = typeLabel[type] || typeLabel.default;
          const initials = event.initials
            ? event.initials
            : (event.speaker || "NA").substring(0, 2).toUpperCase();

          const dateFormatted = formatDate(event.start_date);
          const timeStr  = event.time  ? event.time  : "";
          const loc      = event.location ? event.location : "";

          /* keywords */
          let keywordsHtml = "";
          if (event.key_words) {
            let tags = "";
            event.key_words.split(",").forEach(k => {
              tags += `<span class="kw-tag">${k.trim()}</span>`;
            });
            keywordsHtml = `<div class="event-keywords">${tags}</div>`;
          }

          /* speaker avatar */
          const avatarHtml = event.image
            ? `<img src="uploads/speakers/${event.image}" class="speaker-avatar" alt="${event.speaker ?? ''}">`
            : `<div class="speaker-avatar-placeholder">${initials}</div>`;

          /* card HTML */
          events += `
          <div class="col-12 col-md-6 col-lg-4 event-col fade-up" data-type="${type}">
            <div class="event-card type-${type}">

              <!-- ── HEADER ── -->
              <div class="event-card-header">
                <div class="hdr-bg"></div>
                <div class="hdr-ring-a"></div>
                <div class="hdr-ring-b"></div>
                <div class="hdr-wedge"></div>
                <div class="hdr-rule"></div>
                <div class="hdr-label">${abbr}</div>
                ${dateFormatted ? `<div class="hdr-date">${dateFormatted}${timeStr ? ' &middot; ' + timeStr : ''}</div>` : ''}
                ${loc           ? `<div class="hdr-loc">${loc}</div>` : ''}
              </div>

              <!-- ── FLOATING BADGE ── -->
              <span class="event-type-badge badge-${type}">
                ${capitalize(type)}
              </span>

              <!-- ── BODY ── -->
              <div class="event-card-body">
                <div class="event-title">${event.title_fr ?? ""}</div>
                <div class="event-desc">${event.description_fr ?? ""}</div>

                <div class="event-card-divider"></div>

                <div class="speaker-info">
                  ${avatarHtml}
                  <div>
                    <div class="speaker-name">${event.speaker ?? ""}</div>
                    <div class="speaker-role">${event.role ?? ""}</div>
                  </div>
                </div>

                ${keywordsHtml}
              </div>

            </div>
          </div>`;
        });

        $("#eventsGrid").html(events);
        document.querySelectorAll('.fade-up').forEach(el => fadeObs.observe(el));
        updateCount();
      },

      error: function (xhr) { console.error(xhr.responseText); }
    });
  }

  $(document).ready(function () { getEvents(); });

  function capitalize(text) {
    if (!text) return "";
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function formatDate(dateString) {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
  }
</script>
</body>
</html>