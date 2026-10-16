<?php
    include 'includes/header.php';
?>



<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">

    <!-- =============================== TICKETS SECTION =============================== -->
    <div id="page-tickets" >
        <div class="section-header-bar">
            <div class="section-title-big">🎟️ Billets</div>
            <button class="btn-primary-grad" onclick="openAddTicket()">➕ Ajouter Billet</button>
        </div>
        <div class="row row-gap-20" id="tickets-container"></div>
    </div>


    <!-- Ticket Modal -->
<div class="modal-overlay" id="ticket-modal" style="display:none;">
    <div class="modal-box">
        <div class="modal-header-custom">
            <div class="modal-title-custom">🎟️ <span id="ticket-modal-title">Ajouter Billet</span></div>
            <div class="modal-close" onclick="Admin.closeModal('ticket-modal')">✕</div>
        </div>
        <div class="modal-body-custom">
            <input type="hidden" id="ticket-id">
            <div class="row g-3">
                <div class="col-md-6">
                    <label class="form-label-custom">Nom du billet *</label>
                    <input type="text" id="ticket-name" class="form-control-custom" placeholder="VIP">
                </div>
                <div class="col-md-6">
                    <label class="form-label-custom">Prix</label>
                    <input type="text" id="ticket-price" class="form-control-custom" placeholder="5 000 DA">
                </div>
                <div class="col-md-6">
                    <label class="form-label-custom">Capacité</label>
                    <input type="number" id="ticket-capacity" class="form-control-custom" value="100">
                </div>
                <div class="col-md-6">
                    <label class="form-label-custom">Statut</label>
                    <select id="ticket-status" class="form-control-custom">
                        <option value="available">Disponible</option>
                        <option value="sold_out">Épuisé</option>
                    </select>
                </div>
                <div class="col-12">
                    <label class="form-label-custom">Avantages inclus</label>
                    <textarea id="ticket-features" class="form-control-custom" rows="2" placeholder="Accès expo, conférences, déjeuner..."></textarea>
                </div>
                <div class="col-12">
                    <div class="flex-center gap-10">
                        <label class="toggle-switch">
                            <input type="checkbox" id="ticket-recommended">
                            <span class="toggle-slider"></span>
                        </label>
                        <span style="font-size:13px;color:var(--text-gray);">⭐ Marquer comme "Recommandé"</span>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-footer-custom">
            <button class="btn-glass" onclick="Admin.closeModal('ticket-modal')">Annuler</button>
            <button class="btn-primary-grad" onclick="saveTicket()">💾 Sauvegarder</button>
        </div>
    </div>
</div>


</main>

<?php
    include('includes/footer.php');
?>

<script>
    function openAddTicket() {
        $('#ticket-id').val('');
        $('#ticket-name').val('');
        $('#ticket-price').val('');
        $('#ticket-capacity').val(100);
        $('#ticket-status').val('available');
        $('#ticket-features').val('');
        $('#ticket-recommended').prop('checked', false);
        $('#ticket-modal-title').text('Ajouter Billet');
        Admin.openModal('ticket-modal');
    }

    function saveTicket() {
        const id = $('#ticket-id').val();
        const url = id ? 'assets/php/tickets/update_ticket.php' : 'assets/php/tickets/add_ticket.php';

        $.ajax({
            url: url,
            type: 'POST',
            data: {
                id: id,
                name: $('#ticket-name').val(),
                price: $('#ticket-price').val(),
                capacity: $('#ticket-capacity').val(),
                status: $('#ticket-status').val(),
                recommended: $('#ticket-recommended').is(':checked') ? 1 : 0,
                features: $('#ticket-features').val()
            },
            dataType: 'json',
            success: function(res) {
                if (res.status === 'success') {
                    Swal.fire({
                        icon: 'success',
                        title: id ? 'Billet mis à jour !' : 'Billet ajouté !',
                        timer: 1500,
                        showConfirmButton: false
                    });
                    Admin.closeModal('ticket-modal');
                    renderTickets();
                } else {
                    Swal.fire('Erreur', res.message, 'error');
                }
            },
            error: function() {
                Swal.fire('Erreur serveur', '', 'error');
            }
        });
    }

    function renderTickets() {
        $.ajax({
            url: 'assets/php/tickets/get_tickets.php',
            type: 'GET',
            dataType: 'json',
            success: function(data) {
                const container = $('#tickets-container');
                container.empty();

                if (Array.isArray(data)) {
                    if (data.length === 0) {
                        container.html('<div class="col-12 text-center py-5"><p style="color:var(--text-muted);">Aucun billet trouvé. Cliquez sur Ajouter Billet.</p></div>');
                        return;
                    }

                    data.forEach(t => {
                    const pct = Math.round((t.sold / t.capacity) * 100) || 0;
                    const recommendedBadge = t.recommended == 1 ? '<div class="badge-gradient" style="position:absolute;top:15px;right:15px;">⭐ Recommandé</div>' : '';

                    container.append(`
                        <div class="col-sm-6 col-lg-4 col-xl-3">
                            <div class="glass-card" style="position:relative;">
                                ${recommendedBadge}
                                <div class="card-body-custom">
                                    <div style="font-size:12px;color:var(--text-muted);margin-bottom:5px;font-weight:600;">BILLET</div>
                                    <h3 style="font-size:20px;font-weight:800;margin-bottom:10px;">${t.name}</h3>
                                    <div style="font-size:24px;font-weight:900;color:var(--color-primary);margin-bottom:15px;">${t.price || 'Gratuit'}</div>
                                    
                                    <div class="mb-3">
                                        <div class="flex-between mb-1" style="font-size:11px;">
                                            <span style="color:var(--text-dim);">${t.sold} vendus</span>
                                            <span style="color:var(--text-muted); font-weight:700;">${pct}%</span>
                                        </div>
                                        <div class="progress-custom" style="height:6px; background:var(--bg-glass); border-radius:10px;">
                                            <div style="width:${pct}%; height:100%; background:var(--gradient-primary); border-radius:10px;"></div>
                                        </div>
                                    </div>

                                    <div style="font-size:12px;color:var(--text-gray);margin-bottom:20px;">
                                        ${t.features ? t.features.split('\n').map(f => `<div>• ${f}</div>`).join('') : 'Aucune caractéristique spécifiée.'}
                                    </div>

                                    <div class="flex-center gap-10">
                                        <button class="btn-glass flex-1" onclick="editTicket(${t.id})">✏️ Modifier</button>
                                        <button class="btn-glass" style="color:var(--color-danger);" onclick="deleteTicket(${t.id})">🗑️</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    `);
                });
                } else if (data.status === 'error') {
                    container.html('<div class="col-12 text-center py-5"><p class="text-danger">' + data.message + '</p></div>');
                }
            });
    }

    function editTicket(id) {
        $.ajax({
            url: 'assets/php/tickets/get_ticket_by_id.php',
            type: 'POST',
            data: { id: id },
            dataType: 'json',
            success: function(res) {
                if (res.status === 'success') {
                    const t = res.data;
                    $('#ticket-id').val(t.id);
                    $('#ticket-name').val(t.name);
                    $('#ticket-price').val(t.price);
                    $('#ticket-capacity').val(t.capacity);
                    $('#ticket-status').val(t.status);
                    $('#ticket-features').val(t.features);
                    $('#ticket-recommended').prop('checked', t.recommended == 1);
                    $('#ticket-modal-title').text('Modifier Billet');
                    Admin.openModal('ticket-modal');
                }
            }
        });
    }

    function deleteTicket(id) {
        Swal.fire({
            title: 'Supprimer ce billet ?',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Oui, supprimer',
            cancelButtonText: 'Annuler'
        }).then((result) => {
            if (result.isConfirmed) {
                $.post('assets/php/tickets/delete_ticket.php', { id: id }, function(res) {
                    if (res.status === 'success') {
                        Swal.fire({ icon: 'success', title: 'Supprimé !', timer: 1000, showConfirmButton: false });
                        renderTickets();
                    }
                }, 'json');
            }
        });
    }

    $(document).ready(function() {
        renderTickets();
    });
</script>
</body>
</html>
