<?php
$ajs_showcase_images = [
    'assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.03.jpeg',
    'assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.03 (1).jpeg',
    'assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.03 (2).jpeg',
    'assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.04.jpeg',
    'assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.04 (1).jpeg',
    'assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.04 (2).jpeg',
    'assets/images/staf/WhatsApp Image 2026-04-07 at 00.00.04 (3).jpeg',
];
$ajs_showcase_placeholder = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAANCAEALAAAAAABAAEAAAICTAEAOw==';
$ajs_press_bg = $ajs_showcase_images[0] ?? 'assets/images/staf/IMG_7596.JPG';
if (count($ajs_showcase_images) > 1) {
    // Keep the first one for the initial "featured" slide if logical
    $ajs_showcase_images = array_slice($ajs_showcase_images, 1);
}
$ajs_showcase_defaults = [
    [
        'title' => 'home_slider_1_title',
        'lead' => 'home_slider_1_lead',
        'title_t' => 'Succès à Sétif (Janvier 2026)',
        'lead_t' => 'Retour sur une édition exceptionnelle riche en opportunités',
    ],
    [
        'title' => 'home_slider_2_title',
        'lead' => 'home_slider_2_lead',
        'title_t' => 'Échanges & Networking',
        'lead_t' => 'Quand les talents rencontrent les leaders de demain',
    ],
    [
        'title' => 'home_slider_3_title',
        'lead' => 'home_slider_3_lead',
        'title_t' => 'Construire l\'Avenir',
        'lead_t' => 'Des milliers de visiteurs au Algeria Job Summit Sétif',
    ],
];
$ajs_press_article_url = 'https://lesenjeuxeco.dz/19eme-edition-du-salon-algeria-job-summit-du-17-au-19-janvier-2026-plus-de-40-exposants-attendus-a-setif/';
$ajs_press_bg_esc = htmlspecialchars($ajs_press_bg, ENT_QUOTES, 'UTF-8');
?>

<section class="ajs-home-showcase" aria-roledescription="carousel" aria-label="Algeria Job Summit — à la une">
  <div class="ajs-home-showcase__viewport">
    <div class="ajs-home-showcase__slides" id="ajsHomeShowcaseSlides">

      <article class="ajs-home-showcase__slide ajs-home-showcase__slide--press is-active" data-slide="0" aria-hidden="false">
        <img class="ajs-home-showcase__media" src="<?php echo $ajs_press_bg_esc; ?>" alt="" width="1920" height="1080" fetchpriority="high" decoding="async" />
        <div class="ajs-home-showcase__scrim" aria-hidden="true"></div>
        <div class="ajs-home-showcase__inner">
          <div class="ajs-home-showcase__panel" data-reveal>
            <h2 class="ajs-home-showcase__title"><span>Algeria Job Summit – Sétif</span></h2>
            <p class="ajs-home-showcase__lead"><span>Retour sur l'édition mémorable du 17 au 19 Janvier 2026</span></p>
            <div class="ajs-home-showcase__actions">
              <a href="<?php echo htmlspecialchars($ajs_press_article_url, ENT_QUOTES, 'UTF-8'); ?>" class="ajs-home-showcase__btn" target="_blank" rel="noopener noreferrer">Découvrir l'Article</a>
              <a href="#press-reviews" class="ajs-home-showcase__btn">Toutes les mentions</a>
              <a href="sponsor.php" class="ajs-home-showcase__btn"><span data-i18n="nav_partners">Partenaires</span></a>
              <a href="visiteurs.php" class="ajs-home-showcase__btn"><span data-i18n="nav_visitors">Visiteurs</span></a>
              <a href="exposants.php" class="ajs-home-showcase__btn"><span data-i18n="nav_exhibitors">Exposants</span></a>
            </div>
          </div>
        </div>
      </article>

      <?php foreach ($ajs_showcase_images as $ajs_idx => $ajs_img): ?>
        <?php
        $ajs_copy = $ajs_showcase_defaults[$ajs_idx % 3];
        $ajs_esc_img = htmlspecialchars($ajs_img, ENT_QUOTES, 'UTF-8');
        $ajs_slide_num = (int) ($ajs_idx + 1);
        // Load the first couple of slides immediately for better UX
        $ajs_is_lazy = ($ajs_idx > 0); 
        ?>
      <article class="ajs-home-showcase__slide"
        data-slide="<?php echo $ajs_slide_num; ?>"
        aria-hidden="true">
        <?php if ($ajs_is_lazy): ?>
          <img class="ajs-home-showcase__media" src="<?php echo $ajs_showcase_placeholder; ?>" data-src="<?php echo $ajs_esc_img; ?>" alt="" width="1920" height="1080" decoding="async" />
        <?php else: ?>
          <img class="ajs-home-showcase__media" src="<?php echo $ajs_esc_img; ?>" alt="" width="1920" height="1080" decoding="async" />
        <?php endif; ?>
        <div class="ajs-home-showcase__scrim" aria-hidden="true"></div>
        <div class="ajs-home-showcase__inner">
          <div class="ajs-home-showcase__panel" data-reveal>
            <h2 class="ajs-home-showcase__title"><span data-i18n="<?php echo htmlspecialchars($ajs_copy['title'], ENT_QUOTES, 'UTF-8'); ?>"><?php echo htmlspecialchars($ajs_copy['title_t'], ENT_QUOTES, 'UTF-8'); ?></span></h2>
            <p class="ajs-home-showcase__lead"><span data-i18n="<?php echo htmlspecialchars($ajs_copy['lead'], ENT_QUOTES, 'UTF-8'); ?>"><?php echo htmlspecialchars($ajs_copy['lead_t'], ENT_QUOTES, 'UTF-8'); ?></span></p>
            <div class="ajs-home-showcase__actions">
              <a href="sponsor.php" class="ajs-home-showcase__btn"><span data-i18n="nav_partners">Partenaires</span></a>
              <a href="visiteurs.php" class="ajs-home-showcase__btn"><span data-i18n="nav_visitors">Visiteurs</span></a>
              <a href="exposants.php" class="ajs-home-showcase__btn"><span data-i18n="nav_exhibitors">Exposants</span></a>
            </div>
          </div>
        </div>
      </article>
      <?php endforeach; ?>

    </div>

    <button type="button" class="ajs-home-showcase__arrow ajs-home-showcase__arrow--prev" id="ajsShowcasePrev" aria-controls="ajsHomeShowcaseSlides" aria-label="Diapositive précédente">
      <i class="bi bi-chevron-left" aria-hidden="true"></i>
    </button>
    <button type="button" class="ajs-home-showcase__arrow ajs-home-showcase__arrow--next" id="ajsShowcaseNext" aria-controls="ajsHomeShowcaseSlides" aria-label="Diapositive suivante">
      <i class="bi bi-chevron-right" aria-hidden="true"></i>
    </button>

    <div class="ajs-home-showcase__dots" id="ajsShowcaseDots" role="tablist" aria-label="Choisir une diapositive"></div>
  </div>
</section>

<script>
  (function () {
    const root = document.querySelector('.ajs-home-showcase');
    if (!root) return;
    const slides = Array.from(root.querySelectorAll('.ajs-home-showcase__slide'));
    const dotsWrap = root.querySelector('#ajsShowcaseDots');
    const prevBtn = root.querySelector('#ajsShowcasePrev');
    const nextBtn = root.querySelector('#ajsShowcaseNext');
    let i = 0;
    let timer = null;
    const INTERVAL = 6500;

    function loadSlideMedia(idx) {
      const slide = slides[idx];
      if (!slide) return;
      const img = slide.querySelector('.ajs-home-showcase__media');
      if (!img || !img.hasAttribute('data-src')) return;
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    }

    function go(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, j) => {
        const isActive = (j === i);
        s.classList.toggle('is-active', isActive);
        s.setAttribute('aria-hidden', isActive ? 'false' : 'true');
        
        // Parallel scroll effect for aesthetics
        const panel = s.querySelector('.ajs-home-showcase__panel');
        if (panel) {
          panel.style.transform = isActive ? 'translateY(0)' : 'translateY(30px)';
          panel.style.opacity = isActive ? '1' : '0';
        }
      });
      loadSlideMedia(i);
      loadSlideMedia((i + 1) % slides.length);
      loadSlideMedia((i + 2) % slides.length);
      loadSlideMedia((i + 3) % slides.length);
      loadSlideMedia((i + 4) % slides.length);
      if (dotsWrap) {
        dotsWrap.querySelectorAll('button').forEach((b, j) => {
          b.classList.toggle('is-active', j === i);
          b.setAttribute('aria-selected', j === i ? 'true' : 'false');
        });
      }
    }

    function next() { go(i + 1); }
    function prev() { go(i - 1); }

    function arm() {
      clearInterval(timer);
      timer = setInterval(next, INTERVAL);
    }

    if (dotsWrap && slides.length) {
      slides.forEach((_, j) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'ajs-home-showcase__dot' + (j === 0 ? ' is-active' : '');
        b.setAttribute('role', 'tab');
        b.setAttribute('aria-selected', j === 0 ? 'true' : 'false');
        b.setAttribute('aria-label', 'Slide ' + (j + 1));
        b.addEventListener('click', function () {
          go(j);
          arm();
        });
        dotsWrap.appendChild(b);
      });
    }

    prevBtn && prevBtn.addEventListener('click', function () { prev(); arm(); });
    nextBtn && nextBtn.addEventListener('click', function () { next(); arm(); });

    root.addEventListener('mouseenter', function () { clearInterval(timer); });
    root.addEventListener('mouseleave', arm);

    arm();
  })();

  const obsorgShowcase = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        obsorgShowcase.unobserve(e.target);
      }
    });
  }, {
    threshold: 0.08
  });
  document.querySelectorAll('.ajs-home-showcase [data-reveal]').forEach(el => obsorgShowcase.observe(el));
</script>
