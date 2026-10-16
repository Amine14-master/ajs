<?php
include 'includes/header.php';
?>

<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">

    <!-- =============================== SPONSOR APPLICATIONS SECTION =============================== -->
    <div id="page-sponsor-apps">
        <div class="section-header-bar">
            <div class="section-title-big">📋 Demandes de Partenariat</div>
            <button type="button" class="btn-primary-grad" onclick="window.openAddSponsorDemandModal()">➕ Ajouter une demande</button>
        </div>
        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="sponsor-apps-table" class="custom-table admin-table-data" style="width:100%">
                        <thead>
                            <tr>
                                <th>Logo</th>
                                <th>Contact</th>
                                <th>Wilaya</th>
                                <th>Entreprise</th>
                                <th>Secteur</th>
                                <th>Pack</th>
                                <th>Statut</th>
                                <th class="cell-actions">Actions</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <!-- Sponsor Application Detail Modal -->
    <div class="modal-overlay" id="sponsor-app-modal" style="display:none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">📋 <span id="sponsor-app-modal-title">Détails du Partenaire</span></div>
                <div class="modal-close" onclick="Admin.closeModal('sponsor-app-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <input type="hidden" id="app-id">
                <div class="row g-3">
                    <div class="col-md-6">
                        <label class="form-label-custom">Nom</label>
                        <input type="text" id="app-nom" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Prénom</label>
                        <input type="text" id="app-prenom" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label">Fonction</label>
                        <input type="text" class="form-control-custom" id="app-fonction" readonly />
                    </div>
                    <div class="col-md-6">
                        <label class="form-label">Wilaya</label>
                        <input type="text" class="form-control-custom" id="app-wilaya" readonly />
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Email</label>
                        <input type="text" id="app-email" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Numéro de Téléphone</label>
                        <input type="text" id="app-phone" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Nom de l'entreprise</label>
                        <input type="text" id="app-entreprise" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Secteur d'activité</label>
                        <input type="text" id="app-secteur" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Choix du Pack</label>
                        <h3><span class="badge-gradient" style="font-size:14px" id="app-pack">-</span></h3>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Statut Actuel</label>
                        <input type="text" id="status-display" class="form-control-custom" readonly>
                        <input type="hidden" id="app-status">
                    </div>
                    <div class="col-md-6 float-end">
                        <img src="" id="app-logo" style="max-width: 100%; max-height: 100px; object-fit: contain;" />
                    </div>
                </div>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('sponsor-app-modal')">Annuler</button>
                <button class="btn-primary-grad" style="background: linear-gradient(135deg, #e74c3c, #c0392b); border-color: transparent;" id="btn-reject-sponsor">✖ Rejeter</button>
                <button class="btn-primary-grad" style="background: linear-gradient(135deg, #28a745, #218838); border-color: transparent;" id="btn-accept-sponsor">✔ Accepter</button>
            </div>
        </div>
    </div>

    <div style="margin-top: 40px;"></div>

    <!-- =============================== DIRECT SPONSORS SECTION =============================== -->
    <div id="page-sponsors">
        <div class="section-header-bar">
            <div class="section-title-big">🏆 Sponsors (Logo Partenaires)</div>
            <button class="btn-primary-grad" onclick="window.openAddSponsor()">➕ Ajouter Sponsor</button>
        </div>
        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="sponsors-table" class="custom-table admin-table-data" style="width:100%">
                        <thead>
                            <tr>
                                <th>Logo</th>
                                <th>Nom</th>
                                <th>Site web</th>
                                <th>Statut</th>
                                <th class="cell-actions">Actions</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>


    <!--------------------------------- add ------------------------------------------>
    <div class="modal-overlay" id="sponsor-modal" style="display: none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">🏆 <span id="sponsor-modal-title">Ajouter Sponsor</span></div>
                <div class="modal-close" onclick="Admin.closeModal('sponsor-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <input type="hidden" id="sponsor-id">
                <div class="row g-3">
                    <div class="col-md-6">
                        <label class="form-label-custom">Nom du sponsor *</label>
                        <input type="text" id="sponsor-name" class="form-control-custom" placeholder="Sonatrach">
                    </div>
                    <div class="col-12">
                        <label class="form-label-custom">Site web</label>
                        <input type="url" id="sponsor-website" class="form-control-custom" placeholder="https://...">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Statut</label>
                        <select id="sponsor-status" class="form-control-custom">
                            <option value="active">Actif</option>
                            <option value="inactive">Inactif</option>
                        </select>
                    </div>
                    <div class="col-12">
                        <div class="upload-area" id="sponsor-img-area">
                            <img id="sponsor-img-preview" class="upload-preview" alt="">
                            <div class="upload-icon">🖼️</div>
                            <div class="upload-text">Cliquez ou glissez une image<br><span style="font-size:11px;color:var(--text-muted);">PNG, JPG, WebP (max 5MB)</span></div>
                            <br />
                            <input type="file" id="sponsor-img-input" accept="image/*" style="display:none">
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('sponsor-modal')">Annuler</button>
                <button class="btn-primary-grad" onclick="window.saveSponsor()">💾 Sauvegarder</button>
            </div>
        </div>
    </div>

    <!------------------------------- edit ------------------------------------------>
    <div class="modal-overlay" id="sponsor-modal-edit" style="display:none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">🏆 <span>Modifier Sponsor</span></div>
                <div class="modal-close" onclick="Admin.closeModal('sponsor-modal-edit')">✕</div>
            </div>
            <div class="modal-body-custom">
                <input type="hidden" id="sponsor-id-edit">
                <div class="row g-3">
                    <div class="col-md-6">
                        <label class="form-label-custom">Nom du sponsor *</label>
                        <input type="text" id="sponsor-name-edit" class="form-control-custom" placeholder="Sonatrach">
                    </div>
                    <div class="col-12">
                        <label class="form-label-custom">Site web</label>
                        <input type="url" id="sponsor-website-edit" class="form-control-custom" placeholder="https://...">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Statut</label>
                        <select id="sponsor-status-edit" class="form-control-custom">
                            <option value="active">Actif</option>
                            <option value="inactive">Inactif</option>
                        </select>
                    </div>
                    <div class="col-12">
                        <div class="upload-area" id="sponsor-img-area-edit">
                            <img id="sponsor-img-preview-edit" class="upload-preview" alt="">
                            <div class="upload-icon">🖼️</div>
                            <div class="upload-text">Cliquez ou glissez une image<br><span style="font-size:11px;color:var(--text-muted);">PNG, JPG, WebP (max 5MB)</span></div>
                            <br />
                            <input type="file" id="sponsor-img-input-edit" accept="image/*" style="display:none">
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('sponsor-modal-edit')">Annuler</button>
                <button class="btn-primary-grad" id="btn-save-edit-sponsor">💾 Sauvegarder</button>
            </div>
        </div>
    </div>

    <!-- Ajouter une demande sponsor (même flux qu’exposant, type=sponsor) -->
    <div class="modal-overlay" id="sponsor-demand-add-modal" style="display:none;">
        <div class="modal-box" style="max-width:720px;">
            <div class="modal-header-custom">
                <div class="modal-title-custom">📋 Ajouter une demande partenaire</div>
                <div class="modal-close" onclick="Admin.closeModal('sponsor-demand-add-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <form id="form-add-sponsor-demand" enctype="multipart/form-data">
                    <div class="row g-3">
                        <div class="col-md-6"><label class="form-label-custom">Nom *</label><input type="text" name="nom" id="sd-nom" class="form-control-custom" required></div>
                        <div class="col-md-6"><label class="form-label-custom">Prénom *</label><input type="text" name="prenom" id="sd-prenom" class="form-control-custom" required></div>
                        <div class="col-md-6"><label class="form-label-custom">Email *</label><input type="email" name="email" id="sd-email" class="form-control-custom" required></div>
                        <div class="col-md-6"><label class="form-label-custom">Téléphone *</label><input type="text" name="telephone" id="sd-phone" class="form-control-custom" required></div>
                        <div class="col-md-6"><label class="form-label-custom">Fonction *</label><input type="text" name="fonction" id="sd-fonction" class="form-control-custom" required></div>
                        <div class="col-md-6"><label class="form-label-custom">Wilaya *</label><select name="wilaya" id="sd-wilaya" class="form-control-custom" required></select></div>
                        <div class="col-md-6"><label class="form-label-custom">Entreprise *</label><input type="text" name="entreprise_nom" id="sd-entreprise" class="form-control-custom" required></div>
                        <div class="col-md-6"><label class="form-label-custom">Secteur *</label><input type="text" name="secteur_activite" id="sd-secteur" class="form-control-custom" required></div>
                        <div class="col-md-6"><label class="form-label-custom">Pack sponsor *</label><select name="pack" id="sd-pack" class="form-control-custom" required></select></div>
                        <div class="col-md-6"><label class="form-label-custom">Statut</label>
                            <select name="status" id="sd-status" class="form-control-custom">
                                <option value="pending">En attente</option>
                                <option value="confirmed">Confirmé</option>
                                <option value="rejected">Rejeté</option>
                            </select>
                        </div>
                        <div class="col-12"><label class="form-label-custom">Logo (Optionnel)</label>
                            <div class="upload-area" id="sd-img-area">
                                <img id="sd-img-preview" class="upload-preview" alt="">
                                <div class="upload-icon">🖼️</div>
                                <div class="upload-text">Cliquez ou glissez une image</div>
                                <input type="file" name="logo" id="sd-logo" accept="image/jpeg,image/png,image/webp" style="display:none">
                            </div>
                        </div>
                        <input type="hidden" name="type" value="sponsor">
                        <input type="hidden" name="denomination" id="sd-denomination" value="">
                        <input type="hidden" name="adress_exposant" value="—">
                        <input type="hidden" name="message" value="">
                    </div>
                </form>
            </div>
            <div class="modal-footer-custom">
                <button type="button" class="btn-glass" onclick="Admin.closeModal('sponsor-demand-add-modal')">Annuler</button>
                <button type="button" class="btn-primary-grad" id="btn-submit-sponsor-demand">💾 Enregistrer</button>
            </div>
        </div>
    </div>
</main>

<?php
include('includes/footer.php');
?>

<script>
(function() {

    const EXPO_LOGO_BASE_SD = '../assets/images/sponsors/';
    const EXPO_LOGO_FALLBACK_SD = '../assets/images/exposants/esmb.png';
    
    function expoLogoSrcSd(logo) {
        if (!logo || !String(logo).trim()) return EXPO_LOGO_FALLBACK_SD;
        const f = String(logo).trim();
        if (/^https?:\/\//i.test(f)) return f;
        return EXPO_LOGO_BASE_SD + f.split('/').pop();
    }

    function sponsorTableLogoSrc(logo, logoSrc) {
        if (logoSrc && String(logoSrc).trim()) return String(logoSrc).trim();
        if (!logo || !String(logo).trim()) return EXPO_LOGO_FALLBACK_SD;
        const f = String(logo).trim();
        if (/^https?:\/\//i.test(f)) return f;
        const filename = f.split('/').pop();
        return 'assets/uploads/sponsors/' + filename;
    }

    function escapeHtmlAdmin(s) {
        if (s == null || s === '') return '';
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    window.updateSponsorAppStatus = function(id, status) {
        const confirmMsg = status === 'confirmed' ? 'Confirmer ce sponsor ?' : 'Rejeter ce sponsor ?';
        if (!confirm(confirmMsg)) return;

        $.ajax({
            url: 'assets/php/sponsors/change_sponsor_status.php',
            method: 'POST',
            data: { id: id, status: status },
            success: function(res) {
                if (res.status === 'success') {
                    Admin.toast('success', 'Succès', res.message || '');
                    Admin.closeModal('sponsor-app-modal');
                    loadSponsorApplications();
                    if (status === 'confirmed') renderSponsorsTable();
                } else {
                    Admin.toast('error', 'Erreur', res.message || 'Erreur lors de la mise à jour');
                }
            },
            error: function() {
                Admin.toast('error', 'Erreur', 'Erreur serveur lors de la mise à jour');
            }
        });
    };

    window.openViewSponsorApp = function(id) {
        $.ajax({
            url: 'assets/php/sponsors/get_sponsor_details.php',
            method: 'POST',
            data: { id: id },
            success: function(res) {
                if (res.status === 'success') {
                    const data = res.data;
                    $('#app-id').val(id);
                    $('#app-nom').val(data.nom);
                    $('#app-prenom').val(data.prenom);
                    $('#app-fonction').val(data.fonction);
                    $('#app-wilaya').val(data.wilaya_name || '-');
                    $('#app-email').val(data.email);
                    $('#app-phone').val(data.telephone);
                    $('#app-entreprise').val(data.entreprise_nom || data.denomination || '-');
                    $('#app-secteur').val(data.secteur_activite);
                    $('#app-pack').html(data.pack_name || data.pack || '-');
                    $('#app-status').val(data.status);
                    
                    let statusLabel = 'En attente';
                    if (data.status === 'confirmed') statusLabel = 'Confirmé';
                    if (data.status === 'rejected') statusLabel = 'Rejeté';
                    $('#status-display').val(statusLabel);
                    
                    if (data.status === 'confirmed') {
                        $('#btn-accept-sponsor').hide();
                        $('#btn-reject-sponsor').show();
                    } else if (data.status === 'rejected') {
                        $('#btn-accept-sponsor').show();
                        $('#btn-reject-sponsor').hide();
                    } else {
                        $('#btn-accept-sponsor').show();
                        $('#btn-reject-sponsor').show();
                    }

                    $('#app-logo').attr('src', expoLogoSrcSd(data.logo)).off('error').on('error', function() { this.onerror = null; this.src = EXPO_LOGO_FALLBACK_SD; }).show();
                    Admin.openModal('sponsor-app-modal');
                } else {
                    Admin.toast(res.message || 'Erreur lors de la récupération des détails', 'error');
                }
            }
        });
    };

    window.openAddSponsor = function() {
        document.getElementById('sponsor-modal-title').textContent = 'Ajouter Sponsor';
        $("#sponsor-id").val("");
        $("#sponsor-name").val("");
        $("#sponsor-website").val("");
        $("#sponsor-img-input").val("");
        $("#sponsor-img-preview").attr("src", "").hide();
        Admin.openModal('sponsor-modal');
    };

    window.saveSponsor = function() {
        const name = $("#sponsor-name").val().trim();
        const website = $("#sponsor-website").val().trim();
        const status = $("#sponsor-status").val() === "active" ? 1 : 0;
        const fileInput = $("#sponsor-img-input")[0].files[0];

        if (!name) { Admin.toast("Le nom du sponsor est obligatoire", "warning"); return; }
        const formData = new FormData();
        formData.append("name", name);
        formData.append("website", website);
        formData.append("status", status);
        if (fileInput) formData.append("logo", fileInput);

        $.ajax({
            url: "assets/php/sponsors/add_sponsor.php",
            type: "POST",
            data: formData,
            processData: false,
            contentType: false,
            dataType: "json",
            success: function(res) {
                if (res.status === "success") {
                    Admin.toast(res.message, 'success');
                    renderSponsorsTable();
                    Admin.closeModal('sponsor-modal');
                } else {
                    Admin.toast(res.message || "Erreur lors de l'ajout", 'error');
                }
            }
        });
    };

    window.openEditSponsor = function(id) {
        $.ajax({
            url: "assets/php/sponsors/get_sponsor_by_id.php",
            type: "POST",
            data: { id: id },
            dataType: "json",
            success: function(res) {
                if (res.status === "success") {
                    const s = res.data;
                    $("#sponsor-id-edit").val(s.id);
                    $("#sponsor-name-edit").val(s.name);
                    $("#sponsor-website-edit").val(s.website);
                    $("#sponsor-status-edit").val(s.is_active == 1 ? "active" : "inactive");
                    if (s.logo) {
                        $("#sponsor-img-preview-edit").attr("src", sponsorTableLogoSrc(s.logo, s.logo_src)).show();
                    } else {
                        $("#sponsor-img-preview-edit").hide();
                    }
                    Admin.openModal('sponsor-modal-edit');
                }
            }
        });
    };

    window.deleteSponsor = function(id) {
        Admin.confirmDelete(() => {
            $.post('assets/php/sponsors/delete_sponsor.php', { id: id }, function(res) {
                Admin.toast("Sponsor supprimé", "success");
                renderSponsorsTable();
            }, 'json');
        });
    };

    window.openAddSponsorDemandModal = function() {
        const f = document.getElementById('form-add-sponsor-demand');
        if (f) f.reset();
        $('#sd-img-preview').hide().attr('src', '');
        $.getJSON('../assets/php/get_wilayas.php').done(function(rows) {
            const $s = $('#sd-wilaya');
            $s.empty().append('<option value="">— Wilaya —</option>');
            (rows || []).forEach(w => { $s.append(`<option value="${w.wilaya_code}">${w.name}</option>`); });
        });
        $.getJSON('../assets/php/packs/get_packs.php', { lang: 'FR', type: 'sponsor' }).done(function(packs) {
            const $p = $('#sd-pack');
            $p.empty().append('<option value="">— Pack —</option>');
            if (Array.isArray(packs)) packs.forEach(pk => { $p.append($('<option></option>').val(pk.id).text(pk.name || '')); });
        });
        Admin.openModal('sponsor-demand-add-modal');
    };

    function loadSponsorApplications() {
        if ($.fn.DataTable.isDataTable('#sponsor-apps-table')) $('#sponsor-apps-table').DataTable().destroy();
        $.ajax({
            url: 'assets/php/sponsors/get_sponsor_demands.php',
            method: 'POST',
            dataType: 'json',
            success: function(res) {
                if ($.fn.DataTable.isDataTable('#sponsor-apps-table')) $('#sponsor-apps-table').DataTable().destroy();
                
                if (res.status === 'success') {
                    const data = res.data || [];
                    let html = "";
                    data.forEach(item => {
                        const statusBadge = item.status === 'confirmed' ? '<span class="badge-success">● Confirmé</span>' : (item.status === 'pending' ? '<span class="badge-warning">● En attente</span>' : '<span class="badge-danger">● Rejeté</span>');
                        const fullName = [item.nom, item.prenom].filter(Boolean).join(' ').trim() || '—';
                        html += `<tr>
                            <td><div class="table-logo-wrapper"><img src="${expoLogoSrcSd(item.logo)}" onerror="this.onerror=null;this.src='${EXPO_LOGO_FALLBACK_SD}'"></div></td>
                            <td class="cell-contact"><div class="cell-contact-name">${escapeHtmlAdmin(fullName)}</div></td>
                            <td class="text-light cell-wilaya">${escapeHtmlAdmin(item.wilaya_name || '—')}</td>
                            <td class="cell-company"><span class="badge-primary">${escapeHtmlAdmin(item.entreprise_nom || item.denomination || '—')}</span></td>
                            <td class="cell-sector"><span class="badge-accent">${escapeHtmlAdmin(item.secteur_activite || '—')}</span></td>
                            <td class="cell-pack"><span class="badge-gradient">${escapeHtmlAdmin(item.pack_name || item.pack || '—')}</span></td>
                            <td class="cell-status">${statusBadge}</td>
                            <td class="cell-actions">
                                <div class="flex-center gap-8">
                                    ${item.status === 'pending' ? `<button class="btn-icon-sm success" onclick="window.updateSponsorAppStatus(${item.id_expo}, 'confirmed')">✅</button>` : ''}
                                    <button class="btn-icon" onclick="window.openViewSponsorApp(${item.id_expo})">👁️</button>
                                    <button class="btn-icon delete" onclick="deleteSponsorApp(${item.id_expo})">🗑️</button>
                                </div>
                            </td>
                        </tr>`;
                    });
                    $('#sponsor-apps-table tbody').html(html);
                    $('#sponsor-apps-table').DataTable({ pageLength: 10, language: { url: '//cdn.datatables.net/plug-ins/1.13.4/i18n/fr-FR.json' } });
                }
            }
        });
    }

    function renderSponsorsTable() {
        if ($.fn.DataTable.isDataTable("#sponsors-table")) $("#sponsors-table").DataTable().destroy();
        $.ajax({
            url: 'assets/php/sponsors/get_sponsors.php',
            method: 'GET',
            dataType: 'json',
            success: function(data) {
                if (Array.isArray(data)) {
                    let html = "";
                    data.forEach(s => {
                        html += `<tr>
                            <td class="cell-logo"><div class="admin-logo-wrapper"><img src="${sponsorTableLogoSrc(s.logo, s.logo_src)}" onerror="this.onerror=null;this.src='${EXPO_LOGO_FALLBACK_SD}';"></div></td>
                            <td class="cell-name"><strong>${s.name}</strong></td>
                            <td class="cell-website">${s.website ? `<a href="${s.website}" target="_blank">${s.website}</a>` : '—'}</td>
                            <td class="cell-status">${s.is_active == 1 ? '<span class="badge-success">● Actif</span>' : '<span class="badge-warning">● Inactif</span>'}</td>
                            <td class="cell-actions">
                                <div class="flex-center gap-8">
                                    <button class="btn-icon" onclick="window.openEditSponsor(${s.id})">✏️</button>
                                    <button class="btn-icon delete" onclick="window.deleteSponsor(${s.id})">🗑️</button>
                                </div>
                            </td>
                        </tr>`;
                    });
                    $("#sponsors-table tbody").html(html);
                    $("#sponsors-table").DataTable({ pageLength: 10, language: { url: '//cdn.datatables.net/plug-ins/1.13.4/i18n/fr-FR.json' } });
                }
            }
        });
    }

    window.deleteSponsorApp = function(id) {
        Admin.confirmDelete(() => {
            $.post('assets/php/sponsors/delete_sponsor.php', { id: id }, function() {
                Admin.toast("Supprimé", "success");
                loadSponsorApplications();
            }, 'json');
        });
    };

    $(document).ready(function() {
        loadSponsorApplications();
        renderSponsorsTable();

        $('#btn-accept-sponsor').click(function() { window.updateSponsorAppStatus($('#app-id').val(), 'confirmed'); });
        $('#btn-reject-sponsor').click(function() { window.updateSponsorAppStatus($('#app-id').val(), 'rejected'); });

        $('#btn-save-edit-sponsor').on('click', function() {
            const formData = new FormData();
            formData.append("id", $("#sponsor-id-edit").val());
            formData.append("name", $("#sponsor-name-edit").val());
            formData.append("website", $("#sponsor-website-edit").val());
            formData.append("status", $("#sponsor-status-edit").val() === "active" ? 1 : 0);
            if ($("#sponsor-img-input-edit")[0].files[0]) formData.append("logo", $("#sponsor-img-input-edit")[0].files[0]);
            $.ajax({
                url: "assets/php/sponsors/update_sponsor.php",
                type: "POST",
                data: formData,
                processData: false,
                contentType: false,
                success: function(res) {
                    Admin.toast("Modifié", "success");
                    renderSponsorsTable();
                    Admin.closeModal('sponsor-modal-edit');
                }
            });
        });

        $('#btn-submit-sponsor-demand').on('click', function() {
            const fd = new FormData(document.getElementById('form-add-sponsor-demand'));
            fd.set('denomination', $('#sd-entreprise').val() || '');
            $.ajax({
                url: 'assets/php/sponsors/admin_add_sponsor.php',
                type: 'POST',
                data: fd,
                processData: false,
                contentType: false,
                success: function(res) {
                    Admin.toast("Ajouté", "success");
                    Admin.closeModal('sponsor-demand-add-modal');
                    loadSponsorApplications();
                }
            });
        });

        $('#sponsor-img-area').on('click', function() { $('#sponsor-img-input').click(); });
        $('#sponsor-img-input').on('change', function() {
            if (this.files[0]) {
                const r = new FileReader();
                r.onload = e => $('#sponsor-img-preview').attr('src', e.target.result).show();
                r.readAsDataURL(this.files[0]);
            }
        });
        $('#sponsor-img-area-edit').on('click', function() { $('#sponsor-img-input-edit').click(); });
        $('#sponsor-img-input-edit').on('change', function() {
            if (this.files[0]) {
                const r = new FileReader();
                r.onload = e => $('#sponsor-img-preview-edit').attr('src', e.target.result).show();
                r.readAsDataURL(this.files[0]);
            }
        });
        $('#sd-img-area').on('click', function() { $('#sd-logo').click(); });
        $('#sd-logo').on('change', function() {
            if (this.files[0]) {
                const r = new FileReader();
                r.onload = e => $('#sd-img-preview').attr('src', e.target.result).show();
                r.readAsDataURL(this.files[0]);
            }
        });
    });
})();
</script>
</body>
</html>
