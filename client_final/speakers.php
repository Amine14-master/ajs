<?php
include 'includes/header.php';
?>

<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">

    <!-- =============================== SPEAKERS SECTION =============================== -->
    <div id="page-speakers">
        <div class="section-header-bar">
            <div class="section-title-big">🎤 Intervenants</div>
            <div class="flex-center gap-10">
                <button class="btn-primary-grad" onclick="window.openAddSpeaker()">➕ Ajouter Intervenant</button>
            </div>
        </div>
        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="speakers-table" class="custom-table" style="width:100%">
                        <thead>
                            <tr>
                                <th>Nom</th>
                                <th>Entreprise</th>
                                <th>Titre</th>
                                <th>Sujet</th>
                                <th>Téléphone</th>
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


    <!-- Speaker Modal -->
    <div class="modal-overlay" id="speaker-modal" style="display:none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">🎤 <span id="speaker-modal-title">Ajouter Intervenant</span></div>
                <div class="modal-close" onclick="Admin.closeModal('speaker-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <input type="hidden" id="speaker-id">
                <div class="row g-3">
                    <div class="col-md-6">
                        <label class="form-label-custom">Nom complet *</label>
                        <input type="text" id="speaker-name" class="form-control-custom" placeholder="Dr. Amina Bensalem">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Entreprise *</label>
                        <input type="text" id="speaker-company" class="form-control-custom" placeholder="Sonatrach">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Titre / Poste</label>
                        <input type="text" id="speaker-title" class="form-control-custom" placeholder="DG Innovation">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Téléphone</label>
                        <input type="tel" id="speaker-phone" class="form-control-custom" placeholder="0555 12 34 56">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Statut</label>
                        <select id="speaker-status" class="form-control-custom">
                            <option value="active">Actif</option>
                            <option value="inactive">Inactif</option>
                        </select>
                    </div>
                    <div class="col-12">
                        <label class="form-label-custom">Sujet de la conférence</label>
                        <input type="text" id="speaker-topic" class="form-control-custom" placeholder="L'avenir du travail en Algérie">
                    </div>
                    <div class="col-12">
                        <label class="form-label-custom">Photo</label>
                        <div class="upload-area" id="speaker-img-area" style="padding:18px;">
                            <img id="speaker-img-preview" class="upload-preview" alt="">
                            <div class="upload-icon" style="font-size:24px;margin-bottom:6px;">📷</div>
                            <div class="upload-text" style="font-size:12px;">Cliquez ou glissez une photo</div>
                            <input type="file" id="speaker-img-input" accept="image/*" style="display:none">
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('speaker-modal')">Annuler</button>
                <button class="btn-primary-grad" onclick="window.saveSpeaker()">💾 Sauvegarder</button>
            </div>
        </div>
    </div>

</main>

<?php
include('includes/footer.php');
?>

<script>
(function() {

    window.openAddSpeaker = function() {
        $('#speaker-modal-title').text('Ajouter Intervenant');
        $('#speaker-id').val('');
        $('#speaker-name, #speaker-company, #speaker-title, #speaker-topic, #speaker-phone').val('');
        $('#speaker-img-input').val('');
        $('#speaker-img-preview').attr('src', '').hide();
        Admin.openModal('speaker-modal');
    };

    window.saveSpeaker = function() {
        const id = $("#speaker-id").val();
        const name = $("#speaker-name").val().trim();
        if (!name) { Admin.toast('Attention', 'warning'); return; }

        const formData = new FormData();
        if (id) formData.append("id", id);
        formData.append("name", name);
        formData.append("company", $("#speaker-company").val().trim());
        formData.append("title", $("#speaker-title").val().trim());
        formData.append("topic", $("#speaker-topic").val().trim());
        formData.append("phone", $("#speaker-phone").val().trim());
        formData.append("status", $("#speaker-status").val());
        const file = $("#speaker-img-input")[0].files[0];
        if (file) formData.append("image", file);

        const url = id ? "assets/php/speakers/update_speaker.php" : "assets/php/speakers/add_speaker.php";
        $.ajax({
            url: url, type: "POST", data: formData, processData: false, contentType: false,
            success: function(res) {
                try {
                    const r = (typeof res === 'string') ? JSON.parse(res) : res;
                    if (r.status === 'success') { Admin.toast(r.message); Admin.closeModal('speaker-modal'); window.renderSpeakersTable(); }
                } catch(e) { window.renderSpeakersTable(); Admin.closeModal('speaker-modal'); }
            }
        });
    };

    window.renderSpeakersTable = function() {
        if ($.fn.DataTable.isDataTable("#speakers-table")) $("#speakers-table").DataTable().destroy();
        $.getJSON('assets/php/speakers/get_speakers.php', function(data) {
            const tbody = $("#speakers-table tbody").empty();
            if (Array.isArray(data)) {
                data.forEach(s => {
                    const img = s.image ? `<img src="../assets/uploads/speakers/${s.image}" width="36" height="36" style="border-radius:50%;object-fit:cover;" />` : `👤`;
                    tbody.append(`<tr><td><div class="flex-center gap-10" style="justify-content:flex-start;">${img}<span style="font-weight:600;color:var(--text-light);">${s.name}</span></div></td><td>${s.company || '—'}</td><td>${s.title || '—'}</td><td>${s.topic || '—'}</td><td>${s.status === 'active' ? '● Actif' : '● Inactif'}</td><td><div class="flex-center gap-8"><button class="btn-icon" onclick="window.editSpeaker(${s.id})">✏️</button><button class="btn-icon delete" onclick="window.deleteSpeaker(${s.id})">🗑️</button></div></td></tr>`);
                });
            }
            $("#speakers-table").DataTable({ pageLength: 5, language: { url: '//cdn.datatables.net/plug-ins/1.13.4/i18n/fr-FR.json' } });
        });
    };

    window.editSpeaker = function(id) {
        $.post("assets/php/speakers/get_speaker_by_id.php", { id: id }, function(res) {
            const r = (typeof res === 'string') ? JSON.parse(res) : res;
            if (r.status === 'success' && r.data) {
                const s = r.data;
                $("#speaker-id").val(s.id); $("#speaker-name").val(s.name); $("#speaker-company").val(s.company);
                $("#speaker-title").val(s.title); $("#speaker-topic").val(s.topic); $("#speaker-phone").val(s.phone || ''); $("#speaker-status").val(s.status);
                if (s.image) $("#speaker-img-preview").attr("src", "../assets/uploads/speakers/" + s.image).show(); else $("#speaker-img-preview").hide();
                $("#speaker-modal-title").text("Modifier Intervenant");
                Admin.openModal('speaker-modal');
            }
        });
    };

    window.deleteSpeaker = function(id) { Admin.confirmDelete(() => { $.post('assets/php/speakers/delete_speaker.php', { id: id }, () => { Admin.toast('Supprimé'); window.renderSpeakersTable(); }, 'json'); }); };

    $(document).ready(function() {
        window.renderSpeakersTable();
        $("#speaker-img-area").on('click', () => $("#speaker-img-input").click());
        $("#speaker-img-input").on('change', function() { if (this.files[0]) { const reader = new FileReader(); reader.onload = e => $("#speaker-img-preview").attr("src", e.target.result).show(); reader.readAsDataURL(this.files[0]); } });
    });
})();
</script>
</body>
</html>
