<section class="countdown-section" id="countdown-section" aria-label="Event Countdown">

  <!-- Ambient particle canvas -->
  <canvas class="countdown-particles" id="cdParticles" aria-hidden="true"></canvas>

  <!-- Inner wrapper -->
  <div class="countdown-wrapper">

    <!-- Label -->
    <h2 class="countdown-title">
      <span data-i18n="countdown_title">Event Starts In</span>
    </h2>

    <!-- Grid -->
    <div class="container-fluid px-0">
      <div class="row g-3 g-md-4 justify-content-center" id="cdGrid">

        <!-- Days -->
        <div class="col-12 col-sm-6 col-md-6 col-xl-3 cd-col">
          <div class="cd-card" data-unit="days">
            <div class="cd-card__glow"></div>
            <div class="cd-card__inner">
              <div class="cd-track">
                <span class="cd-digit" id="cd-days" aria-live="polite" aria-label="Days remaining">00</span>
              </div>
              <span class="cd-label"><span data-i18n="countdown_days">Days</span></span>
            </div>
            <div class="cd-card__ring cd-card__ring--1"></div>
            <div class="cd-card__ring cd-card__ring--2"></div>
          </div>
        </div>

        <!-- Hours -->
        <div class="col-12 col-sm-6 col-md-6 col-xl-3 cd-col">
          <div class="cd-card" data-unit="hours">
            <div class="cd-card__glow"></div>
            <div class="cd-card__inner">
              <div class="cd-track">
                <span class="cd-digit" id="cd-hours" aria-live="polite" aria-label="Hours remaining">00</span>
              </div>
              <span class="cd-label"><span data-i18n="countdown_hours">Hours</span></span>
            </div>
            <div class="cd-card__ring cd-card__ring--1"></div>
            <div class="cd-card__ring cd-card__ring--2"></div>
          </div>
        </div>

        <!-- Minutes -->
        <div class="col-12 col-sm-6 col-md-6 col-xl-3 cd-col">
          <div class="cd-card" data-unit="minutes">
            <div class="cd-card__glow"></div>
            <div class="cd-card__inner">
              <div class="cd-track">
                <span class="cd-digit" id="cd-minutes" aria-live="polite" aria-label="Minutes remaining">00</span>
              </div>
              <span class="cd-label"><span data-i18n="countdown_minutes">Minutes</span></span>
            </div>
            <div class="cd-card__ring cd-card__ring--1"></div>
            <div class="cd-card__ring cd-card__ring--2"></div>
          </div>
        </div>

        <!-- Seconds -->
        <div class="col-12 col-sm-6 col-md-6 col-xl-3 cd-col">
          <div class="cd-card" data-unit="seconds">
            <div class="cd-card__glow"></div>
            <div class="cd-card__inner">
              <div class="cd-track">
                <span class="cd-digit" id="cd-seconds" aria-live="polite" aria-label="Seconds remaining">00</span>
              </div>
              <span class="cd-label"><span data-i18n="countdown_seconds">Seconds</span></span>
            </div>
            <div class="cd-card__ring cd-card__ring--1"></div>
            <div class="cd-card__ring cd-card__ring--2"></div>
          </div>
        </div>

      </div><!-- /.row -->
    </div><!-- /.container -->

    <!-- Divider line -->
    <div class="countdown-divider" aria-hidden="true"></div>

    <!-- Sub-label -->
    <p class="countdown-date-label">
      <span data-i18n="countdown_date">02 - 04 Juin 2026 · 08:00</span>
    </p>

    <div class="countdown-actions">
      <a href="sponsor.php" class="cd-btn cd-btn-sponsor">
        <span data-i18n="countdown_sponsor">Devenir sponsor</span>
      </a>
      <a href="exposants.php" class="cd-btn cd-btn-exhibitor">
        <span data-i18n="countdown_exhibitor">Devenir exposant</span>
      </a>
      <a href="visiteurs.php" class="cd-btn cd-btn-visitor">
        <span data-i18n="countdown_visitor">Inscription Visiteur</span>
      </a>
    </div>

  </div><!-- /.countdown-wrapper -->
</section>

<script>
  (function() {
    'use strict';

    // ── Config ────────────────────────────────────────────────────
    // Event starts: 02 Juin 2026 at 08:00 (local time)
    const TARGET_DATE = new Date('2026-06-02T08:00:00').getTime();

    // ── DOM refs ──────────────────────────────────────────────────
    const elDays = document.getElementById('cd-days');
    const elHours = document.getElementById('cd-hours');
    const elMinutes = document.getElementById('cd-minutes');
    const elSeconds = document.getElementById('cd-seconds');
    const elTitle = document.querySelector('.countdown-title');

    // Cache previous values to skip unnecessary animation
    const prev = {
      days: null,
      hours: null,
      minutes: null,
      seconds: null
    };

    // ── Helpers ───────────────────────────────────────────────────
    function pad(n) {
      return String(n).padStart(2, '0');
    }

    function animateTick(el, value) {
      if (!el) return;
      const str = pad(value);
      if (el.textContent === str) return; // No change → no animation

      el.classList.remove('is-ticking');
      // Force reflow so class re-triggers
      void el.offsetWidth;
      el.textContent = str;
      el.classList.add('is-ticking');
    }

    function pulseTitle() {
      if (!elTitle) return;
      elTitle.classList.remove('pulse-glow');
      void elTitle.offsetWidth;
      elTitle.classList.add('pulse-glow');
    }

    // ── Core tick ─────────────────────────────────────────────────
    function tick() {
      const now = Date.now();
      const diff = TARGET_DATE - now;

      if (diff <= 0) {
        // Event has started
        ['days', 'hours', 'minutes', 'seconds'].forEach(u => {
          const el = document.getElementById('cd-' + u);
          if (el) el.textContent = '00';
        });
        clearInterval(timerID);
        const currentLang = localStorage.getItem("site-lang") || "FR";
        if (elTitle) elTitle.textContent = translations[currentLang].countdown_event_started;
        return;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      animateTick(elDays, days);
      animateTick(elHours, hours);
      animateTick(elMinutes, minutes);
      animateTick(elSeconds, seconds);

      pulseTitle();
    }

    // ── Start ──────────────────────────────────────────────────────
    tick(); // Immediate first paint
    const timerID = setInterval(tick, 1000);

    // ── Particle canvas (ambient dots) ────────────────────────────
    (function initParticles() {
      const canvas = document.getElementById('cdParticles');
      if (!canvas) return;
      const section = canvas.parentElement;
      const ctx = canvas.getContext('2d');

      let W, H, particles;

      const COLORS = ['#4f73eb', '#facc15', '#ff6600'];
      const COUNT = 55;

      function resize() {
        W = canvas.width = section.offsetWidth;
        H = canvas.height = section.offsetHeight;
      }

      function makeParticle() {
        return {
          x: Math.random() * (W || 800),
          y: Math.random() * (H || 500),
          r: Math.random() * 1.6 + 0.4,
          vx: (Math.random() - .5) * .35,
          vy: (Math.random() - .5) * .35,
          c: COLORS[Math.floor(Math.random() * COLORS.length)],
          a: Math.random() * .6 + .15,
        };
      }

      function init() {
        resize();
        particles = Array.from({
          length: COUNT
        }, makeParticle);
      }

      function draw() {
        ctx.clearRect(0, 0, W, H);
        particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -5) p.x = W + 5;
          if (p.x > W + 5) p.x = -5;
          if (p.y < -5) p.y = H + 5;
          if (p.y > H + 5) p.y = -5;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.c;
          ctx.globalAlpha = p.a;
          ctx.fill();
        });
        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
      }

      init();
      draw();

      // Debounced resize
      let resizeTimer;
      window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(init, 200);
      });
    })();

  })();
</script>
