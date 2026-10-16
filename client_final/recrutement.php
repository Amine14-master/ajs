<?php

include 'includes/header.php';


?>
 <link rel="stylesheet"  href="assets/css/recrutement.css" />
 <link rel="stylesheet" href="assets/css/button-hovers.css" />

    <!-- Hero Area -->
    <section class="recruitment-hero">
      <div class="container text-center">
        <div class="hero-chip mb-3" data-reveal>
          <i class="bi bi-briefcase-fill me-2"></i>
          <span data-i18n="rec_hero_chip">Talent & Recruitment Hub</span>
        </div>
        <h1 class="display-3 fw-800 mb-4" data-reveal data-reveal-delay="100">
          Find Your Next <span class="text-gradient">Opportunity</span>
        </h1>
        <p class="lead text-muted mx-auto mb-5" style="max-width: 700px;" data-reveal data-reveal-delay="200">
          Connect directly with industry leaders and innovative startups at the Algeria Job Summit 2026. Your career trajectory starts here.
        </p>
      </div>
    </section>

    <!-- Filter & Search -->
    <section class="filter-section">
      <div class="container">
        <div class="search-glass-wrap" data-reveal>
          <div class="search-box-modern">
            <i class="bi bi-search"></i>
            <input type="text" id="searchInput" placeholder="Search by job title, company, or skills..." onkeyup="filterJobs()">
            <button class="btn-search-main" onclick="filterJobs()">
              <span data-i18n="rec_search_btn">Search</span>
            </button>
          </div>
        </div>
        
        <div class="sector-chips mt-4" data-reveal data-reveal-delay="100">
          <div class="d-flex flex-wrap justify-content-center gap-2">
            <span class="sector-chip active" data-sector="all">All Sectors</span>
            <span class="sector-chip" data-sector="technologiedigital">Tech & IT</span>
            <span class="sector-chip" data-sector="financeassurance">Finance</span>
            <span class="sector-chip" data-sector="industrieenergie">Industry</span>
            <span class="sector-chip" data-sector="commerce&distribution">Retail</span>
            <span class="sector-chip" data-sector="santepharma">Health</span>
          </div>
        </div>
      </div>
    </section>

    <!-- JS code update -->
    <script>
      function openApplyModal(id, title, company) {
        document.getElementById('modal-job-id').value = id;
        document.getElementById('modal-job-title').innerText = title;
        document.getElementById('modal-company-name').innerText = company;
        var myModal = new bootstrap.Modal(document.getElementById('applyModal'));
        myModal.show();
      }

      document.getElementById('cvInput').addEventListener('change', function() {
        document.getElementById('fileName').innerText = this.files[0] ? this.files[0].name : '';
      });

      document.getElementById('applyForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        
        // Show loading
        const btn = this.querySelector('button[type="submit"]');
        const originalBtnText = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Envoi en cours...';

        fetch('assets/php/jobs/apply.php', {
          method: 'POST',
          body: formData
        })
        .then(response => response.text())
        .then(data => {
          if (data.trim() === 'success') {
            Swal.fire({
              title: 'Candidature Envoyée !',
              text: 'Votre CV a été transmis avec succès à l\'entreprise.',
              icon: 'success',
              confirmButtonColor: '#667eea'
            });
            bootstrap.Modal.getInstance(document.getElementById('applyModal')).hide();
            this.reset();
            document.getElementById('fileName').innerText = '';
          } else {
            Swal.fire('Erreur', data, 'error');
          }
        })
        .catch(error => {
          console.error('Error:', error);
          Swal.fire('Erreur', 'Une erreur est survenue lors de l\'envoi.', 'error');
        })
        .finally(() => {
          btn.disabled = false;
          btn.innerHTML = originalBtnText;
        });
      });
    </script>


    <!-- Jobs -->
    <section class="jobs-section">
      <div class="container">
        <div class="row g-4" id="jobsGrid">
          <?php
          $jobs = [];
          $db_error = false;

          if (isset($db_connected) && $db_connected) {
              try {
                  $bdd = new PDO(
                      "mysql:host=" . DB_SERVER . ";dbname=" . DB_NAME . ";charset=utf8mb4",
                      DB_USER,
                      DB_PASS,
                      [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
                  );
                  $stmt = $bdd->query("SELECT * FROM jobs WHERE status = 'open' ORDER BY is_featured DESC, created_at DESC");
                  $jobs = $stmt->fetchAll(PDO::FETCH_ASSOC);
              } catch (Exception $e) {
                  $db_error = true;
              }
          } else {
              $db_error = true;
          }

          // If no jobs or DB error, show demo jobs for preview
          if ($db_error || count($jobs) === 0) {
              $jobs = [
                  [
                      'id' => 0,
                      'title' => 'Project Manager - Construction',
                      'company_name' => 'Cosider Group',
                      'contract_type' => 'CDI',
                      'location' => 'Alger',
                      'description' => 'Supervision de projets d\'infrastructure majeurs à travers le pays. Expérience de 5 ans minimum requise.',
                      'is_featured' => 1,
                      'sector' => 'industrieenergie',
                      'salary' => '120k - 150k DZD'
                  ],
                  [
                      'id' => 0,
                      'title' => 'Développeur Fullstack Senior',
                      'company_name' => 'Digital Summit Tech',
                      'contract_type' => 'CDI',
                      'location' => 'Sétif',
                      'description' => 'Rejoignez notre équipe agile pour construire les prochaines solutions SaaS de la région.',
                      'is_featured' => 0,
                      'sector' => 'technologiedigital',
                      'salary' => 'Confis.'
                  ],
                  [
                      'id' => 0,
                      'title' => 'Chargé de Clientèle Senior',
                      'company_name' => 'BNA Banque',
                      'contract_type' => 'CDI',
                      'location' => 'Oran',
                      'description' => 'Gestion d\'un portefeuille de clients corporate et accompagnement financier.',
                      'is_featured' => 0,
                      'sector' => 'financeassurance',
                      'salary' => '90k DZD'
                  ]
              ];
              
              if ($db_error) {
                  echo '<div class="col-12 text-center mb-4"><span class="badge bg-warning text-dark"><i class="fas fa-exclamation-triangle me-1"></i> Mode Aperçu : Base de données non connectée</span></div>';
              }
          }

          foreach ($jobs as $index => $job) {
              $delay = ($index % 3) * 100;
              $featured = ($job['is_featured'] == 1) ? '<span class="featured-badge">⭐ Featured</span>' : '';
              $sector_class = strtolower(str_replace([' ', '&'], ['', ''], $job['sector']));
              $initial = strtoupper(substr($job['company_name'], 0, 1));
              
              $colors = [
                'linear-gradient(135deg,#667eea,#764ba2)',
                'linear-gradient(135deg,#f093fb,#f5576c)',
                'linear-gradient(135deg,#4facfe,#00f2fe)',
                'linear-gradient(135deg,#f7971e,#ffd200)',
                'linear-gradient(135deg,#11998e,#38ef7d)'
              ];
              $color = $colors[ord($initial) % count($colors)];

              echo '
              <div class="col-md-6 col-lg-4 job-col" data-sector="'.$sector_class.'" data-aos="fade-up" data-aos-delay="'.$delay.'">
                <div class="job-card">
                  '.$featured.'
                  <div class="job-header">
                    <div class="company-logo" style="background: '.$color.';">'.$initial.'</div>
                    <div class="job-meta">
                      <h3>'.htmlspecialchars($job['title']).'</h3>
                      <span class="company-name">'.htmlspecialchars($job['company_name']).'</span>
                    </div>
                  </div>
                  <div class="job-tags">
                    <span class="job-tag tag-type">'.$job['contract_type'].'</span>
                    <span class="job-tag tag-location"><i class="fas fa-map-marker-alt me-1"></i> '.htmlspecialchars($job['location']).'</span>
                  </div>
                  <p class="job-description">'.htmlspecialchars($job['description']).'</p>
                  <div class="job-footer">
                    <span class="job-salary">'.($job['salary'] ? '<i class="fas fa-money-bill-wave"></i> '.htmlspecialchars($job['salary']) : '').'</span>
                    <button onclick="openApplyModal('.$job['id'].', \''.addslashes($job['title']).'\', \''.addslashes($job['company_name']).'\')" class="btn-apply"><i class="fas fa-paper-plane"></i> Postuler</button>
                  </div>
                </div>
              </div>';
          }
          ?>
        </div>
        <div id="noJobResults" class="text-center py-5" style="display:none;">
          <i class="fas fa-search" style="font-size:3rem; color: var(--text-muted); margin-bottom:16px;"></i>
          <p style="color: var(--text-gray);">Aucun poste trouvé pour cette recherche.</p>
        </div>
      </div>
    </section>

    <!-- Postuler Modal -->
    <div class="modal fade" id="applyModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered">
        <div class="modal-content glass-morphism border-0">
          <div class="modal-header border-0 pb-0">
            <h5 class="modal-title text-white fw-bold"><i class="fas fa-paper-plane me-2 text-accent"></i> Postuler à l'offre</h5>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body pt-3">
            <div class="apply-job-info mb-4 p-3 rounded-3" style="background: rgba(255,255,255,0.05);">
                <h6 id="modal-job-title" class="text-primary mb-1 fw-bold">...</h6>
                <p id="modal-company-name" class="text-white-50 small mb-0">...</p>
            </div>
            <form id="applyForm">
              <input type="hidden" name="job_id" id="modal-job-id">
              <div class="mb-3">
                <label class="form-label text-white-50 small">Nom Complet</label>
                <input type="text" class="form-control bg-dark border-secondary text-white" name="full_name" required>
              </div>
              <div class="mb-3">
                <label class="form-label text-white-50 small">Email</label>
                <input type="email" class="form-control bg-dark border-secondary text-white" name="email" required>
              </div>
              <div class="mb-3">
                <label class="form-label text-white-50 small">Téléphone</label>
                <input type="tel" class="form-control bg-dark border-secondary text-white" name="phone" required>
              </div>
              <div class="mb-4">
                <label class="form-label text-white-50 small">Votre CV (PDF)</label>
                <div class="cv-upload-box">
                    <input type="file" name="cv_file" id="cvInput" accept=".pdf" required style="display:none">
                    <label for="cvInput" class="upload-label">
                        <i class="fas fa-cloud-upload-alt mb-2" style="font-size: 1.5rem;"></i>
                        <span>Cliquez pour choisir votre CV</span>
                        <small class="d-block text-muted mt-1">(Max 5 Mo, Format PDF)</small>
                    </label>
                    <div id="fileName" class="text-accent small mt-2 fw-bold"></div>
                </div>
              </div>
              <button type="submit" class="btn-primary-grad w-100 py-3 rounded-pill fw-bold shadow-lg">
                <i class="fas fa-check-circle me-2"></i> Envoyer ma candidature
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>


    <!-- CTA -->
    <section class="cta-banner" data-aos="fade-up">
      <div class="container">
        <h2>Vous recrutez ? <span style="background: var(--gradient-secondary); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">Exposez vos offres</span></h2>
        <p>Rejoignez les entreprises partenaires du Algeria Job Summit et rencontrez les meilleurs talents algériens.</p>
        <a href="exposants.html" class="btn-cta-outline"><i class="fas fa-building"></i> Devenir exposant</a>
      </div>
    </section>
<?php
include 'includes/footer.php';
?>
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/gsap.min.js"></script>
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
    <script>
      window.addEventListener('load', () => setTimeout(() => document.querySelector('.loading-screen').classList.add('hidden'), 1200));
      AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true });
      $(window).on('scroll', function() {
        const s = $(window).scrollTop();
        s >= 100 ? $('#mainNav').addClass('scrolled') : $('#mainNav').removeClass('scrolled');
        s >= 500 ? $('#backToTop').addClass('visible') : $('#backToTop').removeClass('visible');
        $('.scroll-progress').css('width', (s / ($(document).height() - $(window).height()) * 100) + '%');
      });
      $('#backToTop').on('click', () => $('html,body').animate({ scrollTop: 0 }, 600));

      // Sector filter
      document.querySelectorAll('.tag[data-sector]').forEach(tag => {
        tag.addEventListener('click', function() {
          document.querySelectorAll('.tag[data-sector]').forEach(t => t.classList.remove('active'));
          this.classList.add('active');
          const sector = this.dataset.sector;
          let visible = 0;
          document.querySelectorAll('.job-col').forEach(col => {
            const show = sector === 'all' || col.dataset.sector === sector;
            col.style.display = show ? '' : 'none';
            if (show) visible++;
          });
          document.getElementById('noJobResults').style.display = visible === 0 ? 'block' : 'none';
        });
      });

      // Search filter
      function filterJobs() {
        const q = document.getElementById('searchInput').value.toLowerCase();
        let visible = 0;
        document.querySelectorAll('.job-col').forEach(col => {
          const text = col.innerText.toLowerCase();
          const show = text.includes(q);
          col.style.display = show ? '' : 'none';
          if (show) visible++;
        });
        document.getElementById('noJobResults').style.display = visible === 0 ? 'block' : 'none';
      }
      document.getElementById('searchInput').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') filterJobs();
      });
    </script>
  </body>
</html>
