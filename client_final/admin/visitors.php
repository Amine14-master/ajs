<?php
include 'includes/header.php';
?>

<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">

    <div id="page-exhibitors">
        <div class="section-header-bar" style="flex-wrap:wrap;gap:12px;">
            <div class="section-title-big">👥 Visiteurs</div>
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-left:auto;">
                <div id="visitor-scan-stats" class="d-flex gap-3 align-items-center" style="background:var(--bg-glass);border:1px solid var(--glass-border);border-radius:var(--radius-md);padding:10px 16px;font-size:13px;">
                    <span><strong id="stat-visitors-registered">—</strong> inscrits</span>
                    <span style="color:var(--text-dim);">|</span>
                    <span style="color:var(--color-success);"><strong id="stat-visitors-scanned">—</strong> scannés</span>
                    <span style="color:var(--text-dim);">|</span>
                    <span style="color:var(--color-warning);"><strong id="stat-visitors-pending">—</strong> restant</span>
                </div>
                <button type="button" class="btn-primary-grad" onclick="window.openVisitorScanModal()">📷 Scanner QR</button>
            </div>
        </div>

        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="visitors-table" class="custom-table" style="width:100%">
                        <thead>
                            <tr>
                                <th>Nom</th>
                                <th>Prénom</th>
                                <th>Email</th>
                                <th>Téléphone</th>
                                <th>Wilaya</th>
                                <th>Fonction</th>
                                <th>Source</th>
                                <th>Statut</th>
                                <th>QR</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <div class="modal-overlay" id="visitor-scan-modal" style="display:none;">
        <div class="modal-box" style="max-width:520px;">
            <div class="modal-header-custom">
                <div class="modal-title-custom">📷 Scanner un badge visiteur</div>
                <div class="modal-close" onclick="window.closeVisitorScanModal()">✕</div>
            </div>
            <div class="modal-body-custom">
                <p style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">
                    Utilisez la caméra ou collez l’URL / le code du QR. Le statut passe à <strong>Scanné</strong> si le badge est valide.
                </p>
                <div id="visitor-qr-reader" style="width:100%;min-height:260px;border-radius:12px;overflow:hidden;border:1px solid var(--glass-border);background:#0f172a;"></div>
                <p id="visitor-scan-feedback" style="font-size:13px;margin-top:10px;min-height:20px;color:var(--color-accent);"></p>
                <label class="form-label-custom" for="visitor-scan-paste" style="margin-top:16px;">Ou coller le texte du QR</label>
                <div class="d-flex gap-2 flex-wrap">
                    <input type="text" id="visitor-scan-paste" class="form-control-custom" style="flex:1;min-width:200px;" placeholder="https://…verify.php?t=… ou AJS-…" autocomplete="off">
                    <button type="button" class="btn-glass" onclick="window.submitVisitorScanFromPaste()">Valider</button>
                </div>
            </div>
            <div class="modal-footer-custom">
                <button type="button" class="btn-glass" onclick="window.closeVisitorScanModal()">Fermer</button>
            </div>
        </div>
    </div>

</main>

<?php
include('includes/footer.php');
?>
<script src="https://unpkg.com/html5-qrcode@2.3.8/html5-qrcode.min.js"></script>
<script>
(function() {

    var visitorQrScanner = null;

    window.loadVisitorScanStats = function() {
        $.ajax({
            url: 'assets/php/visitors/get_visitor_scan_stats.php',
            method: 'GET',
            dataType: 'json',
            success: function(res) {
                if (res.status === 'success' && res.data) {
                    $('#stat-visitors-registered').text(res.data.registered);
                    $('#stat-visitors-scanned').text(res.data.scanned);
                    $('#stat-visitors-pending').text(res.data.pending);
                }
            }
        });
    };

    window.stopVisitorQrScanner = function() {
        if (!visitorQrScanner) return;
        const s = visitorQrScanner;
        visitorQrScanner = null;
        s.stop().then(function() { try { s.clear(); } catch (e) {} }).catch(function() {});
    };

    window.openVisitorScanModal = function() {
        $('#visitor-scan-feedback').text('');
        $('#visitor-scan-paste').val('');
        Admin.openModal('visitor-scan-modal');
        setTimeout(window.startVisitorQrScanner, 300);
    };

    window.closeVisitorScanModal = function() {
        window.stopVisitorQrScanner();
        Admin.closeModal('visitor-scan-modal');
    };

    window.startVisitorQrScanner = function() {
        window.stopVisitorQrScanner();
        var el = document.getElementById('visitor-qr-reader');
        if (!el) return;
        el.innerHTML = '';
        if (typeof Html5Qrcode === 'undefined') { $('#visitor-scan-feedback').text('Impossible de charger le lecteur QR (réseau).'); return; }
        visitorQrScanner = new Html5Qrcode('visitor-qr-reader');
        visitorQrScanner.start(
            { facingMode: 'environment' },
            { fps: 10, qrbox: { width: 240, height: 240 } },
            function(decodedText) { window.submitVisitorScan(decodedText); },
            function() {}
        ).catch(function(err) {
            $('#visitor-scan-feedback').text('Caméra indisponible : ' + (err && err.message ? err.message : String(err)) + ' — utilisez le collage ci-dessous.');
        });
    };

    window.submitVisitorScanFromPaste = function() {
        var t = $('#visitor-scan-paste').val().trim();
        if (!t) { Admin.toast('warning', 'Coller', 'Collez d’abord l’URL ou le code.'); return; }
        window.submitVisitorScan(t);
    };

    window.submitVisitorScan = function(text) {
        if (visitorQrScanner) visitorQrScanner.pause(true);
        $('#visitor-scan-feedback').text('Vérification…');
        $.ajax({
            url: 'assets/php/visitors/scan_visitor_qr.php',
            method: 'POST',
            dataType: 'json',
            data: { qr_raw: text },
            success: function(res) {
                if (res.status === 'success') {
                    $('#visitor-scan-feedback').text('');
                    Admin.toast('success', 'Entrée', res.message || 'Badge enregistré');
                    window.loadVisitorScanStats();
                    window.getVisitors();
                    window.stopVisitorQrScanner();
                    Admin.closeModal('visitor-scan-modal');
                } else if (res.status === 'already') {
                    $('#visitor-scan-feedback').text(res.message || 'Déjà scanné');
                    Admin.toast('warning', 'Déjà scanné', res.message || '');
                    if (visitorQrScanner) visitorQrScanner.resume();
                } else {
                    $('#visitor-scan-feedback').text(res.message || 'Erreur');
                    Admin.toast('error', 'QR', res.message || 'Invalide');
                    if (visitorQrScanner) visitorQrScanner.resume();
                }
            },
            error: function(xhr) {
                let msg = 'Erreur serveur';
                try { let j = JSON.parse(xhr.responseText); if (j.message) msg = j.message; } catch (e) {}
                $('#visitor-scan-feedback').text(msg);
                Admin.toast('error', 'Erreur', msg);
                if (visitorQrScanner) visitorQrScanner.resume();
            }
        });
    };

    window.getVisitors = function() {
        $.ajax({
            url: 'assets/php/visitors/get_visitors.php',
            method: 'GET',
            dataType: 'json',
            success: function(res) {
                console.log('Visitors data:', res);
                const data = Array.isArray(res) ? res : (res && res.data ? res.data : []);
                
                if (Array.isArray(data)) {
                    let visitors = '';
                    const baseQr = 'assets/php/visitors/get_visitor_qr_image.php';
                    
                    data.forEach(item => {
                        var qrLink = `<a href="${baseQr}?id=${encodeURIComponent(item.id)}" target="_blank" rel="noopener" class="text-accent" title="PNG en base">Afficher</a>`;
                        visitors += `<tr>
                            <td style="font-weight:700;color:var(--text-light);">${escapeHtml(item.nom)}</td>
                            <td style="font-weight:700;color:var(--text-light);">${escapeHtml(item.prenom)}</td>
                            <td><span class="badge-accent">${escapeHtml(item.email)}</span></td>
                            <td style="font-size:12px; font-weight: 600;">${escapeHtml(item.phone || '-')}</td>
                            <td style="font-size:12px;">${escapeHtml(item.wilaya_name || item.wilaya || '-')}</td>
                            <td style="font-size:12px;">${escapeHtml(item.fonction)}</td>
                            <td><span class="badge-glass" style="font-size:10px;">${escapeHtml(item.source || 'Direct')}</span></td>
                            <td><span class="badge-${item.qr_scanned == '1' ? 'success' : 'warning'}">
                            ${item.qr_scanned == '1' ? '● Scanné' : '● Non scanné'}</span></td>
                            <td style="font-size:12px;">${qrLink}</td>
                            <td><div class="flex-center gap-8"><button class="btn-icon delete" onclick="window.deleteVisitor(${item.id})">🗑️</button></div></td>
                        </tr>`;
                    });

                    if ($.fn.DataTable.isDataTable('#visitors-table')) $('#visitors-table').DataTable().destroy();
                    $('#visitors-table tbody').html(visitors || '<tr><td colspan="10" class="text-center">Aucun visiteur trouvé</td></tr>');
                    $('#visitors-table').DataTable({ 
                        pageLength: 10, 
                        language: { url: '//cdn.datatables.net/plug-ins/1.13.4/i18n/fr-FR.json' } 
                    });
                } else {
                    console.error('Expected array of visitors, got:', res);
                    Admin.toast('error', 'Erreur', 'Données reçues invalides');
                }
            },
            error: function(xhr) {
                console.error('AJAX Error (getVisitors):', xhr);
                console.error('AJAX Error Response:', xhr.responseText);
                Admin.toast('error', 'Erreur', 'Erreur de connexion lors du chargement des visiteurs');
            }
        });
    };

    window.deleteVisitor = function(id) {
        Admin.confirmDelete(() => {
            $.ajax({
                url: 'assets/php/visitors/delete_visitor.php',
                method: 'POST',
                data: { id: id },
                dataType: 'json',
                success: function(res) {
                    Admin.toast('success', 'Supprimé', res.message);
                    window.loadVisitorScanStats();
                    window.getVisitors();
                }
            });
        });
    };

    function escapeHtml(s) { if (s == null) return ''; return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

    $(document).ready(function() {
        window.loadVisitorScanStats();
        window.getVisitors();
    });
})();
</script>
</body>
</html>
