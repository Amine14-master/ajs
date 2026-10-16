<?php

include 'includes/header.php';


?>

<link rel="stylesheet" href="assets/css/exposants.css" />
<link rel="stylesheet" href="assets/css/register-success-modal.css" />
<link rel="stylesheet" href="assets/css/button-hovers.css" />
<style>
  /* Unique hero background (staf folder) + premium overlay */
  .page-hero{
    position: relative;
    overflow: hidden;
    padding: 170px 0 110px;
    color: #fff;
    text-align: center;
    background: url('./assets/images/staf/IMG_7659.JPG') center/cover no-repeat;
  }
  .page-hero::before{
    content:"";
    position:absolute; inset:0;
    background:
      radial-gradient(900px 500px at 20% 20%, rgba(33,64,154,.55), transparent 60%),
      radial-gradient(800px 500px at 85% 80%, rgba(237,149,43,.35), transparent 55%),
      linear-gradient(180deg, rgba(2,6,23,.70) 0%, rgba(2,6,23,.82) 55%, rgba(2,6,23,.90) 100%);
    pointer-events:none;
  }
  .page-hero::after{
    content:"";
    position:absolute; inset:-2px;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px);
    background-size: 54px 54px;
    opacity:.18;
    mask-image: radial-gradient(ellipse at center, #000 30%, transparent 80%);
    pointer-events:none;
  }
  .page-hero .container{ position:relative; z-index:2; }
  .page-hero-badge{
    display:inline-flex; align-items:center; gap:10px;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.18);
    padding: 10px 18px;
    border-radius: 999px;
    backdrop-filter: blur(14px);
    box-shadow: 0 18px 50px rgba(0,0,0,.22);
  }
  .page-hero h1{
    font-size: clamp(2.2rem, 4.8vw, 4.1rem);
    font-weight: 900;
    letter-spacing: -1.5px;
    margin: 18px 0 14px;
  }
  .page-hero p{
    font-size: 1.1rem;
    line-height: 1.8;
    color: rgba(255,255,255,0.82);
    max-width: 760px;
    margin: 0 auto;
  }
  .page-hero .btn-cta{
    border-radius: 16px;
    padding: 14px 22px;
    box-shadow: 0 18px 60px rgba(33,64,154,.35);
  }

  /* Make packs + sponsors section feel cohesive and premium */
  .packs-section{ background: linear-gradient(180deg,#fff 0%, #f8fafc 100%); }
  .partners-section{
    background:
      radial-gradient(900px 500px at 15% 10%, rgba(33,64,154,0.10) 0%, transparent 60%),
      radial-gradient(700px 450px at 90% 80%, rgba(237,149,43,0.12) 0%, transparent 55%),
      linear-gradient(180deg, #f8fafc 0%, #ffffff 100%) !important;
  }
  .sponsor-logo-box{
    background: rgba(255,255,255,.92);
    border: 1px solid rgba(31,58,86,.12);
    border-radius: 18px;
    min-height: 130px;
    display:flex; align-items:center; justify-content:center;
    padding: 16px;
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
    max-height: 80px;
    object-fit: contain;
    filter: none;
    opacity: 1;
    transition: all .28s ease;
  }
  .sponsor-logo-box:hover img{ filter: none; opacity: 1; transform: scale(1.04); }

  /* Force color overrides */
  .page-hero-badge, .page-hero-badge span { color: #ffffffff !important; }
  .btn-cta, .btn-cta span { color: #ffffff !important; }
  #packs .section-heading h2, #packs .section-heading p { color: #21409a !important; }
  .section-subtitle-expo { color: #9a5921ff !important; }
</style>
<!-- ══ Hero ══ -->
<section class="page-hero">
  <div class="container position-relative">
    <div class="page-hero-badge" data-aos="fade-down"><i class="fas fa-award"></i> <span data-i18n="sponsor_hero_badge">Sponsoring & Partenariats – Algeria Job Summit 2026</span></div>
    <h1 data-aos="fade-up" data-aos-delay="100" data-i18n="sponsor_hero_title">Sponsoriser la 20e édition de Algeria&nbsp;Job&nbsp;Summit<span></span></h1>
    <p data-aos="fade-up" data-aos-delay="200" data-i18n="sponsor_hero_desc">Associez votre image à l'événement emploi de référence en Algérie. Maximisez votre impact institutionnel et soutenez le développement des talents.</p>
    <div class="mt-4 d-flex flex-wrap justify-content-center gap-3" data-aos="fade-up" data-aos-delay="300">
      <a href="#packs" class="btn btn-cta"><i class="fas fa-gem me-2"></i> <span data-i18n="sponsor_hero_cta_packs">Découvrir les opportunités</span></a>
    </div>
  </div>
</section>


<!-- ══ Benefits ══ -->
<section class="benefits-section">
  <div class="container">
    <div class="text-center mb-5">
      <h2 class="section-title" data-aos="fade-up" data-aos-delay="100" data-i18n="sponsor_benefits_title">Pourquoi devenir <span>Sponsor ?</span></h2>
    </div>
    <div class="row g-4">
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="0">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: var(--gradient-blue);"><i class="fas fa-eye"></i></div>
          <h4 data-i18n="sponsor_benefit1_title">Visibilité Maximale</h4>
          <p data-i18n="sponsor_benefit1_text">Bénéficiez d'une exposition premium avant, pendant et après l'événement via nos campagnes TV, radio, presse et affichage urbain.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="100">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: var(--gradient-orange);"><i class="fas fa-crown"></i></div>
          <h4 data-i18n="sponsor_benefit2_title">Positionnement Leader</h4>
          <p data-i18n="sponsor_benefit2_text">Affirmez votre leadership dans votre secteur et marquez votre engagement en faveur de l'employabilité des jeunes en Algérie.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: var(--gradient-secondary);"><i class="fas fa-network-wired"></i></div>
          <h4 data-i18n="sponsor_benefit3_title">Réseautage de Haut Niveau</h4>
          <p data-i18n="sponsor_benefit3_text">Accédez en exclusivité aux espaces VIP et aux soirées de networking regroupant décideurs, officiels et chefs d'entreprises.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="0">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: linear-gradient(135deg,#11998e,#38ef7d);"><i class="fas fa-microphone-alt"></i></div>
          <h4 data-i18n="sponsor_benefit4_title">Prise de Parole Exclusive</h4>
          <p data-i18n="sponsor_benefit4_text">Intervenez lors de la cérémonie d'ouverture ou animez une conférence plénière devant un public qualifié et les médias.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="100">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: linear-gradient(135deg,#f7971e,#ffd200);"><i class="fas fa-database"></i></div>
          <h4 data-i18n="sponsor_benefit5_title">Data & Insights</h4>
          <p data-i18n="sponsor_benefit5_text">Recevez des analyses d'impact détaillées et accédez à une base de données qualifiée pour vos futures actions marketing.</p>
        </div>
      </div>
      <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
        <div class="benefit-card">
          <div class="benefit-icon" style="background: linear-gradient(135deg,#a18cd1,#fbc2eb);"><i class="fas fa-hand-holding-heart"></i></div>
          <h4 data-i18n="sponsor_benefit6_title">Responsabilité Sociétale (RSE)</h4>
          <p data-i18n="sponsor_benefit6_text">Concrétisez vos engagements RSE en soutenant une initiative majeure pour l'insertion professionnelle et l'économie locale.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ══ Packs / Pricing ══ -->
<section class="packs-section" id="packs">
  <div class="container">
    <div class="text-center mb-5">
      <div class="section-heading text-center" data-aos="fade-up">
      <span class="section-tag" data-i18n="sponsor_packs_label">Partenariats</span>
      <h2 data-i18n="sponsor_packs_title">Niveaux de Partenariat</h2>
      <p class="mx-auto" style="max-width: 600px;" data-i18n="sponsor_packs_subtitle">Des opportunités de visibilité sur mesure pour votre organisation</p>
    </div>

    <div class="row g-4 align-items-stretch mt-4" id="packsContainer">
      <!-- Loaded dynamically -->
    </div>
  </div>
</section>

<!-- ══ Partners logos (from DB) ══ -->
<section class="partners-section" id="our-sponsors" style="background:#f8fafc;">
  <div class="container py-5">
    <div class="text-center mb-5">
      <div class="section-label-expo" data-aos="fade-up"><i class="fas fa-handshake"></i> <span data-i18n="sponsor_list_label">Sponsors</span></div>
      <h2 class="section-title-expo" data-aos="fade-up" data-aos-delay="100" data-i18n="sponsor_list_title">Ils nous font confiance <span></span></h2>
      <p class="section-subtitle-expo" data-aos="fade-up" data-aos-delay="200" style="color: #21409a;" data-i18n="sponsor_list_subtitle">Partenaires officiels du Algeria Job Summit 2026</p>
    </div>
    <div class="row row-cols-2 row-cols-md-4 row-cols-lg-5 g-4 justify-content-center" id="sponsorGrid">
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
        <i class="fas fa-certificate"></i> <span data-i18n="sponsor_form_badge">Demande de Partenariat</span>
      </div>
      <h2 class="expo-section-title" data-aos="fade-up" data-aos-delay="100">
        <span data-i18n="sponsor_form_title">Devenez partenaire officiel</span>
      </h2>
      
    </div>

    <div class="form-wrapper">
      <div class="expo-form-card" data-aos="fade-up" data-aos-delay="100">
        <div class="expo-form-topbar">
          <div class="expo-form-topbar-left">
            <div class="expo-form-topbar-icon"><i class="fas fa-award"></i></div>
            <div>
              <div class="expo-form-topbar-title" data-i18n="sponsor_form_card_title">Formulaire Sponsor</div>
              <div class="expo-form-topbar-sub">Algeria Job Summit 2026</div>
            </div>
          </div>
          <div class="expo-form-topbar-badge">
            <i class="fas fa-lock me-1"></i> <span data-i18n="expo_form_card_badge">Sécurisé</span>
          </div>
        </div>

        <div class="expo-form-body">
          <p class="expo-form-note"><i class="fas fa-info-circle me-1"></i> <span data-i18n="expo_form_note">Les champs marqués d'un * sont obligatoires.</span></p>

          <form id="sponsorForm" enctype="multipart/form-data">
            <input type="hidden" name="type" value="sponsor">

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
            </div>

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
            </div>

            <!-- ══ Step 3 : Pack Sponsor ══ -->
            <div class="expo-form-step">
              <div class="expo-step-header">
                <div class="expo-step-num">3</div>
                <div class="expo-step-label"><i class="fas fa-gem me-2"></i><span data-i18n="sponsor_step3_title">Type de Partenariat</span></div>
              </div>
              <div class="pack-radio-group" id="sponsorshipPacks">
                <!-- Populated by JS -->
              </div>
            </div>

            <!-- ══ Step 4 : Message ══ -->
            <div class="expo-form-step expo-form-step--last">
              <div class="expo-step-header">
                <div class="expo-step-num expo-step-num--orange">4</div>
                <div class="expo-step-label"><i class="fas fa-comment-dots me-2"></i>Message & Objectifs</div>
              </div>
              <div class="row g-3">
                <div class="col-12">
                  <div class="expo-field">
                    <label class="expo-field-label" for="message">Message <span class="expo-field-optional">(optionnel)</span></label>
                    <textarea id="message" class="form-control expo-input expo-textarea" rows="4"
                      placeholder="Précisez vos objectifs de visibilité ou vos questions..."></textarea>
                  </div>
                </div>
                <div class="col-12">
                  <div id="formErrorMsg" class="expo-error-msg"></div>
                </div>
                <div class="col-12">
                  <button type="submit" class="expo-submit-btn" id="submit_sponsor_btn">
                    <span class="expo-submit-icon"><i class="fas fa-paper-plane"></i></span>
                    <span>Envoyer ma demande de partenariat</span>
                    <span class="expo-submit-arrow"><i class="fas fa-arrow-right"></i></span>
                  </button>
                </div>
              </div>
            </div>

          </form>

          <div class="expo-success-msg" id="successMsg" style="display:none;">
            <div class="expo-success-icon"><i class="fas fa-award"></i></div>
            <h4 class="expo-success-title">Demande de partenariat envoyée !</h4>
            <p class="expo-success-text">Merci de votre intérêt. Un responsable partenariat vous contactera sous <strong>24 heures</strong> pour discuter des détails. 🎉</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ── Contact rapide ── -->
<div class="container mb-5">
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
</div>

<?php include 'includes/footer.php'; ?>

<script src="assets/js/register-success-modal.js"></script>
<script>
$(document).ready(function() {
  // Load Wilayas
  function getWilayas() {
    $.ajax({
      url: 'assets/php/get_wilayas.php',
      method: 'POST',
      success: function(response) {
        try {
          var data = typeof response === 'string' ? JSON.parse(response) : response;
          var options = "";
          data.forEach(w => {
            options += `<option value="${w.wilaya_code}">${w.name}</option>`;
          });
          $('#wilaya').append(options);
        } catch(e) { console.error("Wilayas parse error", e); }
      }
    });
  }
  getWilayas();

  // Combined Sponsor Pack Loading
  function loadSponsorPacks() {
    const lang = localStorage.getItem("site-lang") || "FR";
    const $container = $("#packsContainer");
    const $formContainer = $("#sponsorshipPacks");
    const packUi = {
      FR: { invalid: "Format invalide.", empty: "Aucun pack sponsor disponible.", emptyShort: "Aucun pack disponible.", loadError: "Erreur de chargement.", choose: "Choisir ce pack" },
      EN: { invalid: "Invalid format.", empty: "No sponsor pack available.", emptyShort: "No pack available.", loadError: "Loading error.", choose: "Choose this pack" },
      AR: { invalid: "تنسيق غير صالح.", empty: "لا توجد باقات رعاية متاحة.", emptyShort: "لا توجد باقات متاحة.", loadError: "حدث خطأ في التحميل.", choose: "اختر هذه الباقة" }
    };
    const ui = packUi[lang] || packUi.FR;
    const formatPackPrice = (value) => {
      const numeric = parseInt(String(value || '').replace(/[^\d]/g, ''), 10);
      if (!Number.isFinite(numeric)) return '';
      return numeric.toLocaleString(lang === 'EN' ? 'en-US' : 'fr-FR');
    };
    
    $container.html('<div class="col-12 text-center py-5"><div class="spinner-border text-primary" role="status"></div></div>');

    $.ajax({
      url: "assets/php/packs/get_packs.php",
      method: "GET",
      data: { lang: lang, type: 'sponsor' },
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
          // Clean up name by removing "Premium" suffix if present
          const cleanName = pack.name.replace(/\s+Premium$/i, '').trim();
          const isSilver = cleanName.toLowerCase().includes('silver') || cleanName.toLowerCase().includes('argent');
          const isPopular = index === 1 && !isSilver;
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

          cardsHtml += `
            <div class="col-lg-4 d-flex align-items-stretch" data-aos="fade-up" data-aos-delay="${index * 100}">
              <div class="pack-card-premium ${isPopular ? 'pack-card-premium--popular' : ''}" style="width: 100%;">
                <div class="pack-header">
                  <div class="pack-icon-wrapper">${pack.icon}</div>
                  <h3 class="pack-title">${cleanName}</h3>
                </div>
                <div class="pack-price-box ${lang === 'AR' ? 'pack-price-box--rtl' : ''}">
                  <span class="pack-amount" dir="ltr">${formattedPrice}</span>
                  <span class="pack-currency">${pack.price_label}</span>
                </div>
                <ul class="pack-features-list">${featuresHtml}</ul>
                <a href="#inscription" class="pack-cta btn-pack-select" data-id="${pack.id}">
                  <span>${ui.choose}</span>
                  <i class="bi bi-arrow-right ms-2"></i>
                </a>
              </div>
            </div>`;

          radioHtml += `
            <label class="pack-radio-label">
              <input type="radio" name="pack" value="${pack.id}" required />
              <div class="pack-radio-card">
                <div class="pack-radio-icon">${pack.icon}</div>
                <div class="pack-radio-name">${cleanName}</div>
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
  loadSponsorPacks();

  function renderSponsorsGrid(data) {
    const $grid = $("#sponsorGrid");
    if (!Array.isArray(data) || data.length === 0) {
      $grid.html('<div class="col-12 text-center py-4 text-muted">Aucun sponsor trouvé.</div>');
      return;
    }
    let html = "";
    data.forEach(function(s) {
      const imgPath = s.logo_url || (s.logo ? `assets/images/${s.logo}` : "");
      
      const hasValidImage = imgPath && imgPath !== 'assets/images/' && imgPath !== 'assets/images/sponsors/';
      
      const logoTag = hasValidImage 
        ? `<img src="${imgPath}" alt="${s.name || 'Sponsor'}" loading="lazy" style="max-width:100%;max-height:55px;object-fit:contain;" onerror="this.style.display='none'; this.nextElementSibling ? this.nextElementSibling.style.display='block' : null;">` 
        : `<span>${s.name || ''}</span>`;
      
      const logoHtml = hasValidImage 
        ? `${logoTag}<span style="display:none;">${s.name || ''}</span>`
        : logoTag;

      html += `<div class="col">
        <div class="sponsor-logo-box">${s.website ? `<a href="${s.website}" target="_blank" rel="noopener">${logoHtml}</a>` : logoHtml}</div>
      </div>`;
    });
    $grid.html(html);
    if (window.AOS) AOS.refresh();
  }

  function loadSponsorsGrid() {
    const $grid = $("#sponsorGrid");
    $grid.html('<div class="col-12 text-center py-4 text-muted">Chargement...</div>');

    // 1) Try partners table/assets-images first (same as homepage)
    $.ajax({
      url: "assets/php/partners/get_partners_front.php",
      method: "GET",
      dataType: "json"
    }).done(function(partners) {
      if (Array.isArray(partners) && partners.length) {
        renderSponsorsGrid(partners);
        return;
      }
      // 2) Fallback: legacy sponsors table/uploads
      $.ajax({
        url: "assets/php/sponsors/get_sponsors_front.php",
        method: "GET",
        dataType: "json"
      }).done(renderSponsorsGrid).fail(function() {
        $grid.html('<div class="col-12 text-center py-4 text-danger">Erreur de chargement.</div>');
      });
    }).fail(function() {
      // fallback when partners endpoint fails
      $.ajax({
        url: "assets/php/sponsors/get_sponsors_front.php",
        method: "GET",
        dataType: "json"
      }).done(renderSponsorsGrid).fail(function() {
        $grid.html('<div class="col-12 text-center py-4 text-danger">Erreur de chargement.</div>');
      });
    });
  }
  loadSponsorsGrid();

  // Handle pack selection from cards
  $(document).on('click', '.btn-pack-select', function(e) {
    const packId = $(this).data('id');
    const radio = $(`input[name="pack"][value="${packId}"]`);
    if (radio.length) radio.prop('checked', true);
  });

  // Handle Form Submit
  $("#sponsorForm").on("submit", function(e) {
    e.preventDefault();

    let formData = new FormData();
    formData.append("denomination", $("#denomination").val());
    formData.append("adress_exposant", $("#adress_exposant").val());
    formData.append("nom", $("#nom").val());
    formData.append("prenom", $("#prenom").val());
    formData.append("fonction", $("#fonction").val());
    formData.append("wilaya", $("#wilaya").val());
    formData.append("email", $("#email").val());
    formData.append("telephone", $("#phone").val());
    formData.append("entreprise_nom", $("#denomination").val());
    formData.append("secteur_activite", $("#secteur_activite").val());
    formData.append("message", $("#message").val());
    formData.append("pack", $("input[name='pack']:checked").val());
    formData.append("type", "sponsor");

    const logoFile = $("#logo")[0]?.files?.[0];
    if (logoFile) formData.append("logo", logoFile);

    $.ajax({
      url: "assets/php/sponsors/add_sponsor_demand.php", 
      type: "POST",
      data: formData,
      processData: false,
      contentType: false,
      dataType: "json",
      success: function(res) {
        if (res.response === "true") {
          $("#sponsorForm").hide();
          if (window.RegisterSuccessModal) {
            window.RegisterSuccessModal.show({
              title: "Demande de partenariat envoyée",
              subtitle: "Merci ! Notre équipe partenariats vous contactera sous 24h pour la suite.",
              code: res.code || "",
              codeLabel: "Référence",
              closeText: "Fermer"
            });
          } else {
            $("#successMsg").fadeIn();
            if (typeof gsap !== "undefined") {
              gsap.from("#successMsg", { y: 20, opacity: 0, duration: 0.5 });
            }
          }
        } else {
          var msg = res.message || "Une erreur est survenue";
          if (msg === "email_exist") msg = "Cet email est déjà enregistré pour une demande sponsor.";
          if (msg === "champs_obligatoire") msg = "Veuillez remplir tous les champs obligatoires.";
          $("#formErrorMsg").text(msg).show();
        }
      },
      error: function() {
        $("#formErrorMsg").text("Erreur serveur. Veuillez réessayer.").show();
      }
    });
  });

  // Upload zone preview
  const input = document.getElementById('logo');
  const zone = document.getElementById('uploadZone');
  if (input && zone) {
    input.addEventListener('change', () => {
      if (input.files[0]) {
        zone.querySelector('.expo-upload-text').textContent = input.files[0].name;
        zone.classList.add('expo-upload-zone--selected');
      }
    });
  }

  // Language switch reload
  window.addEventListener('site-language-changed', function() {
    loadSponsorPacks();
    loadSponsorsGrid();
  });
});
</script>
