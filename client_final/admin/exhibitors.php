<?php
include 'includes/header.php';
?>

<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">


    <!-- =============================== EXHIBITORS SECTION =============================== -->
    <div id="page-exhibitors">
        <div class="section-header-bar">
            <div class="section-title-big">🏢 Exposants</div>
            <button type="button" class="btn-primary-grad" onclick="openAddExhibitorModal()">➕ Ajouter un exposant</button>
        </div>
        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="exhibitors-table" class="custom-table admin-table-data" style="width:100%">
                        <thead>
                            <tr>
                                <th>Exposant</th>
                                <th>Responsable</th>
                                <th>Wilaya</th>
                                <th>Entreprise</th>
                                <th>Secteur</th>
                                <th>Pack</th>
                                <th>Statut</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <div style="margin-top: 40px;"></div>

    <!-- =============================== DIRECT PARTNERS SECTION =============================== -->
    <div id="page-partners">
        <div class="section-header-bar">
            <div class="section-title-big">🤝 Partenaires (Logo Exposants)</div>
            <button class="btn-primary-grad" onclick="openAddPartner()">➕ Ajouter Partenaire</button>
        </div>
        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="partners-table" class="custom-table admin-table-data" style="width:100%">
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

    <!-- Add Partner Modal -->
    <div class="modal-overlay" id="partner-modal" style="display: none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">🤝 <span id="partner-modal-title">Ajouter Partenaire</span></div>
                <div class="modal-close" onclick="Admin.closeModal('partner-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <input type="hidden" id="partner-id">
                <div class="row g-3">
                    <div class="col-md-6">
                        <label class="form-label-custom">Nom du partenaire *</label>
                        <input type="text" id="partner-name" class="form-control-custom" placeholder="Entreprise">
                    </div>
                    <div class="col-12">
                        <label class="form-label-custom">Site web</label>
                        <input type="url" id="partner-website" class="form-control-custom" placeholder="https://...">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Statut</label>
                        <select id="partner-status" class="form-control-custom">
                            <option value="active">Actif</option>
                            <option value="inactive">Inactif</option>
                        </select>
                    </div>
                    <div class="col-12">
                        <div class="upload-area" id="partner-img-area">
                            <img id="partner-img-preview" class="upload-preview" alt="">
                            <div class="upload-icon">🖼️</div>
                            <div class="upload-text">Cliquez ou glissez une image<br><span style="font-size:11px;color:var(--text-muted);">PNG, JPG, WebP (max 5MB)</span></div>
                            <br />
                            <input type="file" id="partner-img-input" accept="image/*" style="display:none">
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('partner-modal')">Annuler</button>
                <button class="btn-primary-grad" onclick="savePartner()">💾 Sauvegarder</button>
            </div>
        </div>
    </div>

    <!-- Exhibitor Modal -->
    <div class="modal-overlay" id="exhibitor-modal" style="display:none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">🏢 <span id="exhibitor-modal-title">Détails de l'Exposant</span></div>
                <div class="modal-close" onclick="Admin.closeModal('exhibitor-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <div class="row g-3">
                    <div class="col-md-6">
                        <input type="hidden" id="id" />
                        <label class="form-label-custom">Nom </label>
                        <input type="text" id="nom" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Prénom </label>
                        <input type="text" id="prenom" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label">Fonction </label>
                        <input type="text" class="form-control-custom" required id="fonction" readonly />
                    </div>
                    <div class="col-md-6">
                        <label class="form-label">Wilaya </label>
                        <input type="text" class="form-control-custom" required id="exhibitor-wilaya" readonly />
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Email</label>
                        <input type="text" id="email" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Numéro de Téléphone</label>
                        <input type="text" id="phone" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Téléphone 2</label>
                        <input type="text" id="telephone_2" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Fixe</label>
                        <input type="text" id="fix" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Fax</label>
                        <input type="text" id="fax" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Nom de l'entreprise</label>
                        <input type="text" id="nom_entreprise" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Secteur d'activité</label>
                        <input type="text" id="secteur_activite" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Taille de l'entreprise</label>
                        <input type="text" id="taille_entreprise" class="form-control-custom" readonly>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Choix du Pack</label>
                        <h3><span class="badge-gradient" style="font-size:14px" id="choix_pack">-</span></h3>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Statut Actuel</label>
                        <input type="text" id="status-display" class="form-control-custom" readonly>
                        <input type="hidden" id="status">
                    </div>
                    <div class="col-md-6 float-end">
                        <img src="" id="logo" alt="Logo" style="max-width: 100%; max-height: 120px; object-fit: contain;" />
                    </div>
                </div>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('exhibitor-modal')">Annuler</button>
                <button class="btn-primary-grad" style="background: linear-gradient(135deg, #e74c3c, #c0392b); border-color: transparent;" id="btn-reject-exhibitor">✖ Rejeter</button>
                <button class="btn-primary-grad" style="background: linear-gradient(135deg, #28a745, #218838); border-color: transparent;" id="btn-accept-exhibitor">✔ Accepter</button>
            </div>
        </div>
    </div>

    <!-- Add exposant modal -->
    <div class="modal-overlay" id="exhibitor-add-modal" style="display:none;">
        <div class="modal-box" style="max-width:720px;">
            <div class="modal-header-custom">
                <div class="modal-title-custom">🏢 Ajouter un exposant</div>
                <div class="modal-close" onclick="Admin.closeModal('exhibitor-add-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <form id="form-add-exhibitor" enctype="multipart/form-data">
                    <div class="row g-3">
                        <div class="col-md-6">
                            <label class="form-label-custom">Nom *</label>
                            <input type="text" name="nom" id="add-nom" class="form-control-custom" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Prénom *</label>
                            <input type="text" name="prenom" id="add-prenom" class="form-control-custom" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Email *</label>
                            <input type="email" name="email" id="add-email" class="form-control-custom" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Téléphone *</label>
                            <input type="text" name="telephone" id="add-phone" class="form-control-custom" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Téléphone 2</label>
                            <input type="text" name="telephone_2" id="add-phone2" class="form-control-custom">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Fixe</label>
                            <input type="text" name="fix" id="add-fix" class="form-control-custom">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Fax</label>
                            <input type="text" name="fax" id="add-fax" class="form-control-custom">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Fonction *</label>
                            <input type="text" name="fonction" id="add-fonction" class="form-control-custom" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Wilaya *</label>
                            <select name="wilaya" id="add-wilaya" class="form-control-custom" required></select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Entreprise *</label>
                            <input type="text" name="entreprise_nom" id="add-entreprise" class="form-control-custom" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Secteur d’activité *</label>
                            <input type="text" name="secteur_activite" id="add-secteur" class="form-control-custom" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Taille entreprise</label>
                            <input type="text" name="taille_entreprise" id="add-taille" class="form-control-custom" placeholder="ex. 11 – 50 employés">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Pack *</label>
                            <select name="pack" id="add-pack" class="form-control-custom" required></select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Statut</label>
                            <select name="status" id="add-status" class="form-control-custom">
                                <option value="confirmed">Confirmé</option>
                                <option value="pending">En attente</option>
                                <option value="rejected">Rejeté</option>
                            </select>
                        </div>
                        <div class="col-12">
                            <label class="form-label-custom">Adresse / siège</label>
                            <input type="text" name="adress_exposant" id="add-adresse" class="form-control-custom" placeholder="Optionnel">
                        </div>
                        <div class="col-12">
                            <span class="form-label-custom d-block mb-2">Logo entreprise (Optionnel)</span>
                            <label for="add-expo-logo" class="upload-area mb-0" id="add-expo-img-area">
                                <img id="add-expo-img-preview" class="upload-preview" alt="">
                                <div class="upload-icon">🖼️</div>
                                <div class="upload-text">Cliquez ou glissez une image<br><span style="font-size:11px;color:var(--text-muted);">PNG, JPG, WebP (max 3 Mo)</span></div>
                                <input type="file" name="logo" id="add-expo-logo" class="visually-hidden" accept="image/jpeg,image/png,image/webp" tabindex="-1">
                            </label>
                        </div>
                        <input type="hidden" name="type" value="exposant">
                        <input type="hidden" name="denomination" id="add-denomination" value="">
                        <input type="hidden" name="message" value="">
                    </div>
                </form>
            </div>
            <div class="modal-footer-custom">
                <button type="button" class="btn-glass" onclick="Admin.closeModal('exhibitor-add-modal')">Annuler</button>
                <button type="button" class="btn-primary-grad" id="btn-submit-add-exhibitor">💾 Enregistrer</button>
            </div>
        </div>
    </div>

</main>

<?php
include('includes/footer.php');
?>

<script>
(function() {
    
    /** Resolves to /assets/php or /subfolder/assets/php — avoids broken ../ URLs from admin. */
    const ASSETS_PHP_BASE = new URL('../assets/php', window.location.href).pathname.replace(/\/$/, '');
    const EXPO_LOGO_BASE = new URL('../assets/php/exposants/uploads/logos/', window.location.href).pathname.replace(/\/$/, '') + '/';
    const EXPO_LOGO_FALLBACK = new URL('../assets/images/exposants/esmb.png', window.location.href).pathname;

    function expoLogoSrc(logo) {
        if (logo && String(logo).trim()) {
            return EXPO_LOGO_BASE + String(logo).trim().split('/').pop();
        }
        return EXPO_LOGO_FALLBACK;
    }

    function escapeHtml(s) {
        if (s == null || s === '') return '';
        return String(s)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    window.updateExhibitorStatus = function(id, status) {
        const confirmMsg = status === 'confirmed' ? 'Confirmer cet exposant ?' : 'Rejeter cet exposant ?';
        if (!confirm(confirmMsg)) return;

        $.ajax({
            url: 'assets/php/exposants/change_status.php',
            method: 'POST',
            data: { id: id, status: status },
            success: function(res) {
                if (res.status === 'success') {
                    Admin.toast('success', 'Succès', res.message || '');
                    Admin.closeModal('exhibitor-modal');
                    getExposants();
                    renderPartnersTable();
                } else {
                    Admin.toast('error', 'Erreur', res.message || 'Erreur lors de la mise à jour');
                }
            },
            error: function() {
                Admin.toast('error', 'Erreur', 'Erreur serveur lors de la mise à jour du statut');
            }
        });
    };

    $(document).ready(function() {
        getExposants();
        renderPartnersTable();

        $('#partner-img-area').on('click', function() { $('#partner-img-input').click(); });
        $('#partner-img-input').on('change', function() {
            const file = this.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = e => $('#partner-img-preview').attr('src', e.target.result).show();
                reader.readAsDataURL(file);
            }
        });

        $('#add-expo-logo').on('change', function() {
            const f = this.files[0];
            if (f) {
                const r = new FileReader();
                r.onload = e => $('#add-expo-img-preview').attr('src', e.target.result).show();
                r.readAsDataURL(f);
            }
        });
        ['dragover','dragleave','drop'].forEach(ev => {
            document.getElementById('add-expo-img-area')?.addEventListener(ev, function(e) {
                e.preventDefault();
                e.stopPropagation();
                if (ev === 'dragover') $(this).addClass('dragover');
                else if (ev === 'dragleave') $(this).removeClass('dragover');
                else if (ev === 'drop' && e.dataTransfer.files[0]) {
                    $(this).removeClass('dragover');
                    const input = document.getElementById('add-expo-logo');
                    const dt = new DataTransfer();
                    dt.items.add(e.dataTransfer.files[0]);
                    input.files = dt.files;
                    $(input).trigger('change');
                }
            });
        });

        $('#btn-submit-add-exhibitor').on('click', function() {
            const fd = new FormData(document.getElementById('form-add-exhibitor'));
            fd.set('denomination', $('#add-entreprise').val() || '');
            $.ajax({
                url: 'assets/php/exposants/admin_add_exposant.php',
                type: 'POST',
                data: fd,
                processData: false,
                contentType: false,
                dataType: 'json',
                success: function(res) {
                    if (res.status === 'success') {
                        Admin.toast(res.message, 'success');
                        Admin.closeModal('exhibitor-add-modal');
                        $('#form-add-exhibitor')[0].reset();
                        $('#add-expo-img-preview').hide().attr('src', '');
                        getExposants();
                    } else {
                        Admin.toast(res.message || 'Erreur', 'error');
                    }
                },
                error: function(xhr) {
                    let msg = 'Erreur serveur';
                    try { const j = JSON.parse(xhr.responseText); if (j.message) msg = j.message; } catch (e) {}
                    Admin.toast(msg, 'error');
                }
            });
        });

        $('#btn-accept-exhibitor').click(function() {
            window.updateExhibitorStatus($('#id').val(), 'confirmed');
        });

        $('#btn-reject-exhibitor').click(function() {
            window.updateExhibitorStatus($('#id').val(), 'rejected');
        });

        // Delete handler
        $(document).on('click', '#delete_exposant', function() {
            const id = $(this).data('id');
            Admin.confirmDelete(() => {
                $.ajax({
                    url: 'assets/php/exposants/delete_exposant.php',
                    method: 'POST',
                    data: { id: id },
                    success: function(res) {
                        if (res.status === 'success') {
                            Admin.toast(res.message, 'success');
                            getExposants();
                        } else {
                            Admin.toast(res.message || 'Erreur lors de la suppression', 'error');
                        }
                    },
                    error: function() {
                        Admin.toast('Erreur serveur lors de la suppression', 'error');
                    }
                });
            });
        });
    });

    function getExposants() {
        if ($.fn.DataTable.isDataTable('#exhibitors-table')) $('#exhibitors-table').DataTable().destroy();
        
        $.ajax({
            url: 'assets/php/exposants/get_exposants.php',
            method: 'GET',
            data: { type: 'exposant' },
            dataType: 'json',
            success: function(res) {
                if ($.fn.DataTable.isDataTable("#exhibitors-table")) {
                    $("#exhibitors-table").DataTable().clear().destroy();
                }

                // Handle both wrapped {status, data} and raw array [] for maximum compatibility
                console.log('Exhibitors data:', res);
                const data = Array.isArray(res) ? res : (res && res.data ? res.data : []);
                
                if (Array.isArray(data)) {
                    let html = '';
                    data.forEach(item => {
                        const statusClass = item.status === 'confirmed' ? 'success' : (item.status === 'pending' ? 'warning' : 'danger');
                        const statusLabel = item.status === 'confirmed' ? '● Confirmé' : (item.status === 'pending' ? '● En attente' : '● Rejeté');
                        const logoSrc = expoLogoSrc(item.logo);
                        const fullName = [item.nom, item.prenom].filter(Boolean).join(' ').trim() || '—';
                        const email = item.email ? String(item.email).trim() : '';
                        const phone = item.telephone ? String(item.telephone).trim() : '';
                        const mailHref = email ? 'mailto:' + encodeURIComponent(email) : '';
                        const contactBlock = `
                            <td class="cell-contact">
                                <div class="cell-contact-name">${escapeHtml(fullName)}</div>
                                ${email ? `<div class="cell-contact-meta"><a href="${mailHref}">${escapeHtml(email)}</a></div>` : ''}
                                ${phone ? `<div class="cell-contact-meta">${escapeHtml(phone)}</div>` : ''}
                            </td>`;
                        html += `<tr>
                            <td>
                                <div class="table-logo-wrapper">
                                    <img src="${logoSrc}" alt="Logo" onerror="this.onerror=null;this.src='${EXPO_LOGO_FALLBACK}'">
                                </div>
                            </td>
                            ${contactBlock}
                            <td class="text-light cell-wilaya">${escapeHtml(item.wilaya_name || '—')}</td>
                            <td class="cell-company"><span class="badge-primary">${escapeHtml(item.entreprise_nom || '—')}</span></td>
                            <td class="cell-sector"><span class="badge-accent">${escapeHtml(item.secteur_activite || '—')}</span></td>
                            <td class="cell-pack"><span class="badge-gradient">${escapeHtml(item.pack_name || item.pack || '—')}</span></td>
                            <td class="cell-status"><span class="badge-${statusClass}">${statusLabel}</span></td>
                            <td class="cell-actions">
                                <div class="flex-center gap-8">
                                    ${item.status === 'pending' ? `
                                        <button class="btn-icon-sm success" onclick="window.updateExhibitorStatus(${item.id_expo}, 'confirmed')" title="Accepter">✅</button>
                                        <button class="btn-icon-sm danger" onclick="window.updateExhibitorStatus(${item.id_expo}, 'rejected')" title="Rejeter">❌</button>
                                    ` : ''}
                                    <button class="btn-icon" onclick="window.openExhibitorDetails(${item.id_expo})" title="Voir détails">👁️</button>
                                    <button class="btn-icon delete" id="delete_exposant" data-id="${item.id_expo}" title="Supprimer">🗑️</button>
                                </div>
                            </td>
                        </tr>`;
                    });

                    $('#exhibitors-table tbody').html(html);
                    $('#exhibitors-table').DataTable({
                        pageLength: 10,
                        lengthMenu: [5, 10, 25, 50],
                        autoWidth: false,
                        order: [],
                        columnDefs: [
                            { orderable: false, targets: [0, 7] },
                            { className: 'admin-table-nowrap', targets: [0, 6, 7] }
                        ],
                        language: {
                            url: '//cdn.datatables.net/plug-ins/1.13.4/i18n/fr-FR.json'
                        }
                    });
                } else if (res.status === 'error') {
                    Admin.toast('error', 'Erreur', res.message);
                } else {
                    Admin.toast('Erreur lors du chargement des exposants', 'error');
                }
            },
            error: function(xhr) {
                console.error('AJAX Error (getExposants):', xhr);
                console.error('AJAX Error Response:', xhr.responseText);
                Admin.toast('error', 'Erreur', 'Erreur lors du chargement des données');
            }
        });
    }

    function loadWilayasForAdd() {
        const $s = $('#add-wilaya');
        $s.empty().append('<option value="">Chargement…</option>').prop('disabled', true);
        $.getJSON(ASSETS_PHP_BASE + '/get_wilayas.php')
            .done(function(rows) {
                $s.empty().append('<option value="">— Wilaya —</option>').prop('disabled', false);
                if (rows && rows.status === 'error') {
                    Admin.toast('error', 'Erreur', rows.message || 'Base wilayas indisponible');
                    return;
                }
                if (!Array.isArray(rows)) {
                    Admin.toast('error', 'Erreur', 'Liste des wilayas invalide');
                    return;
                }
                rows.forEach(function(w) {
                    const code = (w && w.wilaya_code != null) ? String(w.wilaya_code) : '';
                    const name = (w && w.name) ? String(w.name) : code;
                    if (code) {
                        $s.append($('<option></option>').val(code).text(name));
                    }
                });
            })
            .fail(function(xhr) {
                $s.empty().append('<option value="">— Wilaya —</option>').prop('disabled', false);
                const msg = xhr.status === 404
                    ? 'Fichier wilayas introuvable (vérifiez le chemin /assets/php/get_wilayas.php)'
                    : 'Impossible de charger les wilayas';
                Admin.toast('error', 'Erreur', msg);
            });
    }
    function loadPacksForAdd() {
        const $p = $('#add-pack');
        $p.empty().append('<option value="">Chargement…</option>').prop('disabled', true);
        $.getJSON(ASSETS_PHP_BASE + '/packs/get_packs.php', { lang: 'FR', type: 'exposant' })
            .done(function(packs) {
                $p.empty().append('<option value="">— Pack —</option>').prop('disabled', false);
                if (packs && packs.status === 'error') {
                    Admin.toast('error', 'Erreur', packs.message || 'Erreur chargement des packs');
                    return;
                }
                if (Array.isArray(packs)) {
                    packs.forEach(function(pk) {
                        $p.append($('<option></option>').val(pk.id).text(pk.name || ''));
                    });
                }
            })
            .fail(function() {
                $p.empty().append('<option value="">— Pack —</option>').prop('disabled', false);
                Admin.toast('error', 'Erreur', 'Impossible de charger les packs');
            });
    }
    window.openAddExhibitorModal = function() {
        const f = document.getElementById('form-add-exhibitor');
        if (f) f.reset();
        $('#add-expo-img-preview').hide().attr('src', '');
        loadWilayasForAdd();
        loadPacksForAdd();
        Admin.openModal('exhibitor-add-modal');
    };

    window.openExhibitorDetails = function(id) {
        document.getElementById('exhibitor-modal-title').textContent = 'Détails de l\'Exposant';
        
        $.ajax({
            url: 'assets/php/exposants/get_exposant_details.php',
            method: 'POST',
            data: { id: id },
            success: function(res) {
                if (res.status === 'success') {
                    const data = res.data;
                    $('#id').val(id);
                    $('#nom').val(data.nom);
                    $('#prenom').val(data.prenom);
                    $('#fonction').val(data.fonction);
                    $('#exhibitor-wilaya').val(data.wilaya_name || '-');
                    $('#email').val(data.email);
                    $('#phone').val(data.telephone);
                    $('#telephone_2').val(data.telephone_2 || '-');
                    $('#fix').val(data.fix || '-');
                    $('#fax').val(data.fax || '-');
                    $('#nom_entreprise').val(data.entreprise_nom);
                    $('#secteur_activite').val(data.secteur_activite);
                    $('#taille_entreprise').val(data.taille_entreprise || '-');
                    $('#choix_pack').html(data.pack_name || data.pack || '-');
                    $('#status').val(data.status);
                    
                    let statusLabel = 'En attente';
                    if (data.status === 'confirmed') statusLabel = 'Confirmé';
                    if (data.status === 'rejected') statusLabel = 'Rejeté';
                    $('#status-display').val(statusLabel);
                    
                    if (data.status === 'confirmed') {
                        $('#btn-accept-exhibitor').hide();
                        $('#btn-reject-exhibitor').show();
                    } else if (data.status === 'rejected') {
                        $('#btn-accept-exhibitor').show();
                        $('#btn-reject-exhibitor').hide();
                    } else {
                        $('#btn-accept-exhibitor').show();
                        $('#btn-reject-exhibitor').show();
                    }
                    
                    $('#logo').attr('src', expoLogoSrc(data.logo)).off('error').on('error', function() { this.onerror = null; this.src = EXPO_LOGO_FALLBACK; }).show();
                    
                    Admin.openModal('exhibitor-modal');
                } else {
                    Admin.toast(res.message || 'Erreur lors de la récupération des détails', 'error');
                }
            },
            error: function() {
                Admin.toast('Erreur serveur lors de la récupération des données', 'error');
            }
        });
    };

    function renderPartnersTable() {
        if ($.fn.DataTable.isDataTable('#partners-table')) $('#partners-table').DataTable().destroy();
        $.ajax({
            url: 'assets/php/partners/get_partners.php',
            method: 'GET',
            dataType: 'json',
            success: function(data) {
                let html = "";
                if (Array.isArray(data)) {
                    data.forEach(s => {
                        const logo = s.logo ? (s.logo.startsWith('http') ? s.logo : '../assets/images/' + s.logo) : EXPO_LOGO_FALLBACK;
                        const statusBadge = s.is_active == 1 ? '<span class="badge-success">● Actif</span>' : '<span class="badge-warning">● Inactif</span>';
                        html += `<tr>
                            <td><div class="table-logo-wrapper"><img src="${logo}" alt="${s.name}" onerror="this.onerror=null;this.src='${EXPO_LOGO_FALLBACK}'"></div></td>
                            <td><strong>${s.name}</strong></td>
                            <td>${s.website ? `<a href="${s.website}" target="_blank">${s.website}</a>` : '—'}</td>
                            <td>${statusBadge}</td>
                            <td class="cell-actions">
                                <button class="btn-icon delete" onclick="deletePartner(${s.id})" title="Supprimer">🗑️</button>
                            </td>
                        </tr>`;
                    });
                }
                $('#partners-table tbody').html(html);
                $('#partners-table').DataTable({ pageLength: 5, language: { url: '//cdn.datatables.net/plug-ins/1.13.4/i18n/fr-FR.json' } });
            }
        });
    }

    window.openAddPartner = function() {
        $('#partner-id').val('');
        $('#partner-name').val('');
        $('#partner-website').val('');
        $('#partner-img-preview').hide();
        Admin.openModal('partner-modal');
    };

    window.savePartner = function() {
        const fd = new FormData();
        fd.append('name', $('#partner-name').val());
        fd.append('website', $('#partner-website').val());
        fd.append('status', $('#partner-status').val() === 'active' ? 1 : 0);
        if ($('#partner-img-input')[0].files[0]) fd.append('logo', $('#partner-img-input')[0].files[0]);

        $.ajax({
            url: 'assets/php/partners/add_partner.php',
            type: 'POST',
            data: fd,
            processData: false,
            contentType: false,
            success: function(res) {
                Admin.toast('Succès', 'success');
                Admin.closeModal('partner-modal');
                renderPartnersTable();
            }
        });
    };

    window.deletePartner = function(id) {
        Admin.confirmDelete(() => {
            $.post('assets/php/partners/delete_partner.php', { id: id }, function() {
                Admin.toast('Supprimé', 'success');
                renderPartnersTable();
            });
        });
    };
})();
</script>
</body>
</html>
