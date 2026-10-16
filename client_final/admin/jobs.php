<?php
include 'includes/header.php';
?>

<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">

    <!-- =============================== JOBS SECTION =============================== -->
    <div id="page-jobs">
        <div class="section-header-bar">
            <div class="section-title-big">💼 Offres d'emploi</div>
            <button class="btn-primary-grad" onclick="window.openAddJob()">➕ Ajouter une offre</button>
        </div>
        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="jobs-table" class="custom-table" style="width:100%">
                        <thead>
                            <tr>
                                <th>Titre</th>
                                <th>Entreprise</th>
                                <th>Secteur</th>
                                <th>Lieu</th>
                                <th>Contrat</th>
                                <th>Statut</th>
                                <th>Featured</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>

    <!-- Job Modal -->
    <div class="modal-overlay" id="job-modal" style="display:none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">💼 <span id="job-modal-title">Ajouter une offre</span></div>
                <div class="modal-close" onclick="Admin.closeModal('job-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <form id="job-form">
                    <input type="hidden" id="job-id">
                    <div class="row g-3">
                        <div class="col-md-12">
                            <label class="form-label-custom">Titre de l'offre <span class="text-danger">*</span></label>
                            <input type="text" id="job-title" class="form-control-custom" required placeholder="Ex: Développeur PHP Fullstack">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Entreprise <span class="text-danger">*</span></label>
                            <input type="text" id="company-name" class="form-control-custom" required placeholder="Ex: Sonatrach">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Secteur <span class="text-danger">*</span></label>
                            <select id="job-sector" class="form-control-custom" required>
                                <option value="">Choisir un secteur</option>
                                <option value="Technologie & Digital">Technologie & Digital</option>
                                <option value="Finance & Assurance">Finance & Assurance</option>
                                <option value="Industrie & Énergie">Industrie & Énergie</option>
                                <option value="Commerce & Distribution">Commerce & Distribution</option>
                                <option value="Santé & Pharma">Santé & Pharma</option>
                                <option value="Autre">Autre</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Lieu <span class="text-danger">*</span></label>
                            <input type="text" id="job-location" class="form-control-custom" required placeholder="Ex: Alger, Sétif...">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Type de contrat <span class="text-danger">*</span></label>
                            <select id="contract-type" class="form-control-custom" required>
                                <option value="CDI">CDI</option>
                                <option value="CDD">CDD</option>
                                <option value="Stage">Stage</option>
                                <option value="Freelance">Freelance</option>
                            </select>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Salaire (Optionnel)</label>
                            <input type="text" id="job-salary" class="form-control-custom" placeholder="Ex: 80k - 120k DZD">
                        </div>
                        <div class="col-md-6">
                            <label class="form-label-custom">Statut</label>
                            <select id="job-status" class="form-control-custom">
                                <option value="open">Ouvert</option>
                                <option value="closed">Fermé</option>
                            </select>
                        </div>
                        <div class="col-md-12">
                            <div class="form-check form-switch mt-2">
                                <input class="form-check-input" type="checkbox" id="is-featured">
                                <label class="form-check-label" style="color:var(--text-light);" for="is-featured">Mettre en avant (Featured)</label>
                            </div>
                        </div>
                        <div class="col-md-12">
                            <label class="form-label-custom">Description <span class="text-danger">*</span></label>
                            <textarea id="job-description" class="form-control-custom" rows="4" required placeholder="Décrivez le poste..."></textarea>
                        </div>
                        <div class="col-md-12">
                            <label class="form-label-custom">Profil recherché</label>
                            <textarea id="job-requirements" class="form-control-custom" rows="3" placeholder="Compétences, diplômes..."></textarea>
                        </div>
                    </div>
                </form>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('job-modal')">Annuler</button>
                <button type="button" class="btn-primary-grad" onclick="window.saveJob()">💾 Sauvegarder</button>
            </div>
        </div>
    </div>

</main>

<?php include('includes/footer.php'); ?>

<script>
(function() {

    window.getJobs = function() {
        if ($.fn.DataTable.isDataTable('#jobs-table')) $('#jobs-table').DataTable().destroy();
        $.ajax({
            url: 'assets/php/jobs/get_jobs.php',
            method: 'POST',
            success: function(response) {
                try {
                    const data = JSON.parse(response);
                    let rows = "";
                    data.forEach(job => {
                        rows += `
                            <tr>
                                <td style="font-weight:700;color:var(--text-light);">${job.title}</td>
                                <td>${job.company_name}</td>
                                <td><span class="badge-primary">${job.sector}</span></td>
                                <td>${job.location}</td>
                                <td><span class="badge-accent">${job.contract_type}</span></td>
                                <td>
                                    <span class="badge-${job.status === 'open' ? 'success' : 'danger'}">
                                        ● ${job.status === 'open' ? 'Ouvert' : 'Fermé'}
                                    </span>
                                </td>
                                <td>${job.is_featured == 1 ? '⭐' : '-'}</td>
                                <td>
                                    <div class="flex-center gap-8">
                                        <button class="btn-icon" onclick="window.editJob(${job.id})">✏️</button>
                                        <button class="btn-icon delete" onclick="window.deleteJob(${job.id})">🗑️</button>
                                    </div>
                                </td>
                            </tr>`;
                    });
                    $('#jobs-table tbody').html(rows);
                    $('#jobs-table').DataTable({ pageLength: 10, language: { url: '//cdn.datatables.net/plug-ins/1.13.4/i18n/fr-FR.json' } });
                } catch(e) { console.error("Parsing error", e); }
            }
        });
    };

    window.openAddJob = function() {
        const form = document.getElementById('job-form');
        if (form) form.reset();
        $('#job-id').val('');
        $('#job-modal-title').text('Ajouter une offre');
        Admin.openModal('job-modal');
    };

    window.editJob = function(id) {
        $.ajax({
            url: 'assets/php/jobs/get_job_details.php',
            method: 'POST',
            data: { id: id },
            success: function(response) {
                try {
                    const job = JSON.parse(response);
                    $('#job-id').val(job.id);
                    $('#job-title').val(job.title);
                    $('#company-name').val(job.company_name);
                    $('#job-sector').val(job.sector);
                    $('#job-location').val(job.location);
                    $('#contract-type').val(job.contract_type);
                    $('#job-salary').val(job.salary);
                    $('#job-status').val(job.status);
                    $('#is-featured').prop('checked', job.is_featured == 1);
                    $('#job-description').val(job.description);
                    $('#job-requirements').val(job.requirements);
                    $('#job-modal-title').text('Modifier l\'offre');
                    Admin.openModal('job-modal');
                } catch(e) {}
            }
        });
    };

    window.saveJob = function() {
        const formData = {
            id: $('#job-id').val(),
            title: $('#job-title').val(),
            company_name: $('#company-name').val(),
            sector: $('#job-sector').val(),
            location: $('#job-location').val(),
            contract_type: $('#contract-type').val(),
            salary: $('#job-salary').val(),
            status: $('#job-status').val(),
            is_featured: $('#is-featured').is(':checked') ? 1 : 0,
            description: $('#job-description').val(),
            requirements: $('#job-requirements').val()
        };

        if(!formData.title || !formData.company_name) {
            Admin.toast("Veuillez remplir les champs obligatoires.", "warning");
            return;
        }

        $.ajax({
            url: 'assets/php/jobs/save_job.php',
            method: 'POST',
            data: formData,
            success: function(response) {
                if(response.trim() === "true") {
                    Admin.toast("L'offre a été enregistrée.", 'success');
                    Admin.closeModal('job-modal');
                    window.getJobs();
                } else {
                    Admin.toast(response, 'error');
                }
            }
        });
    };

    window.deleteJob = function(id) {
        Admin.confirmDelete(() => {
            $.ajax({
                url: 'assets/php/jobs/delete_job.php',
                method: 'POST',
                data: { id: id },
                success: function(response) {
                    if(response.trim() === "true") {
                        Admin.toast("L'offre a été supprimée.", 'success');
                        window.getJobs();
                    }
                }
            });
        });
    };

    $(document).ready(function() {
        window.getJobs();
    });
})();
</script>
</body>
</html>
