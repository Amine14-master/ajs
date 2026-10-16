<?php include 'includes/header.php'; ?>

<main class="main-content">

<!-- =============================== ABOUT SECTION =============================== -->
<div id="page-about">

    <div class="section-header-bar">
        <div class="section-title-big">ℹ️ Section About</div>
        <button class="btn-primary-grad" onclick="saveAbout()">💾 Sauvegarder</button>
    </div>

    <div class="row row-gap-20">

        <!-- LEFT CONTENT -->
        <div class="col-lg-7">

            <div class="glass-card">
                <div class="card-header-custom">
                    <div class="card-title-custom">
                        <div class="title-icon">📝</div>
                        Texte section
                    </div>
                </div>

                <div class="card-body-custom">

                    <div class="mb-3">
                        <label class="form-label-custom">Section tag</label>
                        <input type="text" class="form-control-custom" value="Pourquoi participer ?">
                    </div>

                    <div class="mb-3">
                        <label class="form-label-custom">Titre</label>
                        <input type="text" class="form-control-custom" value="Découvrez les avantages">
                    </div>

                    <div class="mb-3">
                        <label class="form-label-custom">Description</label>
                        <textarea class="form-control-custom" rows="3">Rejoignez-nous pour des conférences, networking et innovations uniques dans votre domaine.</textarea>
                    </div>

                </div>
            </div>

            <!-- FEATURES -->
            <div class="glass-card mt-4">
                <div class="card-header-custom">
                    <div class="card-title-custom">
                        <div class="title-icon">⭐</div>
                        Avantages (features)
                    </div>
                </div>

                <div class="card-body-custom">

                    <!-- Feature 1 -->
                    <div class="mb-4">
                        <label class="form-label-custom">Feature 1 - Icône</label>
                        <input type="text" class="form-control-custom" value="fas fa-hands-helping">

                        <label class="form-label-custom mt-2">Titre</label>
                        <input type="text" class="form-control-custom" value="Networking">

                        <label class="form-label-custom mt-2">Description</label>
                        <textarea class="form-control-custom" rows="2">Rencontrez des experts et développez votre réseau professionnel.</textarea>
                    </div>

                    <!-- Feature 2 -->
                    <div class="mb-4">
                        <label class="form-label-custom">Feature 2 - Icône</label>
                        <input type="text" class="form-control-custom" value="fas fa-network-wired">

                        <label class="form-label-custom mt-2">Titre</label>
                        <input type="text" class="form-control-custom" value="Inspiration">

                        <label class="form-label-custom mt-2">Description</label>
                        <textarea class="form-control-custom" rows="2">Découvrez des idées et innovations qui transformeront votre activité.</textarea>
                    </div>

                    <!-- Feature 3 -->
                    <div class="mb-4">
                        <label class="form-label-custom">Feature 3 - Icône</label>
                        <input type="text" class="form-control-custom" value="fas fa-microphone">

                        <label class="form-label-custom mt-2">Titre</label>
                        <input type="text" class="form-control-custom" value="Conférences">

                        <label class="form-label-custom mt-2">Description</label>
                        <textarea class="form-control-custom" rows="2">Assistez à des présentations de leaders de l'industrie.</textarea>
                    </div>

                </div>
            </div>

        </div>

        <!-- RIGHT SIDE -->
        <div class="col-lg-5">

            <!-- IMAGE -->
            <div class="glass-card mb-4">
                <div class="card-header-custom">
                    <div class="card-title-custom">
                        <div class="title-icon">🖼️</div>
                        Image section
                    </div>
                </div>

                <div class="card-body-custom">
                    <div class="upload-area" id="about-img-area">
                        <img id="about-img-preview" class="upload-preview" alt="">
                        <div class="upload-icon">📸</div>
                        <div class="upload-text">Cliquez ou glissez une image</div>
                        <input type="file" id="about-img-input" accept="image/*" style="display:none">
                    </div>

                      <div class="mt-3">
              <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800" class="hero-admin-preview" />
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
                </div>
            </div>

            <!-- BADGE IMAGE -->
            <div class="glass-card">
                <div class="card-header-custom">
                    <div class="card-title-custom">
                        <div class="title-icon">🏷️</div>
                        Badge sur image
                    </div>
                </div>

                <div class="card-body-custom">

                    <div class="mb-3">
                        <label class="form-label-custom">Nombre</label>
                        <input type="text" class="form-control-custom" value="3000+">
                    </div>

                    <div class="mb-3">
                        <label class="form-label-custom">Texte</label>
                        <input type="text" class="form-control-custom" value="Attendees">
                    </div>

                    <div class="mb-3">
                        <label class="form-label-custom">Icône</label>
                        <input type="text" class="form-control-custom" value="fas fa-users">
                    </div>

                </div>
            </div>

        </div>

    </div>

</div>
</main>

<?php include('includes/footer.php'); ?>
</body>
</html>
