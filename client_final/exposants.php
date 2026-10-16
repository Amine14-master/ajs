<?php

include 'includes/header.php';


?>

<link rel="stylesheet" href="assets/css/exposants.css?v=<?php echo time(); ?>" />
<link rel="stylesheet" href="assets/css/register-success-modal.css" />
<link rel="stylesheet" href="assets/css/button-hovers.css" />
<style>
  .sponsor-logo-box{
    background: rgba(255,255,255,.92);
    border: 1px solid rgba(31,58,86,.12);
    border-radius: 18px;
    min-height: 146px;
    display:flex; align-items:center; justify-content:center;
    padding: 18px;
    box-shadow: 0 10px 26px rgba(31,58,86,.08);
    transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease;
  }
  .sponsor-logo-box:hover{
    transform: translateY(-6px);
    border-color: rgba(31,58,86,.25);
    box-shadow: 0 20px 42px rgba(31,58,86,.14);
  }
  .sponsor-logo-box img{
    max-width: 100%;
    max-height: 92px;
    object-fit: contain;
    filter: none;
    opacity: 1;
    transition: all .28s ease;
  }
  .sponsor-logo-box:hover img{ filter: none; opacity: 1; transform: scale(1.04); }

  /* ══ Hero Header Overrides ══ */
  .page-hero-badge{
    color: #ffffffff !important;
    border-color: rgba(250, 204, 21, 0.4) !important;
  }
  .page-hero-badge span, 
  .page-hero-badge i {
    color: #f7f7f7ff !important;
  }

  .btn-cta,
  .btn-cta span,
  .btn-cta i {
    color: #ffffff !important;
  }
</style>
<!-- ══ Hero ══ -->
<section class="page-hero">
  <div class="container position-relative">
    <div class="page-hero-badge" data-aos="fade-down" style="color: #ffffffff !important; border-color: rgba(250, 204, 21, 0.45) !important;">
      <i class="fas fa-store" style="color: #ffffffff !important;"></i> 
      <span data-i18n="expo_hero_badge" style="color: #ffffffff !important;">Devenez Exposant – Algeria Job Summit 2026</span>
    </div>
    <h1 data-aos="fade-up" data-aos-delay="100" data-i18n="expo_hero_title">Exposez au Algeria Job Summit<span></span></h1>
    <p data-aos="fade-up" data-aos-delay="200" data-i18n="expo_hero_desc">Rencontrez des milliers de talents, renforcez votre marque employeur et développez votre réseau lors de l'événement emploi N°1 en Algérie.</p>
    <div class="mt-4 d-flex flex-wrap justify-content-center gap-3" data-aos="fade-up" data-aos-delay="300">
      <a href="assets/uploads/book event Exposant _ AJS ALGER 2026.pptx (4).pdf" download class="btn btn-cta" style="color: #ffffff !important;">
        <i class="fas fa-download me-2" style="color: #ffffff !important;"></i> 
        <span data-i18n="expo_hero_cta_packs" style="color: #ffffff !important;">Book Event</span>
      </a>
    </div>
  </div>
</section>


<!-- ══ Benefits ══ -->
<section class="benefits-section">
  <div class="container">
    <div class="text-center mb-5">
      <h2 class="section-title" data-aos="fade-up" data-aos-delay="100" data-i18n="expo_benefits_title">Pourquoi exposer au <span>AJS 2026 ?</span></h2>
    </div>
    <div class="row g-4">
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="0">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: var(--gradient-blue);"><i class="fas fa-users"></i></div>
          <h4 data-i18n="expo_benefit1_title">Accès à un Large Vivier de Talents</h4>
          <p data-i18n="expo_benefit1_text">Rencontrez face-à-face plus de 5 000 candidats qualifiés : ingénieurs, étudiants, techniciens, cadres en reconversion — tous motivés et prêts à postuler.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="100">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: var(--gradient-orange);"><i class="fas fa-bullhorn"></i></div>
          <h4 data-i18n="expo_benefit2_title">Visibilité & Marque Employeur</h4>
          <p data-i18n="expo_benefit2_text">Renforcez votre image auprès des futurs talents grâce à votre stand, votre présence dans le programme officiel et nos canaux digitaux partenaires.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: var(--gradient-secondary);"><i class="fas fa-handshake"></i></div>
          <h4 data-i18n="expo_benefit3_title">Networking B2B & Institutionnel</h4>
          <p data-i18n="expo_benefit3_text">Rencontrez d'autres entreprises, des institutions académiques, des fonds d'investissement et des partenaires potentiels lors des soirées networking exclusives.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="0">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: linear-gradient(135deg,#11998e,#38ef7d);"><i class="fas fa-chalkboard-teacher"></i></div>
          <h4 data-i18n="expo_benefit4_title">Prise de Parole & Conférences</h4>
          <p data-i18n="expo_benefit4_text">Positionnez votre entreprise comme un leader de l'emploi en animant une conférence ou un atelier devant un public ciblé et qualifié.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="100">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: linear-gradient(135deg,#f7971e,#ffd200);"><i class="fas fa-chart-bar"></i></div>
          <h4 data-i18n="expo_benefit5_title">Rapports & Données Candidats</h4>
          <p data-i18n="expo_benefit5_text">Recevez un rapport post-événement détaillé : profils des candidats rencontrés, statistiques de visite et mesure de l'impact de votre stand.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: linear-gradient(135deg,#a18cd1,#fbc2eb);"><i class="fas fa-concierge-bell"></i></div>
          <h4 data-i18n="expo_benefit6_title">Accompagnement Dédié</h4>
          <p data-i18n="expo_benefit6_text">Un chargé de compte vous accompagne de la réservation à l'installation de votre stand, en passant par la logistique et la communication pré-événement.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ══ Packs / Pricing ══ -->
<section class="packs-section" id="packs">
  <div class="container">
    <div class="text-center mb-5">
      <div class="section-label-expo" data-aos="fade-up"><i class="fas fa-box-open"></i> <span data-i18n="expo_packs_label">Nos Offres</span></div>
      <h2 class="section-title-expo" data-aos="fade-up" data-aos-delay="100" data-i18n="expo_packs_title">Choisissez votre Pack Exposant <span></span></h2>
      <p class="section-subtitle-expo" data-aos="fade-up" data-aos-delay="200" data-i18n="expo_packs_subtitle">Des formules adaptées à chaque type d'organisation</p>
    </div>

    <div class="row g-4 align-items-stretch" id="packsContainer">
    </div>


  </div>
</section>

<!-- ══ Exposants logos (from DB) ══ -->
<section class="partners-section" id="our-exhibitors" style="background:#f8fafc;">
  <div class="container py-5">
    <div class="text-center mb-5">
      <div class="section-label-expo" data-aos="fade-up"><i class="fas fa-building"></i> <span data-i18n="expo_list_label">Exposants</span></div>
      <h2 class="section-title-expo" data-aos="fade-up" data-aos-delay="100" data-i18n="expo_list_title">Nos Exposants Confirmés <span></span></h2>
      <p class="section-subtitle-expo" data-aos="fade-up" data-aos-delay="200" data-i18n="expo_list_subtitle">Entreprises et institutions présentes au salon</p>
    </div>
    <div class="row row-cols-2 row-cols-md-4 row-cols-lg-5 g-4 justify-content-center" id="exhibitorGrid">
      <!-- injected by JS -->
    </div>
  </div>
</section>




<!-- ══ Registration Form ══ -->
<section class="form-section expo-reg-section" id="inscription">
  <div class="container">

    <!-- Section Header -->
    <div class="text-center mb-5">
      <div class="expo-section-badge" data-aos="fade-up">
        <i class="fas fa-store"></i> <span data-i18n="expo_form_badge">Inscription Exposant</span>
      </div>
      <h2 class="expo-section-title" data-aos="fade-up" data-aos-delay="100">
        <span data-i18n="expo_form_title">Réservez votre stand</span>
      </h2>
      <p class="expo-section-subtitle" data-aos="fade-up" data-aos-delay="200" style="color:#262626" data-i18n="expo_form_subtitle">
        Remplissez le formulaire ci-dessous — notre équipe vous contactera sous <strong>48h</strong> pour finaliser votre réservation.
      </p>
    </div>

    <div class="form-wrapper">

      <!-- ── Main form card ── -->
      <div class="expo-form-card" data-aos="fade-up" data-aos-delay="100">

        <!-- Card top bar -->
        <div class="expo-form-topbar">
          <div class="expo-form-topbar-left">
            <div class="expo-form-topbar-icon"><i class="fas fa-building"></i></div>
            <div>
              <div class="expo-form-topbar-title" data-i18n="expo_form_card_title">Formulaire Exposant</div>
              <div class="expo-form-topbar-sub">Algeria Job Summit 2026</div>
            </div>
          </div>
          <div class="expo-form-topbar-badge">
            <i class="fas fa-lock me-1"></i> <span data-i18n="expo_form_card_badge">Sécurisé</span>
          </div>
        </div>

        <div class="expo-form-body">
          <p class="expo-form-note"><i class="fas fa-info-circle me-1"></i> <span data-i18n="expo_form_note">Les champs marqués d'un * sont obligatoires.</span></p>

          <form id="exhibitorForm" enctype="multipart/form-data">
            <input type="hidden" name="type" value="exposant">

            <!-- ══ Step 1 : Responsable ══ -->
            <div class="expo-form-step">
              <div class="expo-step-header">
                <div class="expo-step-num">1</div>
                <div class="expo-step-label"><i class="fas fa-user-tie me-2"></i><span data-i18n="expo_step1_title">Responsable de la participation</span></div>
              </div>
              <div class="row g-3">

                <div class="col-md-12">
                  <div class="expo-field">
                    <label class="expo-field-label" for="denomination"><span data-i18n="expo_field_denomination">Dénomination de l'Exposant</span> <span class="expo-required-star">*</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-signature"></i></span>
                      <input type="text" class="form-control expo-input" placeholder="Raison sociale officielle" required id="denomination" />
                    </div>
                  </div>
                </div>

                <div class="col-md-12">
                  <div class="expo-field">
                    <label class="expo-field-label" for="adress_exposant"><span data-i18n="expo_field_address">Adresse de l'Exposant</span> <span class="expo-required-star">*</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-map-marker-alt"></i></span>
                      <input type="text" class="form-control expo-input" placeholder="Adresse complète de l'entreprise" required id="adress_exposant" />
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="expo-field">
                    <label class="expo-field-label" for="wilaya"><span data-i18n="expo_field_wilaya">Wilaya</span> <span class="expo-required-star">*</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-map"></i></span>
                      <select class="form-select expo-input expo-select" required id="wilaya">
                        <option value="" disabled selected data-i18n="form_placeholder_wilaya">Sélectionnez votre wilaya</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="expo-field">
                    <label class="expo-field-label" for="phone"><span data-i18n="expo_field_phone">Téléphone</span> <span class="expo-required-star">*</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-phone-alt"></i></span>
                      <input type="tel" class="form-control expo-input" data-i18n-placeholder="form_placeholder_phone" placeholder="+213 5XX XXX XXX" required id="phone" />
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="expo-field">
                    <label class="expo-field-label" for="telephone_2">Téléphone 2 <span class="expo-field-optional">(optionnel)</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-mobile-alt"></i></span>
                      <input type="tel" class="form-control expo-input" placeholder="+213 6XX XXX XXX" id="telephone_2" />
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="expo-field">
                    <label class="expo-field-label" for="fix">Téléphone Fixe <span class="expo-field-optional">(optionnel)</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-phone-square-alt"></i></span>
                      <input type="tel" class="form-control expo-input" placeholder="+213 21XX XXX" id="fix" />
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="expo-field">
                    <label class="expo-field-label" for="fax">Fax <span class="expo-field-optional">(optionnel)</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-fax"></i></span>
                      <input type="tel" class="form-control expo-input" placeholder="+213 21XX XXX" id="fax" />
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="expo-field">
                    <label class="expo-field-label" for="email"><span data-i18n="expo_field_email">Email professionnel</span> <span class="expo-required-star">*</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-envelope"></i></span>
                      <input type="email" class="form-control expo-input" data-i18n-placeholder="form_placeholder_email" placeholder="contact@entreprise.dz" required id="email" />
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="expo-field">
                    <label class="expo-field-label" for="fonction"><span data-i18n="expo_field_function">Fonction</span> <span class="expo-required-star">*</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-briefcase"></i></span>
                      <input type="text" class="form-control expo-input" placeholder="Ex: DRH, CEO, Directeur Commercial…" required id="fonction" />
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="expo-field">
                    <label class="expo-field-label" for="nom"><span data-i18n="expo_field_name">Nom</span> <span class="expo-required-star">*</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-user"></i></span>
                      <input type="text" class="form-control expo-input" data-i18n-placeholder="form_placeholder_name" placeholder="Nom du représentant" required id="nom" />
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="expo-field">
                    <label class="expo-field-label" for="prenom"><span data-i18n="expo_field_firstname">Prénom</span> <span class="expo-required-star">*</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-user"></i></span>
                      <input type="text" class="form-control expo-input" data-i18n-placeholder="form_placeholder_firstname" placeholder="Prénom du représentant" required id="prenom" />
                    </div>
                  </div>
                </div>

              </div>
            </div><!-- /step 1 -->

            <!-- ══ Step 2 : Entreprise ══ -->
            <div class="expo-form-step">
              <div class="expo-step-header">
                <div class="expo-step-num expo-step-num--orange">2</div>
                <div class="expo-step-label"><i class="fas fa-building me-2"></i><span data-i18n="expo_step2_title">Informations sur l'entreprise</span></div>
              </div>
              <div class="row g-3">

                <div class="col-md-6">
                  <div class="expo-field">
                    <label class="expo-field-label" for="secteur_activite"><span data-i18n="expo_field_sector">Secteur d'activité</span> <span class="expo-required-star">*</span></label>
                    <div class="expo-input-wrap">
                      <span class="expo-input-icon"><i class="fas fa-industry"></i></span>
                      <select class="form-select expo-input expo-select" required id="secteur_activite">
                        <option value="" disabled selected data-i18n="form_placeholder_sector">Choisissez un secteur</option>
                        <option>Banque & Finance</option>
                        <option>BTP & Immobilier</option>
                        <option>Commerce & Distribution</option>
                        <option>Éducation & Formation</option>
                        <option>Énergie & Mines</option>
                        <option>Industrie & Manufacture</option>
                        <option>Informatique & Tech</option>
                        <option>Logistique & Transport</option>
                        <option>Médias & Communication</option>
                        <option>Santé & Pharmaceutique</option>
                        <option>Services aux entreprises</option>
                        <option>Startup & Innovation</option>
                        <option>Télécommunications</option>
                        <option>Tourisme & Hôtellerie</option>
                        <option>Autre</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div class="col-md-6">
                  <div class="expo-field">
                    <label class="expo-field-label" for="logo"><span data-i18n="expo_field_logo">Logo de l'entreprise</span> <span class="expo-field-optional">(optionnel)</span></label>
                    <div class="expo-upload-zone" id="uploadZone">
                      <input class="expo-upload-input" type="file" id="logo" accept="image/*" />
                      <div class="expo-upload-content">
                        <i class="fas fa-cloud-upload-alt expo-upload-icon"></i>
                        <span class="expo-upload-text">Cliquez ou glissez votre logo</span>
                        <span class="expo-upload-hint" data-i18n="expo_field_logo_hint">JPG, PNG, WEBP · max 3 Mo</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div><!-- /step 2 -->

            <!-- ══ Step 3 : Pack ══ -->
            <div class="expo-form-step">
              <div class="expo-step-header">
                <div class="expo-step-num">3</div>
                <div class="expo-step-label"><i class="fas fa-box-open me-2"></i><span data-i18n="expo_step3_title">Choix du Pack</span></div>
              </div>
              <div class="pack-radio-group" id="packs_form">
                <!-- Populated by JS (getPacksForm) -->
              </div>
            </div><!-- /step 3 -->

            <!-- ══ Step 4 : Message ══ -->
            <div class="expo-form-step expo-form-step--last">
              <div class="expo-step-header">
                <div class="expo-step-num expo-step-num--orange">4</div>
                <div class="expo-step-label"><i class="fas fa-comment-dots me-2"></i><span data-i18n="expo_step4_title">Message & Besoins spécifiques</span></div>
              </div>
              <div class="row g-3">
                <div class="col-12">
                  <div class="expo-field">
                    <label class="expo-field-label" for="message">Message <span class="expo-field-optional">(optionnel)</span></label>
                    <textarea id="message" class="form-control expo-input expo-textarea" rows="4"
                      data-i18n-placeholder="expo_field_message_placeholder" placeholder="Décrivez vos besoins particuliers, questions sur le stand, demandes de personnalisation…"></textarea>
                  </div>
                </div>

                <!-- Error message -->
                <div class="col-12">
                  <div id="formErrorMsg" class="expo-error-msg"></div>
                </div>

                <!-- Submit -->
                <div class="col-12">
                  <button type="submit" class="expo-submit-btn" id="add_exposant_btn">
                    <span class="expo-submit-icon"><i class="fas fa-paper-plane"></i></span>
                    <span data-i18n="expo_form_submit">Envoyer ma demande de réservation</span>
                    <span class="expo-submit-arrow"><i class="fas fa-arrow-right"></i></span>
                  </button>
                </div>
              </div>
            </div><!-- /step 4 -->

          </form>

          <!-- Success message -->
          <div class="expo-success-msg" id="successMsg" style="display:none;">
            <div class="expo-success-icon"><i class="fas fa-check-circle"></i></div>
            <h4 class="expo-success-title">Demande envoyée avec succès ! 🎉</h4>
            <p class="expo-success-text">Notre équipe vous contactera dans les <strong>48 heures</strong> pour finaliser votre réservation et vous transmettre le contrat de participation.<br><br>En attendant, suivez-nous sur les réseaux pour ne rien manquer du Algeria Job Summit 2026 !</p>
          </div>

        </div><!-- /.expo-form-body -->
      </div><!-- /.expo-form-card -->

      <!-- ── Contact rapide ── -->
      <div class="expo-contact-strip row g-3 mt-4" data-aos="fade-up">
        <div class="col-md-4">
          <div class="expo-contact-card">
            <div class="expo-contact-icon expo-contact-icon--blue">
              <i class="fas fa-phone-alt"></i>
            </div>
            <div class="expo-contact-info">
              <div class="expo-contact-label" data-i18n="expo_contact_call">Appelez-nous</div>
              <div class="expo-contact-sub">Dim–Jeu, 8h–17h</div>
              <a href="tel:+213028362523" class="expo-contact-value">+213 028 362 523</a>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="expo-contact-card">
            <div class="expo-contact-icon expo-contact-icon--orange">
              <i class="fas fa-envelope"></i>
            </div>
            <div class="expo-contact-info">
              <div class="expo-contact-label" data-i18n="expo_contact_write">Écrivez-nous</div>
              <div class="expo-contact-sub">Réponse sous 24h</div>
              <a href="mailto:contact@algeriajobsummit.com" class="expo-contact-value">contact@algeriajobsummit.com</a>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="expo-contact-card">
            <div class="expo-contact-icon expo-contact-icon--green">
              <i class="fab fa-whatsapp"></i>
            </div>
            <div class="expo-contact-info">
              <div class="expo-contact-label" data-i18n="expo_contact_whatsapp">WhatsApp</div>
              <div class="expo-contact-sub">Réponse rapide</div>
              <a href="https://wa.me/213549170389" class="expo-contact-value">0549 17 03 89</a>
            </div>
          </div>
        </div>
      </div><!-- /.expo-contact-strip -->

    </div><!-- /.form-wrapper -->
  </div>
</section>

<script>
/* Upload zone label update */
(function () {
  const input = document.getElementById('logo');
  const zone  = document.getElementById('uploadZone');
  if (!input || !zone) return;
  input.addEventListener('change', () => {
    const file = input.files[0];
    if (file) {
      zone.querySelector('.expo-upload-text').textContent = file.name;
      zone.classList.add('expo-upload-zone--selected');
    }
  });
  /* drag & drop */
  zone.addEventListener('dragover', e => { e.preventDefault(); zone.classList.add('expo-upload-zone--drag'); });
  zone.addEventListener('dragleave',  () => zone.classList.remove('expo-upload-zone--drag'));
  zone.addEventListener('drop', e => {
    e.preventDefault();
    zone.classList.remove('expo-upload-zone--drag');
    const dt = e.dataTransfer;
    if (dt.files.length) {
      input.files = dt.files;
      zone.querySelector('.expo-upload-text').textContent = dt.files[0].name;
      zone.classList.add('expo-upload-zone--selected');
    }
  });
})();
</script>
<!-- <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script> -->
<!-- <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script> -->
<!-- <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/gsap.min.js"></script> -->
<!-- <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script> -->
<!-- Footer -->
<?php
include 'includes/footer.php';
?>

<script src="assets/js/register-success-modal.js"></script>
<script>
  // Loading
  window.addEventListener('load', () => setTimeout(() => document.querySelector('.loading-screen').classList.add('hidden'), 1200));

  // AOS
  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true
  });

  // Navbar scroll + progress + back-to-top
  $(window).on('scroll', function() {
    const s = $(window).scrollTop();
    s >= 100 ? $('#mainNav').addClass('scrolled') : $('#mainNav').removeClass('scrolled');
    s >= 500 ? $('#backToTop').addClass('visible') : $('#backToTop').removeClass('visible');
    $('.scroll-progress').css('width', (s / ($(document).height() - $(window).height()) * 100) + '%');
  });
  $('#backToTop').on('click', () => $('html,body').animate({
    scrollTop: 0
  }, 600));

  // Pack card click → scroll to form + auto-select radio
  document.querySelectorAll('.btn-pack').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // If pack card anchor includes query, pre-select the pack radio
  const urlParams = new URLSearchParams(window.location.search);
  const preselect = urlParams.get('pack');
  if (preselect) {
    const radio = document.querySelector(`input[name="pack"][value="${preselect}"]`);
    if (radio) radio.checked = true;
  }

  const statNumbers = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        gsap.from(entry.target, {
          opacity: 0,
          y: 20,
          duration: .6,
          ease: 'power2.out'
        });
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: .3
  });
  statNumbers.forEach(el => observer.observe(el));
</script>
</body>

</html>


<script>
  $(document).ready(function() {
    /******************************* get wilayas *************************************************** */
    function getWilayas() {
      $.ajax({
        url: 'assets/php/get_wilayas.php',
        method: 'POST',
        success: function(response) {
          console.log(response)
          var data = typeof response === 'string' ? JSON.parse(response) : response;

          var wilaya = "";
          for (var i = 0; i < data.length; i++) {
            wilaya += `<option value="${data[i].wilaya_code}">${data[i].name}</option>`
          }
          $('#wilaya').append(wilaya)
        }
      })
    }

    getWilayas()

    /**************************************** add exposant *********************************************** */

    $("#exhibitorForm").on("submit", function(e) {
      e.preventDefault();

      let formData = new FormData();

      /* ===============================
         TEXT DATA
      =============================== */
      formData.append("denomination", $("#denomination").val());
      formData.append("adress_exposant", $("#adress_exposant").val());
      formData.append("nom", $("#nom").val());
      formData.append("prenom", $("#prenom").val());
      formData.append("fonction", $("#fonction").val());
      formData.append("wilaya", $("#wilaya").val());
      formData.append("email", $("#email").val());
      formData.append("telephone", $("#phone").val());
      formData.append("telephone_2", $("#telephone_2").val());
      formData.append("fix", $("#fix").val());
      formData.append("fax", $("#fax").val());
      formData.append("entreprise_nom", $("#denomination").val());
      formData.append("secteur_activite", $("#secteur_activite").val());
      // formData.append("taille_entreprise", $("#nb_employe").val());
      formData.append("message", $("#message").val());

      // pack radio
      formData.append("pack", $("input[name='pack']:checked").val());
      formData.append("type", "exposant"); // Explicit type

      /* ===============================
         FILE (LOGO)
      =============================== */
      let logoFile = $("#logo")[0].files[0];
      if (logoFile) {
        formData.append("logo", logoFile);
      }
      $('#formErrorMsg').text('').hide();
      /* ===============================
         AJAX
      =============================== */
      $.ajax({
        url: "assets/php/exposants/add_exposant.php",
        type: "POST",
        data: formData,
        processData: false,
        contentType: false,
        dataType: "json",
        success: function(res) {

          if (res.response === "true") {
            $('#exhibitorForm').hide();
            if (window.RegisterSuccessModal) {
              window.RegisterSuccessModal.show({
                title: "Demande exposant enregistrée",
                subtitle: "Merci ! Notre équipe étudie votre dossier et vous recontacte très vite.",
                code: res.code || "",
                codeLabel: "Référence",
                closeText: "Fermer"
              });
            } else {
              document.getElementById('successMsg').style.display = 'block';
              if (typeof gsap !== 'undefined') {
                gsap.from('#successMsg', { opacity: 0, y: 30, duration: .7, ease: 'power2.out' });
              }
            }
          } else if (res.response == "false" && res.message == "email_invalide") {
            $('#formErrorMsg')
              .text("Adresse email invalide. Veuillez saisir une adresse email professionnelle valide.")
              .show()

          } else if (res.response == "false" && res.message == "champs_obligatoire") {
            $('#formErrorMsg')
              .text("Veuillez remplir tous les champs obligatoires avant de continuer.")
              .show();

          } else if (res.response == "false" && res.message == "email_exist") {
            $('#formErrorMsg').text('Cet email est déjà enregistré.').show();

          } else if (res.response == "false" && res.message == "format_logo_invalide") {
            $('#formErrorMsg')
              .text("Format du logo non valide. Seuls les formats JPG, PNG ou WEBP sont acceptés.")
              .show();

          } else if (res.response == "false" && res.message == "logo_trop_lourd") {
            $('#formErrorMsg').text("Le logo est trop volumineux. Taille maximale autorisée : 3 Mo.")
              .show()

          } else if (res.response == "false" && res.message == "upload_failed") {
            $('#formErrorMsg')
              .text("Une erreur est survenue lors de l'envoi du logo. Veuillez réessayer.")
              .show();
          } else if (res.response == "false" && res.message) {
            $('#formErrorMsg').text(res.message).show();
          }
        },
        error: function() {
          $('#formErrorMsg').text("Erreur serveur. Veuillez réessayer.").show();
        }
      });
    });

  })
</script>

<script>
$(document).ready(function() {
  function loadExhibitorPacks() {
    const lang = localStorage.getItem("site-lang") || "FR";
    const $container = $("#packsContainer");
    const $formContainer = $("#packs_form");
    const packUi = {
      FR: { invalid: "Erreur de format de donnees.", empty: "Aucun pack disponible pour le moment.", emptyShort: "Aucun pack disponible.", loadError: "Impossible de charger les packs.", choose: "Choisir ce pack" },
      EN: { invalid: "Invalid data format.", empty: "No pack available at the moment.", emptyShort: "No pack available.", loadError: "Unable to load packs.", choose: "Choose this pack" },
      AR: { invalid: "تنسيق البيانات غير صالح.", empty: "لا توجد باقات متاحة حاليا.", emptyShort: "لا توجد باقات متاحة.", loadError: "تعذر تحميل الباقات.", choose: "اختر هذه الباقة" }
    };
    const ui = packUi[lang] || packUi.FR;
    const formatPackPrice = (value) => {
      const numeric = parseInt(String(value || '').replace(/[^\d]/g, ''), 10);
      if (!Number.isFinite(numeric)) return '';
      return numeric.toLocaleString(lang === 'EN' ? 'en-US' : 'fr-FR');
    };
    
    // Show loading state
    $container.html('<div class="col-12 text-center py-5"><div class="spinner-border text-primary" role="status"></div></div>');

    $.ajax({
      url: "assets/php/packs/get_packs.php",
      method: "GET",
      data: { lang: lang, type: 'exposant' },
      dataType: "json",
      success: function(packs) {
        if (!Array.isArray(packs)) {
          $container.html(`<div class="col-12 text-center py-5 text-danger">${ui.invalid}</div>`);
          return;
        }

        if (packs.length === 0) {
          $container.html(`<div class="col-12 text-center py-5 text-muted">${ui.empty}</div>`);
          $formContainer.html(`<div class="text-muted p-3">${ui.emptyShort}</div>`);
          return;
        }

        let cardsHtml = "";
        let radioHtml = "";

        packs.forEach((pack, index) => {
          const isPopular = index === 1 && !pack.name.toLowerCase().includes('12m²'); 
          const formattedPrice = formatPackPrice(pack.price);
          let featuresHtml = "";
          
          if (pack.features && Array.isArray(pack.features)) {
            pack.features.forEach(feat => {
              featuresHtml += `
                <li class="pack-feature-item">
                  <span class="pack-feature-icon"><i class="fas fa-check"></i></span>
                  <span>${feat}</span>
                </li>`;
            });
          }

          // Cards HTML
          cardsHtml += `
            <div class="col-lg-4 d-flex align-items-stretch" data-aos="fade-up" data-aos-delay="${index * 100}">
              <div class="pack-card-premium ${isPopular ? 'pack-card-premium--popular' : ''}" style="width: 100%;">
                <div class="pack-header">
                  <div class="pack-icon-wrapper">${pack.icon}</div>
                  <h3 class="pack-title">${pack.name}</h3>
                  ${pack.surface ? `<span class="pack-surface">${pack.surface}</span>` : ''}
                </div>
                <div class="pack-price-box ${lang === 'AR' ? 'pack-price-box--rtl' : ''}">
                  <span class="pack-amount" dir="ltr">${formattedPrice}</span>
                  <span class="pack-currency">${pack.price_label}</span>
                </div>
                <ul class="pack-features-list">
                  ${featuresHtml}
                </ul>
                <a href="#inscription" class="pack-cta btn-pack-select" data-id="${pack.id}">
                  <span>${ui.choose}</span>
                  <i class="bi bi-arrow-right ms-2"></i>
                </a>
              </div>
            </div>
          `;

          // Radio HTML
          radioHtml += `
            <label class="pack-radio-label">
              <input type="radio" name="pack" value="${pack.id}" required />
              <div class="pack-radio-card">
                <div class="pack-radio-icon">${pack.icon}</div>
                <div class="pack-radio-name">${pack.name}</div>
                <div class="pack-radio-price"><span dir="ltr">${formattedPrice}</span> ${pack.price_label}</div>
              </div>
            </label>`;
        });

        $container.hide().html(cardsHtml).fadeIn(400);
        $formContainer.html(radioHtml);

        // Pre-select if URL param exists
        const urlParams = new URLSearchParams(window.location.search);
        const preselect = urlParams.get('pack');
        if (preselect) {
          $(`input[name="pack"][value="${preselect}"]`).prop('checked', true);
        }

        if (window.AOS) AOS.refresh();
      },
      error: function() {
        $container.html(`<div class="col-12 text-center py-5 text-danger">${ui.loadError}</div>`);
      }
    });
  }

  // Initial load
  loadExhibitorPacks();

  function loadExhibitorLogosGrid() {
    const $grid = $("#exhibitorGrid");
    if (!$grid.length) return;
    $grid.html('<div class="col-12 text-center py-4 text-muted">Chargement...</div>');

    $.ajax({
      url: "assets/php/exposants/get_exposants.php",
      method: "POST",
      dataType: "json"
    }).done(function(res) {
      const data = Array.isArray(res) ? res : (res && Array.isArray(res.data) ? res.data : []);
      if (!data.length) {
        $grid.html('<div class="col-12 text-center py-4 text-muted">Aucun exposant trouvé.</div>');
        return;
      }
      let html = "";
      data.forEach(function(ex) {
        const logo = ex.logo_url || "";
        const name = ex.name || ex.entreprise_nom || ex.denomination || "Exposant";
        html += `<div class="col">
          <div class="sponsor-logo-box">
            ${logo ? `<img src="${logo}" alt="${name}" loading="lazy" onerror="this.onerror=null; this.src='assets/images/exposant.png';">` : `<span>${name}</span>`}
          </div>
        </div>`;
      });
      $grid.html(html);
      if (window.AOS) AOS.refresh();
    }).fail(function(xhr) {
      $grid.html('<div class="col-12 text-center py-4 text-danger">Erreur de chargement.</div>');
      console.log("Exhibitors AJAX error:", xhr.responseText);
    });
  }
  loadExhibitorLogosGrid();

  // Handle pack selection from cards
  $(document).on('click', '.btn-pack-select', function(e) {
    const packId = $(this).data('id');
    const radio = $(`input[name="pack"][value="${packId}"]`);
    if (radio.length) {
      radio.prop('checked', true);
      // Visual feedback on radio cards
      $(".pack-radio-card").removeClass("active-card");
      radio.siblings(".pack-radio-card").addClass("active-card");
    }
  });

  window.addEventListener('site-language-changed', function() {
    loadExhibitorPacks();
    loadExhibitorLogosGrid();
  });
});
</script>
