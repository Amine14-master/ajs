<?php
    include 'includes/header.php';
?>

<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">
    
    <!-- =============================== CONTACT SECTION =============================== -->
    <div id="page-contact">

        <!-- Header -->
        <div class="section-header-bar">
            <div class="section-title-big">📍 Section Contact</div>
            <button class="btn-primary-grad" onclick="saveContact()">💾 Sauvegarder</button>
        </div>

        <div class="row row-gap-20">

            <!-- LEFT COLUMN -->
            <div class="col-lg-6">

                <!-- SECTION HEADER CONTENT -->
                <div class="glass-card mb-4">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">📝</div>
                            En-tête de section
                        </div>
                    </div>
                    <div class="card-body-custom">
                        <div class="mb-3">
                            <label class="form-label-custom">Section Tag</label>
                            <input type="text" class="form-control-custom" value="Get In Touch">
                        </div>

                        <div class="mb-3">
                            <label class="form-label-custom">Titre</label>
                            <input type="text" class="form-control-custom" value="Contact Us">
                        </div>

                        <div class="mb-3">
                            <label class="form-label-custom">Description</label>
                            <textarea class="form-control-custom" rows="3">Have questions? We're here to help</textarea>
                        </div>
                    </div>
                </div>


                <!-- VISIT CARD -->
                <div class="glass-card mb-4">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">📍</div>
                            Bloc "Visit Us"
                        </div>
                    </div>
                    <div class="card-body-custom">
                        <div class="mb-3">
                            <label class="form-label-custom">Titre</label>
                            <input type="text" class="form-control-custom" value="Visit Us">
                        </div>

                        <div class="mb-3">
                            <label class="form-label-custom">Adresse</label>
                            <textarea class="form-control-custom" rows="3">123 Conference Center
                                                San Francisco, CA 94102</textarea>
                        </div>
                    </div>
                </div>


                <!-- CALL CARD -->
                <div class="glass-card mb-4">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">📞</div>
                            Bloc "Call Us"
                        </div>
                    </div>
                    <div class="card-body-custom">
                        <div class="mb-3">
                            <label class="form-label-custom">Titre</label>
                            <input type="text" class="form-control-custom" value="Call Us">
                        </div>

                        <div class="mb-3">
                            <label class="form-label-custom">Téléphone</label>
                            <input type="text" class="form-control-custom" value="+1 (555) 123-4567">
                        </div>

                        <div class="mb-3">
                            <label class="form-label-custom">Horaires</label>
                            <input type="text" class="form-control-custom" value="Mon-Fri 9am-5pm PST">
                        </div>
                    </div>
                </div>


                <!-- EMAIL CARD -->
                <div class="glass-card">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">✉️</div>
                            Bloc "Email Us"
                        </div>
                    </div>
                    <div class="card-body-custom">
                        <div class="mb-3">
                            <label class="form-label-custom">Titre</label>
                            <input type="text" class="form-control-custom" value="Email Us">
                        </div>

                        <div class="mb-3">
                            <label class="form-label-custom">Email principal</label>
                            <input type="email" class="form-control-custom" value="info@techconf2026.com">
                        </div>

                        <div class="mb-3">
                            <label class="form-label-custom">Email support</label>
                            <input type="email" class="form-control-custom" value="support@techconf2026.com">
                        </div>
                    </div>
                </div>

            </div>



            <!-- RIGHT COLUMN -->
            <div class="col-lg-6">

                <!-- CONTACT FORM SETTINGS -->
                <div class="glass-card mb-4">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">📬</div>
                            Formulaire de contact
                        </div>
                    </div>
                    <div class="card-body-custom">

                        <div class="mb-3">
                            <label class="form-label-custom">Email de réception</label>
                            <input type="email" class="form-control-custom" value="info@techconf2026.com">
                        </div>

                        <div class="mb-3">
                            <label class="form-label-custom">Message de confirmation</label>
                            <textarea class="form-control-custom" rows="2">Merci pour votre message !</textarea>
                        </div>

                        <div class="flex-center gap-8">
                            <label class="toggle-switch">
                                <input type="checkbox" checked>
                                <span class="toggle-slider"></span>
                            </label>
                            <span style="font-size:13px;color:var(--text-gray);">
                                Activer le formulaire
                            </span>
                        </div>

                    </div>
                </div>



                <!-- GOOGLE MAP -->
                <div class="glass-card">
                    <div class="card-header-custom">
                        <div class="card-title-custom">
                            <div class="title-icon">🗺️</div>
                            Google Maps
                        </div>
                    </div>
                    <div class="card-body-custom">

                        <div class="mb-3">
                            <label class="form-label-custom">URL embed iframe</label>
                            <input type="url" class="form-control-custom"
                                value="https://www.google.com/maps/embed?...">
                        </div>

                        <div class="map-placeholder">
                            <div class="map-icon">🗺️</div>
                            <span>Aperçu carte</span>
                            <span style="font-size:11px;">
                                L’iframe Google Maps du site sera mis à jour ici
                            </span>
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
