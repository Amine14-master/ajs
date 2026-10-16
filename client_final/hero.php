<?php
include 'includes/header.php';
?>



<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">

  <!-- =============================== HERO SECTION =============================== -->
  <div id="page-hero">
    <div class="section-header-bar">
      <div class="section-title-big">🦸 Section Hero</div>
      <button class="btn-primary-grad" onclick="saveHero()">💾 Sauvegarder</button>
    </div>
    <div class="row row-gap-20">
      <div class="col-lg-8">
        <div class="glass-card">
          <div class="card-header-custom">
            <div class="card-title-custom">
              <div class="title-icon">✏️</div> Hero Section Content
            </div>
          </div>

          <div class="card-body-custom">

            <!-- BADGE -->
            <div class="hero-field-row">
              <label class="form-label-custom">Badge événement</label>
              <input type="text" class="form-control-custom" value="March 15-17, 2026">
            </div>

            <!-- TITLE -->
            <div class="row g-3">
              <div class="col-md-8">
                <label class="form-label-custom">Titre principal</label>
                <input type="text" class="form-control-custom" value="Du 17 Au 19 Janvier">
              </div>
              <div class="col-md-4">
                <label class="form-label-custom">Texte en surbrillance</label>
                <input type="text" class="form-control-custom" value="2026">
              </div>
            </div>

            <!-- SUBTITLE -->
            <div class="hero-field-row">
              <label class="form-label-custom">Sous-titre</label>
              <input type="text" class="form-control-custom" value="Palais des expositions El Maabouda - Setif">
            </div>

            <!-- LOCATION AR -->
            <div class="hero-field-row">
              <label class="form-label-custom">Localisation (Arabe)</label>
              <input type="text" class="form-control-custom" value="قصر المعارض المعبودة - سطيف">
            </div>

            <div class="section-divider"></div>

            <!-- BUTTONS -->
            <div class="row g-3">

              <!-- <div class="col-md-6">
        <label class="form-label-custom">Bouton principal</label>
        <input type="text" class="form-control-custom" value="Buy Ticket">
      </div> -->
              <!-- 
      <div class="col-md-6">
        <label class="form-label-custom">Lien bouton principal</label>
        <input type="url" class="form-control-custom" value="#tickets">
      </div> -->

              <!-- <div class="col-md-6">
        <label class="form-label-custom">Bouton secondaire</label>
        <input type="text" class="form-control-custom" value="Learn More">
      </div> -->

              <!-- <div class="col-md-6">
        <label class="form-label-custom">Lien bouton secondaire</label>
        <input type="url" class="form-control-custom" value="#about">
      </div> -->

              <div class="col-md-12">
                <label class="form-label-custom">Bouton badge visiteur</label>
                <input type="text" class="form-control-custom" value="Obtenir badge visiteur">
              </div>

              <!-- <div class="col-md-6">
        <label class="form-label-custom">Lien badge visiteur</label>
        <input type="url" class="form-control-custom" value="#tickets">
      </div> -->

              <div class="col-md-12">
                <label class="form-label-custom">Bouton réserver stand</label>
                <input type="text" class="form-control-custom" value="Réserver un stand">
              </div>

              <!-- <div class="col-md-6">
        <label class="form-label-custom">Lien réserver stand</label>
        <input type="url" class="form-control-custom" value="#schedule">
      </div> -->

            </div>

          </div>
        </div>

      </div>
      <div class="col-lg-4">
        <div class="glass-card">
          <div class="card-header-custom">
            <div class="card-title-custom">
              <div class="title-icon">🖼️</div> Image Hero
            </div>
          </div>
          <div class="card-body-custom">
            <div class="upload-area" id="hero-img-area">
              <img id="hero-img-preview" class="upload-preview" alt="">
              <div class="upload-icon">🖼️</div>
              <div class="upload-text">Cliquez ou glissez une image<br><span style="font-size:11px;color:var(--text-muted);">PNG, JPG, WebP (max 5MB)</span>
              </div>
              <br/>
              <input type="file" id="hero-img-input" accept="image/*" style="display:none">
            </div>
            <!-- <div class="mt-3">
                            <label class="form-label-custom">URL Alternative</label>
                            <input type="url" class="form-control-custom" placeholder="https://...">
                        </div> -->
            <div class="mt-3">
              <img src="assets/images/hero/hero.png" class="hero-admin-preview" />
              <style>
                .hero-admin-preview {
                  width: 100%;
                  max-width: 350px;
                  height: auto;
                  object-fit: cover;
                  border-radius: 14px;
                  box-shadow: 0 8px 20px rgba(0, 0, 0, .08);
                  margin: auto;
                  display: block;
                }
              </style>
            </div>
            <div class="mt-3">
              <label class="form-label-custom">Alt Text (SEO)</label>
              <input type="text" class="form-control-custom" value="Algeria Job Summit 2026">
            </div>
          </div>
        </div>
        <!-- <div class="glass-card mt-4">
                    <div class="card-header-custom">
                        <div class="card-title-custom"><div class="title-icon">⏳</div> Compte à rebours</div>
                    </div>
                    <div class="card-body-custom">
                        <div class="mb-3">
                            <label class="form-label-custom">Date de l'événement</label>
                            <input type="date" class="form-control-custom" value="2026-10-15">
                        </div>
                        <div class="flex-center gap-8">
                            <label class="toggle-switch">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                            <span style="font-size:13px;color:var(--text-gray);">Afficher le compte à rebours</span>
                        </div>
                    </div>
                </div> -->
      </div>
    </div>
  </div>
</main>

<?php
include('includes/footer.php');
?>
</body>
</html>
