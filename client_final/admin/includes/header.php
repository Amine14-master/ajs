<?php
require_once dirname(__DIR__) . '/assets/php/config.php';
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
if (!isset($_SESSION['admin_id'])) {
    header('Location: login.php');
    exit();
}

// Get current page name from URL
$currentPage = basename($_SERVER['PHP_SELF'], '.php');
?>
<!DOCTYPE html>
<html lang="fr" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Admin Panel – Algeria Job Summit 2026 Sétif</title>

<!-- Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

<!-- Bootstrap 5 -->
<link href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/css/bootstrap.min.css" rel="stylesheet" crossorigin="anonymous">
<!-- DataTables - Use unpkg CDN for better reliability -->
<link href="https://unpkg.com/datatables@1.13.6/media/css/dataTables.bootstrap5.min.css" rel="stylesheet">

<!-- Admin CSS -->
<link rel="stylesheet" href="./assets/css/admin.css?v=<?= time() ?>">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/sweetalert2@11.26.20/dist/sweetalert2.min.css">
<script src="https://cdn.jsdelivr.net/npm/sweetalert2@11.26.20/dist/sweetalert2.all.min.js"></script>

<style>
/* ═══ Page-specific component styles ═══ */
.quick-action-card {
    background: var(--bg-glass);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-md);
    padding: 24px 16px;
    text-align: center;
    cursor: pointer;
    transition: all var(--transition-base);
    position: relative;
    overflow: hidden;
}
.quick-action-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--gradient-primary);
    opacity: 0;
    transition: opacity var(--transition-base);
}
.quick-action-card:hover {
    border-color: var(--glass-border-hover);
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(99,102,241,0.15);
}
.quick-action-card:hover::before { opacity: 0.06; }
.quick-action-icon {
    font-size: 32px;
    margin-bottom: 12px;
    position: relative; z-index: 1;
    transition: all var(--transition-base);
}
.quick-action-card:hover .quick-action-icon { transform: scale(1.15); }
.quick-action-label {
    font-size: 12px;
    font-weight: 700;
    color: var(--text-muted);
    position: relative; z-index: 1;
    text-transform: uppercase;
    letter-spacing: 0.03em;
}

.activity-item {
    display: flex; align-items: flex-start;
    gap: 14px; padding: 14px 0;
    border-bottom: 1px solid var(--glass-border);
    transition: all var(--transition-fast);
}
.activity-item:last-child { border-bottom: none; }
.activity-item:hover { padding-left: 6px; }
.activity-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
    margin-top: 5px;
    flex-shrink: 0;
    box-shadow: 0 0 8px currentColor;
}
.activity-text { font-size: 13px; color: var(--text-gray); line-height: 1.5; }
.activity-text strong { color: var(--text-light); font-weight: 600; }
.activity-time { font-size: 11px; color: var(--text-dim); margin-top: 3px; font-weight: 500; }

.section-header-bar {
    display: flex; align-items: center;
    justify-content: space-between;
    margin-bottom: 28px;
    flex-wrap: wrap; gap: 14px;
}
.section-title-big {
    font-family: var(--font-heading);
    font-size: 24px; font-weight: 800;
    color: var(--text-light);
    letter-spacing: -0.02em;
}

.hero-field-row { margin-bottom: 20px; }

.cta-preview-box {
    background: linear-gradient(135deg, rgba(15,23,42,0.8) 0%, rgba(30,27,75,0.6) 100%);
    border-radius: var(--radius-lg);
    padding: 48px 32px;
    text-align: center;
    border: 1px solid var(--glass-border);
    position: relative;
    overflow: hidden;
}
.cta-preview-box::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at center, rgba(99,102,241,0.12) 0%, transparent 70%);
    pointer-events: none;
}
.cta-preview-title {
    font-family: var(--font-heading);
    font-size: 28px; font-weight: 800;
    color: var(--text-light);
    margin-bottom: 12px;
    position: relative; z-index: 1;
}
.cta-preview-sub {
    color: var(--text-gray);
    font-size: 14px;
    margin-bottom: 24px;
    position: relative; z-index: 1;
}

.sponsor-tier-section { margin-bottom: 28px; }
.sponsor-tier-title {
    font-size: 11px; font-weight: 700; letter-spacing: 0.08em;
    text-transform: uppercase; color: var(--text-dim);
    margin-bottom: 12px;
    display: flex; align-items: center; gap: 8px;
}
.sponsor-tier-title::after {
    content: ''; flex: 1;
    height: 1px; background: var(--glass-border);
}

.map-placeholder {
    background: var(--bg-glass);
    border: 1px dashed var(--glass-border);
    border-radius: var(--radius-md);
    height: 200px;
    display: flex; align-items: center; justify-content: center;
    flex-direction: column; gap: 8px;
    color: var(--text-dim);
    font-size: 13px;
}
.map-placeholder .map-icon { font-size: 36px; }

.footer-links-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 12px;
}
.footer-link-item {
    display: flex; align-items: center;
    gap: 8px; padding: 12px 16px;
    background: var(--bg-glass);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-sm);
    font-size: 13px; color: var(--text-gray);
    transition: all var(--transition-fast);
}
.footer-link-item:hover { border-color: var(--glass-border-hover); }
.footer-link-item .drag-handle { cursor: grab; font-size: 14px; }

.social-link-row {
    display: flex; align-items: center; gap: 12px;
    margin-bottom: 12px; padding: 14px 18px;
    background: var(--bg-glass);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-sm);
    transition: all var(--transition-fast);
}
.social-link-row:hover { border-color: var(--glass-border-hover); }
.social-icon-badge {
    width: 34px; height: 34px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px; flex-shrink: 0;
}

.feature-tag {
    display: inline-flex; align-items: center; gap: 6px;
    background: rgba(99,102,241,0.08);
    border: 1px solid rgba(99,102,241,0.18);
    border-radius: 8px;
    padding: 5px 12px;
    font-size: 12px; font-weight: 600;
    color: var(--color-primary);
    cursor: pointer;
    transition: all var(--transition-fast);
}
.feature-tag:hover {
    background: rgba(244,63,94,0.08);
    border-color: rgba(244,63,94,0.25);
    color: var(--color-danger);
}
.features-list { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }

.notif-wrap { position: relative; }
.notif-count {
    position: absolute;
    top: -5px;
    right: -5px;
    min-width: 18px;
    height: 18px;
    padding: 0 5px;
    border-radius: 999px;
    background: #ef4444;
    color: #fff;
    font-size: 11px;
    line-height: 18px;
    text-align: center;
    font-weight: 700;
    display: none;
}
.notif-panel {
    position: absolute;
    top: 48px;
    right: 0;
    width: min(380px, 90vw);
    max-height: 420px;
    overflow-y: auto;
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-md);
    background: var(--bg-light);
    box-shadow: var(--shadow-lg);
    display: none;
    z-index: 999;
}
.notif-panel.show { display: block; }
.notif-head {
    padding: 12px 14px;
    border-bottom: 1px solid var(--glass-border);
    font-weight: 700;
    color: var(--text-light);
}
.notif-list { padding: 8px; }
.notif-item {
    border: 1px solid var(--glass-border);
    border-radius: 10px;
    padding: 10px 12px;
    margin-bottom: 8px;
    background: var(--bg-glass);
}
.notif-item:last-child { margin-bottom: 0; }
.notif-item-type {
    font-size: 11px;
    font-weight: 700;
    text-transform: uppercase;
    color: var(--text-muted);
}
.notif-item-label {
    font-size: 13px;
    font-weight: 700;
    color: var(--text-light);
}
.notif-item-email {
    font-size: 12px;
    color: var(--text-gray);
}
.notif-item-time {
    margin-top: 2px;
    font-size: 11px;
    color: var(--text-muted);
}
</style>
</head>
<body>

<!-- Sidebar Overlay (mobile) -->
<div class="sidebar-overlay"></div>

<!-- ======== SIDEBAR ======== -->
<aside class="sidebar">
    <div class="sidebar-logo">
        <div class="logo-icon">🚀</div>
        <div class="logo-text">
            <div class="logo-title">Algeria Job Summit</div>
            <div class="logo-sub">Admin · Sétif 2026</div>
        </div>
    </div>

    <nav class="sidebar-nav">
        <!-- Principal -->
        <div class="nav-section-title">Principal</div>

        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'dashboard' ? 'active' : '' ?>" href="dashboard.php">
                <span class="nav-icon">📊</span>
                <span class="nav-text">Dashboard</span>
            </a>
        </div>

        <!-- Gestion de l'Événement -->
        <div class="nav-section-title" style="margin-top: 12px;">Gestion de l'Événement</div>

        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'events' ? 'active' : '' ?>" href="events.php">
                <span class="nav-icon">🎪</span>
                <span class="nav-text">Events</span>
            </a>
        </div>
        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'schedule' ? 'active' : '' ?>" href="schedule.php">
                <span class="nav-icon">📅</span>
                <span class="nav-text">Programme</span>
            </a>
        </div>
        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'speakers' ? 'active' : '' ?>" href="speakers.php">
                <span class="nav-icon">🎤</span>
                <span class="nav-text">Intervenants</span>
            </a>
        </div>
        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'packs' ? 'active' : '' ?>" href="packs.php">
                <span class="nav-icon">📦</span>
                <span class="nav-text">Packs</span>
            </a>
        </div>
        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'faq' ? 'active' : '' ?>" href="faq.php">
                <span class="nav-icon">❓</span>
                <span class="nav-text">FAQ</span>
            </a>
        </div>

        <!-- Participants & Partenaires -->
        <div class="nav-section-title" style="margin-top: 12px;">Participants & Partenaires</div>

        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'visitors' ? 'active' : '' ?>" href="visitors.php">
                <span class="nav-icon">👥</span>
                <span class="nav-text">Visiteurs</span>
            </a>
        </div>
        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'tickets' ? 'active' : '' ?>" href="tickets.php">
                <span class="nav-icon">🎟️</span>
                <span class="nav-text">Billets</span>
            </a>
        </div>
        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'exhibitors' ? 'active' : '' ?>" href="exhibitors.php">
                <span class="nav-icon">🏢</span>
                <span class="nav-text">Exposants</span>
            </a>
        </div>
        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'sponsors' ? 'active' : '' ?>" href="sponsor.php">
                <span class="nav-icon">🏆</span>
                <span class="nav-text">Sponsors</span>
            </a>
        </div>

        <!-- Plateforme Emploi -->
        <div class="nav-section-title" style="margin-top: 12px;">Plateforme Emploi</div>

        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'jobs' ? 'active' : '' ?>" href="jobs.php">
                <span class="nav-icon">💼</span>
                <span class="nav-text">Offres d'emploi</span>
            </a>
        </div>
        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'applications' ? 'active' : '' ?>" href="applications.php">
                <span class="nav-icon">📝</span>
                <span class="nav-text">Candidatures</span>
            </a>
        </div>

        <!-- Contenu du Site -->
        <div class="nav-section-title" style="margin-top: 12px;">Contenu du Site</div>

        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'hero' ? 'active' : '' ?>" href="hero.php">
                <span class="nav-icon">🦸</span>
                <span class="nav-text">Hero Section</span>
            </a>
        </div>
        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'about' ? 'active' : '' ?>" href="about.php">
                <span class="nav-icon">ℹ️</span>
                <span class="nav-text">À propos</span>
            </a>
        </div>
        <div class="nav-item">
            <a class="nav-link <?= $currentPage === 'contact' ? 'active' : '' ?>" href="contact.php">
                <span class="nav-icon">📍</span>
                <span class="nav-text">Contact</span>
            </a>
        </div>

        <!-- Système -->
        <div class="nav-section-title" style="margin-top: 12px;">Système</div>
        
        <div class="nav-item">
            <a class="nav-link text-danger" href="logout.php">
                <span class="nav-icon">🚪</span>
                <span class="nav-text">Déconnexion</span>
            </a>
        </div>
    </nav>

    <div class="sidebar-footer">
        <div class="user-card">
            <div class="user-avatar"><?= strtoupper(substr($_SESSION['admin_username'] ?? 'A', 0, 1)) ?></div>
            <div class="user-info">
                <div class="user-name"><?= htmlspecialchars($_SESSION['admin_username'] ?? 'Admin Sétif') ?></div>
                <div class="user-role">Super Administrator</div>
            </div>
            <span style="color:var(--text-dim);font-size:16px;cursor:pointer;">⚙️</span>
        </div>
    </div>
</aside>

<!-- ======== TOPBAR ======== -->
<header class="topbar">
    <div class="topbar-left">
        <button class="sidebar-toggle" id="sidebar-toggle" aria-label="Toggle sidebar">☰</button>
    </div>
    <div class="topbar-right">
        <button class="topbar-btn" id="theme-toggle" title="Changer le thème">
            <span class="theme-icon-light" style="display:none;">☀️</span>
            <span class="theme-icon-dark">🌙</span>
        </button>
        <div class="notif-wrap">
            <button class="topbar-btn" id="notifications-btn" title="Notifications">
                🔔<span class="notif-count" id="notif-count">0</span>
            </button>
            <div class="notif-panel" id="notif-panel">
                <div class="notif-head">Nouvelles inscriptions</div>
                <div class="notif-list" id="notif-list">
                    <div class="notif-item">Chargement...</div>
                </div>
            </div>
        </div>
        <button class="topbar-btn" title="Paramètres">⚙️</button>
        <button class="topbar-btn" title="Voir le site" onclick="window.open('/', '_blank')">🌐</button>
    </div>
</header>

<script>
// Prevent flash of unstyled theme
(function() {
    const theme = localStorage.getItem('admin-theme') || 'light';
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
    }
})();
</script>

