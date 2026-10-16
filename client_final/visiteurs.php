<?php include 'includes/header.php'; ?>
 <link rel="stylesheet" href="assets/css/exposants.css?v=1.1" />
 <link rel="stylesheet" href="assets/css/register-success-modal.css" />
 <link rel="stylesheet" href="assets/css/button-hovers.css" />
 <style>
   /* ── Hero ── */
   /* ── Hero ───────────────────────── */
   .page-hero {
     padding: 160px 0 90px;
     text-align: center;
     color: #fff;
     position: relative;
     overflow: hidden;

     /* Unique hero background (staf folder) */
     background: url('./assets/images/staf/IMG_9637.JPG') center/cover no-repeat;
   }

   /* colorful gradients */
   .page-hero::before {
     content: "";
     position: absolute;
     inset: 0;
     background:
       radial-gradient(circle at 10% 10%, rgba(255, 94, 0, 0.35), transparent 55%),
       radial-gradient(circle at 90% 20%, rgba(112, 66, 244, 0.35), transparent 55%),
       radial-gradient(circle at 90% 90%, rgba(230, 57, 139, 0.35), transparent 55%),
       radial-gradient(circle at 10% 90%, rgba(255, 69, 0, 0.35), transparent 55%);
     pointer-events: none;
   }

   /* dark overlay for readability */
   .page-hero::after {
     content: "";
     position: absolute;
     inset: 0;
     background: rgba(0, 0, 0, 0.55);
     pointer-events: none;
   }

   /* keep content above overlays */
   .page-hero .container {
     position: relative;
     z-index: 2;
   }

   .page-hero-badge {
     display: inline-flex;
     align-items: center;
     gap: 8px;
     background: rgba(255, 255, 255, 0.1);
     border: 1px solid rgba(255, 255, 255, 0.25);
     border-radius: 50px;
     padding: 8px 20px;
     font-size: 13px;
     color: #fff !important;
     letter-spacing: 1px;
     margin-bottom: 24px;
     backdrop-filter: blur(10px);
   }
   .page-hero-badge span,
   .page-hero-badge i {
     color: #ffffff !important;
   }

   .page-hero h1 {
     font-family: var(--font-heading);
     font-size: clamp(2.2rem, 5vw, 3.8rem);
     font-weight: 800;
     line-height: 1.15;
     color: #fff;
     margin-bottom: 20px;
   }

   .page-hero h1 span {
     background: var(--gradient-accent);
     -webkit-background-clip: text;
     -webkit-text-fill-color: transparent;
     background-clip: text;
   }

   .page-hero p {
     color: #ccc;
     font-size: 1.1rem;
     max-width: 580px;
     margin: 0 auto;
   }

   /* Why Visit */
   .why-section {
     padding: 90px 0;
     background: var(--bg-dark);
   }

   .section-label {
     display: inline-flex;
     align-items: center;
     gap: 8px;
     background: var(--bg-glass);
     border: 1px solid rgba(102, 126, 234, .3);
     border-radius: 50px;
     padding: 6px 18px;
     font-size: 12px;
     color: var(--color-primary);
     letter-spacing: 1px;
     text-transform: uppercase;
     font-weight: 600;
     margin-bottom: 20px;
   }

   .section-title {
     font-family: var(--font-heading);
     font-size: clamp(1.8rem, 4vw, 2.8rem);
     font-weight: 800;
     color: var(--text-light);
     line-height: 1.2;
     margin-bottom: 16px;
   }

   .section-title span {
     background: var(--gradient-accent);
     -webkit-background-clip: text;
     -webkit-text-fill-color: transparent;
     background-clip: text;
   }

   .section-subtitle {
     color: var(--text-gray);
     font-size: 1rem;
     line-height: 1.7;
   }

   .benefit-card {
     background: var(--bg-glass);
     border: 1px solid rgba(255, 255, 255, .07);
     border-radius: var(--radius-lg);
     padding: 32px;
     height: 100%;
     text-align: center;
     transition: all var(--transition-base);
     backdrop-filter: blur(12px);
   }

   .benefit-card:hover {
     transform: translateY(-8px);
     border-color: rgba(79, 172, 254, .3);
     box-shadow: 0 20px 60px rgba(79, 172, 254, .12);
   }

   .benefit-icon {
     width: 70px;
     height: 70px;
     border-radius: 20px;
     margin: 0 auto 20px;
     display: flex;
     align-items: center;
     justify-content: center;
     font-size: 28px;
     color: #fff;
   }

   .benefit-card h4 {
     font-family: var(--font-heading);
     font-size: 1.1rem;
     font-weight: 700;
     color: var(--text-light);
     margin-bottom: 12px;
   }

   .benefit-card p {
     color: var(--text-gray);
     font-size: .92rem;
     line-height: 1.65;
     margin: 0;
   }

   /* Infos pratiques */
   .infos-section {
     padding: 90px 0;
     background: var(--bg-light);
   }

   .info-item {
     display: flex;
     gap: 20px;
     align-items: flex-start;
     background: var(--bg-glass);
     border: 1px solid rgba(255, 255, 255, .07);
     border-radius: var(--radius-md);
     padding: 24px;
     margin-bottom: 16px;
     transition: all var(--transition-base);
     backdrop-filter: blur(8px);
   }

   .info-item:hover {
     border-color: rgba(102, 126, 234, .3);
     transform: translateX(6px);
   }

   .info-icon-wrap {
     width: 48px;
     height: 48px;
     border-radius: 14px;
     flex-shrink: 0;
     background: var(--gradient-primary);
     display: flex;
     align-items: center;
     justify-content: center;
     font-size: 18px;
     color: #fff;
   }

   .info-content h5 {
     font-family: var(--font-heading);
     font-size: 1rem;
     font-weight: 700;
     color: var(--text-light);
     margin-bottom: 6px;
   }

   .info-content p {
     color: var(--text-gray);
     font-size: .9rem;
     line-height: 1.6;
     margin: 0;
   }

   /* Accordion FAQ */
   .faq-section {
     padding: 90px 0;
     background: var(--bg-dark);
   }

   .accordion-item {
     background: var(--bg-glass) !important;
     border: 1px solid rgba(255, 255, 255, .08) !important;
     border-radius: var(--radius-md) !important;
     margin-bottom: 12px;
     overflow: hidden;
     backdrop-filter: blur(10px);
   }

   .accordion-button {
     background: transparent !important;
     color: var(--text-light) !important;
     font-weight: 600;
     font-size: .98rem;
     padding: 20px 24px;
   }

   .accordion-button:not(.collapsed) {
     color: var(--color-primary) !important;
     box-shadow: none !important;
   }

   .accordion-button::after {
     filter: invert(1) sepia(1) saturate(5) hue-rotate(200deg);
   }

   .accordion-body {
     color: var(--text-gray);
     font-size: .92rem;
     line-height: 1.7;
     padding: 0 24px 20px;
   }

   /* Registration Form */
   .form-section {
     padding: 90px 0;
     background: var(--bg-light);
   }

   .form-container {
     background: var(--bg-glass);
     border: 1px solid rgba(255, 255, 255, .1);
     border-radius: var(--radius-xl);
     padding: 50px;
     backdrop-filter: blur(20px);
     max-width: 700px;
     margin: 0 auto;
     position: relative;
     overflow: hidden;
   }

   .form-container::before {
     content: '';
     position: absolute;
     top: 0;
     left: 0;
     right: 0;
     height: 3px;
     background: var(--gradient-accent);
   }

   .form-container h2 {
     font-family: var(--font-heading);
     font-size: 1.8rem;
     font-weight: 800;
     color: var(--text-light);
     margin-bottom: 8px;
   }

   .form-container .subtitle {
     color: var(--text-gray);
     margin-bottom: 36px;
     font-size: .95rem;
   }

   .form-label {
     color: var(--text-gray);
     font-size: 13px;
     font-weight: 600;
     letter-spacing: .5px;
     text-transform: uppercase;
     margin-bottom: 8px;
   }

   .form-control,
   .form-select {
     background: rgba(255, 255, 255, .05) !important;
     border: 1px solid rgba(255, 255, 255, .1) !important;
     color: var(--text-light) !important;
     border-radius: var(--radius-sm) !important;
     padding: 13px 16px !important;
     font-size: 15px !important;
     transition: all var(--transition-base) !important;
   }

   .form-control::placeholder {
     color: var(--text-muted) !important;
   }

   .form-control:focus,
   .form-select:focus {
     border-color: var(--color-primary) !important;
     box-shadow: 0 0 0 3px rgba(102, 126, 234, .15) !important;
     background: rgba(255, 255, 255, .08) !important;
   }

   .form-select option {
     background: var(--bg-dark);
     color: var(--text-light);
   }

   .btn-submit {
     width: 100%;
     padding: 16px;
     border-radius: 50px;
     background: var(--gradient-accent);
     border: none;
     color: #fff;
     font-size: 16px;
     font-weight: 700;
     cursor: pointer;
     transition: all var(--transition-base);
     letter-spacing: .5px;
     display: flex;
     align-items: center;
     justify-content: center;
     gap: 10px;
     box-shadow: 0 6px 25px rgba(79, 172, 254, .35);
   }

   .btn-submit:hover {
     transform: translateY(-3px);
     box-shadow: 0 12px 35px rgba(79, 172, 254, .5);
   }

   .form-check-input:checked {
     background-color: var(--color-primary) !important;
     border-color: var(--color-primary) !important;
   }

   .form-check-label {
     color: var(--text-gray);
     font-size: 14px;
   }

   .form-check-label a {
     color: var(--color-primary);
   }

   .success-msg {
     display: none;
     text-align: center;
     padding: 30px;
     background: rgba(79, 172, 254, .1);
     border: 1px solid rgba(79, 172, 254, .3);
     border-radius: var(--radius-md);
     margin-top: 20px;
     color: #4facfe;
   }
 </style>

 <!-- Hero -->
 <section class="page-hero">
   <div class="container position-relative">
     <div class="page-hero-badge" data-aos="fade-down"><i class="fas fa-id-badge"></i> <span data-i18n="visitor_hero_badge">Entrée gratuite & ouverte à tous</span></div>
     <h1 data-aos="fade-up" data-aos-delay="100" data-i18n="visitor_hero_title">Espace Visiteurs<span></span></h1>
     <p data-aos="fade-up" data-aos-delay="200" data-i18n="visitor_hero_desc">Obtenez votre badge gratuit et vivez une expérience unique : rencontrez les recruteurs, assistez aux conférences et boostez votre carrière.</p>
     <div class="mt-4" data-aos="fade-up" data-aos-delay="300">
     </div>
   </div>
 </section>

 <!-- Benefits -->
 <section class="why-section">
   <div class="container">
     <div class="text-center mb-5">
       <div class="section-label" data-aos="fade-up"><i class="fas fa-star"></i> <span data-i18n="visitor_benefits_label">Pourquoi visiter</span></div>
       <h2 class="section-title" data-aos="fade-up" data-aos-delay="100"><span data-i18n="visitor_benefits_title">Ce qui vous attend au <span>AJS 2026</span></span></h2>
       <p class="section-subtitle" data-aos="fade-up" data-aos-delay="200" data-i18n="visitor_benefits_subtitle">Trois jours dédiés aux opportunités, aux rencontres professionnelles et à la formation continue, entièrement accessibles gratuitement aux visiteurs</p>
     </div>
     <div class="row g-4">
       <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="0">
         <div class="benefit-card">
           <div class="benefit-icon" style="background: var(--gradient-blue);"><i class="fas fa-briefcase"></i></div>
           <h4 data-i18n="visitor_benefit1_title">Rencontres Directes avec les Recruteurs</h4>
           <p data-i18n="visitor_benefit1_text">Rencontrez face-à-face les DRH et responsables recrutement de +80 entreprises algériennes. Remettez votre CV en main propre.</p>
         </div>
       </div>
       <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="100">
         <div class="benefit-card">
           <div class="benefit-icon" style="background: var(--gradient-orange);"><i class="fas fa-chalkboard-teacher"></i></div>
           <h4 data-i18n="visitor_benefit2_title">Conférences & Ateliers Gratuits</h4>
           <p data-i18n="visitor_benefit2_text">Assistez à des sessions animées par des experts : développement professionnel, entrepreneuriat, IA et tendances du marché.</p>
         </div>
       </div>
       <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
         <div class="benefit-card">
           <div class="benefit-icon" style="background: var(--gradient-secondary);"><i class="fas fa-users"></i></div>
           <h4 data-i18n="visitor_benefit3_title">Networking Professionnel</h4>
           <p data-i18n="visitor_benefit3_text">Construisez votre réseau, rencontrez des professionnels de votre secteur et créez des liens durables avec des pairs et mentors.</p>
         </div>
       </div>
       <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="0">
         <div class="benefit-card">
           <div class="benefit-icon" style="background: linear-gradient(135deg,#11998e,#38ef7d);"><i class="fas fa-file-alt"></i></div>
           <h4 data-i18n="visitor_benefit4_title">Coaching CV & Entretien</h4>
           <p data-i18n="visitor_benefit4_text">Bénéficiez d'un retour personnalisé sur votre CV et préparez-vous aux entretiens avec nos coachs certifiés.</p>
         </div>
       </div>
       <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="100">
         <div class="benefit-card">
           <div class="benefit-icon" style="background: linear-gradient(135deg,#f7971e,#ffd200);"><i class="fas fa-lightbulb"></i></div>
           <h4 data-i18n="visitor_benefit5_title">Espace Startup & Innovation</h4>
           <p data-i18n="visitor_benefit5_text">Découvrez les startups algériennes innovantes, leurs produits et services, et explorez les nouvelles tendances de l'écosystème.</p>
         </div>
       </div>
       <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
         <div class="benefit-card">
           <div class="benefit-icon" style="background: linear-gradient(135deg,#a18cd1,#fbc2eb);"><i class="fas fa-certificate"></i></div>
           <h4 data-i18n="visitor_benefit6_title">Attestations de Participation</h4>
           <p data-i18n="visitor_benefit6_text">Obtenez une attestation officielle de participation pour valoriser votre démarche professionnelle sur votre CV et LinkedIn.</p>
         </div>
       </div>
     </div>
   </div>
 </section>

 <!-- Registration Form -->
 <section class="form-section expo-reg-section" id="inscription">
   <div class="container">

     <!-- Section Header -->
     <div class="text-center mb-5">
       <div class="expo-section-badge" data-aos="fade-up">
         <i class="fas fa-store"></i> <span data-i18n="visitor_form_badge">Inscription Visiteur</span>
       </div>
       <h2 class="expo-section-title" data-aos="fade-up" data-aos-delay="100" data-i18n="visitor_form_title">
         Obtenez votre Badge Visiteur
       </h2>
       <p class="expo-section-subtitle" data-aos="fade-up" data-aos-delay="200" style="color:#262626" data-i18n="visitor_form_subtitle">
         Remplissez le formulaire ci-dessous pour recevoir votre badge par <strong>e-mail</strong>.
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
               <div class="expo-form-topbar-title" data-i18n="visitor_form_card_title">Formulaire Visiteur</div>
               <div class="expo-form-topbar-sub">Algeria Job Summit 2026</div>
             </div>
           </div>
           <div class="expo-form-topbar-badge">
             <i class="fas fa-lock me-1"></i> <span data-i18n="expo_form_card_badge">Sécurisé</span>
           </div>
         </div>

         <div class="expo-form-body">
           <p class="expo-form-note"><i class="fas fa-info-circle me-1"></i> <span data-i18n="expo_form_note">Les champs marqués d'un * sont obligatoires.</span></p>

           <form id="visitorForm" enctype="multipart/form-data">

             <div class="row g-3">

               <div class="col-md-6">
                 <div class="expo-field">
                   <label class="expo-field-label" for="nom"><span data-i18n="expo_field_name">Nom</span><span class="expo-required-star">*</span></label>
                   <div class="expo-input-wrap">
                     <span class="expo-input-icon"><i class="fas fa-signature"></i></span>
                     <input type="text" class="form-control expo-input" data-i18n-placeholder="form_placeholder_name" placeholder="Votre nom de famille" required id="nom" />
                   </div>
                 </div>
               </div>

               <div class="col-md-6">
                 <div class="expo-field">
                   <label class="expo-field-label" for="prenom"><span data-i18n="expo_field_firstname">Prénom</span> <span class="expo-required-star">*</span></label>
                   <div class="expo-input-wrap">
                     <span class="expo-input-icon"><i class="fas fa-map-marker-alt"></i></span>
                     <input type="text" class="form-control expo-input" data-i18n-placeholder="form_placeholder_firstname" placeholder="Votre prénom" required id="prenom" />
                   </div>
                 </div>
               </div>

               <div class="col-md-6">
                 <div class="expo-field">
                   <label class="expo-field-label" for="email">Email <span class="expo-required-star">*</span></label>
                   <div class="expo-input-wrap">
                     <span class="expo-input-icon"><i class="fas fa-envelope"></i></span>
                     <input type="email" class="form-control expo-input" data-i18n-placeholder="form_placeholder_email" placeholder="exemple@email.com" required id="email" />
                   </div>
                 </div>
               </div>

               <div class="col-md-6">
                 <div class="expo-field">
                   <label class="expo-field-label" for="phone"><span data-i18n="expo_field_phone">Numéro de téléphone</span> <span style="font-size:11px;color:var(--text-muted);">(optionnel)</span></label>
                   <div class="expo-input-wrap">
                     <span class="expo-input-icon"><i class="fas fa-phone"></i></span>
                     <input type="tel" class="form-control expo-input" data-i18n-placeholder="form_placeholder_phone" placeholder="05XX XX XX XX" id="phone" />
                   </div>
                 </div>
               </div>

               <div class="col-md-6">
                 <div class="expo-field">
                   <label class="expo-field-label" for="fonction"><span data-i18n="expo_field_function">Fonction / Profession</span> <span class="expo-required-star">*</span></label>
                   <div class="expo-input-wrap">
                     <span class="expo-input-icon"><i class="fas fa-briefcase"></i></span>
                     <input type="text" class="form-control expo-input" placeholder="Ex: Ingénieur, Étudiant, DG…" required id="fonction" />
                   </div>
                 </div>
               </div>

               <div class="col-md-12">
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

               <div class="col-12">
                 <div id="formErrorMsg" style="color:red; margin-top:10px; text-align:center;"></div>
               </div>
               <div class="col-12">
                 <button type="submit" class="expo-submit-btn" id="add_visitor">
                   <span class="expo-submit-icon"><i class="fas fa-paper-plane"></i></span>
                   <span data-i18n="visitor_form_submit">Obtenir mon Badge Gratuit</span>
                   <span class="expo-submit-arrow"><i class="fas fa-arrow-right"></i></span>
                 </button>
               </div>

             </div>

           </form>
           <div class="expo-success-msg" id="successMsg" style="display:none;">
             <i class="fas fa-check-circle fa-3x mb-3" style="color:green;"></i>
             <h4>Inscription réussie ! 🎉</h4>
             <p>Votre badge QR code a été envoyé <strong>immédiatement</strong> à votre adresse e-mail. Vérifiez aussi votre dossier spam. À bientôt au Algeria Job Summit 2026 !</p>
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

 <!-- Practical Info -->
 <section class="faq-section" id="faq">
   <div class="container position-relative">

     <!-- ── Header ── -->
     <div class="text-center mb-4" data-reveal>
       <!-- <p class="section-eyebrow" data-i18n="faq_section_eyebrow">Algeria Job Summit 2025</p> -->
       <h2 class="section-title">
         <span data-i18n="faq_section_title_prefix">Questions</span>
         <span class="accent" data-i18n="faq_section_title_accent">fréquentes</span>
       </h2>
       <p class="section-sub" data-i18n="faq_section_subtitle">
         Tout ce que vous devez savoir avant de participer à l'événement.
       </p>
     </div>

     <!-- ── FAQ Items ── -->
     <div class="faq-list" data-reveal data-reveal-delay="2" id="display_faq">
       <!-- Items injected by JS -->
     </div>

     <!-- ── CTA ── -->
     <div class="faq-cta" data-reveal>
       <div class="faq-cta-text">
         <h4 data-i18n="faq_cta_title">Vous avez d'autres questions ?</h4>
         <p data-i18n="faq_cta_text">Notre équipe est disponible pour vous répondre sous 24h.</p>
       </div>
       <a href="#contact" class="btn-faq-cta" data-i18n="faq_cta_button">
         <i class="bi bi-envelope-fill"></i>
         Nous contacter
       </a>
     </div>

   </div>
 </section>
 <script>
   /* ── Accordion ── */
   function toggleFAQ(btn) {
     const item = btn.closest('.faq-item');
     const answer = item.querySelector('.faq-answer');
     const isOpen = item.classList.contains('open');

     // Close all
     document.querySelectorAll('.faq-item.open').forEach(el => {
       el.classList.remove('open');
       el.querySelector('.faq-answer').classList.remove('open');
     });

     // Open clicked if it was closed
     if (!isOpen) {
       item.classList.add('open');
       answer.classList.add('open');
     }
   }

   /* ── Scroll reveal ── */
   const obsfaq = new IntersectionObserver(entries => {
     entries.forEach(e => {
       if (e.isIntersecting) {
         e.target.classList.add('revealed');
         obsfaq.unobserve(e.target);
       }
     });
   }, {
     threshold: 0.08
   });
   document.querySelectorAll('[data-reveal]').forEach(el => obsfaq.observe(el));
 </script>

 <?php
  include 'includes/footer.php';
  ?>

 <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
 <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
 <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/gsap.min.js"></script>
 <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
 <script src="assets/js/register-success-modal.js"></script>
 <script>
   window.addEventListener('load', () => setTimeout(() => document.querySelector('.loading-screen').classList.add('hidden'), 1200));
   AOS.init({
     duration: 700,
     easing: 'ease-out-cubic',
     once: true
   });
   $(window).on('scroll', function() {
     const s = $(window).scrollTop();
     s >= 100 ? $('#mainNav').addClass('scrolled') : $('#mainNav').removeClass('scrolled');
     s >= 500 ? $('#backToTop').addClass('visible') : $('#backToTop').removeClass('visible');
     $('.scroll-progress').css('width', (s / ($(document).height() - $(window).height()) * 100) + '%');
   });
   $('#backToTop').on('click', () => $('html,body').animate({
     scrollTop: 0
   }, 600));

   // Form submit
   // document.getElementById('visitorForm').addEventListener('submit', function(e) {
   //   e.preventDefault();
   //   if (!this.checkValidity()) {
   //     this.classList.add('was-validated');
   //     return;
   //   }
   //   this.style.display = 'none';
   //   document.getElementById('successMsg').style.display = 'block';
   //   gsap.from('#successMsg', {
   //     opacity: 0,
   //     y: 20,
   //     duration: .6
   //   });
   // });
 </script>

 <script>
   (function () {
     var log = function () {
       var args = ['[AJS visitor]'].concat([].slice.call(arguments));
       console.log.apply(console, args);
     };
     var warn = function () {
       var args = ['[AJS visitor]'].concat([].slice.call(arguments));
       console.warn.apply(console, args);
     };
     var err = function () {
       var args = ['[AJS visitor]'].concat([].slice.call(arguments));
       console.error.apply(console, args);
     };

     if (typeof jQuery === 'undefined') {
       err('jQuery is not loaded — visitor registration script cannot run.');
       return;
     }

     log('script loaded, jQuery version:', jQuery.fn.jquery);

     jQuery(document).ready(function ($) {
       log('document ready — binding #visitorForm submit');

       function getWilayas() {
         log('getWilayas: requesting assets/php/get_wilayas.php');
         $.ajax({
           url: 'assets/php/get_wilayas.php',
           method: 'POST',
           dataType: 'text',
           success: function (response) {
             try {
               var data = typeof response === 'string' ? JSON.parse(response) : response;
               log('getWilayas: ok, options count:', data && data.length);
               var wilaya = '';
               for (var i = 0; i < data.length; i++) {
                 wilaya += '<option value="' + data[i].wilaya_code + '">' + data[i].name + '</option>';
               }
               $('#wilaya').append(wilaya);
             } catch (e) {
               err('getWilayas: parse error', e, 'raw:', response);
             }
           },
           error: function (xhr, status, thrown) {
             err('getWilayas: ajax error', status, thrown, xhr && xhr.status, xhr && xhr.responseText);
           }
         });
       }

       getWilayas();

       $('#visitorForm').on('submit', function (e) {
         log('--- submit event fired on #visitorForm');
         e.preventDefault();
         e.stopPropagation();

         var nom = $('#nom').val().trim();
         var prenom = $('#prenom').val().trim();
         var email = $('#email').val().trim();
         var phone = $('#phone').val().trim();
         var fonction = $('#fonction').val().trim();
         var wilaya = $('#wilaya').val();

         // Advanced Source detection
         const urlParams = new URLSearchParams(window.location.search);
         let source = urlParams.get('src') || urlParams.get('utm_source');
         
         if (!source) {
            const ref = document.referrer.toLowerCase();
            if (ref.includes('facebook.com') || ref.includes('fb.me')) source = 'Facebook';
            else if (ref.includes('linkedin.com')) source = 'LinkedIn';
            else if (ref.includes('instagram.com')) source = 'Instagram';
            else if (ref.includes('t.co') || ref.includes('twitter.com') || ref.includes('x.com')) source = 'Twitter/X';
            else if (ref.includes('tiktok.com')) source = 'TikTok';
            else if (ref.includes('google.')) source = 'Google';
            else if (ref && !ref.includes(window.location.hostname)) source = 'Referral';
            else source = 'Direct';
         }

         log('fields:', {
           nom: nom,
           prenom: prenom,
           email: email ? email.replace(/(^.).*(@.*$)/, '$1***$2') : '',
           phone: phone,
           fonction: fonction,
           wilaya: wilaya,
           source: source
         });

         $('#formErrorMsg').text('').hide();

         if (!nom || !prenom || !email || !fonction || !wilaya) {
           warn('validation failed — empty required field');
           $('#formErrorMsg').text('Veuillez remplir tous les champs obligatoires !').show();
           return;
         }

         var $btn = $('#add_visitor');
         var initialBtnHtml = $btn.html();
         $btn.prop('disabled', true).html('<span>Envoi en cours...</span>');

         var ajaxUrl = 'assets/php/visitors/add_visitor.php';
         log('ajax POST →', ajaxUrl);

         $.ajax({
           url: ajaxUrl,
           method: 'post',
           dataType: 'json',
           data: {
             nom: nom,
             prenom: prenom,
             email: email,
             phone: phone,
             fonction: fonction,
             wilaya: wilaya,
             source: source
           },
           beforeSend: function () {
             log('ajax beforeSend');
           },
           success: function (response) {
             log('ajax success, raw response:', response);
             var data = response;
             if (!data || typeof data.response === 'undefined') {
               err('unexpected response shape:', data);
               $('#formErrorMsg').text('Réponse serveur invalide (voir console).').show();
               return;
             }
             log('response flag:', data.response, 'message:', data.message);

             if (data.response === 'false' && data.message === 'email_exist') {
               $('#formErrorMsg').text('Cet email est déjà enregistré.').show();
             }
             if (data.response === 'false' && data.message === 'champs_obligatoire') {
               $('#formErrorMsg').text('Veuillez remplir tous les champs obligatoires !').show();
             }
             if (data.response === 'false' && data.message === 'email_invalide') {
               $('#formErrorMsg').text('Veuillez saisir valide email !').show();
             }
             if (data.response === 'false' && data.message === 'base_donnees_id_visitors') {
               $('#formErrorMsg').text('Erreur base de données (clé visiteur). Rechargez la page et réessayez, ou contactez le support.').show();
             }
             if (data.response === 'true') {
               log('registration OK, badge_url:', data.badge_url);
               $('#formErrorMsg').css('display', 'none');
               $('#visitorForm').hide();
               if (window.RegisterSuccessModal) {
                 window.RegisterSuccessModal.show({
                   title: 'Inscription confirmée ! 🎉',
                   subtitle:
                     'Votre badge QR a été envoyé immédiatement à votre adresse e-mail (vérifiez les spams). Ouvrez aussi votre badge numérique ci-dessous.',
                   code: data.visitor_code || '',
                   codeLabel: 'Code visiteur',
                   primaryHref: data.badge_url || '',
                   primaryText: 'Voir mon badge',
                   closeText: 'Fermer'
                 });
               } else {
                 document.getElementById('successMsg').style.display = 'block';
               }
             }
             if (data.response !== 'true' && data.message && data.response !== 'false') {
               warn('unknown response combination');
             }
             if (data.response !== 'true' && !data.message) {
               $('#formErrorMsg').text('Une erreur est survenue. Veuillez reessayer.').show();
             }
           },
           error: function (xhr, status, thrown) {
             err('ajax error', {
               status: status,
               thrown: thrown,
               http: xhr && xhr.status,
               responseText: xhr && xhr.responseText,
               responseJSON: xhr && xhr.responseJSON
             });
             var msg =
               xhr && xhr.responseJSON && xhr.responseJSON.message
                 ? xhr.responseJSON.message
                 : xhr && xhr.responseText
                   ? xhr.responseText.substring(0, 200)
                   : 'Erreur serveur. Veuillez reessayer.';
             $('#formErrorMsg').text(msg).show();
           },
           complete: function () {
             log('ajax complete — button reset');
             $btn.prop('disabled', false).html(initialBtnHtml);
           }
         });
       });

       log('submit handler attached to #visitorForm');
     });
   })();
 </script>
 </body>

 </html>

 <script>
   $(document).ready(function() {
     let currentLang = localStorage.getItem("site-lang") || "FR"; // default language, can be changed dynamically
     function getFaq() {
       $.ajax({
         url: "assets/php/faq/get_faq.php",
         method: 'POST',
         success: function(response) {
          var data = (typeof response === 'string') ? JSON.parse(response) : response;
           var faq = "";

           for (var i = 0; i < data.length; i++) {
             // Use the currentLang to pick the right field dynamically
             var question = ""
             var answer = ""
             if (currentLang == "FR") {
               question = data[i]['question_fr'];
               answer = data[i]['answer_fr'];
             } else if (currentLang == "EN") {
               question = data[i]['question_en'];
               answer = data[i]['answer_en'];
             } else if (currentLang == "AR") {
               question = data[i]['question_ar'];
               answer = data[i]['answer_ar'];
             }



             faq += `
          <div class="faq-item" data-cat="pratique">
            <div class="faq-question" onclick="toggleFAQ(this)">
              <div class="q-icon"><i class="bi bi-file-earmark-text"></i></div>
              <span class="q-text">${question}</span>
              <div class="q-toggle"><i class="bi bi-plus"></i></div>
            </div>
            <div class="faq-answer">
              <div class="faq-answer-inner">
                ${answer}
              </div>
            </div>
          </div>
        `;
           }

           $('#display_faq').empty().append(faq); // clear previous content first
         }
       });
     }

     getFaq()
   })
 </script>