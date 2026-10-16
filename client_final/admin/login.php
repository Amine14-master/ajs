<?php
session_start();
error_reporting(E_ALL);
ini_set('display_errors', '0');
ini_set('log_errors', '1');

$login_error = '';

// Show flash error from redirect
if (!empty($_SESSION['login_error'])) {
    $login_error = $_SESSION['login_error'];
    unset($_SESSION['login_error']);
}

// ═══════════════════════════════════════════════════════
// HANDLE LOGIN POST (traditional form submit, no AJAX)
// ═══════════════════════════════════════════════════════
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['login_token'])) {

    $db_host = 'localhost';
    $db_user = 'sc1xsoi4010_votreuser_admin';
    $db_pass = 'votreuser_adminvotreuser_admin';
    $db_name = 'sc1xsoi4010_votreuser_ajs_db';

    // Try to load real config
    foreach ([__DIR__.'/assets/php/config.php', dirname(__DIR__).'/assets/php/config.php'] as $cf) {
        if (file_exists($cf)) {
            defined('DB_SERVER') || define('DB_SERVER', $db_host);
            defined('DB_USER')   || define('DB_USER',   $db_user);
            defined('DB_PASS')   || define('DB_PASS',   $db_pass);
            defined('DB_NAME')   || define('DB_NAME',   $db_name);
            @include_once $cf;
            $db_host = DB_SERVER; $db_user = DB_USER;
            $db_pass = DB_PASS;   $db_name = DB_NAME;
            break;
        }
    }

    $email    = filter_var(trim($_POST['email'] ?? ''), FILTER_SANITIZE_EMAIL);
    $password = $_POST['password'] ?? '';

    if ($email === '' || $password === '') {
        $_SESSION['login_error'] = 'Veuillez remplir tous les champs.';
        header('Location: login.php');
        exit;
    }

    try {
        $pdo = new PDO(
            "mysql:host={$db_host};dbname={$db_name};charset=utf8mb4",
            $db_user, $db_pass,
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
        );

        $pdo->exec("CREATE TABLE IF NOT EXISTS admins (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(100) NOT NULL UNIQUE,
            email VARCHAR(100) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

        $stmt = $pdo->prepare('SELECT id, username, password FROM admins WHERE email = ? LIMIT 1');
        $stmt->execute([$email]);
        $admin = $stmt->fetch();

        // Auto-seed default admin
        if (!$admin && $email === 'admin@summit.dz') {
            $cnt = (int) $pdo->query('SELECT COUNT(*) FROM admins')->fetchColumn();
            if ($cnt === 0) {
                $hash = password_hash('admin123', PASSWORD_DEFAULT);
                $pdo->prepare("INSERT INTO admins (username,email,password) VALUES ('admin','admin@summit.dz',?)")
                    ->execute([$hash]);
                $stmt->execute([$email]);
                $admin = $stmt->fetch();
            }
        }

        if (!$admin || !password_verify($password, $admin['password'])) {
            $_SESSION['login_error'] = 'Email ou mot de passe incorrect.';
            header('Location: login.php');
            exit;
        }

        // SUCCESS
        session_regenerate_id(true);
        $_SESSION['admin_id']       = $admin['id'];
        $_SESSION['admin_username'] = $admin['username'];
        $_SESSION['is_admin']       = true;
        header('Location: index.php');
        exit;

    } catch (Throwable $e) {
        error_log('Login error: ' . $e->getMessage());
        $_SESSION['login_error'] = 'Erreur base de données: ' . $e->getMessage();
        header('Location: login.php');
        exit;
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Admin Login — Summit Panel</title>

<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />

<style>
/* ══════════════════════════════════════════════
   CSS VARIABLES
══════════════════════════════════════════════ */
:root {
  --gradient-primary:   linear-gradient(135deg, #6366f1 0%, #a855f7 100%);
  --gradient-secondary: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
  --gradient-accent:    linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%);
  --gradient-dark:      radial-gradient(ellipse at top right, #1e1b4b 0%, #0f172a 50%, #020617 100%);
  --color-primary:   #818cf8;
  --color-secondary: #c084fc;
  --color-accent:    #22d3ee;
  --bg-dark:         #0f172a;
  --bg-darker:       #020617;
  --bg-glass:        rgba(255,255,255,0.04);
  --text-light:      #f8fafc;
  --text-gray:       #cbd5e1;
  --text-muted:      #64748b;
  --shadow-glow:     0 0 60px rgba(99,102,241,0.2);
  --shadow-lg:       0 24px 60px rgba(0,0,0,0.3);
  --font-primary:    'Plus Jakarta Sans', sans-serif;
  --font-heading:    'Outfit', sans-serif;
  --radius-md:       16px;
  --radius-lg:       24px;
  --radius-xl:       32px;
  --transition:      0.25s cubic-bezier(0.4,0,0.2,1);
}

/* ══════════════════════════════════════════════
   RESET
══════════════════════════════════════════════ */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }

body {
  font-family: var(--font-primary);
  background: var(--bg-darker);
  color: var(--text-light);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
}

/* ══════════════════════════════════════════════
   ANIMATED BACKGROUND
══════════════════════════════════════════════ */
.bg-scene {
  position: fixed;
  inset: 0;
  z-index: 0;
  background: var(--gradient-dark);
  overflow: hidden;
  background-size: cover;
}

/* Animated grid */
.bg-scene::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(99,102,241,.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(99,102,241,.04) 1px, transparent 1px);
  background-size: 60px 60px;
  animation: gridScroll 30s linear infinite;
}

@keyframes gridScroll {
  from { transform: translateY(0); }
  to   { transform: translateY(52px); }
}

/* Blur orbs */
.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  animation: orbPulse ease-in-out infinite;
}
.orb-1 {
  width: 600px; height: 600px;
  background: radial-gradient(circle, rgba(99,102,241,.4) 0%, transparent 65%);
  top: -200px; left: -150px;
  animation-duration: 20s;
}
.orb-2 {
  width: 450px; height: 450px;
  background: radial-gradient(circle, rgba(168,85,247,.35) 0%, transparent 65%);
  bottom: -120px; right: -100px;
  animation-duration: 26s;
  animation-direction: reverse;
}
.orb-3 {
  width: 320px; height: 320px;
  background: radial-gradient(circle, rgba(34,211,238,.2) 0%, transparent 65%);
  top: 50%; left: 58%;
  animation-duration: 16s;
}

@keyframes orbPulse {
  0%,100% { transform: translate(0,0) scale(1); }
  33%      { transform: translate(25px,-18px) scale(1.06); }
  66%      { transform: translate(-18px,14px) scale(.94); }
}

/* Noise grain overlay */
.bg-scene::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  background-size: 160px 160px;
  opacity: .5;
  pointer-events: none;
}

/* Particles */
.particles { position: absolute; inset: 0; pointer-events: none; }
.particle {
  position: absolute;
  width: 2px; height: 2px;
  border-radius: 50%;
  background: var(--color-accent);
  opacity: 0;
  animation: particleRise var(--dur,9s) var(--delay,0s) linear infinite;
}
@keyframes particleRise {
  0%   { transform: translateY(100vh) translateX(0); opacity: 0; }
  8%   { opacity: .9; }
  90%  { opacity: .3; }
  100% { transform: translateY(-8vh) translateX(var(--dx,40px)); opacity: 0; }
}

/* ══════════════════════════════════════════════
   PAGE WRAPPER
══════════════════════════════════════════════ */
.page {
  position: relative;
  z-index: 10;
  width: 100%;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  animation: pageReveal .9s cubic-bezier(.22,1,.36,1) both;
}

@keyframes pageReveal {
  from { opacity: 0; transform: translateY(36px) scale(.96); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

/* ══════════════════════════════════════════════
   BACK LINK
══════════════════════════════════════════════ */
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: .85rem;
  color: var(--text-muted);
  text-decoration: none;
  border: 1px solid rgba(255,255,255,.07);
  background: rgba(255,255,255,.03);
  backdrop-filter: blur(12px);
  border-radius: 40px;
  padding: 9px 20px;
  transition: color var(--transition), border-color var(--transition), background var(--transition), transform var(--transition);
}
.back-link svg { width: 14px; height: 14px; transition: transform var(--transition); }
.back-link:hover {
  color: var(--text-light);
  border-color: rgba(102,126,234,.4);
  background: rgba(102,126,234,.08);
  transform: translateX(-2px);
}
.back-link:hover svg { transform: translateX(-3px); }

/* ══════════════════════════════════════════════
   GLASS CARD
══════════════════════════════════════════════ */
.glass-card {
  background: rgba(255,255,255,.042);
  backdrop-filter: blur(28px) saturate(1.5);
  -webkit-backdrop-filter: blur(28px) saturate(1.5);
  border: 1px solid rgba(255,255,255,.10);
  border-radius: var(--radius-xl);
  box-shadow:
    var(--shadow-lg),
    inset 0 1px 0 rgba(255,255,255,.08),
    0 0 100px rgba(102,126,234,.10);
  width: 100%;
  max-width: 468px;
  padding: 52px 46px;
  position: relative;
  overflow: hidden;
}

/* Top gradient stripe */
.glass-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 2px;
  background: var(--gradient-primary);
}

/* Slow rotating light sweep */
.glass-card::after {
  content: '';
  position: absolute;
  top: -60%; left: -60%;
  width: 220%; height: 220%;
  background: conic-gradient(
    from 0deg at 50% 50%,
    transparent 0deg,
    rgba(102,126,234,.035) 60deg,
    transparent 120deg
  );
  animation: cardSweep 16s linear infinite;
  pointer-events: none;
}
@keyframes cardSweep {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}

/* ══════════════════════════════════════════════
   HEADER
══════════════════════════════════════════════ */
.login-header {
  text-align: center;
  margin-bottom: 40px;
  position: relative;
  z-index: 2;
}

.logo-wrap {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 70px; height: 70px;
  border-radius: 22px;
  background: var(--gradient-primary);
  box-shadow: var(--shadow-glow), 0 8px 32px rgba(102,126,234,.4);
  margin-bottom: 20px;
  position: relative;
  animation: logoFloat 3.5s ease-in-out infinite;
}
.logo-wrap::after {
  content: '';
  position: absolute;
  inset: -4px;
  border-radius: 26px;
  background: var(--gradient-primary);
  opacity: .25;
  filter: blur(10px);
  z-index: -1;
}
@keyframes logoFloat {
  0%,100% { transform: translateY(0px); }
  50%     { transform: translateY(-5px); }
}
.logo-wrap svg { color: #fff; width: 32px; height: 32px; stroke-width: 1.7; }

.badge {
  display: inline-block;
  font-size: 9.5px;
  font-family: var(--font-heading);
  font-weight: 700;
  letter-spacing: 3.5px;
  text-transform: uppercase;
  color: var(--color-accent);
  background: rgba(0,242,254,.08);
  border: 1px solid rgba(0,242,254,.22);
  border-radius: 40px;
  padding: 5px 16px;
  margin-bottom: 14px;
}

.login-header h1 {
  font-family: var(--font-heading);
  font-size: clamp(1.55rem, 3.5vw, 2rem);
  font-weight: 700;
  background: linear-gradient(135deg, #fff 35%, #8888aa 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.2;
  margin-bottom: 10px;
}
.login-header p {
  font-size: .9rem;
  color: var(--text-muted);
  font-weight: 300;
  line-height: 1.6;
}

/* ══════════════════════════════════════════════
   ALERT BANNER
══════════════════════════════════════════════ */
.alert {
  display: none;
  align-items: flex-start;
  gap: 12px;
  padding: 14px 16px;
  border-radius: var(--radius-md);
  margin-bottom: 22px;
  font-size: .86rem;
  line-height: 1.5;
  position: relative;
  z-index: 2;
}
.alert.show {
  display: flex;
  animation: alertDrop .3s ease both;
}
@keyframes alertDrop {
  from { opacity:0; transform: translateY(-8px); }
  to   { opacity:1; transform: translateY(0); }
}
.alert-error {
  background: rgba(245,87,108,.11);
  border: 1px solid rgba(245,87,108,.28);
  color: #fc8fa0;
}
.alert-error svg { color: #f5576c; width: 17px; height: 17px; flex-shrink: 0; margin-top: 2px; }

/* ══════════════════════════════════════════════
   FORM
══════════════════════════════════════════════ */
.login-form { position: relative; z-index: 2; }

.form-group { margin-bottom: 22px; }

.form-label {
  display: block;
  font-size: .75rem;
  font-weight: 500;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: var(--text-gray);
  margin-bottom: 9px;
}

.input-wrap { position: relative; display: flex; align-items: center; }

.input-icon {
  position: absolute;
  left: 16px;
  color: var(--text-muted);
  pointer-events: none;
  transition: color .2s ease;
  z-index: 2;
  display: flex;
}
.input-icon svg { width: 16px; height: 16px; }

.form-input {
  width: 100%;
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.09);
  border-radius: var(--radius-md);
  color: var(--text-light);
  font-family: var(--font-primary);
  font-size: .95rem;
  padding: 14px 16px 14px 48px;
  outline: none;
  transition: border-color .2s ease, background .2s ease, box-shadow .2s ease;
  -webkit-appearance: none;
}
.form-input::placeholder { color: var(--text-muted); }
.form-input:focus {
  border-color: var(--color-primary);
  background: rgba(102,126,234,.07);
  box-shadow: 0 0 0 3px rgba(102,126,234,.18);
}
.input-wrap:focus-within .input-icon { color: var(--color-primary); }

.form-input.is-invalid {
  border-color: #f5576c;
  box-shadow: 0 0 0 3px rgba(245,87,108,.17);
}
.form-input.is-valid {
  border-color: #4facfe;
  box-shadow: 0 0 0 3px rgba(79,172,254,.14);
}

/* Password toggle */
.pass-toggle {
  position: absolute;
  right: 14px;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--text-muted);
  display: flex;
  padding: 5px;
  border-radius: 7px;
  transition: color .2s ease, background .2s ease;
  z-index: 2;
}
.pass-toggle svg { width: 16px; height: 16px; }
.pass-toggle:hover { color: var(--text-light); background: rgba(255,255,255,.07); }

/* Field error */
.field-error {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: .775rem;
  color: #f5576c;
  margin-top: 7px;
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity .2s ease, transform .2s ease;
  pointer-events: none;
}
.field-error.show { opacity: 1; transform: translateY(0); }
.field-error svg { width: 12px; height: 12px; flex-shrink: 0; }

/* ══════════════════════════════════════════════
   REMEMBER + FORGOT ROW
══════════════════════════════════════════════ */
.row-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 30px;
  gap: 12px;
  flex-wrap: wrap;
}

.check-label {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;
  font-size: .86rem;
  color: var(--text-gray);
}
.check-label input[type="checkbox"] { display: none; }
.check-box {
  width: 19px; height: 19px;
  border: 1.5px solid rgba(255,255,255,.18);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: background .2s ease, border-color .2s ease;
}
.check-box svg { width: 11px; height: 11px; color: #fff; opacity: 0; transition: opacity .2s ease; }
.check-label input:checked + .check-box {
  background: var(--gradient-primary);
  border-color: transparent;
}
.check-label input:checked + .check-box svg { opacity: 1; }

.forgot-link {
  font-size: .86rem;
  color: var(--color-primary);
  text-decoration: none;
  white-space: nowrap;
  transition: color .2s ease;
}
.forgot-link:hover { color: var(--color-accent); text-decoration: underline; }

/* ══════════════════════════════════════════════
   PRIMARY BUTTON
══════════════════════════════════════════════ */
.btn-primary-grad {
  width: 100%;
  padding: 16px 28px;
  border: none;
  border-radius: var(--radius-md);
  background: var(--gradient-primary);
  color: #fff;
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: .3px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  position: relative;
  overflow: hidden;
  transition: transform .2s ease, box-shadow .2s ease;
  box-shadow: 0 4px 24px rgba(102,126,234,.42);
}
.btn-primary-grad::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255,255,255,.16) 0%, transparent 55%);
  opacity: 0;
  transition: opacity .2s ease;
}
.btn-primary-grad:hover::before { opacity: 1; }
.btn-primary-grad:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 36px rgba(102,126,234,.58);
}
.btn-primary-grad:active { transform: translateY(0); }
.btn-primary-grad:disabled {
  opacity: .65;
  cursor: not-allowed;
  transform: none;
}

/* Spinner */
.spinner {
  display: none;
  width: 18px; height: 18px;
  border: 2.5px solid rgba(255,255,255,.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin .7s linear infinite;
  flex-shrink: 0;
}
@keyframes spin { to { transform: rotate(360deg); } }
.btn-primary-grad.loading .spinner  { display: block; }
.btn-primary-grad.loading .btn-text { opacity: .65; }

/* ══════════════════════════════════════════════
   DIVIDER
══════════════════════════════════════════════ */
.divider {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 26px;
  position: relative;
  z-index: 2;
}
.divider::before, .divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: rgba(255,255,255,.07);
}
.divider span {
  font-size: .72rem;
  color: var(--text-muted);
  letter-spacing: 1px;
  text-transform: uppercase;
  white-space: nowrap;
}

/* ══════════════════════════════════════════════
   FOOTER COPY
══════════════════════════════════════════════ */
.page-copy {
  font-size: .75rem;
  color: var(--text-muted);
  opacity: .55;
  text-align: center;
}

/* ══════════════════════════════════════════════
   RESPONSIVE
══════════════════════════════════════════════ */
@media (max-width: 500px) {
  .glass-card { padding: 38px 24px; }
  .row-meta { flex-direction: column; align-items: flex-start; }
}

/* ══════════════════════════════════════════════
   ACCESSIBILITY
══════════════════════════════════════════════ */
:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: .01ms !important; }
}
</style>
</head>
<body>

<!-- BACKGROUND -->
<div class="bg-scene" aria-hidden="true">
  <div class="orb orb-1"></div>
  <div class="orb orb-2"></div>
  <div class="orb orb-3"></div>
  <div class="particles" id="particles"></div>
</div>

<!-- PAGE -->
<main class="page">

  <!-- Back to website -->
  <a href="/" class="back-link">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
         stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
    Back to Website
  </a>

  <!-- GLASS CARD -->
  <div class="glass-card">

    <!-- Header -->
    <header class="login-header">
      <div class="logo-wrap" aria-hidden="true">
        <!-- Star/summit icon -->
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      </div>
      <div class="badge">Admin Panel</div>
      <h1>Summit Control</h1>
      <p>Sign in to manage your event &amp; job platform</p>
    </header>

    <!-- Error alert -->
    <div class="alert alert-error <?php echo $login_error ? 'show' : ''; ?>" id="loginAlert" role="alert" aria-live="polite">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
      <span id="alertMsg"><?php echo htmlspecialchars($login_error); ?></span>
    </div>

    <!-- Form — standard POST, no AJAX -->
    <form class="login-form" id="loginForm" method="POST" action="login.php" novalidate>
      <input type="hidden" name="login_token" value="1" />

      <!-- Email -->
      <div class="form-group">
        <label class="form-label" for="email">Email Address</label>
        <div class="input-wrap">
          <span class="input-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
          </span>
          <input type="email" id="email" name="email" class="form-input"
                 placeholder="admin@yourdomain.com"
                 autocomplete="email"
                 aria-describedby="emailError" required />
        </div>
        <div class="field-error" id="emailError">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <span id="emailErrTxt"></span>
        </div>
      </div>

      <!-- Password -->
      <div class="form-group">
        <label class="form-label" for="password">Password</label>
        <div class="input-wrap">
          <span class="input-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </span>
          <input type="password" id="password" name="password" class="form-input"
                 placeholder="Enter your password"
                 autocomplete="current-password"
                 aria-describedby="passwordError" required />
          <button type="button" class="pass-toggle" id="passToggle"
                  aria-label="Show password" aria-pressed="false">
            <!-- Eye icon -->
            <svg id="eyeIcon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
        </div>
        <div class="field-error" id="passwordError">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <span id="passErrTxt"></span>
        </div>
      </div>

      <!-- Remember + Forgot -->
      <div class="row-meta">
        <label class="check-label">
          <input type="checkbox" name="remember" id="remember" />
          <span class="check-box">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </span>
          Remember me for 30 days
        </label>
        <a href="#" class="forgot-link">Forgot password?</a>
      </div>

      <!-- Submit -->
      <button type="submit" class="btn-primary-grad" id="submitBtn">
        <div class="spinner" aria-hidden="true"></div>
        <span class="btn-text" id="btnText">Sign In to Admin</span>
      </button>

      <div class="divider"><span>Authorised Personnel Only</span></div>

    </form>
  </div><!-- /.glass-card -->

  <p class="page-copy">&copy; 2026 Algeria Job Summit &mdash; Secure Admin Access</p>

</main>

<script>
/* ── PARTICLES ─────────────────────────────────────────── */
(function () {
  const c = document.getElementById('particles');
  for (let i = 0; i < 32; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      --dur: ${6 + Math.random() * 12}s;
      --delay: ${Math.random() * 12}s;
      --dx: ${(Math.random() - .5) * 90}px;
    `;
    c.appendChild(p);
  }
})();

/* ── PASSWORD TOGGLE ───────────────────────────────────── */
const passInput  = document.getElementById('password');
const passToggle = document.getElementById('passToggle');
const eyeIcon    = document.getElementById('eyeIcon');

const EYE_OPEN = `
  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
  <circle cx="12" cy="12" r="3"></circle>`;
const EYE_OFF = `
  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8
           a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1
           12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19
           m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
  <line x1="1" y1="1" x2="23" y2="23"></line>`;

passToggle.addEventListener('click', () => {
  const showing = passInput.type === 'text';
  passInput.type = showing ? 'password' : 'text';
  eyeIcon.innerHTML = showing ? EYE_OPEN : EYE_OFF;
  passToggle.setAttribute('aria-pressed', String(!showing));
  passToggle.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
});

/* ── HELPERS ───────────────────────────────────────────── */
const emailInp  = document.getElementById('email');
const form      = document.getElementById('loginForm');
const submitBtn = document.getElementById('submitBtn');
const btnText   = document.getElementById('btnText');
const loginAlert= document.getElementById('loginAlert');
const alertMsg  = document.getElementById('alertMsg');

function validEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
}

function fieldError(input, errEl, txtEl, msg) {
  input.classList.add('is-invalid');
  input.classList.remove('is-valid');
  txtEl.textContent = msg;
  errEl.classList.add('show');
  input.setAttribute('aria-invalid','true');
}
function fieldClear(input, errEl) {
  input.classList.remove('is-invalid');
  errEl.classList.remove('show');
  input.removeAttribute('aria-invalid');
}
function fieldOk(input) {
  input.classList.add('is-valid');
  input.classList.remove('is-invalid');
}

function showAlert(msg) {
  alertMsg.textContent = msg;
  loginAlert.classList.add('show');
}
function hideAlert() { loginAlert.classList.remove('show'); }

/* ── LIVE VALIDATION ───────────────────────────────────── */
emailInp.addEventListener('blur', validateEmail);
passInput.addEventListener('blur', validatePassword);

function validateEmail() {
  const errEl = document.getElementById('emailError');
  const txtEl = document.getElementById('emailErrTxt');
  if (!emailInp.value.trim()) {
    fieldError(emailInp, errEl, txtEl, 'Email address is required.');
    return false;
  } else if (!validEmail(emailInp.value)) {
    fieldError(emailInp, errEl, txtEl, 'Please enter a valid email address.');
    return false;
  } else {
    fieldClear(emailInp, errEl);
    fieldOk(emailInp);
    return true;
  }
}

function validatePassword() {
  const errEl = document.getElementById('passwordError');
  const txtEl = document.getElementById('passErrTxt');
  if (!passInput.value) {
    fieldError(passInput, errEl, txtEl, 'Password is required.');
    return false;
  } else if (passInput.value.length < 6) {
    fieldError(passInput, errEl, txtEl, 'Password must be at least 6 characters.');
    return false;
  } else {
    fieldClear(passInput, errEl);
    fieldOk(passInput);
    return true;
  }
}

/* Clear errors on input */
[emailInp, passInput].forEach(inp => {
  inp.addEventListener('input', () => {
    inp.classList.remove('is-invalid');
    const id = inp.id === 'email' ? 'emailError' : 'passwordError';
    document.getElementById(id).classList.remove('show');
    hideAlert();
  });
});

/* ── FORM SUBMIT — standard POST, no AJAX ─────────────── */
form.addEventListener('submit', function (e) {

  const emailOk = validateEmail();
  const passOk  = validatePassword();

  if (!emailOk || !passOk) {
    e.preventDefault();
    showAlert('Please fix the errors above before continuing.');
    return;
  }

  /* Show loading state while form submits */
  submitBtn.disabled = true;
  submitBtn.classList.add('loading');
  btnText.textContent = 'Signing In…';

  /* Let the form submit naturally — no e.preventDefault() here */
});
</script>

</body>
</html>
