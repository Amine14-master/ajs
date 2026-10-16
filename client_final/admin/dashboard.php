<?php
    include('includes/header.php');

    // Query Real Data
    // Visitors Count
    $visitorsCount = 0;
    $res = $conn->query("SELECT COUNT(*) AS total FROM visitors");
    if($res && $row = $res->fetch_assoc()) $visitorsCount = $row['total'];

    $visitorsScanned = 0;
    $res = $conn->query("SELECT COUNT(*) AS total FROM visitors WHERE qr_scanned = 1");
    if($res && $row = $res->fetch_assoc()) $visitorsScanned = (int)$row['total'];

    // Calculated Revenue from confirmed exhibitors
    $revenue = 0;
    $res = $conn->query("SELECT SUM(p.price) AS total FROM exposants e JOIN packs p ON e.pack = p.id WHERE e.status='confirmed'");
    if($res && $row = $res->fetch_assoc()) $revenue = (float)$row['total'];
    
    // Formatting revenue compactly
    if($revenue >= 1000000) {
        $revenueFormatted = number_format($revenue / 1000000, 1) . 'M';
    } else {
        $revenueFormatted = number_format($revenue, 0, ',', ' ');
    }

    // Total speakers from speakers table
    $speakersCount = 0;
    $res = $conn->query("SELECT COUNT(*) AS total FROM speakers WHERE status = 'active'");
    if($res && $row = $res->fetch_assoc()) $speakersCount = $row['total'];

    // Active sponsors
    $sponsorsCount = 0;
    $res = $conn->query("SELECT COUNT(*) AS total FROM sponsors WHERE is_active = 1");
    if($res && $row = $res->fetch_assoc()) $sponsorsCount = $row['total'];

    // Exhibitors count
    $exhibitorsCount = 0;
    $res = $conn->query("SELECT COUNT(*) AS total FROM exposants");
    if($res && $row = $res->fetch_assoc()) $exhibitorsCount = $row['total'];

    // Pending exhibitors
    $pendingCount = 0;
    $res = $conn->query("SELECT COUNT(*) AS total FROM exposants WHERE status='pending'");
    if($res && $row = $res->fetch_assoc()) $pendingCount = $row['total'];

    // Recent Activity
    $activities = [];
    $resVisit = $conn->query("SELECT 'visitor' AS type, CONCAT(prenom, ' ', nom) AS name, created_at, '' AS status FROM visitors ORDER BY created_at DESC LIMIT 4");
    if($resVisit) while($r = $resVisit->fetch_assoc()) $activities[] = $r;
    
    $resExhib = $conn->query("SELECT 'exhibitor' AS type, entreprise_nom AS name, created_at, status FROM exposants ORDER BY created_at DESC LIMIT 3");
    if($resExhib) while($r = $resExhib->fetch_assoc()) $activities[] = $r;

    // Sort combined activities by date desc
    usort($activities, function($a, $b) {
        return strtotime($b['created_at']) - strtotime($a['created_at']);
    });
    $activities = array_slice($activities, 0, 6);

    function timeAgo($datetime) {
        $time = strtotime($datetime);
        $diff = time() - $time;
        if($diff < 60) return "À l'instant";
        if($diff < 3600) return floor($diff / 60) . " min";
        if($diff < 86400) return floor($diff / 3600) . " h";
        return floor($diff / 86400) . " j";
    }
?>

<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">

    <!-- =============================== DASHBOARD =============================== -->
    <div id="page-dashboard">

        <!-- Welcome Banner -->
        <div class="row mb-4">
            <div class="col-12">
                <div style="
                    background: linear-gradient(135deg, rgba(99,102,241,0.12) 0%, rgba(168,85,247,0.08) 50%, rgba(34,211,238,0.06) 100%);
                    border: 1px solid rgba(99,102,241,0.15);
                    border-radius: var(--radius-lg);
                    padding: 36px 40px;
                    position: relative;
                    overflow: hidden;
                ">
                    <div style="position:absolute;top:-30%;right:-5%;width:300px;height:300px;background:radial-gradient(circle,rgba(99,102,241,0.1) 0%,transparent 70%);pointer-events:none;"></div>
                    <div style="position:absolute;bottom:-40%;left:20%;width:250px;height:250px;background:radial-gradient(circle,rgba(168,85,247,0.08) 0%,transparent 70%);pointer-events:none;"></div>
                    <div style="position:relative;z-index:1;">
                        <h2 style="font-family:var(--font-heading);font-size:28px;font-weight:800;margin-bottom:8px;letter-spacing:-0.02em;">
                            Bienvenue, <?= htmlspecialchars($_SESSION['admin_username'] ?? 'Admin') ?> 👋
                        </h2>
                        <p style="color:var(--text-muted);font-size:15px;margin-bottom:0;">
                            Voici un aperçu de votre événement Algeria Job Summit 2026 — Sétif
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Stats Row -->
        <div class="row row-gap-20 mb-4">
            <div class="col-sm-6 col-xl-3">
                <div class="stat-card">
                    <div class="stat-icon primary">👥</div>
                    <div class="stat-value" id="visitorsCount"><?= number_format($visitorsCount, 0, ',', ' ') ?></div>
                    <div class="stat-label">Inscriptions visiteurs</div>
                    <div class="stat-trend up" style="flex-direction:column;align-items:flex-start;gap:2px;font-size:13px;line-height:1.35;">
                        <span><strong id="visitorsScannedCount"><?= number_format($visitorsScanned, 0, ',', ' ') ?></strong> scannés · <span id="visitorsRegisteredHint"><?= number_format($visitorsCount, 0, ',', ' ') ?></span> inscrits</span>
                        <span style="opacity:.85;font-size:12px;font-weight:600;">Taux d’entrée : <span id="visitorsEntryRate"><?= $visitorsCount > 0 ? round(100 * $visitorsScanned / max(1, $visitorsCount), 1) : 0 ?></span> %</span>
                    </div>
                </div>
            </div>
            <div class="col-sm-6 col-xl-3">
                <div class="stat-card accent">
                    <div class="stat-icon accent">💰</div>
                    <div class="stat-value" id="revenueValue"><?= $revenueFormatted ?></div>
                    <div class="stat-label">Revenus (DA)</div>
                    <div class="stat-trend up">Exposants confirmés</div>
                </div>
            </div>
            <div class="col-sm-6 col-xl-3">
                <div class="stat-card">
                    <div class="stat-icon secondary">🎤</div>
                    <div class="stat-value" id="speakersCount"><?= $speakersCount ?></div>
                    <div class="stat-label">Intervenants actifs</div>
                    <div class="stat-trend up">✦ Base réelle</div>
                </div>
            </div>
            <div class="col-sm-6 col-xl-3">
                <div class="stat-card">
                    <div class="stat-icon success">🏆</div>
                    <div class="stat-value" id="sponsorsCount"><?= $sponsorsCount ?></div>
                    <div class="stat-label">Sponsors actifs</div>
                    <div class="stat-trend up">✦ Base réelle</div>
                </div>
            </div>
        </div>

        <!-- Charts Row 1 -->
        <div class="row row-gap-20 mb-4">
            <!-- Registrations Chart -->
            <div class="col-lg-8">
                <div class="glass-card h-100">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">📈</div>
                            Évolution des inscriptions 2026
                        </div>
                        <div class="flex-center gap-8">
                            <button class="btn-glass btn-sm" onclick="DashboardCharts.exportData('registrations')">📥 Export</button>
                            <span class="badge-gradient">Cumulatif</span>
                        </div>
                    </div>
                    <div class="card-body-custom">
                        <div class="chart-container" style="height:260px;">
                            <canvas id="chart-registrations"></canvas>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Source Pie -->
            <div class="col-lg-4">
                <div class="glass-card h-100">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">🎯</div>
                            Sources de trafic
                        </div>
                        <button class="btn-glass btn-sm" onclick="DashboardCharts.exportData('sources')">📥 Export</button>
                    </div>
                    <div class="card-body-custom">
                        <div class="chart-container" style="height:260px;">
                            <canvas id="chart-source"></canvas>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Charts Row 2 (Advanced Stats) -->
        <div class="row row-gap-20 mb-4">
             <!-- Pack Distribution -->
             <div class="col-lg-6">
                <div class="glass-card h-100">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">📦</div>
                            Répartition par Pack (Exposants)
                        </div>
                    </div>
                    <div class="card-body-custom">
                        <div class="chart-container" style="height:260px;">
                            <canvas id="chart-packs"></canvas>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Wilaya Distribution -->
            <div class="col-lg-6">
                <div class="glass-card h-100">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">📍</div>
                            Top 5 Wilayas (Visiteurs)
                        </div>
                    </div>
                    <div class="card-body-custom">
                        <div class="chart-container" style="height:260px;">
                            <canvas id="chart-wilayas"></canvas>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Bottom Row -->
        <div class="row row-gap-20 mb-4">
            <!-- Ticket Progress -->
            <div class="col-lg-4">
                <div class="glass-card h-100">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">🎟️</div>
                            Ventes de billets
                        </div>
                        <button class="btn-glass btn-sm" onclick="DashboardCharts.exportData('tickets')">📥 Export</button>
                    </div>
                    <div class="card-body-custom">
                        <div id="ticket-progress"></div>
                    </div>
                </div>
            </div>
            <!-- Quick Actions -->
            <div class="col-lg-4">
                <div class="glass-card h-100">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">⚡</div>
                            Actions rapides
                        </div>
                    </div>
                    <div class="card-body-custom">
                        <div class="row g-3">
                            <div class="col-6">
                                <div class="quick-action-card" onclick="Admin.navigate('speakers.php')">
                                    <div class="quick-action-icon">🎤</div>
                                    <div class="quick-action-label">Intervenants</div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="quick-action-card" onclick="Admin.navigate('sponsor.php')">
                                    <div class="quick-action-icon">🏆</div>
                                    <div class="quick-action-label">Sponsors</div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="quick-action-card" onclick="Admin.navigate('schedule.php')">
                                    <div class="quick-action-icon">📅</div>
                                    <div class="quick-action-label">Programme</div>
                                </div>
                            </div>
                            <div class="col-6">
                                <div class="quick-action-card" onclick="Admin.navigate('exhibitors.php')">
                                    <div class="quick-action-icon">🏢</div>
                                    <div class="quick-action-label">Exposants<?php if($pendingCount > 0): ?> <span style="background:var(--color-danger);color:white;padding:1px 6px;border-radius:6px;font-size:10px;margin-left:4px;"><?= $pendingCount ?></span><?php endif; ?></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Recent Activity -->
            <div class="col-lg-4">
                <div class="glass-card h-100">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">🕐</div>
                            Activité récente
                        </div>
                    </div>
                    <div class="card-body-custom">
                        <?php if(empty($activities)): ?>
                            <div class="activity-item">
                                <div class="activity-text" style="color:var(--text-dim);text-align:center;width:100%;padding:20px 0;">Aucune activité récente</div>
                            </div>
                        <?php else: foreach($activities as $act): ?>
                            <div class="activity-item">
                                <?php if($act['type'] == 'visitor'): ?>
                                    <div class="activity-dot" style="background:var(--color-success);"></div>
                                    <div>
                                        <div class="activity-text">Nouvel inscrit: <strong><?= htmlspecialchars($act['name']) ?></strong></div>
                                        <div class="activity-time"><?= timeAgo($act['created_at']) ?></div>
                                    </div>
                                <?php else: ?>
                                    <div class="activity-dot" style="background:var(--color-primary);"></div>
                                    <div>
                                        <div class="activity-text">Exposant <strong><?= htmlspecialchars($act['name']) ?></strong> (<?= htmlspecialchars($act['status']) ?>)</div>
                                        <div class="activity-time"><?= timeAgo($act['created_at']) ?></div>
                                    </div>
                                <?php endif; ?>
                            </div>
                        <?php endforeach; endif; ?>
                    </div>
                </div>
            </div>
        </div>
    </div>

</main>

<?php
    include('includes/footer.php');
?>
</body>
</html>
