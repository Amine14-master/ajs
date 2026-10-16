<!-- Hero Section: Web Summit Registration Style (Light Mode) -->
<?php
/**
 * Hero Section - Web Summit Dual Card Layout (Light)
 * Features a large video player and a side CTA card with coherent light-mode styling.
 */
?>

<style>
  :root {
    --ws3-bg: #ffffff;
    --ws3-primary: #2563eb;
    --ws3-pink: #d946ef;
    --ws3-purple: #7c3aed;
    --ws3-text: #0f172a; /* Dark slate for readability on white */
    --ws3-text-muted: #475569;
    --ws3-border: rgba(0, 0, 0, 0.08);
  }

  .ws3-hero {
    position: relative;
    width: 100%;
    min-height: 120vh;
    background-color: var(--ws3-bg);
    color: var(--ws3-text);
    overflow: hidden;
    font-family: 'Inter', sans-serif;
    padding-bottom: 80px;
  }

  /* --- 1. SUBTLE MESH BACKGROUND (Light Mode) --- */
  .ws3-bg-mesh {
    position: absolute;
    inset: 0;
    background: 
      radial-gradient(circle at 0% 0%, rgba(124, 58, 237, 0.05) 0%, transparent 40%),
      radial-gradient(circle at 100% 0%, rgba(217, 70, 239, 0.07) 0%, transparent 40%),
      radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.03) 0%, transparent 60%);
    z-index: 1;
    pointer-events: none;
  }

  /* --- 2. HEADER LOCKUP --- */
  .ws3-header {
    position: relative;
    z-index: 10;
    text-align: center;
    padding-top: 120px;
    margin-bottom: 50px;
  }

  .ws3-header h1 {
    font-size: clamp(3rem, 7vw, 5.5rem);
    font-weight: 1000;
    text-transform: uppercase;
    letter-spacing: -3px;
    margin-bottom: 20px;
    color: var(--ws3-primary);
    line-height: 0.95;
    animation: fadeInDown 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .ws3-header p {
    font-size: 1.4rem;
    color: var(--ws3-text-muted);
    font-weight: 600;
    max-width: 800px;
    margin: 0 auto;
    animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s both;
  }

  /* --- 3. DUAL CARD CONTAINER (FULL WIDTH) --- */
  .ws3-main-container {
    position: relative;
    z-index: 10;
    width: 100%;
    margin: 0;
    padding: 24px;
    background: #ffffff;
    border-top: 1px solid var(--ws3-border);
    border-bottom: 1px solid var(--ws3-border);
    border-left: none;
    border-right: none;
    border-radius: 0px; /* Full width traditionally has squared edges or very slight rounding */
    display: flex;
    gap: 24px;
    box-shadow: 0 40px 80px rgba(0, 0, 0, 0.05);
    animation: fadeInUp 1s cubic-bezier(0.16, 1, 0.3, 1) 0.4s both;
  }

  /* LEFT: Video Card (Bigger & Clipped Height) */
  .ws3-video-card {
    flex: 5; /* Wider video */
    background: #111;
    border-radius: 32px;
    overflow: hidden;
    position: relative;
    aspect-ratio: 16 / 6.3; /* Show only top 70% of 16/9 height */
    box-shadow: 0 30px 60px rgba(0,0,0,0.12);
  }

  .ws3-video-card video {
    width: 100%;
    height: 142.8%; /* 100 / 0.7 to compensate for clipping */
    object-fit: cover;
    object-position: top;
  }

  /* RIGHT: CTA Card (Wider) */
  .ws3-cta-card {
    flex: 3.5; /* Increased weight */
    background: #f8fafc;
    border: 1px solid var(--ws3-border);
    border-radius: 32px;
    padding: 30px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-shadow: 0 15px 35px rgba(0,0,0,0.05);
  }

  .ws3-cta-image {
    width: 100%;
    aspect-ratio: 16 / 9; /* More height (boxier look) */
    border-radius: 24px;
    background: url('assets/images/staf/WhatsApp Image 2026-04-05 at 09.14.12.jpeg') center/cover no-repeat;
    margin-bottom: 24px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.08);
  }

  .ws3-cta-content h2 {
    font-size: 34px;
    font-weight: 500;
    line-height: 1.3;
    margin-bottom: 20px;
    color: var(--ws3-text);
    letter-spacing: -0.5px;
    font-family: 'Inter', sans-serif;
  }

  .ws3-cta-content p {
    font-size: 1.25rem; /* Enlarged text */
    color: var(--ws3-text-muted);
    line-height: 1.5;
    margin-bottom: 35px;
  }

  .btn-ws3 {
    width: 100%;
    padding: 22px; /* Bigger button */
    border-radius: 100px;
    background: var(--ws3-primary);
    color: #fff;
    font-weight: 800;
    font-size: 18px;
    text-transform: uppercase;
    text-decoration: none !important;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 15px 30px rgba(37, 99, 235, 0.2);
  }

  .btn-ws3:hover {
    transform: translateY(-5px);
    box-shadow: 0 25px 50px rgba(37, 99, 235, 0.35);
    background: #1d4ed8;
  }

  /* --- 4. INFO BAR --- */
  .ws3-info-bar {
    position: relative;
    z-index: 10;
    max-width: 1450px;
    margin: 50px auto 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 40px;
    animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.6s both;
  }

  .ws3-info-item {
    display: flex;
    align-items: center;
    gap: 20px;
  }

  .ws3-info-icon {
    width: 54px;
    height: 54px;
    border-radius: 16px;
    background: #f1f5f9;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--ws3-primary);
    font-size: 24px;
  }

  .ws3-info-text {
    display: flex;
    flex-direction: column;
  }

  .ws3-info-val {
    font-size: 1.25rem;
    font-weight: 800;
    color: var(--ws3-text);
  }

  .ws3-info-lbl {
    font-size: 0.8rem;
    font-weight: 900;
    text-transform: uppercase;
    color: var(--ws3-text-muted);
    letter-spacing: 1.5px;
  }

  /* Animations */
  @keyframes fadeInDown {
    from { opacity: 0; transform: translateY(-30px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Mobile Responsive */
  @media (max-width: 1024px) {
    .ws3-main-container {
      flex-direction: column;
      max-width: calc(100% - 40px);
    }
    .ws3-info-bar {
      flex-direction: column;
      gap: 30px;
      align-items: flex-start;
    }
  }
</style>

<section class="ws3-hero">
  <!-- Sub-mesh -->
  <div class="ws3-bg-mesh"></div>

  <!-- Header -->
  <div class="ws3-header">
    <div class="container">
      <h1 data-i18n="hero_title">Algeria Job Summit 2026</h1>
      <p data-i18n="hero_subtitle">Salon De L'Emploi, De La Formation Et De L'Entrepreneuriat</p>
    </div>
  </div>

  <!-- 3. Main Dual Card Layout (Full Width) -->
  <div class="container-fluid p-0">
    <div class="ws3-main-container">
      <!-- Bigger Video Card -->
      <div class="ws3-video-card">
        <video autoplay muted loop playsinline class="js-lazy-video">
          <source data-src="assets/images/staf/++++ (1).mp4" type="video/mp4">
        </video>
      </div>

      <!-- Bigger CTA Card -->
      <div class="ws3-cta-card">
        <div class="ws3-cta-top">
          <div class="ws3-cta-image"></div>
          <div class="ws3-cta-content">
            <h2 data-i18n="hero_description">Participez au plus grand rassemblement de talents en Algérie</h2>
            <p data-i18n="hero_pill">Connectez-vous dès maintenant avec les leaders de l'industrie pour booster votre avenir professionnel.</p>
          </div>
        </div>
        
        <div class="ws3-cta-bottom">
          <a href="exposants.php" class="btn-ws3" style="color: #ffffff !important;">
            <span data-i18n="hero_cta_exhibitor" style="color: #ffffff;">Réserver votre stand</span>
            <i class="bi bi-arrow-right" style="color: #ffffff;"></i>
          </a>
        </div>
      </div>
    </div>
  </div>

  <!-- Enlarged Info Bar -->
  <div class="container">
    <div class="ws3-info-bar">
      <div class="ws3-info-item">
        <div class="ws3-info-icon"><i class="bi bi-geo-alt-fill"></i></div>
        <div class="ws3-info-text">
          <span class="ws3-info-lbl" data-i18n="hero_venue_label">Lieu du sommet</span>
          <span class="ws3-info-val" data-i18n="hero_description_second">Palais de la Culture, Alger</span>
        </div>
      </div>

      <div class="ws3-info-item">
        <div class="ws3-info-icon"><i class="bi bi-calendar3"></i></div>
        <div class="ws3-info-text">
          <span class="ws3-info-lbl" data-i18n="hero_dates_label">Dates de l'événement</span>
          <span class="ws3-info-val" data-i18n="hero_badge_dates">02 - 04 Juin 2026</span>
        </div>
      </div>

      <div class="ws3-info-item">
        <div class="ws3-info-icon"><i class="bi bi-people-fill"></i></div>
        <div class="ws3-info-text">
          <span class="ws3-info-lbl" data-i18n="hero_status_label">Statut</span>
          <span class="ws3-info-val" data-i18n="hero_status_value">Inscriptions Ouvertes</span>
        </div>
      </div>
    </div>
  </div>
</section>

<script>
  document.addEventListener('DOMContentLoaded', () => {
    const vids = Array.from(document.querySelectorAll('video.js-lazy-video'));
    if (!vids.length) return;

    function hydrate(v) {
      if (v.dataset.hydrated) return;
      v.dataset.hydrated = '1';
      v.querySelectorAll('source[data-src]').forEach(s => {
        s.src = s.getAttribute('data-src');
        s.removeAttribute('data-src');
      });
      v.load();
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        const v = e.target;
        if (e.isIntersecting) {
          hydrate(v);
          const p = v.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      });
    }, { threshold: 0.1 });

    vids.forEach(v => io.observe(v));
  });
</script>
