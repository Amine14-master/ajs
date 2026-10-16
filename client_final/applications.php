<?php
    include 'includes/header.php';
?>

<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">

    <!-- =============================== APPLICATIONS SECTION =============================== -->
    <div id="page-applications">
        <div class="section-header-bar">
            <div>
                <div class="section-title-big">📄 Candidatures</div>
                <div class="text-dim mt-1" style="font-size: 13px;">Gérez les réponses aux offres d'emploi</div>
            </div>
            <button class="btn-primary-grad" onclick="loadApplications()">
                <span>🔄 Actualiser</span>
            </button>
        </div>

        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="applicationsTable" class="custom-table" style="width:100%">
                        <thead>
                            <tr>
                                <th>Candidat</th>
                                <th>Offre d'emploi</th>
                                <th>Contact</th>
                                <th>Date d'envoi</th>
                                <th>CV</th>
                                <th class="text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="applicationsList">
                            <!-- JS loaded -->
                        </tbody>
                    </table>
                </div>
                
                <div id="noResults" class="d-none text-center py-5">
                    <div style="font-size: 60px; margin-bottom: 24px; filter: grayscale(1); opacity: 0.7;">📂</div>
                    <h5 class="text-light fw-700">Aucune candidature</h5>
                    <p class="text-muted">Les nouvelles candidatures apparaîtront ici dès qu'un visiteur postule.</p>
                </div>
            </div>
        </div>
    </div>

</main>

<!-- JS for loading applications -->
<script>
document.addEventListener('DOMContentLoaded', function() {
    loadApplications();
});

function loadApplications() {
    const tbody = document.getElementById('applicationsList');
    const noRes = document.getElementById('noResults');
    
    tbody.innerHTML = `<tr><td colspan="6" class="text-center py-5">
        <div class="spinner-border text-primary" role="status" style="width: 2rem; height: 2rem;"></div>
        <div class="mt-3 text-muted" style="font-size: 13px; font-weight: 600;">Récupération des candidatures...</div>
    </td></tr>`;

    fetch('assets/php/jobs/get_applications.php')
    .then(r => r.json())
    .then(data => {
        tbody.innerHTML = '';
        if (!Array.isArray(data) || data.length === 0) {
            noRes.classList.remove('d-none');
            return;
        }
        noRes.classList.add('d-none');
        
        data.forEach(app => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>
                    <div class="d-flex align-items-center gap-3">
                        <div style="width: 38px; height: 38px; border-radius: 10px; background: var(--gradient-primary); color: white; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 14px; box-shadow: 0 4px 12px rgba(99,102,241,0.2);">
                            ${app.full_name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <div style="font-weight: 700; color: var(--text-light); line-height: 1.2;">${app.full_name}</div>
                            <div style="font-size: 12px; color: var(--text-dim); margin-top: 2px;">${app.email}</div>
                        </div>
                    </div>
                </td>
                <td>
                    <div style="color: var(--text-light); font-weight: 600;">${app.job_title}</div>
                    <div style="font-size: 11px; color: var(--color-primary); font-weight: 700; text-transform: uppercase; letter-spacing: 0.02em; margin-top: 2px;">${app.company}</div>
                </td>
                <td>
                    <div style="font-size: 13px; color: var(--text-gray); font-weight: 500; display: flex; align-items: center; gap: 6px;">
                        <span style="opacity: 0.6;">📞</span> ${app.phone}
                    </div>
                </td>
                <td>
                    <div style="font-size: 12px; color: var(--text-muted); font-weight: 500;">
                        ${new Date(app.applied_at).toLocaleDateString('fr-FR', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric'
                        })}
                    </div>
                </td>
                <td>
                    <a href="../${app.cv_path}" target="_blank" class="btn-glass p-2 px-3" style="text-decoration:none; font-size:11px; display:inline-flex; align-items:center; gap:8px;">
                        <span style="font-size: 16px; color: var(--color-danger); opacity: 0.8;">📄</span>
                        <span style="font-weight: 700; color: var(--text-light);">VOIR CV</span>
                    </a>
                </td>
                <td class="text-end">
                    <button onclick="deleteApplication(${app.id})" class="btn-icon delete" title="Supprimer la candidature">
                        🗑️
                    </button>
                </td>
            `;
            tbody.appendChild(tr);
        });
    })
    .catch(err => {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center py-5 text-danger">⚠️ Erreur lors de la récupération des données.</td></tr>';
    });
}

function deleteApplication(id) {
    Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: "Cette action supprimera définitivement la candidature et le fichier CV associé.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'Oui, supprimer !',
        cancelButtonText: 'Annuler',
        background: 'var(--bg-sidebar)',
        color: 'var(--text-light)',
        backdrop: `rgba(2, 6, 23, 0.4) blur(4px)`
    }).then((result) => {
        if (result.isConfirmed) {
            const formData = new FormData();
            formData.append('id', id);

            fetch('assets/php/jobs/delete_application.php', {
                method: 'POST',
                body: formData
            })
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    Swal.fire({
                        title: 'Supprimé !',
                        text: 'La candidature a été supprimée.',
                        icon: 'success',
                        background: 'var(--bg-sidebar)',
                        color: 'var(--text-light)'
                    });
                    loadApplications();
                } else {
                    Swal.fire('Erreur', data.message || 'Une erreur est survenue.', 'error');
                }
            });
        }
    });
}
</script>

<?php include 'includes/footer.php'; ?>
</body>
</html>
