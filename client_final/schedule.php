<?php
include 'includes/header.php';
?>

<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">

    <!-- =============================== SCHEDULE SECTION =============================== -->
    <div id="page-schedule">
        <div class="section-header-bar">
            <div class="section-title-big"> Jours du programme</div>
            <div class="flex-center gap-10">
                <button class="btn-primary-grad" onclick="window.openAddDayModal()">➕ Ajouter Jour</button>
            </div>
        </div>
        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="days-table" class="custom-table" style="width:100%">
                        <thead>
                            <tr>
                                <th>Français</th>
                                <th>English</th>
                                <th>العربية</th>
                                <th>Date</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </div>
        <br />
        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="section-header-bar">
                    <div class="section-title-big">📅 Programme</div>
                    <button class="btn-primary-grad" onclick="window.openAddSessionModal()">➕ Ajouter Événement</button>
                </div>
                <div class="table-wrapper">
                    <table id="schedule-table" class="custom-table" style="width:100%">
                        <thead>
                            <tr>
                                <th>Jour</th>
                                <th>Heure</th>
                                <th>Titre (FR)</th>
                                <th>Titre (EN)</th>
                                <th>Titre (AR)</th>
                                <th>Type</th>
                                <th>Description (FR)</th>
                                <th>Description (EN)</th>
                                <th>Description (AR)</th>
                                <th>Lieu</th>
                                <th>Speaker</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>


    <!-- Schedule Modal -->
    <!-- ================= ADD DAY MODAL ================= -->
    <div class="modal-overlay" id="day-modal" style="display:none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">📅 Ajouter un Jour</div>
                <div class="modal-close" onclick="Admin.closeModal('day-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <div class="row g-3">
                    <div class="col-md-4">
                        <label>Nom (FR)</label>
                        <input type="text" id="day-name-fr" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label>Name (EN)</label>
                        <input type="text" id="day-name-en" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label>الاسم (AR)</label>
                        <input type="text" id="day-name-ar" class="form-control-custom">
                    </div>
                    <div class="col-md-6">
                        <label>Date</label>
                        <input type="date" id="day-date" class="form-control-custom">
                    </div>
                </div>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('day-modal')">Annuler</button>
                <button class="btn-primary-grad" onclick="window.saveDay()">💾 Sauvegarder</button>
            </div>
        </div>
    </div>


    <!-- SESSION MODAL -->
    <div class="modal-overlay" id="schedule-modal" style="display:none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">📅 <span id="schedule-modal-title">Ajouter Session</span></div>
                <div class="modal-close" onclick="Admin.closeModal('schedule-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <input type="hidden" id="schedule-id">
                <div class="row g-3">
                    <div class="col-md-4">
                        <label>Jour *</label>
                        <select id="schedule-day" class="form-control-custom"></select>
                    </div>
                    <div class="col-md-4">
                        <label>Heure *</label>
                        <input type="time" id="schedule-time" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label>Type</label>
                        <select id="schedule-type" class="form-control-custom">
                            <option value="keynote">Keynote</option>
                            <option value="panel">Panel</option>
                            <option value="workshop">Workshop</option>
                            <option value="break">Pause</option>
                        </select>
                    </div>
                    <div class="col-md-6">
                        <label>Lieu</label>
                        <input type="text" id="schedule-location" class="form-control-custom">
                    </div>
                    <div class="col-md-6">
                        <label>Speaker</label>
                        <input type="text" id="schedule-speaker" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label>Titre (FR)</label>
                        <input type="text" id="title-fr" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label>Title (EN)</label>
                        <input type="text" id="title-en" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label>العنوان (AR)</label>
                        <input type="text" id="title-ar" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label>Description FR</label>
                        <textarea id="desc-fr" class="form-control-custom"></textarea>
                    </div>
                    <div class="col-md-4">
                        <label>Description EN</label>
                        <textarea id="desc-en" class="form-control-custom"></textarea>
                    </div>
                    <div class="col-md-4">
                        <label>الوصف AR</label>
                        <textarea id="desc-ar" class="form-control-custom"></textarea>
                    </div>
                    <div class="col-md-4 d-flex align-items-center">
                        <div class="form-check form-switch-custom" style="display: flex; align-items: center; gap: 10px; margin-top: 10px;">
                            <input type="checkbox" id="schedule-archive" style="width: 20px; height: 20px; cursor: pointer;">
                            <label class="form-check-label-custom" for="schedule-archive">Archiver cette session</label>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('schedule-modal')">Annuler</button>
                <button class="btn-primary-grad" onclick="window.saveSchedule()">💾 Sauvegarder</button>
            </div>
        </div>
    </div>

    <!-- modal edit session -->
    <div class="modal-overlay" id="scheduleModal-edit" style="display:none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">📅 <span>Modifier Session</span></div>
                <div class="modal-close" onclick="Admin.closeModal('scheduleModal-edit')">✕</div>
            </div>
            <div class="modal-body-custom">
                <input type="hidden" id="schedule-id-edit">
                <div class="row g-3">
                    <div class="col-md-4">
                        <label class="form-label">Jour *</label>
                        <select id="schedule-day-edit" class="form-control-custom"></select>
                    </div>
                    <div class="col-md-4">
                        <label class="form-label">Heure *</label>
                        <input type="time" id="schedule-time-edit" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label">Type</label>
                        <select id="schedule-type-edit" class="form-control-custom">
                            <option value="keynote">Keynote</option>
                            <option value="panel">Panel</option>
                            <option value="workshop">Workshop</option>
                            <option value="break">Pause</option>
                        </select>
                    </div>
                    <div class="col-12">
                        <label class="form-label">Titre (FR) *</label>
                        <input type="text" id="schedule-title-fr-edit" class="form-control-custom">
                    </div>
                    <div class="col-12">
                        <label class="form-label">Titre (EN) *</label>
                        <input type="text" id="schedule-title-en-edit" class="form-control-custom">
                    </div>
                    <div class="col-12">
                        <label class="form-label">Titre (AR) *</label>
                        <input type="text" id="schedule-title-ar-edit" class="form-control-custom">
                    </div>
                    <div class="col-12">
                        <label class="form-label">Description (FR)</label>
                        <textarea id="schedule-desc-fr-edit" class="form-control-custom"></textarea>
                    </div>
                    <div class="col-12">
                        <label class="form-label">Description (EN)</label>
                        <textarea id="schedule-desc-en-edit" class="form-control-custom"></textarea>
                    </div>
                    <div class="col-12">
                        <label class="form-label">Description (AR)</label>
                        <textarea id="schedule-desc-ar-edit" class="form-control-custom"></textarea>
                    </div>
                    <div class="col-md-6">
                        <label class="form-label">Intervenant</label>
                        <input type="text" id="schedule-speaker-edit" class="form-control-custom">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label">Lieu</label>
                        <input type="text" id="schedule-location-edit" class="form-control-custom">
                    </div>
                    <div class="col-md-6 d-flex align-items-center">
                        <div class="form-check form-switch-custom" style="display: flex; align-items: center; gap: 10px; margin-top: 10px;">
                            <input type="checkbox" id="schedule-archive-edit" style="width: 20px; height: 20px; cursor: pointer;">
                            <label class="form-check-label-custom" for="schedule-archive-edit">Archiver cette session</label>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('scheduleModal-edit')">Annuler</button>
                <button class="btn-primary-grad" onclick="window.updateScheduleItem()">💾 Sauvegarder</button>
            </div>
        </div>
    </div>
</main>

<?php
include('includes/footer.php');
?>

<script>
(function() {

    window.openAddDayModal = function() { Admin.openModal('day-modal'); };

    window.saveDay = function() {
        const data = { name_fr: $("#day-name-fr").val(), name_en: $("#day-name-en").val(), name_ar: $("#day-name-ar").val(), date: $("#day-date").val() };
        if (!data.name_fr || !data.date) { Admin.toast('Veuillez remplir au moins le nom (FR) et la date', 'warning'); return; }
        $.post("assets/php/schedule/add_day.php", data, function(res) {
            if (res.status === "success") { Admin.toast(res.message); window.loadDays(); Admin.closeModal('day-modal'); $("#day-modal input").val(''); }
        }, 'json');
    };

    window.loadDays = function() {
        $.ajax({
            url: "assets/php/schedule/get_days.php",
            method: "POST",
            dataType: "json",
            success: function(res) {
                let html = "";
                const days = res.data || [];
                if (days.length === 0) html = '<tr><td colspan="5" style="text-align:center;">Aucun jour défini</td></tr>';
                else days.forEach(day => html += `<tr><td>${day.name_fr}</td><td>${day.name_en}</td><td>${day.name_ar}</td><td>${day.date}</td><td><button class="btn-icon" onclick="window.deleteDay(${day.id})">🗑️</button></td></tr>`);
                $("#days-table tbody").html(html);
            }
        });
    };

    window.deleteDay = function(id) {
        Admin.confirmDelete(() => { $.post("assets/php/schedule/delete_day.php", { id: id }, () => { Admin.toast('Jour supprimé'); window.loadDays(); window.loadSchedules(); }); }, "Toutes les sessions liées seront supprimées.");
    };

    window.openAddSessionModal = function() { window.loadDaysSelect(); Admin.openModal('schedule-modal'); };

    window.loadDaysSelect = function() {
        $.post("assets/php/schedule/get_days.php", function(res) {
            let options = '<option value="">Sélectionner un jour</option>';
            (res.data || []).forEach(d => options += `<option value="${d.id}">${d.name_fr} (${d.date})</option>`);
            $("#schedule-day, #schedule-day-edit").html(options);
        }, 'json');
    };

    window.saveSchedule = function() {
        const data = {
            day_id: $("#schedule-day").val(), time: $("#schedule-time").val(), type: $("#schedule-type").val(),
            location: $("#schedule-location").val(), speaker_name: $("#schedule-speaker").val(),
            title_fr: $("#title-fr").val(), title_en: $("#title-en").val(), title_ar: $("#title-ar").val(),
            description_fr: $("#desc-fr").val(), description_en: $("#desc-en").val(), description_ar: $("#desc-ar").val(),
            archive: $("#schedule-archive").is(':checked') ? 1 : 0
        };
        $.post("assets/php/schedule/save_session.php", data, function() { Admin.toast('Session enregistrée'); Admin.closeModal('schedule-modal'); window.loadSchedules(); }, 'json');
    };

    window.loadSchedules = function() {
        $.getJSON('assets/php/schedule/get_sessions.php', function(res) {
            const tbody = $('#schedule-table tbody'); tbody.empty();
            if (res.status === 'success' && res.data) {
                res.data.forEach(s => tbody.append(`<tr><td>${s.day_name}</td><td>${s.time}</td><td>${s.title_fr}</td><td>${s.title_en}</td><td>${s.title_ar}</td><td><span class="badge-custom badge-${s.type}">${s.type || ''}</span></td><td class="text-truncate" style="max-width:150px;">${s.description_fr || ''}</td><td class="text-truncate" style="max-width:150px;">${s.description_en || ''}</td><td class="text-truncate" style="max-width:150px;">${s.description_ar || ''}</td><td>${s.location || ''}</td><td>${s.speaker_name || ''}</td><td><div class="flex-center gap-5"><button class="btn-icon" onclick="window.editSchedule(${s.id})">✏️</button><button class="btn-icon" onclick="window.deleteSchedule(${s.id})">🗑️</button></div></td></tr>`));
            }
        });
    };

    window.editSchedule = function(id) {
        window.loadDaysSelect();
        $.post('assets/php/schedule/get_session.php', { id: id }, function(res) {
            if (res.status === 'success') {
                const s = res.data;
                $('#schedule-id-edit').val(s.id); $('#schedule-day-edit').val(s.day_id); $('#schedule-time-edit').val(s.time); $('#schedule-type-edit').val(s.type);
                $('#schedule-title-fr-edit').val(s.title_fr); $('#schedule-title-en-edit').val(s.title_en); $('#schedule-title-ar-edit').val(s.title_ar);
                $('#schedule-desc-fr-edit').val(s.description_fr); $('#schedule-desc-en-edit').val(s.description_en); $('#schedule-desc-ar-edit').val(s.description_ar);
                $('#schedule-speaker-edit').val(s.speaker_name); $('#schedule-location-edit').val(s.location); $('#schedule-archive-edit').prop('checked', s.archive == 1);
                Admin.openModal('scheduleModal-edit');
            }
        }, 'json');
    };

    window.updateScheduleItem = function() {
        const data = {
            id: $('#schedule-id-edit').val(), day_id: $('#schedule-day-edit').val(), time: $('#schedule-time-edit').val(), type: $('#schedule-type-edit').val(),
            title_fr: $('#schedule-title-fr-edit').val(), title_en: $('#schedule-title-en-edit').val(), title_ar: $('#schedule-title-ar-edit').val(),
            description_fr: $('#schedule-desc-fr-edit').val(), description_en: $('#schedule-desc-en-edit').val(), description_ar: $('#schedule-desc-ar-edit').val(),
            speaker_name: $('#schedule-speaker-edit').val(), location: $('#schedule-location-edit').val(), archive: $('#schedule-archive-edit').is(':checked') ? 1 : 0
        };
        $.post('assets/php/schedule/update_session.php', data, function() { Admin.toast('Session mise à jour'); Admin.closeModal('scheduleModal-edit'); window.loadSchedules(); }, 'json');
    };

    window.deleteSchedule = function(id) { Admin.confirmDelete(() => { $.post('assets/php/schedule/delete_session.php', { id: id }, () => { Admin.toast('Session supprimée'); window.loadSchedules(); }, 'json'); }); };

    $(document).ready(function() { window.loadDays(); window.loadSchedules(); });
})();
</script>
</body>
</html>
