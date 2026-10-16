<?php
// Speed Optimization: Browser Caching & Compression
if (!ob_start("ob_gzhandler")) ob_start(); // Enable Gzip compression if available
header("Cache-Control: public, max-age=86400, must-revalidate"); // Cache for 1 day
?>
<!doctype html>
<html lang="en">
<head>
  <link rel="icon" type="image/svg+xml" href="assets/images/favicon.svg" />
  <link rel="icon" type="image/png" href="assets/images/image copy.png" />
  <link rel="preload" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" as="style">
  <link rel="preload" href="assets/css/style.css" as="style">
  <link rel="preload" href="assets/images/logo.png" as="image">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta
    name="description"
    content="Algeria's biggest gathering of talents and recruiters. Empowering the next generation of Algerian professionals since 2017." />
  <title>
    Algeria Job Summit 2026 à Alger – Salon de l’emploi, de la formation et de
    l’entrepreneuriat
  </title>

  <!-- Bootstrap 5 CSS -->
  <link
    href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
    rel="stylesheet" />

  <!-- jQuery (Required early for inline scripts in sections) -->
  <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>

  <!-- FontAwesome -->
  <link
    rel="stylesheet"
    href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Montserrat:wght@400;600;700;800&family=Syne:wght@700;800&family=Orbitron:wght@700;900&family=Rajdhani:wght@400;600;700&family=Sora:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet" />
  <!-- AOS Animation Library -->
  <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet" />

  <!-- Custom CSS -->
  <link rel="stylesheet" href="assets/css/style.css" />
  <link rel="stylesheet" href="chatbot/assets/chatbot.css" />
  <link rel="stylesheet" href="assets/css/menu.css" />
  <link rel="stylesheet" href="assets/css/contact.css" />
  <link rel="stylesheet" href="assets/css/exposants.css" />
  <link rel="stylesheet" href="assets/css/sponsors.css" />
  <link rel="stylesheet" href="assets/css/testimentials.css" />
  <link rel="stylesheet" href="assets/css/faq.css" />
  <link rel="stylesheet" href="assets/css/organizer.css" />
  <link rel="stylesheet" href="assets/css/program.css" />
  <link rel="stylesheet" href="assets/css/news.css" />
  <link rel="stylesheet" href="assets/css/shaping.css" />
  <!-- Premium UI Enhancement -->
  <link rel="stylesheet" href="assets/css/enhancement.css" />
  <link rel="stylesheet" href="assets/css/responsive-pages.css" />
  <link rel="stylesheet" href="assets/css/button-hovers.css" />
</head>

<body>
  <!-- Scroll Progress Bar -->
  <div class="scroll-progress"></div>

  <!-- Loading Screen -->
  <div class="loading-screen">
    <div class="loader">
      <img class="splash-logo" src="assets/images/logo.png" alt="Algeria Job Summit" width="220" height="auto" />
      <div class="splash-subline" aria-hidden="true"></div>
    </div>
  </div>

  <!-- ═══════════════════════════════════════════════
       HEADER WRAPPER (sticky)
  ════════════════════════════════════════════════ -->
  <header id="site-header" class="site-header">

    <!-- ── TOP BAR ───────────────────────────────── -->
    <div class="top-bar">
      <div class="container-xl d-flex align-items-center justify-content-between h-100">

        <a href="#" class="brand-logo" aria-label="SommetPro accueil">
          <img src="assets/images/logo.png" width="200" class="logo-img" />
        </a>

        <div class="top-bar-controls d-flex align-items-center gap-2 gap-md-3">

          <div class="lang-list">
            <i class="bi bi-globe2 lang-list-icon"></i>
            <a class="lang-option active" href="#" data-lang="FR">
              <img src="https://flagcdn.com/fr.svg" width="16" class="lang-flag me-1"> Français
            </a>
            <span class="lang-divider">|</span>
            <a class="lang-option" href="#" data-lang="EN">
              <img src="https://flagcdn.com/gb.svg" width="16" class="lang-flag me-1"> English
            </a>
            <span class="lang-divider">|</span>
            <a class="lang-option" href="#" data-lang="AR">
              <img src="https://flagcdn.com/dz.svg" width="16" class="lang-flag me-1"> العربية
            </a>
          </div>

          <a href="exposants.php" class="btn-badge btn-badge-outline">
            <i class="bi bi-briefcase"></i>
            <span>
              <span class="hide-mobile" data-i18n="register_as">Register as</span>
              <span data-i18n="exhibitor">Exhibitor</span>
            </span>
          </a>

          <a href="visiteurs.php" class="btn-badge">
            <i class="bi bi-patch-check"></i>
            <span>
              <span class="hide-mobile" data-i18n="register_as">Register as</span>
              <span data-i18n="visitor">Visitor</span>
            </span>
          </a>

        </div>
      </div>
    </div>
    <!-- ── END TOP BAR ────────────────────────────── -->

    <!-- ── MAIN NAV ───────────────────────────────── -->
    <nav class="main-nav" id="mainNav" aria-label="Navigation principale">
      <div class="container-xl d-flex align-items-center justify-content-between">

        <!-- Desktop Nav Links -->
        <?php $currentPage = strtolower(basename(parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH) ?? '')); ?>
        <ul class="nav-list d-none d-lg-flex align-items-center gap-1 mb-0" role="list">

          <li class="nav-item">
            <a href="index.php" class="nav-link-item <?php echo ($currentPage === '' || $currentPage === 'index.php') ? 'active' : ''; ?>" data-i18n="nav_home">Accueil</a>
          </li>

          <li class="nav-item">
            <a href="index.php#about" class="nav-link-item" data-i18n="nav_about">À propos</a>
          </li>

          <li class="nav-item">
            <a href="index.php#programme" class="nav-link-item" data-i18n="nav_program">Programme</a>
          </li>

          <li class="nav-item">
            <a href="sponsor.php" class="nav-link-item <?php echo ($currentPage === 'sponsor.php') ? 'active' : ''; ?>" data-i18n="nav_partners">Sponsors</a>
          </li>

          <li class="nav-item has-mega" id="nav-programme">
            <button class="nav-link-item nav-mega-trigger"
              aria-haspopup="true"
              aria-expanded="false"
              aria-controls="mega-programme">
              
              <span    data-i18n="nav_events">Evenements</span>
              <i class="bi bi-chevron-down nav-arrow" style="margin-left:-30px"></i>
            </button>
          </li>

          <li class="nav-item">
            <a href="exposants.php" class="nav-link-item <?php echo ($currentPage === 'exposants.php') ? 'active' : ''; ?>" data-i18n="nav_exhibitors">Exposants</a>
          </li>

          <li class="nav-item">
            <a href="visiteurs.php" class="nav-link-item <?php echo ($currentPage === 'visiteurs.php') ? 'active' : ''; ?>" data-i18n="nav_visitors">Visiteurs</a>
          </li>

          <li class="nav-item">
            <a href="index.php#contact" class="nav-link-item" data-i18n="nav_contact">Contact</a>
          </li>

        </ul>

        <!-- Mobile Hamburger -->
        <button
          class="hamburger d-lg-none ms-auto"
          id="mobileToggle"
          aria-label="Ouvrir le menu"
          aria-expanded="false"
          aria-controls="mobileMenu">
          <span class="ham-line"></span>
          <span class="ham-line"></span>
          <span class="ham-line"></span>
        </button>

      </div>
    </nav>

    <!-- ── MEGA MENU: PROGRAMME ────────────────────── -->
  <div class="mega-menu" id="mega-programme" role="region" aria-label="Sous-menu Programme" hidden>
    <div class="container-xl mega-grid-4" style="margin: 0 auto; max-width: 1140px;">

        <!-- Card 1: Upcoming Events -->
        <a href="events.php" class="mega-card">
            <div class="mega-card-icon">
                <i class="fa-solid fa-calendar-check"></i>
            </div>
            <div class="mega-card-title" data-i18n="mega_upcoming_events">Événements à venir</div>
            <div class="mega-card-desc" data-i18n="mega_upcoming_desc">Découvrez nos prochains sommets, webinaires et rencontres professionnelles.</div>
            <div class="mega-card-arrow">
                <span data-i18n="mega_view_all">Voir tout</span>
                <i class="fa-solid fa-arrow-right"></i>
            </div>
        </a>

        <!-- Card 2: Agenda -->
        <a href="agenda.php" class="mega-card">
            <div class="mega-card-icon">
                <i class="fa-solid fa-calendar"></i>
            </div>
            <div class="mega-card-title" data-i18n="mega_agenda">Programme Complet</div>
            <div class="mega-card-desc" data-i18n="mega_agenda_desc">Consultez le planning détaillé de toutes les sessions, conférences et ateliers.</div>
            <div class="mega-card-arrow">
                <span data-i18n="mega_view_agenda">Consulter l'agenda</span>
                <i class="fa-solid fa-arrow-right"></i>
            </div>
        </a>

        <!-- Card 3: Gallery -->
        <a href="index.php#gallery" class="mega-card">
            <div class="mega-card-icon">
                <i class="fa-solid fa-images"></i>
            </div>
            <div class="mega-card-title" data-i18n="mega_gallery">Galerie Photos</div>
            <div class="mega-card-desc" data-i18n="mega_gallery_desc">Découvrez les moments forts et l'ambiance unique de nos précédentes éditions.</div>
            <div class="mega-card-arrow">
                <span data-i18n="mega_view_gallery">Voir la galerie</span>
                <i class="fa-solid fa-arrow-right"></i>
            </div>
        </a>

        <!-- Card 4: Archive -->
        <a href="archive.php" class="mega-card">
            <div class="mega-card-icon">
                <i class="fa-solid fa-box-archive"></i>
            </div>
            <div class="mega-card-title" data-i18n="mega_archive">Archives</div>
            <div class="mega-card-desc" data-i18n="mega_archive_desc">Revivez nos événements passés et accédez aux ressources partagées.</div>
            <div class="mega-card-arrow">
                <span data-i18n="mega_browse_archive">Parcourir les archives</span>
                <i class="fa-solid fa-arrow-right"></i>
            </div>
        </a>

    </div>
  </div>

    <!-- ── MEGA MENU: INTERVENANTS ─────────────────── -->


    <!-- ── MEGA OVERLAY ───────────────────────────── -->
    <div class="mega-overlay" id="megaOverlay" aria-hidden="true"></div>

    <!-- ── MOBILE MENU ────────────────────────────── -->
    <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
  <div class="mobile-menu-inner">

    <!-- Mobile CTA at top -->
    <!-- <div class="mobile-cta-row">
      <a href="#" class="btn-badge btn-badge--mobile">
        <i class="bi bi-patch-check me-1"></i>
        <span data-i18n="mobile_request_badge">Demander le badge</span>
      </a>
    </div> -->

    <ul class="mobile-nav-list" role="list">

      <li>
        <a href="index.php" class="mobile-nav-link" data-i18n="nav_home">Accueil</a>
      </li>

      <li>
        <a href="index.php#about" class="mobile-nav-link" data-i18n="nav_about">À propos</a>
      </li>

      <li>
        <a href="index.php#schedule" class="mobile-nav-link" data-i18n="nav_program">Programme</a>
      </li>

      <li>
        <a href="sponsor.php" class="mobile-nav-link" data-i18n="nav_partners">Sponsors</a>
      </li>

      <!-- Mobile events accordion -->
      <li class="mobile-has-sub">

        <button class="mobile-nav-link mobile-accordion-btn" aria-expanded="false">
          <span data-i18n="nav_events">Evenements</span>
          <i class="bi bi-chevron-down mobile-acc-icon"></i>
        </button>

        <ul class="mobile-sub-list collapse" role="list">

          <li>
            <a href="events.php" class="mobile-sub-link">
              <i class="fa-solid fa-calendar-check"></i>&nbsp;
              <span data-i18n="mega_upcoming_events">Upcoming Events</span>
            </a>
          </li>

          <li>
            <a href="agenda.php" class="mobile-sub-link">
              <i class="fa-solid fa-calendar"></i>&nbsp;
              <span data-i18n="mega_agenda">Agenda</span>
            </a>
          </li>

          <li>
            <a href="archive.php" class="mobile-sub-link">
              <i class="fa-solid fa-box-archive"></i>&nbsp;
              <span data-i18n="mega_archive">Archive</span>
            </a>
          </li>

          <li>
            <a href="index.php#gallery" class="mobile-sub-link">
              <i class="fa-solid fa-images"></i>&nbsp;
              <span data-i18n="mega_gallery">Galerie</span>
            </a>
          </li>

        </ul>

      </li>

      <li>
        <a href="exposants.php" class="mobile-nav-link" data-i18n="nav_exhibitors">Exposants</a>
      </li>

      <li>
        <a href="visiteurs.php" class="mobile-nav-link" data-i18n="nav_visitors">Visiteurs</a>
      </li>

      <li>
        <a href="index.php#contact" class="mobile-nav-link" data-i18n="nav_contact">Contact</a>
      </li>

    </ul>

    <!-- Mobile language switcher -->
    <div class="mobile-lang-row">
      <span class="mobile-lang-label" data-i18n="mobile_language">Langue :</span>

      <div class="mobile-lang-btns">
        <button class="mobile-lang-btn active" data-lang="FR">🇫🇷 Français</button>
        <button class="mobile-lang-btn" data-lang="EN">🇬🇧 English</button>
        <button class="mobile-lang-btn" data-lang="AR">🇩🇿 العربية</button>
      </div>
    </div>

  </div>
</div>

  </header>
  <!-- ── END HEADER ─────────────────────────────── -->