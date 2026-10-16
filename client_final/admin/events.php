<?php
include 'includes/header.php';
?>

<style>
    .keywords-container {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        padding: 5px;
        border: 1px solid var(--glass-border);
        border-radius: 5px;
        min-height: 42px;
    }
    .keyword-tag {
        background: var(--gradient-primary);
        color: var(--text-light);
        padding: 3px 8px;
        border-radius: 12px;
        font-size: 0.85em;
        display: flex;
        align-items: center;
        gap: 5px;
    }

    .keyword-tag span.remove-keyword {
        cursor: pointer;
        font-weight: bold;
    }
</style>

<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">


    <!-- =============================== packs SECTION =============================== -->
    <div id="page-exhibitors">
        <div class="section-header-bar">
            <div class="section-title-big">🏢 Evenements</div>
            <button class="btn-primary-grad" id="open_add_event_modal">➕ Ajouter evenement</button>
        </div>
        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="events-table" class="custom-table" style="width:100%">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Type</th>
                                <th>Title</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Time</th>
                                <th>Location</th>
                                <th>Speaker</th>
                                <th>Role</th>
                                <!-- <th>Keywords</th> -->
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody id="events-table-body"></tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>


    <!------------------------------------------------- add ------------------------------------------------------->
    <!-- ADD EVENT MODAL -->
    <div class="modal-overlay" id="event-modal-add" style="display:none;">
        <div class="modal-box" style="max-width: 700px !important;">

            <!-- HEADER -->
            <div class="modal-header-custom">
                <div class="modal-title-custom">➕ Ajouter un Événement</div>
                <div class="modal-close" onclick="Admin.closeModal('event-modal-add')">✕</div>
            </div>

            <!-- BODY -->
            <div class="modal-body-custom">

                <input type="hidden" id="event_id">

                <div class="row g-3">

                    <!-- TYPE -->
                    <div class="col-md-6">
                        <label class="form-label-custom">Type *</label>
                        <select id="event_type_add" class="form-control-custom">
                            <option value="conference">Conférence</option>
                            <option value="workshop">Atelier</option>
                            <option value="networking">Networking</option>
                            <option value="panel">Panel</option>
                            <option value="keynote">Keynote</option>
                            <option value="social">Social</option>
                        </select>
                    </div>

                    <!-- DATES & TIME -->
                    <div class="col-md-3">
                        <label class="form-label-custom">Date début *</label>
                        <input type="date" id="event_start_date_add" class="form-control-custom">
                    </div>
                    <div class="col-md-3">
                        <label class="form-label-custom">Date fin</label>
                        <input type="date" id="event_end_date_add" class="form-control-custom">
                    </div>
                    <div class="col-md-3">
                        <label class="form-label-custom">Heure</label>
                        <input type="text" id="event_time_add" class="form-control-custom" placeholder="09:00 - 10:00">
                    </div>
                    <div class="col-md-3">
                        <label class="form-label-custom">Durée</label>
                        <input type="text" id="event_duration_add" class="form-control-custom" placeholder="1h30">
                    </div>

                    <!-- LOCATION -->
                    <div class="col-md-6">
                        <label class="form-label-custom">Lieu</label>
                        <input type="text" id="event_location_add" class="form-control-custom">
                    </div>

                    <!-- TITLE (FR/EN/AR) -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Titre (FR) *</label>
                        <input type="text" id="event_title_fr_add" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Titre (EN)</label>
                        <input type="text" id="event_title_en_add" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Titre (AR)</label>
                        <input type="text" id="event_title_ar_add" class="form-control-custom" dir="rtl">
                    </div>

                    <!-- DESCRIPTION (FR/EN/AR) -->
                    <div class="col-12">
                        <label class="form-label-custom">Description (FR)</label>
                        <textarea id="event_description_fr_add" class="form-control-custom" rows="3"></textarea>
                    </div>
                    <div class="col-12">
                        <label class="form-label-custom">Description (EN)</label>
                        <textarea id="event_description_en_add" class="form-control-custom" rows="3"></textarea>
                    </div>
                    <div class="col-12">
                        <label class="form-label-custom">Description (AR)</label>
                        <textarea id="event_description_ar_add" class="form-control-custom" rows="3" dir="rtl"></textarea>
                    </div>

                    <!-- SPEAKER (FR/EN/AR) -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Speaker (FR)</label>
                        <input type="text" id="event_speaker_fr_add" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Speaker (EN)</label>
                        <input type="text" id="event_speaker_en_add" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Speaker (AR)</label>
                        <input type="text" id="event_speaker_ar_add" class="form-control-custom" dir="rtl">
                    </div>

                    <!-- ROLE (FR/EN/AR) -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Role (FR)</label>
                        <input type="text" id="event_role_fr_add" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Role (EN)</label>
                        <input type="text" id="event_role_en_add" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Role (AR)</label>
                        <input type="text" id="event_role_ar_add" class="form-control-custom" dir="rtl">
                    </div>

                    <!-- ARCHIVE -->
                    <div class="col-md-6 d-flex align-items-end">
                        <div class="form-check form-switch mb-2">
                            <input class="form-check-input" type="checkbox" id="event_archive_add">
                            <label class="form-check-label ms-2" for="event_archive_add">Archiver cet événement</label>
                        </div>
                    </div>

                </div>
            </div>

            <!-- FOOTER -->
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('event-modal-add')">Annuler</button>
                <button class="btn-primary-grad" id="add_event">💾 Sauvegarder</button>
            </div>

        </div>
    </div>

    <!------------------------------------------------- edit ------------------------------------------------------->
    <div class="modal-overlay" id="event-modal-edit" style="display:none;">
        <div class="modal-box" style="max-width: 800px !important;">

            <!-- HEADER -->
            <div class="modal-header-custom">
                <div class="modal-title-custom">📅 Modifier Événement</div>
                <div class="modal-close" onclick="Admin.closeModal('event-modal-edit')">✕</div>
            </div>

            <!-- BODY -->
            <div class="modal-body-custom">
                <!-- <input type="hidden" id="event_id"> -->

                <div class="row g-3">
                    <input type="hidden" id="event_id_edit"/>
                    <!-- TYPE -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Type *</label>
                        <select id="event_type_edit" class="form-control-custom">
                            <option value="conference">Conférence</option>
                            <option value="workshop">Atelier</option>
                            <option value="networking">Networking</option>
                            <option value="panel">Panel</option>
                            <option value="keynote">Keynote</option>
                            <option value="social">Social</option>
                        </select>
                    </div>

                    <!-- TITLE -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Titre (FR) *</label>
                        <input type="text" id="event_title_fr_edit" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Titre (EN) *</label>
                        <input type="text" id="event_title_en_edit" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Titre (AR) *</label>
                        <input type="text" id="event_title_ar_edit" class="form-control-custom" dir="rtl">
                    </div>

                    <!-- DATES & TIME -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Date début *</label>
                        <input type="date" id="event_start_date_edit" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Date fin *</label>
                        <input type="date" id="event_end_date_edit" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Heure *</label>
                        <input type="text" id="event_time_edit" class="form-control-custom" placeholder="09:00">
                    </div>

                    <!-- LOCATION -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Lieu *</label>
                        <input type="text" id="event_location_edit" class="form-control-custom">
                    </div>

                    <!-- SPEAKER -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Intervenant (FR)</label>
                        <input type="text" id="event_speaker_fr_edit" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Intervenant (EN)</label>
                        <input type="text" id="event_speaker_en_edit" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Intervenant (AR)</label>
                        <input type="text" id="event_speaker_ar_edit" class="form-control-custom" dir="rtl">
                    </div>

                    <!-- ROLE -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Rôle (FR)</label>
                        <input type="text" id="event_role_fr_edit" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Rôle (EN)</label>
                        <input type="text" id="event_role_en_edit" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Rôle (AR)</label>
                        <input type="text" id="event_role_ar_edit" class="form-control-custom" dir="rtl">
                    </div>

                    <!-- DESCRIPTION -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Description (FR)</label>
                        <textarea id="event_description_fr_edit" class="form-control-custom"></textarea>
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Description (EN)</label>
                        <textarea id="event_description_en_edit" class="form-control-custom"></textarea>
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Description (AR)</label>
                        <textarea id="event_description_ar_edit" class="form-control-custom" dir="rtl"></textarea>
                    </div>

                    <!-- KEYWORDS -->
                    <div class="col-md-8">
                        <label class="form-label-custom">Mots-clés</label>
                        <div id="keywords-container-edit" class="keywords-container"></div>
                        <input type="text" id="event_keywords_input_edit" class="form-control-custom" placeholder="Ajouter un mot-clé et appuyer sur Entrée">
                    </div>

                    <!-- ARCHIVE -->
                    <div class="col-md-4 d-flex align-items-end">
                        <div class="form-check form-switch mb-2">
                            <input class="form-check-input" type="checkbox" id="event_archive_edit">
                            <label class="form-check-label ms-2" for="event_archive_edit">Archivé</label>
                        </div>
                    </div>
                </div>
            </div>

            <!-- FOOTER -->
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('event-modal-edit')">Annuler</button>
                <button class="btn-primary-grad" id="edit_event_save">💾 Sauvegarder</button>
            </div>

        </div>
    </div>



</main>

<?php
include('includes/footer.php');
?>



<script>
    // Call the function on page load
    $(document).ready(function() {

        function loadEvents() {
            $.ajax({
                url: "assets/php/events/get_events.php",
                method: "POST",
                dataType: "json",
                success: function(res) {
                    if (res.status === 'success') {
                        const data = res.data || [];

                    // Destroy existing DataTable first
                    if ($.fn.DataTable.isDataTable('#events-table')) {
                        $('#events-table').DataTable().clear().destroy();
                    }

                    let html = "";
                    data.forEach(event => {
                        let archive = "";
                        if (event.archive == 1) {
                            archive = `<span class="badge-warning">archivé</span>`
                        } else {
                            archive = `<span class="badge-success">active</span>`
                        }
                        html += `
                    <tr>
                        <td>${event.id}</td>
                        <td>${capitalize(event.type)}</td>
                        <td>${event.title_fr}</td>
                        <td>${formatDate(event.start_date)}</td>
                        <td>${formatDate(event.end_date)}</td>
                        <td>${event.time}</td>
                        <td>${event.location}</td>
                        <td>${event.speaker_fr}</td>
                        <td>${event.role_fr}</td>
                        <td>${archive}</td>
                        <td>
                            <button class="btn-icon edit-event" data-id="${event.id}">✏️</button>
                            <button class="btn-icon delete-event" id="deleteEvent" data-id="${event.id}">🗑️</button>
                        </td>
                    </tr>
                    `;
                    });

                    $("#events-table-body").html(html);

                    // Reinitialize DataTable
                    $('#events-table').DataTable({
                        pageLength: 10,
                        lengthMenu: [5, 10, 25, 50],
                        columnDefs: [{
                            orderable: false,
                            targets: 10
                        }]
                    });
                    } else {
                        Admin.toast('error', 'Erreur', res.message || 'Erreur lors du chargement des événements');
                    }
                },
                error: function() {
                    Admin.toast('error', 'Erreur', 'Erreur de connexion au serveur');
                }
            });
        }

        // Helper functions
        function capitalize(text) {
            if (!text) return "";
            return text.charAt(0).toUpperCase() + text.slice(1);
        }

        function formatDate(dateString) {
            if (!dateString) return "";
            const date = new Date(dateString);
            return date.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            });
        }
        loadEvents()
        /********************************************************** */

        let keywords = []; // store keywords

        function addKeyword(value) {
            value = value.trim();
            if (value && !keywords.includes(value)) {
                keywords.push(value);
                renderKeywords();
            }
        }

        // Render tags
        function renderKeywords() {
            $('#keywords-container').find('.keyword-tag').remove();
            keywords.forEach((k, i) => {
                let tag = $(`<div class="keyword-tag">${k} <span class="remove-keyword">×</span></div>`);
                tag.find('.remove-keyword').click(() => removeKeyword(i));
                $('#keywords-container').prepend(tag);
            });
        }

        // Remove keyword
        function removeKeyword(index) {
            keywords.splice(index, 1);
            renderKeywords();
        }

        // Add keyword on Enter
        $('#event_keywords_input').on('keypress', function(e) {
            if (e.which === 13) {
                e.preventDefault();
                addKeyword($(this).val());
                $(this).val('');
            }
        });

        // Add keyword on blur (click out)
        $('#event_keywords_input').on('blur', function() {
            addKeyword($(this).val());
            $(this).val('');
        });
        /**************************************************************** */
        // Use delegated event binding for dynamically created elements
        // ===== OPEN EDIT EVENT MODAL =====
        $('#events-table').on('click', '.edit-event', function() {
            var id = $(this).data('id');

            // ===== GET EVENT DATA =====
            $.ajax({
                url: 'assets/php/events/get_event_by_id.php', // your backend endpoint
                method: 'POST',
                data: {
                    id: id
                },
                dataType: 'json',
                success: function(response) {
                    if (!response || response.length === 0) return;
                    console.log(response)
                    var data = response.event; // assuming single event object
                    console.log(data)
                    // ===== FILL EVENT FIELDS =====
                    $('#event_type_edit').val(data.type);
$('#event_id_edit').val(data.id)
                    $('#event_title_fr_edit').val(data.title_fr);
                    $('#event_title_en_edit').val(data.title_en);
                    $('#event_title_ar_edit').val(data.title_ar);

                    $('#event_description_fr_edit').val(data.description_fr);
                    $('#event_description_en_edit').val(data.description_en);
                    $('#event_description_ar_edit').val(data.description_ar);

                    $('#event_start_date_edit').val(data.start_date);
                    $('#event_end_date_edit').val(data.end_date);
                    $('#event_time_edit').val(data.time);

                    $('#event_location_edit').val(data.location);

                    $('#event_speaker_fr_edit').val(data.speaker_fr);
                    $('#event_speaker_en_edit').val(data.speaker_en);
                    $('#event_speaker_ar_edit').val(data.speaker_ar);

                    $('#event_role_fr_edit').val(data.role_fr);
                    $('#event_role_en_edit').val(data.role_en);
                    $('#event_role_ar_edit').val(data.role_ar);

                    // $('#event_id').val(data.id);

                    // ===== FILL KEYWORDS =====
                    keywords = [];
                    if (data.key_words) {
                        keywords = data.key_words.split(',').map(k => k.trim());
                    }
                    renderKeywordsEdit(); // new function to render keywords in edit modal

                    // ===== FILL ARCHIVE =====
                    $('#event_archive_edit').prop('checked', data.archive == 1);

                    // OPEN MODAL
                    Admin.openModal('event-modal-edit');
                },
                error: function(xhr) {
                    console.log("AJAX ERROR:", xhr.responseText);
                }
            });
        });

        // ===== RENDER KEYWORDS FOR EDIT EVENT =====
        function renderKeywordsEdit() {
            $('#keywords-container-edit').find('.keyword-tag').remove();
            keywords.forEach((k, i) => {
                let tag = $(`<div class="keyword-tag">${k} <span class="remove-keyword">×</span></div>`);
                tag.find('.remove-keyword').click(() => removeKeywordEdit(i));
                $('#keywords-container-edit').prepend(tag);
            });
        }

        // ===== REMOVE KEYWORD IN EDIT MODAL =====
        function removeKeywordEdit(index) {
            keywords.splice(index, 1);
            renderKeywordsEdit();
        }

        // ===== ADD KEYWORD ON ENTER =====
        $('#event_keywords_input_edit').on('keypress', function(e) {
            if (e.which === 13) {
                e.preventDefault();
                addKeywordEdit($(this).val());
                $(this).val('');
            }
        });

        // ===== ADD KEYWORD ON BLUR =====
        $('#event_keywords_input_edit').on('blur', function() {
            addKeywordEdit($(this).val());
            $(this).val('');
        });

        function addKeywordEdit(k) {
            k = k.trim();
            if (k && !keywords.includes(k)) {
                keywords.push(k);
                renderKeywordsEdit();
            }
        }
        /***************************************** edit faq ****************************************** */

$('#edit_event_save').on('click', function() {

    // Get event ID
    var id = $('#event_id_edit').val();

    // Collect all fields
    var data = {
        id: id,
        type: $('#event_type_edit').val(),

        title_fr: $('#event_title_fr_edit').val(),
        title_en: $('#event_title_en_edit').val(),
        title_ar: $('#event_title_ar_edit').val(),

        start_date: $('#event_start_date_edit').val(),
        end_date: $('#event_end_date_edit').val(),
        time: $('#event_time_edit').val(),
        location: $('#event_location_edit').val(),

        description_fr: $('#event_description_fr_edit').val(),
        description_en: $('#event_description_en_edit').val(),
        description_ar: $('#event_description_ar_edit').val(),

        speaker_fr: $('#event_speaker_fr_edit').val(),
        speaker_en: $('#event_speaker_en_edit').val(),
        speaker_ar: $('#event_speaker_ar_edit').val(),

        role_fr: $('#event_role_fr_edit').val(),
        role_en: $('#event_role_en_edit').val(),
        role_ar: $('#event_role_ar_edit').val(),

        initials: $('#event_initials_edit').val(),
        gradient: $('#event_gradient_edit').val(),
        spots: $('#event_spots_edit').val(),
        duration: $('#event_duration_edit').val(),
        all_day: $('#event_all_day_edit').is(':checked') ? 1 : 0,
        archive: $('#event_archive_edit').is(':checked') ? 1 : 0,

        key_words: keywords.join(",") // assuming you are using your keywords array
    };

    // Send AJAX request
    $.ajax({
        url: 'assets/php/events/update_event.php', // you'll need to create this PHP script
        method: 'POST',
        data: data,
        dataType: 'json',
        success: function(res) {
            if(res.status === 'success') {
                Admin.toast('success', 'Succès', res.message);

                // Close modal
                Admin.closeModal('event-modal-edit');

                // Reload DataTable or events list
                if(typeof loadEvents === 'function') loadEvents();
                // if($.fn.DataTable.isDataTable('#events-table')) {
                //     $('#events-table').DataTable().ajax.reload();
                // }
            } else {
                Admin.toast('error', 'Erreur', res.message);
            }
        },
        error: function() {
            Admin.toast('error', 'Erreur', 'Erreur réseau');
        }
    });
});

        /********************************* DELETE FAQ ******************************* */

        $(document).on('click', '.delete-event', function() {
            var id = $(this).data('id');
            Admin.confirmDelete(() => {
                $.ajax({
                    url: 'assets/php/events/delete_event.php',
                    method: 'POST',
                    data: { id: id },
                    dataType: 'json',
                    success: function(res) {
                        if (res.status === 'success') {
                            Admin.toast('success', 'Supprimé', res.message);
                            loadEvents();
                        } else {
                            Admin.toast('error', 'Erreur', res.message);
                        }
                    },
                    error: function() {
                        Admin.toast('error', 'Erreur', 'Erreur de connexion');
                    }
                });
            });
        });



        /********************************** add faq ************************************************ */

        $('#open_add_event_modal').click(function() {
            Admin.openModal('event-modal-add');
        })

        $('#add_event').on('click', function() {

            // Collect all inputs
            let data = {
                type: $('#event_type_add').val(),
                start_date: $('#event_start_date_add').val(),
                end_date: $('#event_end_date_add').val(),
                time: $('#event_time_add').val(),
                duration: $('#event_duration_add').val(),
                location: $('#event_location_add').val(),

                title_fr: $('#event_title_fr_add').val(),
                title_en: $('#event_title_en_add').val(),
                title_ar: $('#event_title_ar_add').val(),

                description_fr: $('#event_description_fr_add').val(),
                description_en: $('#event_description_en_add').val(),
                description_ar: $('#event_description_ar_add').val(),

                speaker_fr: $('#event_speaker_fr_add').val(),
                speaker_en: $('#event_speaker_en_add').val(),
                speaker_ar: $('#event_speaker_ar_add').val(),

                role_fr: $('#event_role_fr_add').val(),
                role_en: $('#event_role_en_add').val(),
                role_ar: $('#event_role_ar_add').val(),
                archive: $('#event_archive_add').is(':checked') ? 1 : 0,

                key_words: keywords.join(',') // ← use your existing keywords array
            };

            // Simple validation
            if (!data.title_fr || !data.type || !data.start_date) {
                Admin.toast('warning', 'Champs requis', 'Veuillez remplir les champs obligatoires');
                return;
            }

            // AJAX call
            $.ajax({
                url: 'assets/php/events/add_event.php',
                method: 'POST',
                data: data,
                success: function(res) {
                    if (res.status === 'success') {
                        Admin.toast('success', 'Succès', res.message);

                        // Reset modal
                        $('#event-modal-add input, #event-modal-add textarea').val('');
                        keywords = [];
                        renderKeywords();
                        Admin.closeModal('event-modal-add');

                        loadEvents();
                    } else {
                        Admin.toast('error', 'Erreur', res.message);
                    }
                },
                error: function() {
                    Admin.toast('error', 'Erreur', 'Erreur réseau');
                }
            });
        });

    });
</script>
</body>
</html>
