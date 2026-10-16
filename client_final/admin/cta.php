<?php
    include 'includes/header.php';
?>



<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">



    <!-- =============================== CTA SECTION =============================== -->
    <div id="page-cta" >
        <div class="section-header-bar">
            <div class="section-title-big">📣 Call to Action</div>
            <button class="btn-primary-grad" onclick="saveCTA()">💾 Sauvegarder</button>
        </div>
        <div class="row row-gap-20">
            <div class="col-lg-6">
                <div class="glass-card h-100">
                    <div class="card-header-custom">
                        <div class="card-title-custom"><div class="title-icon">✏️</div> Contenu CTA</div>
                    </div>
                    <div class="card-body-custom">
                        <div class="mb-3">
                            <label class="form-label-custom">Titre</label>
                            <input type="text" id="cta-title" class="form-control-custom" value="Réservez votre place dès maintenant !" oninput="updateCTAPreview()">
                        </div>
                        <div class="mb-3">
                            <label class="form-label-custom">Sous-titre</label>
                            <input type="text" id="cta-subtitle" class="form-control-custom" value="Ne manquez pas l'événement emploi de l'année. Places limitées !" oninput="updateCTAPreview()">
                        </div>
                        <div class="mb-3">
                            <label class="form-label-custom">Texte du bouton</label>
                            <input type="text" id="cta-btn-text" class="form-control-custom" value="S'inscrire Maintenant" oninput="updateCTAPreview()">
                        </div>
                        <div class="mb-3">
                            <label class="form-label-custom">Lien du bouton</label>
                            <input type="url" class="form-control-custom" value="#tickets">
                        </div>
                        <div class="mb-3">
                            <label class="form-label-custom">Bouton secondaire</label>
                            <input type="text" class="form-control-custom" value="En savoir plus" placeholder="Laisser vide pour masquer">
                        </div>
                        <div class="flex-center gap-8 mt-3">
                            <label class="toggle-switch">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                            <span style="font-size:13px;color:var(--text-gray);">Afficher compte à rebours dans le CTA</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="col-lg-6">
                <div class="glass-card h-100">
                    <div class="card-header-custom">
                        <div class="card-title-custom"><div class="title-icon">👁️</div> Aperçu en direct</div>
                    </div>
                    <div class="card-body-custom">
                        <div class="cta-preview-box">
                            <div class="cta-preview-title" id="cta-preview-title">Réservez votre place dès maintenant !</div>
                            <div class="cta-preview-sub" id="cta-preview-sub">Ne manquez pas l'événement emploi de l'année. Places limitées !</div>
                            <button class="btn-primary-grad" id="cta-preview-btn">S'inscrire Maintenant</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

</main>

<?php
    include('includes/footer.php');
?>
</body>
</html>
