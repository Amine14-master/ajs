<?php
/**
 * Press Reviews Section - Marquee Style
 * Algeria Job Summit 2026
 */

$press_items = [
    ['name' => 'سبق برس', 'url' => 'https://share.google/5md0lxI10vQ76nxHx', 'title' => 'التغطية الإعلامية لفعاليات الصالون', 'icon' => 'bi-newspaper', 'logo_class' => 'logo-newspaper'],
    ['name' => 'وكالة الأنباء الجزائرية', 'url' => 'https://share.google/kLLdizMkQcgszExuq', 'title' => 'تغطية وكالة الأنباء الجزائرية (APS)', 'icon' => 'bi-broadcast', 'logo_class' => 'logo-broadcast'],
    ['name' => 'Université de Tizi-Ouzou', 'url' => 'https://share.google/mJWpqxiH9ug21O4CH', 'title' => 'Participation académique au Job Summit', 'icon' => 'bi-mortarboard', 'logo_class' => 'logo-mortarboard'],
    ['name' => 'الإذاعة الجزائرية', 'url' => 'https://share.google/C1O0a10zEpbfQdDGy', 'title' => 'متابعة مباشرة من إذاعة سطيف الجهوية', 'icon' => 'bi-mic', 'logo_class' => 'logo-mic'],
    ['name' => 'L\'Algérie aujourd\'hui', 'url' => 'https://share.google/mdDG8cHu0KvKF7BF1', 'title' => 'Focus sur l\'employabilité en Algérie', 'icon' => 'bi-journal-text', 'logo_class' => 'logo-journal'],
    ['name' => 'DZ Event', 'url' => 'https://share.google/ovu0uIkVA4wAlcT59', 'title' => 'Le rendez-vous incontournable des RH', 'icon' => 'bi-calendar-event', 'logo_class' => 'logo-calendar'],
    ['name' => 'El Moudjahid', 'url' => 'https://share.google/Ce8XUBaTvoLTeF9a6', 'title' => 'L\'actualité économique du sommet national', 'icon' => 'bi-newspaper', 'logo_class' => 'logo-star'],
    ['name' => 'Algeria Invest', 'url' => 'https://share.google/7jxpQECRTIHTmODVJ', 'title' => 'Analyse des investissements RH', 'icon' => 'bi-graph-up-arrow', 'logo_class' => 'logo-graph'],
    ['name' => 'Instagram Coverage', 'url' => 'https://share.google/LmtWGmWiqtdZc6dBL', 'title' => 'Behind the scenes - Job Summit', 'icon' => 'bi-instagram', 'logo_class' => 'logo-instagram'],
    ['name' => 'lesenjeuxeco.dz', 'url' => 'https://share.google/q3iPX12blrQBFtHeh', 'title' => '19ᵉ édition du Salon à Sétif', 'icon' => 'bi-globe', 'logo_class' => 'logo-globe'],
    ['name' => 'El Watan', 'url' => 'https://share.google/DIv3kXCkIPNxZOu82', 'title' => 'Chiffres clés et exposants du salon', 'icon' => 'bi-newspaper', 'logo_class' => 'logo-shield'],
    ['name' => 'L\'Echo d\'Algérie', 'url' => 'https://share.google/QxUFAM28G5AyGHMAs', 'title' => 'Reportage complet sur l\'édition 2026', 'icon' => 'bi-newspaper', 'logo_class' => 'logo-newspaper'],
    ['name' => 'La Nation Arabe', 'url' => 'https://share.google/ngsiGKWTbydBE820B', 'title' => 'المقاولاتية والتشغيل في الواجهة', 'icon' => 'bi-newspaper', 'logo_class' => 'logo-broadcast'],
    ['name' => 'الأوراس نيوز', 'url' => 'https://share.google/IXyAxcjR1zXsQG4ge', 'title' => 'انطلاق الصالون الوطني بقصر المعارض', 'icon' => 'bi-newspaper', 'logo_class' => 'logo-link'],
    ['name' => 'الشروق أونلاين', 'url' => 'https://share.google/6LxCAeewvt73sqcge', 'title' => 'التكوين والتشغيل: الفرص الواعدة', 'icon' => 'bi-newspaper', 'logo_class' => 'logo-mortarboard'],
];

// Split data for two rows
$row1 = array_slice($press_items, 0, 8);
$row2 = array_slice($press_items, 8);
?>

<style>
  :root {
    --press-glass-bg: rgba(255, 255, 255, 0.75);
    --press-glass-border: rgba(255, 255, 255, 0.3);
    --press-glass-shadow: rgba(33, 64, 154, 0.15);
    --press-accent: #ed952b;
    --press-accent-gradient: linear-gradient(135deg, #ed952b 0%, #f5b041 100%);
    --press-primary: #4f73eb;
    --press-primary-gradient: linear-gradient(135deg, #4f73eb 0%, #768dfa 100%);
    --press-text: #1e293b;
    --press-text-muted: #64748b;
    --press-glow: rgba(237, 149, 43, 0.3);
  }

  .ajs-press-section {
    background: linear-gradient(135deg, #6e87ecff 0%, #e0be87ff 100%);
    padding: 100px 0;
    overflow: hidden;
    position: relative;
    border-top: none;
  }

  /* Animated Background Pattern */
  .ajs-press-section::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: 
      radial-gradient(circle at 20% 50%, rgba(237, 149, 43, 0.15), transparent 50%),
      radial-gradient(circle at 80% 50%, rgba(33, 64, 154, 0.15), transparent 50%),
      url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
    animation: bgShift 20s ease-in-out infinite;
  }

  @keyframes bgShift {
    0%, 100% { opacity: 0.5; }
    50% { opacity: 0.8; }
  }

  .press-marquee-container {
    display: flex;
    flex-direction: column;
    gap: 40px;
    margin-top: 60px;
    position: relative;
    z-index: 1;
  }

  .press-marquee-row {
    display: flex;
    overflow: hidden;
    mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
    -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
  }

  .press-marquee-track {
    display: flex;
    gap: 32px;
    width: max-content;
  }

  /* Right to Left animation */
  .track-rtl {
    animation: marquee-rtl 45s linear infinite;
  }

  /* Left to Right animation */
  .track-ltr {
    animation: marquee-ltr 45s linear infinite;
  }

  .press-marquee-row:hover .press-marquee-track {
    animation-play-state: paused;
  }

  @keyframes marquee-rtl {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  @keyframes marquee-ltr {
    0% { transform: translateX(-50%); }
    100% { transform: translateX(0); }
  }

  /* Glass Morphism Card */
  .press-card-glass {
    background: var(--press-glass-bg);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid var(--press-glass-border);
    padding: 28px;
    border-radius: 24px;
    width: 340px;
    flex-shrink: 0;
    text-decoration: none !important;
    transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
    display: flex;
    flex-direction: column;
    gap: 16px;
    position: relative;
    overflow: hidden;
    box-shadow: 
      0 8px 32px 0 var(--press-glass-shadow),
      inset 0 0 0 1px rgba(255, 255, 255, 0.1);
  }

  .press-card-glass::before {
    content: "";
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      45deg,
      transparent 30%,
      rgba(255, 255, 255, 0.1) 50%,
      transparent 70%
    );
    transform: rotate(45deg);
    transition: all 0.6s ease;
    opacity: 0;
  }

  .press-card-glass::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(237, 149, 43, 0.1), rgba(33, 64, 154, 0.05));
    opacity: 0;
    transition: opacity 0.5s ease;
  }

  .press-card-glass:hover {
    transform: translateY(-12px) scale(1.02);
    box-shadow: 
      0 20px 60px 0 rgba(237, 149, 43, 0.3),
      0 0 40px 0 rgba(237, 149, 43, 0.2),
      inset 0 0 0 1px rgba(255, 255, 255, 0.2);
    border-color: rgba(237, 149, 43, 0.4);
  }

  .press-card-glass:hover::before {
    opacity: 1;
    left: 100%;
  }

  .press-card-glass:hover::after {
    opacity: 1;
  }

  .press-card-logo {
    width: 70px;
    height: 70px;
    border-radius: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    position: relative;
    overflow: hidden;
    flex-shrink: 0;
    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }

  .press-card-glass:hover .press-card-logo {
    transform: scale(1.15) rotate(-5deg);
    box-shadow: 0 8px 25px rgba(237, 149, 43, 0.4);
  }

  /* Colored Logo Backgrounds */
  .logo-newspaper {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
  }
  
  .logo-broadcast {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: #fff;
  }
  
  .logo-link {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    color: #fff;
  }
  
  .logo-mortarboard {
    background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
    color: #fff;
  }
  
  .logo-mic {
    background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
    color: #fff;
  }
  
  .logo-journal {
    background: linear-gradient(135deg, #30cfd0 0%, #330867 100%);
    color: #fff;
  }
  
  .logo-calendar {
    background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
    color: #21409a;
  }
  
  .logo-graph {
    background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%);
    color: #21409a;
  }
  
  .logo-instagram {
    background: linear-gradient(135deg, #833ab4 0%, #fd1d1d 50%, #fcb045 100%);
    color: #fff;
  }
  
  .logo-globe {
    background: linear-gradient(135deg, #5ee7df 0%, #b490ca 100%);
    color: #fff;
  }
  
  .logo-shield {
    background: linear-gradient(135deg, #d299c2 0%, #fef9d7 100%);
    color: #21409a;
  }
  
  .logo-star {
    background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
    color: #21409a;
  }

  .press-card-header {
    display: flex;
    align-items: center;
    gap: 16px;
    position: relative;
    z-index: 1;
  }

  .press-card-title {
    color: var(--press-text);
    font-size: 1.1rem;
    font-weight: 800;
    line-height: 1.3;
    letter-spacing: -0.02em;
  }

  .press-card-body {
    position: relative;
    z-index: 1;
    min-height: 60px;
  }

  .press-card-body p {
    color: var(--press-text-muted);
    font-size: 0.95rem;
    line-height: 1.6;
    margin: 0;
    font-weight: 500;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    line-clamp: 3;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .press-card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 16px;
    border-top: 1px solid rgba(255, 255, 255, 0.3);
    position: relative;
    z-index: 1;
  }

  .press-card-action {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--press-primary);
    font-size: 0.9rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    transition: all 0.3s ease;
  }

  .press-card-action i {
    font-size: 1rem;
    transition: transform 0.3s ease;
  }

  .press-card-glass:hover .press-card-action {
    color: var(--press-accent);
  }

  .press-card-glass:hover .press-card-action i {
    transform: translate(5px, -5px) rotate(45deg);
  }

  .section-header-glass {
    text-align: center;
    max-width: 900px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }

  .section-header-glass .badge {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    color: #fff;
    padding: 10px 20px;
    border-radius: 30px;
    text-transform: uppercase;
    font-size: 0.8rem;
    font-weight: 800;
    letter-spacing: 2px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    margin-bottom: 24px;
    display: inline-block;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  }

  .section-header-glass h2 {
    font-size: clamp(2.5rem, 5vw, 4rem);
    font-weight: 900;
    margin-bottom: 20px;
    color: #fff;
    letter-spacing: -0.03em;
    text-shadow: 0 2px 20px rgba(255, 255, 255, 0.2);
  }

  .section-header-glass h2 span.accent {
    background: var(--press-accent-gradient);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    font-weight: 900;
  }

  .section-header-glass p {
    color: rgba(255, 255, 255, 0.9);
    font-size: 1.3rem;
    line-height: 1.7;
    max-width: 700px;
    margin: 0 auto;
    text-shadow: 0 1px 10px rgba(0, 0, 0, 0.1);
  }

  /* Floating particles */
  .particle {
    position: absolute;
    width: 6px;
    height: 6px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 50%;
    pointer-events: none;
    animation: float 15s infinite ease-in-out;
  }

  @keyframes float {
    0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateY(-100vh) translateX(50px); opacity: 0; }
  }
</style>

<section class="ajs-press-section" id="press-reviews">
  <!-- Floating Particles -->
  <div class="particle" style="left: 10%; animation-delay: 0s;"></div>
  <div class="particle" style="left: 20%; animation-delay: 3s;"></div>
  <div class="particle" style="left: 30%; animation-delay: 6s;"></div>
  <div class="particle" style="left: 40%; animation-delay: 9s;"></div>
  <div class="particle" style="left: 50%; animation-delay: 12s;"></div>
  <div class="particle" style="left: 60%; animation-delay: 15s;"></div>
  <div class="particle" style="left: 70%; animation-delay: 18s;"></div>
  <div class="particle" style="left: 80%; animation-delay: 21s;"></div>
  
  <div class="container-fluid p-0">
    <div class="section-header-glass" data-reveal>
      <span class="badge" data-i18n="press_eyebrow">Presse & Media</span>
      <h2 style="color: white !important; font-weight: bold;">
        <span data-i18n="press_title_main">Algeria Job Summit dans les médias</span>
      </h2>
      <p data-i18n="press_desc">Découvrez ce que les médias nationaux disent de la 20ème édition du plus grand salon de l'emploi en Algérie.</p>
    </div>

    <div class="press-marquee-container">
      <!-- First Row: Right to Left -->
      <div class="press-marquee-row">
        <div class="press-marquee-track track-rtl">
          <?php 
          // Repeat row content for seamless loop
          $full_row1 = array_merge($row1, $row1, $row1);
          foreach($full_row1 as $item): 
          ?>
            <a href="<?= $item['url'] ?>" target="_blank" class="press-card-glass">
              <div class="press-card-header">
                <div class="press-card-logo <?= $item['logo_class'] ?>">
                  <i class="bi <?= $item['icon'] ?>"></i>
                </div>
                <div class="press-card-title"><?= $item['name'] ?></div>
              </div>
              <div class="press-card-body">
                <p><?= $item['title'] ?></p>
              </div>
              <div class="press-card-footer">
                <span class="press-card-action">
                  <span data-i18n="press_read_more">Lire l'article</span>
                  <i class="bi bi-arrow-up-right"></i>
                </span>
              </div>
            </a>
          <?php endforeach; ?>
        </div>
      </div>

      <!-- Second Row: Left to Right -->
      <div class="press-marquee-row">
        <div class="press-marquee-track track-ltr">
          <?php 
          // Repeat row content for seamless loop
          $full_row2 = array_merge($row2, $row2, $row2);
          foreach($full_row2 as $item): 
          ?>
            <a href="<?= $item['url'] ?>" target="_blank" class="press-card-glass">
              <div class="press-card-header">
                <div class="press-card-logo <?= $item['logo_class'] ?>">
                  <i class="bi <?= $item['icon'] ?>"></i>
                </div>
                <div class="press-card-title"><?= $item['name'] ?></div>
              </div>
              <div class="press-card-body">
                <p><?= $item['title'] ?></p>
              </div>
              <div class="press-card-footer">
                <span class="press-card-action">
                  <span data-i18n="press_consult">Consulter</span>
                  <i class="bi bi-arrow-up-right"></i>
                </span>
              </div>
            </a>
          <?php endforeach; ?>
        </div>
      </div>
    </div>
  </div>
</section>

<script>
  document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
  });
</script>

