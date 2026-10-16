<?php
include "../config.php";
require_once __DIR__ . '/badge_token.php';

try {
    $bdd = new PDO(
        "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );

    /* ==================================================
       DISPLAY FUNCTION
    ================================================== */
    function showResult($type, $visitor = null)
    {
        $config = [
            'success' => [
                'bg_from'    => '#0a4a1e',
                'bg_to'      => '#0d7a30',
                'accent'     => '#1bbf73',
                'accent_dim' => '#17a862',
                'label'      => 'ACCÈS AUTORISÉ',
                'sublabel'   => 'Check-in confirmé avec succès',
                'orb_color'  => '#1bbf73',
            ],
            'already' => [
                'bg_from'    => '#5a3200',
                'bg_to'      => '#8a5200',
                'accent'     => '#f39c12',
                'accent_dim' => '#d4880f',
                'label'      => 'DÉJÀ ENREGISTRÉ',
                'sublabel'   => 'Ce billet a déjà été utilisé',
                'orb_color'  => '#f39c12',
            ],
            'invalid' => [
                'bg_from'    => '#4a0a0a',
                'bg_to'      => '#7a1010',
                'accent'     => '#e74c3c',
                'accent_dim' => '#c0392b',
                'label'      => 'ACCÈS REFUSÉ',
                'sublabel'   => 'QR Code non reconnu',
                'orb_color'  => '#e74c3c',
            ],
        ];

        $c = $config[$type] ?? $config['invalid'];
        $time = date('d/m/Y · H:i');
?>
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Algeria Job Summit 2026 · Vérification</title>
  <!-- <link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap" rel="stylesheet"> -->

  <style>
    :root {
      --accent:     <?= $c['accent'] ?>;
      --accent-dim: <?= $c['accent_dim'] ?>;
      --bg-from:    <?= $c['bg_from'] ?>;
      --bg-to:      <?= $c['bg_to'] ?>;
      --orb:        <?= $c['orb_color'] ?>;
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 16px;
      font-family: 'DM Sans', Arial, sans-serif;
      background: linear-gradient(145deg, var(--bg-from) 0%, var(--bg-to) 100%);
      overflow: hidden;
      position: relative;
    }

    /* ── BACKGROUND GEOMETRY ── */
    body::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image:
        radial-gradient(circle at 15% 85%, rgba(255,255,255,0.04) 0%, transparent 40%),
        radial-gradient(circle at 85% 15%, rgba(255,255,255,0.06) 0%, transparent 40%);
      pointer-events: none;
    }

    .geo-ring {
      position: fixed;
      border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.06);
      pointer-events: none;
    }
    .geo-ring-1 { width: 500px; height: 500px; top: -200px; right: -150px; }
    .geo-ring-2 { width: 350px; height: 350px; bottom: -100px; left: -100px; }
    .geo-ring-3 { width: 200px; height: 200px; bottom: 120px; right: 60px; border-color: rgba(255,255,255,0.04); }

    .orb {
      position: fixed;
      border-radius: 50%;
      background: var(--orb);
      opacity: 0.12;
      filter: blur(80px);
      pointer-events: none;
    }
    .orb-1 { width: 400px; height: 400px; top: -100px; right: -100px; }
    .orb-2 { width: 300px; height: 300px; bottom: -80px; left: -80px; }

    /* ── CARD ── */
    .card {
      position: relative;
      width: 100%;
      max-width: 440px;
      background: rgba(255,255,255,0.97);
      border-radius: 24px;
      overflow: hidden;
      box-shadow:
        0 32px 80px rgba(0,0,0,0.35),
        0 0 0 1px rgba(255,255,255,0.12);
      animation: cardIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    @keyframes cardIn {
      from { opacity: 0; transform: translateY(30px) scale(0.97); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* ── CARD HEADER BAND ── */
    .card-header {
      background: #0a2a6e;
      padding: 18px 28px 16px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .brand-logo {
      width: 38px;
      height: 38px;
      background: var(--accent);
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: 'Syne', Arial, sans-serif;
      font-weight: 800;
      font-size: 13px;
      color: #fff;
      letter-spacing: -0.5px;
      flex-shrink: 0;
    }

    .brand-text { line-height: 1.2; }
    .brand-name {
      font-family: 'Syne', Arial, sans-serif;
      font-size: 12px;
      font-weight: 700;
      color: #fff;
      letter-spacing: 0.5px;
    }
    .brand-year {
      font-size: 10px;
      color: rgba(255,255,255,0.5);
      letter-spacing: 1px;
    }

    .timestamp {
      font-size: 11px;
      color: rgba(255,255,255,0.45);
      letter-spacing: 0.3px;
    }

    /* ── STATUS ZONE ── */
    .status-zone {
      padding: 36px 28px 28px;
      text-align: center;
    }

    /* Icon circle */
    .icon-wrap {
      width: 88px;
      height: 88px;
      margin: 0 auto 22px;
      position: relative;
    }

    .icon-bg {
      width: 88px;
      height: 88px;
      border-radius: 50%;
      background: color-mix(in srgb, var(--accent) 14%, transparent);
      border: 2px solid color-mix(in srgb, var(--accent) 30%, transparent);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .icon-bg svg {
      width: 42px;
      height: 42px;
    }

    /* Pulse ring (success only) */
    <?php if ($type === 'success'): ?>
    .icon-wrap::before, .icon-wrap::after {
      content: '';
      position: absolute;
      inset: -8px;
      border-radius: 50%;
      border: 2px solid var(--accent);
      opacity: 0;
      animation: pulse 2.4s ease-out infinite;
    }
    .icon-wrap::after { animation-delay: 1.2s; }

    @keyframes pulse {
      0%   { transform: scale(0.9); opacity: 0.6; }
      100% { transform: scale(1.5); opacity: 0; }
    }
    <?php endif; ?>

    .status-label {
      font-family: 'Syne', Arial, sans-serif;
      font-size: 22px;
      font-weight: 800;
      color: var(--accent);
      letter-spacing: 0.5px;
      line-height: 1;
      margin-bottom: 6px;
      animation: fadeUp 0.5s 0.15s cubic-bezier(0.22,1,0.36,1) both;
    }

    .status-sublabel {
      font-size: 13px;
      color: #94a3b8;
      font-weight: 500;
      letter-spacing: 0.2px;
      animation: fadeUp 0.5s 0.22s cubic-bezier(0.22,1,0.36,1) both;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(10px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* ── DIVIDER ── */
    .divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, #e2e8f0 20%, #e2e8f0 80%, transparent);
      margin: 0 28px;
    }

    /* ── VISITOR INFO BLOCK ── */
    .visitor-block {
      padding: 24px 28px 28px;
      animation: fadeUp 0.5s 0.3s cubic-bezier(0.22,1,0.36,1) both;
    }

    .visitor-name-row {
      display: flex;
      align-items: center;
      gap: 14px;
      margin-bottom: 20px;
    }

    .avatar {
      width: 52px;
      height: 52px;
      border-radius: 14px;
      background: #0a2a6e;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .avatar-initials {
      font-family: 'Syne', Arial, sans-serif;
      font-weight: 800;
      font-size: 16px;
      color: #fff;
      letter-spacing: -0.5px;
    }

    .visitor-name-text {}
    .visitor-fullname {
      font-family: 'Syne', Arial, sans-serif;
      font-size: 19px;
      font-weight: 800;
      color: #0f1f3d;
      line-height: 1.1;
    }
    .visitor-sub {
      font-size: 12px;
      color: #94a3b8;
      font-weight: 500;
      margin-top: 2px;
    }

    /* Info pills */
    .info-pills {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .info-pill {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #f8faff;
      border: 1px solid #e8eef8;
      border-radius: 10px;
      padding: 10px 14px;
    }

    .pill-icon {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      background: #0a2a6e;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .pill-icon svg { width: 14px; height: 14px; fill: rgba(255,255,255,0.85); }

    .pill-content { flex: 1; }
    .pill-label {
      font-size: 10px;
      font-weight: 600;
      color: #94a3b8;
      text-transform: uppercase;
      letter-spacing: 0.8px;
    }
    .pill-value {
      font-size: 14px;
      font-weight: 600;
      color: #1e2e50;
      margin-top: 1px;
    }

    /* ── ALREADY / INVALID MESSAGE ── */
    .message-block {
      padding: 24px 28px 28px;
      text-align: center;
      animation: fadeUp 0.5s 0.3s cubic-bezier(0.22,1,0.36,1) both;
    }

    .message-text {
      font-size: 15px;
      color: #64748b;
      line-height: 1.6;
    }

    .message-code {
      display: inline-block;
      margin-top: 14px;
      background: #f8faff;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 8px 18px;
      font-size: 12px;
      color: #94a3b8;
      font-weight: 500;
      letter-spacing: 0.3px;
    }

    /* Already: show visitor name too */
    .already-name {
      font-family: 'Syne', Arial, sans-serif;
      font-size: 18px;
      font-weight: 800;
      color: var(--accent);
      margin-bottom: 10px;
    }

    /* ── CARD FOOTER ── */
    .card-footer {
      background: #f8faff;
      border-top: 1px solid #e8eef8;
      padding: 12px 28px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .footer-badge {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .footer-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent);
      <?php if ($type === 'success'): ?>
      animation: blink 1.5s ease-in-out infinite;
      <?php endif; ?>
    }
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.3; }
    }
    .footer-status-text {
      font-size: 11px;
      font-weight: 600;
      color: var(--accent-dim);
      letter-spacing: 0.5px;
    }

    .footer-brand {
      font-size: 10px;
      color: #cbd5e1;
      font-weight: 500;
      letter-spacing: 0.3px;
    }

    /* ── MOBILE ── */
    @media (max-width: 480px) {
      .card { border-radius: 18px; }
      .status-label { font-size: 18px; }
      .visitor-fullname { font-size: 16px; }
    }
  </style>
</head>
<body>

  <!-- Background geometry -->
  <div class="geo-ring geo-ring-1"></div>
  <div class="geo-ring geo-ring-2"></div>
  <div class="geo-ring geo-ring-3"></div>
  <div class="orb orb-1"></div>
  <div class="orb orb-2"></div>

  <div class="card">

    <!-- Header -->
    <div class="card-header">
      <div class="brand">
        <div class="brand-logo">AJS</div>
        <div class="brand-text">
          <div class="brand-name">Algeria Job Summit</div>
          <div class="brand-year">ÉDITION 2026</div>
        </div>
      </div>
      <div class="timestamp"><?= $time ?></div>
    </div>

    <!-- Status zone -->
    <div class="status-zone">

      <div class="icon-wrap">
        <div class="icon-bg">
          <?php if ($type === 'success'): ?>
            <!-- Checkmark -->
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12.5L9.5 17L19 7" stroke="<?= $c['accent'] ?>" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>

          <?php elseif ($type === 'already'): ?>
            <!-- Warning -->
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 9v5M12 17.5V18" stroke="<?= $c['accent'] ?>" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M10.29 4.86L2.9 17a2 2 0 0 0 1.71 3h14.78a2 2 0 0 0 1.71-3L13.71 4.86a2 2 0 0 0-3.42 0z" stroke="<?= $c['accent'] ?>" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>

          <?php else: ?>
            <!-- X cross -->
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 7L17 17M17 7L7 17" stroke="<?= $c['accent'] ?>" stroke-width="2.5" stroke-linecap="round"/>
            </svg>
          <?php endif; ?>
        </div>
      </div>

      <div class="status-label"><?= $c['label'] ?></div>
      <div class="status-sublabel"><?= $c['sublabel'] ?></div>
    </div>

    <div class="divider"></div>

    <?php if ($type === 'success' && $visitor): ?>
    <!-- ── SUCCESS: Full visitor info ── -->
    <div class="visitor-block">

      <div class="visitor-name-row">
        <div class="avatar">
          <span class="avatar-initials">
            <?= mb_strtoupper(mb_substr($visitor['prenom'], 0, 1) . mb_substr($visitor['nom'], 0, 1)) ?>
          </span>
        </div>
        <div class="visitor-name-text">
          <div class="visitor-fullname">
            <?= htmlspecialchars($visitor['prenom'] . ' ' . $visitor['nom']) ?>
          </div>
          <div class="visitor-sub">Visiteur enregistré</div>
        </div>
      </div>

      <div class="info-pills">
        <div class="info-pill">
          <div class="pill-icon">
            <svg viewBox="0 0 16 16"><path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm5 5H3a5 5 0 0 1 10 0z"/></svg>
          </div>
          <div class="pill-content">
            <div class="pill-label">Fonction</div>
            <div class="pill-value"><?= htmlspecialchars($visitor['fonction']) ?></div>
          </div>
        </div>
        <div class="info-pill">
          <div class="pill-icon">
            <svg viewBox="0 0 16 16"><path d="M8 1a5.5 5.5 0 1 0 0 11A5.5 5.5 0 0 0 8 1zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm8-3.5a.5.5 0 0 1 .5.5v3.793l2.146 2.147a.5.5 0 0 1-.707.707l-2.354-2.354A.5.5 0 0 1 7.5 9V5a.5.5 0 0 1 .5-.5z"/></svg>
          </div>
          <div class="pill-content">
            <div class="pill-label">Wilaya</div>
            <div class="pill-value"><?= htmlspecialchars($visitor['name']) ?></div>
          </div>
        </div>
        <div class="info-pill">
          <div class="pill-icon">
            <svg viewBox="0 0 16 16"><path d="M1.5 2A1.5 1.5 0 0 0 0 3.5v2h6v-2c0-.828-.448-1.5-1-1.5H1.5zm0 5A1.5 1.5 0 0 0 0 8.5v2h6v-2H1.5zm8 0H16v2H9.5A1.5 1.5 0 0 1 8 8.5V8h1.5zm6-5v2H8v-2h7.5A1.5 1.5 0 0 1 17 3.5v.5h-.5zM8 13.5v.5h7.5A1.5 1.5 0 0 0 17 12.5V12H8v1.5A1.5 1.5 0 0 1 8 13.5zM1.5 11A1.5 1.5 0 0 0 0 12.5v.5h6v-.5A1.5 1.5 0 0 0 4.5 11H1.5z"/></svg>
          </div>
          <div class="pill-content">
            <div class="pill-label">Code visiteur</div>
            <div class="pill-value"><?= htmlspecialchars($visitor['visitor_code']) ?></div>
          </div>
        </div>
      </div>
    </div>

    <?php elseif ($type === 'already' && $visitor): ?>
    <!-- ── ALREADY: Name + message ── -->
    <div class="message-block">
      <div class="already-name">
        <?= htmlspecialchars($visitor['prenom'] . ' ' . $visitor['nom']) ?>
      </div>
      <p class="message-text">
        Ce billet a déjà été scanné et validé.<br>
        Un seul accès par inscription est autorisé.
      </p>
      <div class="message-code">Code : <?= htmlspecialchars($visitor['visitor_code']) ?></div>
    </div>

    <?php else: ?>
    <!-- ── INVALID: Error message ── -->
    <div class="message-block">
      <p class="message-text">
        Ce QR Code n'est pas reconnu dans notre système.<br>
        Veuillez contacter l'accueil pour assistance.
      </p>
      <div class="message-code">QR invalide ou expiré</div>
    </div>
    <?php endif; ?>

    <!-- Card footer -->
    <div class="card-footer">
      <div class="footer-badge">
        <div class="footer-dot"></div>
        <span class="footer-status-text">
          <?php
            if ($type === 'success') echo 'Système opérationnel';
            elseif ($type === 'already') echo 'Double scan détecté';
            else echo 'Accès non autorisé';
          ?>
        </span>
      </div>
      <div class="footer-brand">Algeria Job Summit · 2026</div>
    </div>

  </div><!-- /card -->

</body>
</html>
<?php
    } // end showResult()

    /* --------------------------------------------------
       CHECK CODE OR SIGNED TOKEN (?t=)
    -------------------------------------------------- */
    $code = null;
    if (!empty($_GET['t'])) {
        $payload = ajs_badge_decode_token((string) $_GET['t']);
        if ($payload === null) {
            showResult("invalid");
            exit;
        }
        $code = $payload['visitor_code'];
    } elseif (isset($_GET['code']) && $_GET['code'] !== '') {
        $code = trim((string) $_GET['code']);
    }

    if ($code === null || $code === '') {
        die("Invalid access");
    }

    if (!preg_match('/^AJS-/', $code)) {
        showResult("invalid");
        exit;
    }

    /* --------------------------------------------------
       FIND VISITOR
    -------------------------------------------------- */
    $stmt = $bdd->prepare(
        "SELECT *
         FROM visitors  left join wilayas on visitors.wilaya = wilayas.wilaya_code
         WHERE visitor_code = :code
         LIMIT 1"
    );
    $stmt->execute([':code' => $code]);
    $visitor = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$visitor) {
        showResult("invalid");
        exit;
    }

  $qr_scanned = (int)$visitor['qr_scanned'];

if ($qr_scanned === 0){
    showResult("success", $visitor);
    exit;
}

if ($qr_scanned === 1) {
    showResult("already", $visitor);
    exit;
}

  

} catch (Exception $e) {
    echo "Erreur: " . $e->getMessage();
}
?>