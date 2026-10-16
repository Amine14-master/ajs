<?php
/**
 * Algeria Job Summit – Demo Page
 * Shows the chatbot widget integrated into a typical PHP event page.
 * Include the <chatbot-widget> section at the bottom of any page.
 */
session_start();
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Algeria Job Summit 2025</title>

  <!-- Google Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;600;700&family=Instrument+Sans:wght@300;400;500;600&display=swap" rel="stylesheet">

  <!-- Bootstrap 5 -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet"/>

  <!-- Chatbot CSS -->
  <link rel="stylesheet" href="assets/chatbot.css"/>

  <style>
    :root {
      --gold: #C9A84C;
      --gold-light: #E8C96A;
      --dark: #0A0E1A;
      --dark2: #111827;
      --text: #E2E8F0;
      --muted: #94A3B8;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      background: var(--dark);
      color: var(--text);
      font-family: 'Instrument Sans', sans-serif;
      min-height: 100vh;
    }
    /* ── HERO ── */
    .hero {
      min-height: 100vh;
      background:
        radial-gradient(ellipse 80% 60% at 50% -10%, rgba(201,168,76,0.18) 0%, transparent 70%),
        radial-gradient(ellipse 40% 40% at 80% 80%, rgba(201,168,76,0.08) 0%, transparent 60%),
        var(--dark);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 6rem 1.5rem 4rem;
      position: relative;
      overflow: hidden;
    }
    .hero::before {
      content: '';
      position: absolute;
      inset: 0;
      background-image: repeating-linear-gradient(
        0deg, transparent, transparent 80px,
        rgba(201,168,76,0.03) 80px, rgba(201,168,76,0.03) 81px
      ),
      repeating-linear-gradient(
        90deg, transparent, transparent 80px,
        rgba(201,168,76,0.03) 80px, rgba(201,168,76,0.03) 81px
      );
      pointer-events: none;
    }
    .hero-content { max-width: 860px; text-align: center; position: relative; z-index: 1; }
    .hero-badge {
      display: inline-flex; align-items: center; gap: .5rem;
      background: rgba(201,168,76,.12);
      border: 1px solid rgba(201,168,76,.3);
      color: var(--gold-light);
      font-size: .78rem; font-weight: 600; letter-spacing: .12em; text-transform: uppercase;
      padding: .45rem 1.1rem; border-radius: 50px;
      margin-bottom: 2rem;
    }
    h1 {
      font-family: 'Clash Display', sans-serif;
      font-size: clamp(3rem, 9vw, 7rem);
      font-weight: 700;
      line-height: .95;
      color: #fff;
      margin-bottom: 1.5rem;
    }
    h1 em {
      font-style: normal;
      background: linear-gradient(135deg, var(--gold), var(--gold-light));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .hero-sub {
      font-size: 1.15rem;
      color: var(--muted);
      max-width: 560px;
      margin: 0 auto 3rem;
      line-height: 1.7;
    }
    .hero-stats {
      display: flex;
      justify-content: center;
      gap: 2.5rem;
      flex-wrap: wrap;
      margin-bottom: 3rem;
    }
    .stat { text-align: center; }
    .stat strong {
      display: block;
      font-family: 'Clash Display', sans-serif;
      font-size: 2rem;
      color: var(--gold-light);
      line-height: 1;
    }
    .stat small { color: var(--muted); font-size: .82rem; }
    .divider-line {
      width: 1px; height: 40px;
      background: rgba(201,168,76,.25);
      align-self: center;
    }
    .cta-row { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
    .btn-gold {
      background: linear-gradient(135deg, var(--gold), var(--gold-light));
      color: #0A0E1A;
      font-weight: 700; font-size: .92rem;
      padding: .85rem 2rem; border-radius: 50px;
      border: none; cursor: pointer;
      transition: opacity .2s, transform .2s;
    }
    .btn-gold:hover { opacity: .88; transform: translateY(-2px); }
    .btn-outline-g {
      background: transparent;
      border: 1.5px solid rgba(201,168,76,.4);
      color: var(--gold-light);
      font-weight: 600; font-size: .92rem;
      padding: .85rem 2rem; border-radius: 50px;
      cursor: pointer;
      transition: border-color .2s, background .2s;
    }
    .btn-outline-g:hover { border-color: var(--gold); background: rgba(201,168,76,.06); }

    /* ── CHAT HINT ── */
    .chat-hint {
      margin-top: 3.5rem;
      display: inline-flex; align-items: center; gap: .6rem;
      color: var(--muted); font-size: .85rem;
      animation: pulse-hint 2.5s ease-in-out infinite;
    }
    @keyframes pulse-hint {
      0%,100% { opacity: .6; transform: translateX(0); }
      50% { opacity: 1; transform: translateX(4px); }
    }
    .chat-hint svg { color: var(--gold); }

    /* ── SECTION: SPEAKERS ── */
    .section-speakers {
      background: var(--dark2);
      padding: 5rem 1.5rem;
    }
    .section-title {
      font-family: 'Clash Display', sans-serif;
      font-size: 2.2rem; color: #fff;
      margin-bottom: .5rem;
    }
    .section-title span { color: var(--gold-light); }
    .speaker-card {
      background: rgba(255,255,255,.04);
      border: 1px solid rgba(201,168,76,.12);
      border-radius: 1rem;
      padding: 1.5rem;
      text-align: center;
      transition: border-color .2s, transform .2s;
    }
    .speaker-card:hover { border-color: rgba(201,168,76,.35); transform: translateY(-4px); }
    .speaker-avatar {
      width: 64px; height: 64px; border-radius: 50%;
      background: linear-gradient(135deg, rgba(201,168,76,.25), rgba(201,168,76,.08));
      border: 2px solid rgba(201,168,76,.3);
      display: flex; align-items: center; justify-content: center;
      font-size: 1.6rem;
      margin: 0 auto 1rem;
    }
    .speaker-name { font-weight: 600; font-size: .95rem; color: #fff; }
    .speaker-role { color: var(--muted); font-size: .8rem; margin-top: .25rem; }

    /* ── FOOTER ── */
    footer {
      background: var(--dark);
      border-top: 1px solid rgba(201,168,76,.1);
      padding: 2rem 1.5rem;
      text-align: center;
      color: var(--muted);
      font-size: .82rem;
    }
  </style>
</head>
<body>

<!-- ══ HERO ══════════════════════════════════════ -->
<section class="hero">
  <div class="hero-content">
    <div class="hero-badge">🇩🇿 &nbsp; Événement national · Alger 2025</div>
    <h1>Algeria<br><em>Job Summit</em></h1>
    <p class="hero-sub">Le plus grand carrefour de l'emploi, de l'innovation et des opportunités professionnelles en Algérie.</p>

    <div class="hero-stats">
      <div class="stat"><strong>150+</strong><small>Entreprises</small></div>
      <div class="divider-line"></div>
      <div class="stat"><strong>40</strong><small>Conférences</small></div>
      <div class="divider-line"></div>
      <div class="stat"><strong>10k+</strong><small>Visiteurs</small></div>
      <div class="divider-line"></div>
      <div class="stat"><strong>3</strong><small>Jours</small></div>
    </div>

    <div class="cta-row">
      <button class="btn-gold">S'inscrire gratuitement</button>
      <button class="btn-outline-g">Voir le programme</button>
    </div>

    <div class="chat-hint">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
      Posez vos questions à notre assistant IA →
    </div>
  </div>
</section>

<!-- ══ SPEAKERS ══════════════════════════════════ -->
<section class="section-speakers">
  <div class="container">
    <h2 class="section-title mb-2">Nos <span>Speakers</span></h2>
    <p class="text-muted mb-4">Des experts nationaux et internationaux</p>
    <div class="row g-3">
      <?php
      $speakers = [
        ['🎓','Dr. Amina Benali','Directrice RH – Sonatrach'],
        ['💼','Karim Meziani','CEO – StartupDZ'],
        ['📊','Leila Hadj','Experte Emploi – BIT'],
        ['🌍','Ahmed Tlemceni','VP – Total Algérie'],
        ['🚀','Sara Bousseloua','Fondatrice – TechAlgeria'],
        ['📱','Yacine Kherbache','CTO – Djezzy'],
      ];
      foreach ($speakers as $s): ?>
      <div class="col-6 col-md-4 col-lg-2">
        <div class="speaker-card">
          <div class="speaker-avatar"><?= $s[0] ?></div>
          <div class="speaker-name"><?= htmlspecialchars($s[1]) ?></div>
          <div class="speaker-role"><?= htmlspecialchars($s[2]) ?></div>
        </div>
      </div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- ══ FOOTER ══════════════════════════════════== -->
<footer>
  <p>© 2025 Algeria Job Summit · Palais des Expositions, Alger · 15–17 Octobre 2025</p>
</footer>

<!-- ════════════════════════════════════════════
     CHATBOT WIDGET – PASTE THIS INTO ANY PAGE
════════════════════════════════════════════ -->
<!-- jQuery (required) -->
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<!-- Chatbot JS -->
<script src="assets/chatbot.js"></script>
<!-- END CHATBOT WIDGET -->

</body>
</html>
