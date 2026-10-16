<section class="global-section">

  <!-- Decorations -->
  <div class="deco-ring deco-ring-1"></div>
  <div class="deco-ring deco-ring-2"></div>
  <div class="deco-ring deco-ring-3"></div>
  <div class="deco-dot-grid"></div>
  <div class="deco-orange-blob"></div>

  <!-- Stats bar -->
  <div class="glass-stats-bar">
    <!-- <div class="stat-item">
      <strong>100000</strong>
      <span data-i18n="global_stat_participants">Participants</span>
    </div>
    <div class="stat-item">
      <strong>180</strong>
      <span data-i18n="global_stat_partners">Partenaires</span>
    </div>
    <div class="stat-item">
      <strong>1500</strong>
      <span data-i18n="global_stat_exhibitors">Exposants</span>
    </div> -->
  </div>

  <!-- Content -->
  <div class="content-container">

    <!-- Left text -->
    <div class="text-side">

      <div class="text-side-eyebrow" id="globalBadge">
        <i class="bi bi-award-fill"></i>
        <span data-i18n="global_event_name">Algeria Job Summit 2026</span>
      </div>

      <h3>
        <span data-i18n="global_title_line1">C'est ici que les entreprises </span>
        <span data-i18n="global_title_line2">rencontrent les talents</span>
      </h3>

      <p data-i18n="global_description">
        Voici pourquoi vous devriez participer au Algeria Job Summit
      </p>

    </div>

    <!-- Right scrollable cards -->
    <div class="scroll-area">

      <!-- Card 1 -->
      <div class="glass-card">
        <div class="card-icon"><i class="bi bi-person-walking"></i></div>
        <div class="card-info">
          <h3 data-i18n="global_card_attendees_title">Visiteurs</h3>
          <p data-i18n="global_card_attendees_text">
            Explorez des opportunités de carrière, rencontrez des entreprises leaders et découvrez des programmes de formation innovants.
          </p>
        </div>
        <div class="action-btn"><i class="bi bi-arrow-right"></i></div>
        <span class="card-num">01</span>
      </div>

      <!-- Card 2 -->
      <div class="glass-card">
        <div class="card-icon"><i class="bi bi-buildings-fill"></i></div>
        <div class="card-info">
          <h3 data-i18n="global_card_exhibitors_title">Exposants</h3>
          <p data-i18n="global_card_exhibitors_text">
            Présentez votre organisme , attirez les meilleurs talents, valorisez vos formations ou vos innovations entrepreneuriales, et affirmez votre visibilité ainsi que votre marque employeur à l’échelle nationale.
          </p>
        </div>
        <div class="action-btn"><i class="bi bi-arrow-right"></i></div>
        <span class="card-num">02</span>
      </div>

      <!-- Card 3 -->
      <div class="glass-card">
        <div class="card-icon">
          <i class="bi bi-briefcase-fill"></i>
        </div>
        <div class="card-info">
          <h3 data-i18n="global_card_partners_title">Partenaires sponsors</h3>
          <p data-i18n="global_card_partners_text">
            Soutenez une dynamique nationale au service de l’emploi, de la formation et de l’entrepreneuriat, et valorisez votre positionnement à travers une présence visible, crédible et stratégique au cœur de l’événement.
          </p>
        </div>
        <div class="action-btn"><i class="bi bi-arrow-right"></i></div>
        <span class="card-num">03</span>
      </div>

      <!-- Card 4 -->
      <div class="glass-card">
        <div class="card-icon"><i class="bi bi-camera-video-fill"></i></div>
        <div class="card-info">
          <h3 data-i18n="global_card_media_title">Médias</h3>
          <p data-i18n="global_card_media_text">
            Couvrez un événement à fort impact national, mettez en lumière les enjeux clés de l’emploi, de la formation et de l’entrepreneuriat, et renforcez votre rôle dans l’information, la sensibilisation et la valorisation des dynamiques qui font avancer la société.
          </p>
        </div>
        <div class="action-btn"><i class="bi bi-arrow-right"></i></div>
        <span class="card-num">04</span>
      </div>

    </div>

  </div>

</section>
<style>
  :root {
    --blue: #4f73eb;
    --blue-light: #3b82f6;
    --orange: #ED952B;
    --bg-dark: #0f172a;
  }

  .global-section {
    position: relative;
    padding: 80px 0;
    background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
    overflow: hidden;
  }

  /* Decorative meshes */
  .global-section::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 150%;
    height: 150%;
    background: radial-gradient(circle at 0% 0%, rgba(33,64,154,0.05) 0%, transparent 50%),
                radial-gradient(circle at 100% 100%, rgba(237,149,43,0.05) 0%, transparent 50%);
    pointer-events: none;
    z-index: 0;
  }

  .content-container {
    max-width: 1280px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    gap: 80px;
    position: relative;
    z-index: 10;
  }

  /* ── LEFT TEXT ── */
  .text-side {
    flex: 1;
    position: sticky;
    top: 120px;
    height: fit-content;
  }

  .text-side-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: rgba(33, 64, 154, 0.05);
    border: 1px solid rgba(33, 64, 154, 0.1);
    padding: 10px 20px;
    border-radius: 50px;
    font-size: 11px;
    font-weight: 800;
    color: #4f73eb;
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 24px;
  }

  .text-side h3 {
    font-family: 'Syne', sans-serif;
    font-size: clamp(2.5rem, 5vw, 4rem);
    font-weight: 900;
    line-height: 1.1;
    color: #1e293b;
    margin-bottom: 30px;
    letter-spacing: -2px;
  }

  .text-side h3 span {
    color: #4f73eb;
    display: block;
  }

  .text-side p {
    font-size: 1.1rem;
    color: #64748b;
    line-height: 1.8;
    max-width: 500px;
    margin-bottom: 40px;
  }

  /* ── RIGHT CARDS ── */
  .scroll-area {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 24px;
    max-height: 450px;
    overflow-y: auto;
    padding: 30px 12px 30px 0;
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%);
    mask-image: linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%);
  }

  .scroll-area::-webkit-scrollbar {
    width: 6px;
  }

  .scroll-area::-webkit-scrollbar-track {
    background: rgba(0,0,0,0.02);
    border-radius: 10px;
  }

  .scroll-area::-webkit-scrollbar-thumb {
    background: rgba(33,64,154,0.15);
    border-radius: 10px;
  }

  .scroll-area::-webkit-scrollbar-thumb:hover {
    background: rgba(33,64,154,0.3);
  }

  .glass-card {
    background: #fff;
    border: 1px solid rgba(0,0,0,0.05);
    border-radius: 32px;
    padding: 40px;
    display: flex;
    align-items: flex-start;
    gap: 30px;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.02), 0 2px 4px -2px rgba(0,0,0,0.02);
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    position: relative;
    overflow: hidden;
    flex-shrink: 0;
  }

  .glass-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; height: 4px;
    background: var(--blue);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.4s ease;
  }

  .glass-card:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
    border-color: rgba(33,64,154,0.1);
  }

  .glass-card:hover::after {
    transform: scaleX(1);
  }

  .card-icon {
    width: 64px;
    height: 64px;
    background: #f8fafc;
    border-radius: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    color: #4f73eb;
    flex-shrink: 0;
    border: 1px solid rgba(0,0,0,0.05);
    transition: all 0.3s ease;
  }

  .glass-card:hover .card-icon {
    background: #4f73eb;
    color: #fff;
    transform: rotate(-5deg);
  }

  .card-info h3 {
    font-family: 'Syne', sans-serif;
    font-size: 1.5rem;
    font-weight: 800;
    color: #1e293b;
    margin-bottom: 12px;
  }

  .card-info p {
    font-size: 1rem;
    color: #64748b;
    line-height: 1.6;
    margin: 0;
  }

  .action-btn {
    position: absolute;
    bottom: 30px;
    right: 30px;
    width: 44px;
    height: 44px;
    background: #f8fafc;
    border: 1px solid rgba(0,0,0,0.05);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #64748b;
    transition: all 0.3s ease;
  }

  .glass-card:hover .action-btn {
    background: #ff6600;
    color: #fff;
    border-color: #ff6600;
    transform: translateX(5px);
  }

  .card-num {
    position: absolute;
    top: 30px;
    right: 30px;
    font-family: 'Syne', sans-serif;
    font-size: 12px;
    font-weight: 800;
    color: rgba(0,0,0,0.05);
    letter-spacing: 2px;
  }

  @media (max-width: 991px) {
    .content-container {
      flex-direction: column;
      gap: 60px;
    }
    .text-side {
      position: static;
      text-align: center;
    }
    .text-side p {
      margin-left: auto;
      margin-right: auto;
    }
  }

  @media (max-width: 576px) {
    .glass-card {
      flex-direction: column;
      padding: 30px;
      border-radius: 24px;
    }
    .card-icon {
      width: 56px;
      height: 56px;
      font-size: 24px;
    }
    .action-btn {
      display: none;
    }
  }
</style>

<script>
  const scrollArea = document.querySelector('.scroll-area');
  let scrollInterval;

  scrollArea && scrollArea.addEventListener('mousemove', (e) => {
    const rect = scrollArea.getBoundingClientRect();
    const mouseY = e.clientY - rect.top; // Mouse position within the div
    const threshold = 100; // Pixels from top/bottom to trigger scroll

    clearInterval(scrollInterval);

    if (mouseY < threshold) {
      // Near the top: Scroll Up
      scrollInterval = setInterval(() => {
        scrollArea.scrollTop -= 5; // Speed of scroll
      }, 10);
    } else if (mouseY > rect.height - threshold) {
      // Near the bottom: Scroll Down
      scrollInterval = setInterval(() => {
        scrollArea.scrollTop += 5;
      }, 10);
    }
  });

  // Stop scrolling when mouse leaves the area
  scrollArea && scrollArea.addEventListener('mouseleave', () => {
    clearInterval(scrollInterval);
  });
</script>
