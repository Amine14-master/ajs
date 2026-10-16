<!-- ======== TOAST CONTAINER ======== -->
<div class="toast-container" id="toast-container"></div>
<!-- ======== SCRIPTS ======== -->
<!-- jQuery -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
<!-- jQuery UI (drag & drop) -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/jqueryui/1.13.2/jquery-ui.min.js"></script>
<!-- Bootstrap 5 -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/js/bootstrap.bundle.min.js"></script>
<!-- DataTables -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/datatables/1.10.21/js/jquery.dataTables.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/datatables/1.10.21/js/dataTables.bootstrap5.min.js"></script>
<!-- Chart.js -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js"></script>
<script src="https://code.jquery.com/ui/1.13.2/jquery-ui.min.js"></script>
<!-- Admin JS -->
<script src="./assets/js/admin.js?v=<?= time() ?>"></script>
<script src="./assets/js/sections.js?v=<?= time() ?>"></script>

<script>
// Extra init
document.addEventListener('DOMContentLoaded', () => {
    // Image uploads for hero and about
    Admin.setupImageUpload('hero-img-input','hero-img-preview','hero-img-area');
     Admin.setupImageUpload('sponsor-img-input','sponsor-img-preview','sponsor-img-area');
          Admin.setupImageUpload('sponsor-img-input-edit','sponsor-img-preview-edit','sponsor-img-area-edit');
    Admin.setupImageUpload('about-img-input','about-img-preview','about-img-area');

    // Feature tags input
    const fi = document.getElementById('feature-input');
    if (fi) {
        fi.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && fi.value.trim()) {
                e.preventDefault();
                const tag = document.createElement('span');
                tag.className = 'feature-tag';
                tag.textContent = '✅ ' + fi.value.trim() + ' ✕';
                tag.onclick = function() { this.remove(); };
                document.getElementById('features-list').appendChild(tag);
                fi.value = '';
            }
        });
    }

    // Animate stat values on dashboard
    document.querySelectorAll('.stat-value').forEach(el => {
        el.style.animation = 'fadeInUp 0.6s ease';
    });
});
</script>

