<?php
include 'includes/header.php';
?>



<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">


    <!-- =============================== packs SECTION =============================== -->
    <div id="page-exhibitors">
        <div class="section-header-bar">
            <div class="section-title-big">🏢 Pack</div>
            <button class="btn-primary-grad" id="open_add_pack_modal">➕ Ajouter Pack</button>
        </div>
        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="pack-table" class="custom-table" style="width:100%">
                        <thead>
                            <tr>
                                <th>Pack</th>
                                <th>Type</th>
                                <th>Surface</th>
                                <th>Prix</th>
                                <th>Icône</th>
                                
                                <th>Statut</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="pack-table-body"></tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>


    <!------------------------------------------------- add ------------------------------------------------------->
    <div class="modal-overlay" id="pack-modal-add" style="display:none;" >
        <div class="modal-box" style="max-width: 700px !important; ">

            <!-- HEADER -->
            <div class="modal-header-custom">
                <div class="modal-title-custom">📦 Ajouter Pack</div>
                <div class="modal-close" onclick="Admin.closeModal('pack-modal-add')">✕</div>
            </div>

            <!-- BODY -->
            <div class="modal-body-custom">

                <input type="hidden" id="pack_id">

                <div class="row g-3">

                    <!-- NAME -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Nom du pack (FR) *</label>
                        <input type="text" id="pack_name_fr_add" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Nom du pack (EN)</label>
                        <input type="text" id="pack_name_en_add" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Nom du pack (AR)</label>
                        <input type="text" id="pack_name_ar_add" class="form-control-custom" dir="rtl">
                    </div>

                    <!-- SURFACE -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Surface (FR)</label>
                        <input type="text" id="pack_surface_fr_add" class="form-control-custom" placeholder="ex: 12 m²">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Surface (EN)</label>
                        <input type="text" id="pack_surface_en_add" class="form-control-custom" placeholder="ex: 12 m²">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Surface (AR)</label>
                        <input type="text" id="pack_surface_ar_add" class="form-control-custom" placeholder="مثال: 12 متر²" dir="rtl">
                    </div>

                    <!-- PRICE -->
                    <div class="col-md-6">
                        <label class="form-label-custom">Prix *</label>
                        <input type="number" id="pack_price_add" class="form-control-custom">
                    </div>

                    <!-- PRICE LABEL -->
                    <div class="col-md-6">
                        <label class="form-label-custom">Label Prix (FR)</label>
                        <input type="text" id="pack_price_label_fr_add" class="form-control-custom" placeholder="DZD HT">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Label Prix (EN)</label>
                        <input type="text" id="pack_price_label_en_add" class="form-control-custom" placeholder="DZD excl. VAT">
                    </div>
                    <div class="col-md-6">
                        <label class="form-label-custom">Label Prix (AR)</label>
                        <input type="text" id="pack_price_label_ar_add" class="form-control-custom" placeholder="دج بدون ضريبة" dir="rtl">
                    </div>

                    <!-- ICON -->
                    <div class="col-md-6">
                        <label class="form-label-custom">Icon </label>
                        <select id="pack_icon_add" class="form-control-custom">
                            <option value="🏢">🏢</option>
                            <option value="🚀">🚀</option>
                            <option value="⭐">⭐</option>
                            <option value="🧩">🧩</option>
                            <option value="📦">📦</option>
                            <option value="💼">💼</option>
                        </select>
                    </div>

                    <div class="col-md-4">
                        <label class="form-label-custom">Statut</label>
                        <select id="pack_status_add" class="form-control-custom">
                            <option value="1">Actif</option>
                            <option value="0">Inactif</option>
                        </select>
                    </div>

                    <!-- TYPE -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Type de Pack *</label>
                        <select id="pack_type_add" class="form-control-custom">
                            <option value="exposant" selected>Exposant</option>
                            <option value="sponsor">Sponsor</option>
                        </select>
                    </div>

                    <!-- DESCRIPTION -->
                    <div class="col-12">
                        <label class="form-label-custom">Description (FR)</label>
                        <textarea id="pack_description_fr_add" class="form-control-custom" rows="3"></textarea>
                    </div>
                    <div class="col-12">
                        <label class="form-label-custom">Description (EN)</label>
                        <textarea id="pack_description_en_add" class="form-control-custom" rows="3"></textarea>
                    </div>
                    <div class="col-12">
                        <label class="form-label-custom">Description (AR)</label>
                        <textarea id="pack_description_ar_add" class="form-control-custom" rows="3" dir="rtl"></textarea>
                    </div>

                </div>

                <!-- FEATURES SECTION -->
                <hr>
                <h6>⭐ Caractéristiques du pack</h6>
                <div id="features-container-add"></div>
                <button class="btn-glass mt-2" onclick="addFeatureInput('#features-container-add')">
                    ➕ Ajouter une caractéristique
                </button>

            </div>

            <!-- FOOTER -->
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('pack-modal-add')">Annuler</button>
                <button class="btn-primary-grad" id="add_pack">💾 Sauvegarder</button>
            </div>

        </div>
    </div>


    <!------------------------------------------------- edit ------------------------------------------------------->
    <div class="modal-overlay" id="pack-modal" style="display:none;" >
        <div class="modal-box" style="max-width: 700px !important; ">

            <!-- HEADER -->
            <div class="modal-header-custom">
                <div class="modal-title-custom">
                    📦 Modifier Pack
                </div>
                <div class="modal-close" onclick="Admin.closeModal('pack-modal')">✕</div>
            </div>

            <!-- BODY -->
            <div class="modal-body-custom">

                <input type="hidden" id="pack_id">

                <div class="row g-3">

                    <!-- NAME -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Nom du pack (FR) *</label>
                        <input type="text" id="pack_name_fr" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Nom du pack (EN) *</label>
                        <input type="text" id="pack_name_en" class="form-control-custom">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Nom du pack (AR) *</label>
                        <input type="text" id="pack_name_ar" class="form-control-custom" dir="rtl">
                    </div>

                    <!-- SURFACE -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Surface (FR)</label>
                        <input type="text" id="pack_surface_fr" class="form-control-custom" placeholder="ex: 12 m²">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Surface (EN)</label>
                        <input type="text" id="pack_surface_en" class="form-control-custom" placeholder="e.g. 12 m²">
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Surface (AR)</label>
                        <input type="text" id="pack_surface_ar" class="form-control-custom" placeholder="مثال: 12 م²" dir="rtl">
                    </div>

                    <!-- PRICE -->
                    <div class="col-md-6">
                        <label class="form-label-custom">Prix *</label>
                        <input type="number" id="pack_price" class="form-control-custom">
                    </div>

                    <!-- PRICE LABEL -->
                    <div class="col-md-2">
                        <label class="form-label-custom">Label Prix (FR)</label>
                        <input type="text" id="pack_price_label_fr" class="form-control-custom" placeholder="DZD HT">
                    </div>
                    <div class="col-md-2">
                        <label class="form-label-custom">Label Prix (EN)</label>
                        <input type="text" id="pack_price_label_en" class="form-control-custom" placeholder="USD">
                    </div>
                    <div class="col-md-2">
                        <label class="form-label-custom">Label Prix (AR)</label>
                        <input type="text" id="pack_price_label_ar" class="form-control-custom" placeholder="دج" dir="rtl">
                    </div>

                    <!-- ICON -->
                    <div class="col-md-6">
                        <label class="form-label-custom">Icon </label>
                        <select id="pack_icon" class="form-control-custom">
                            <option value="🏢">🏢</option>
                            <option value="🚀">🚀</option>
                            <option value="⭐">⭐</option>
                            <option value="🧩">🧩</option>
                            <option value="📦">📦</option>
                            <option value="💼">💼</option>
                        </select>
                    </div>

                    <div class="col-md-4">
                        <label class="form-label-custom">Statut</label>
                        <select id="pack_status" class="form-control-custom">
                            <option value="1">Actif</option>
                            <option value="0">Inactif</option>
                        </select>
                    </div>

                    <div class="col-md-4">
                        <label class="form-label-custom">Type de Pack *</label>
                        <select id="pack_type" class="form-control-custom">
                            <option value="exposant">Exposant</option>
                            <option value="sponsor">Sponsor</option>
                        </select>
                    </div>

                    <!-- DESCRIPTION -->
                    <div class="col-md-4">
                        <label class="form-label-custom">Description (FR)</label>
                        <textarea id="pack_description_fr" class="form-control-custom"></textarea>
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Description (EN)</label>
                        <textarea id="pack_description_en" class="form-control-custom"></textarea>
                    </div>
                    <div class="col-md-4">
                        <label class="form-label-custom">Description (AR)</label>
                        <textarea id="pack_description_ar" class="form-control-custom" dir="rtl"></textarea>
                    </div>

                </div>

                <!-- FEATURES SECTION -->
                <hr>
                <h6>⭐ Caractéristiques du pack</h6>

                <div id="edit-features-container"></div>

                <button class="btn-glass mt-2" onclick="addFeatureInputEdit()">
                    ➕ Ajouter une caractéristique
                </button>

            </div>

            <!-- FOOTER -->
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('pack-modal')">
                    Annuler
                </button>

                <button class="btn-primary-grad" id="edit_pack">
                    💾 Sauvegarder
                </button>
            </div>

        </div>
    </div>



</main>

<?php
include('includes/footer.php');
?>



<script>
    // Call the function on page load
    $(document).ready(function() {

        function loadPacks() {

            $.ajax({
                url: "assets/php/packs/get_packs.php",
                method: "POST",
                success: function(response) {

                    const data = typeof response === 'string' ? JSON.parse(response) : response;
                    let html = "";

                    data.forEach(pack => {

                        const statusBadge =
                            pack.is_active == 1 ?
                            '<span class="badge-success">● Actif</span>' :
                            '<span class="badge-warning">● Inactif</span>';

                        html += `
                                <tr>
                                    <td>${pack.name_fr}</td>
                                    <td><span class="badge ${pack.type === 'sponsor' ? 'badge-primary' : 'badge-info'}">${(pack.type || 'exposant').toUpperCase()}</span></td>
                                    <td>${pack.surface_fr ?? '-'}</td>
                                    <td>${pack.price} ${pack.price_label_fr}</td>
                                    <td style="font-size:20px">${pack.icon}</td>
                                   
                                    <td>${statusBadge}</td>
                                    <td>
                                                <button class="btn-icon edit-pack" data-id="${pack.id}">✏️</button>
                                                <button class="btn-icon delete-pack" id="deletePack" data-id="${pack.id}">🗑️</button>
                                            </td>
                                </tr>
                                `;
                    });

                    $("#pack-table-body").html(html);
                }
            });
        }
        loadPacks()
        /********************************************************** */
        // Use delegated event binding for dynamically created elements
        $('#pack-table').on('click', '.edit-pack', function() {
            var id = $(this).data('id');

            // ===== GET PACK DATA =====
            $.ajax({
                url: 'assets/php/packs/get_pack_by_id.php',
                method: 'POST',
                data: {
                    id: id
                },
                success: function(response) {
                    try {
                        const data = (typeof response === 'string' ? JSON.parse(response) : response);
                        // The backend for get_pack_by_id seems to return the object inside an array [0] based on previous code
                        // But let's check if it's already an object
                        const pack = Array.isArray(data) ? data[0] : data;

                        if (!pack) {
                            Admin.toast('error', 'Erreur', 'Pack non trouvé');
                            return;
                        }

                        // ===== FILL PACK FIELDS =====
                        $('#pack_name_fr').val(pack.name_fr);
                        $('#pack_name_en').val(pack.name_en);
                        $('#pack_name_ar').val(pack.name_ar);

                        $('#pack_surface_fr').val(pack.surface_fr);
                        $('#pack_surface_en').val(pack.surface_en);
                        $('#pack_surface_ar').val(pack.surface_ar);

                        $('#pack_price').val(pack.price);

                        $('#pack_price_label_fr').val(pack.price_label_fr);
                        $('#pack_price_label_en').val(pack.price_label_en);
                        $('#pack_price_label_ar').val(pack.price_label_ar);

                        $('#pack_description_fr').val(pack.description_fr);
                        $('#pack_description_en').val(pack.description_en);
                        $('#pack_description_ar').val(pack.description_ar);

                        $('#pack_icon').val(pack.icon);
                        $('#pack_status').val(pack.is_active);
                        $('#pack_type').val(pack.type);

                        $('#pack_id').val(pack.id);

                        // ===== GET FEATURES =====
                        $.ajax({
                            url: 'assets/php/packs/get_pack_features.php',
                            method: 'POST',
                            data: { id: id },
                            dataType: 'json',
                            success: function(features) {
                                $("#edit-features-container").html("");
                                if (Array.isArray(features) && features.length > 0) {
                                    features.forEach(function(f) {
                                        addFeatureInputEdit({
                                            fr: f.feature,
                                            en: f.feature_en || "",
                                            ar: f.feature_ar || ""
                                        });
                                    });
                                }
                            }
                        });
                        openEditPack(id);
                    } catch (e) {
                        console.error("Parse error:", e);
                        Admin.toast('error', 'Erreur', 'Données invalides reçues');
                    }
                },
                error: function() {
                    Admin.toast('error', 'Erreur', 'Erreur de connexion');
                }
            });

            openEditPack(id);
        });

        function openEditPack(id) {

            // TODO: populate modal inputs with existing FAQ data
            Admin.openModal('pack-modal');
        }

        /***************************************** edit faq ****************************************** */


    $("#edit_pack").on("click", function() {

    const id = $("#pack_id").val();

    // ===== GET PACK VALUES =====
    const name_fr = $("#pack_name_fr").val().trim();
    const name_en = $("#pack_name_en").val().trim();
    const name_ar = $("#pack_name_ar").val().trim();

    const surface_fr = $("#pack_surface_fr").val().trim();
    const surface_en = $("#pack_surface_en").val().trim();
    const surface_ar = $("#pack_surface_ar").val().trim();

    const price = $("#pack_price").val().trim();

    const price_label_fr = $("#pack_price_label_fr").val().trim();
    const price_label_en = $("#pack_price_label_en").val().trim();
    const price_label_ar = $("#pack_price_label_ar").val().trim();

    const description_fr = $("#pack_description_fr").val().trim();
    const description_en = $("#pack_description_en").val().trim();
    const description_ar = $("#pack_description_ar").val().trim();

    const icon = $("#pack_icon").val();
    const status = $("#pack_status").val();
    const type = $("#pack_type").val();

    // ===== GET FEATURES =====
    let features = [];
    $("#edit-features-container .feature-row").each(function() {
        const fr = $(this).find(".feature-input-fr").val().trim();
        const en = $(this).find(".feature-input-en").val().trim();
        const ar = $(this).find(".feature-input-ar").val().trim();

        if (fr !== "" || en !== "" || ar !== "") {
            features.push({ fr: fr, en: en, ar: ar });
        }
    });

    // ===== VALIDATION =====
    if (!name_fr || !name_en || !name_ar || !surface_fr || !surface_en || !surface_ar || !price || !price_label_fr || !price_label_en || !price_label_ar || !icon) {
        Admin.toast('warning', 'Champs requis', 'Tous les champs sont obligatoires pour toutes les langues');
        return;
    }

    if (features.length === 0) {
        Admin.toast('warning', 'Caractéristique requise', 'Ajoutez au moins une caractéristique');
        return;
    }

    // ===== SEND DATA =====
    $.ajax({
        url: "assets/php/packs/update_pack.php",
        type: "POST",
        dataType: "json",
        data: {
            id: id,
            name_fr: name_fr,
            name_en: name_en,
            name_ar: name_ar,
            surface_fr: surface_fr,
            surface_en: surface_en,
            surface_ar: surface_ar,
            price: price,
            price_label_fr: price_label_fr,
            price_label_en: price_label_en,
            price_label_ar: price_label_ar,
            description_fr: description_fr,
            description_en: description_en,
            description_ar: description_ar,
            icon: icon,
            status: status,
            type: type,
            features: JSON.stringify(features) // send array of objects
        },
        success: function(res) {
            if (res.status === "success") {
                Admin.toast("success", "Pack modifié", "Le pack a été mis à jour avec succès");
                Admin.closeModal('pack-modal');
                loadPacks();
            } else {
                Admin.toast("error", "Erreur", res.message || "Erreur lors de la modification");
            }
        },
        error: function(xhr) {
            Admin.toast("error", "Erreur", "Erreur serveur");
        }
    });

});


        /********************************* DELETE FAQ ******************************* */

        $(document).off('click', '#deletePack').on('click', '#deletePack', function() {
            var id = $(this).data('id')
            Swal.fire({
                title: "Etes vous sur?",
                text: "You won't be able to revert this!",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Oui, Supprimer!"
            }).then((result) => {
                if (result.isConfirmed) {
                    $.ajax({
                        url: 'assets/php/packs/delete_pack.php',
                        method: 'POST',
                        data: {
                            id: id
                        },
                        success: function(response) {
                            if (response.success || response === "true") {
                                Admin.toast('success', 'Supprimé', 'Le pack a été supprimé');
                                loadPacks();
                            } else {
                                Admin.toast('error', 'Erreur', response.message || 'Suppression impossible');
                            }
                        }
                    })







                }
            });
        })



        /********************************** add faq ************************************************ */

        $('#open_add_pack_modal').click(function() {
            Admin.openModal('pack-modal-add');
        })

        $("#add_pack").on("click", function() {

            // ===== GET VALUES =====
            const name_fr = $("#pack_name_fr_add").val().trim();
            const name_en = $("#pack_name_en_add").val().trim();
            const name_ar = $("#pack_name_ar_add").val().trim();

            const surface_fr = $("#pack_surface_fr_add").val().trim();
            const surface_en = $("#pack_surface_en_add").val().trim();
            const surface_ar = $("#pack_surface_ar_add").val().trim();

            const price = $("#pack_price_add").val().trim();

            const price_label_fr = $("#pack_price_label_fr_add").val().trim();
            const price_label_en = $("#pack_price_label_en_add").val().trim();
            const price_label_ar = $("#pack_price_label_ar_add").val().trim();

            const description_fr = $("#pack_description_fr_add").val().trim();
            const description_en = $("#pack_description_en_add").val().trim();
            const description_ar = $("#pack_description_ar_add").val().trim();

            const icon = $("#pack_icon_add").val();
            const status = $("#pack_status_add").val();
            const type = $("#pack_type_add").val();

            // ===== GET FEATURES =====
            let features = [];
            $("#features-container-add .feature-row").each(function() {
                const fr = $(this).find(".feature-input-fr").val().trim();
                const en = $(this).find(".feature-input-en").val().trim();
                const ar = $(this).find(".feature-input-ar").val().trim();

                if (fr !== "" || en !== "" || ar !== "") {
                    features.push({
                        fr: fr,
                        en: en,
                        ar: ar
                    });
                }
            });

            // ===== VALIDATION =====
            if (!name_fr || !name_en || !name_ar || !surface_fr || !surface_en || !surface_ar || !price || !price_label_fr || !price_label_en || !price_label_ar || !icon) {
                Admin.toast('warning', 'Champs requis', 'Tous les champs sont obligatoires pour toutes les langues');
                return;
            }

            if (features.length === 0) {
                Admin.toast('warning', 'Caractéristique requise', 'Ajoutez au moins une caractéristique');
                return;
            }

            // ===== SEND DATA =====
            $.ajax({
                url: "assets/php/packs/add_pack.php",
                type: "POST",
                dataType: "json",
                data: {
                    name_fr: name_fr,
                    name_en: name_en,
                    name_ar: name_ar,
                    surface_fr: surface_fr,
                    surface_en: surface_en,
                    surface_ar: surface_ar,
                    price: price,
                    price_label_fr: price_label_fr,
                    price_label_en: price_label_en,
                    price_label_ar: price_label_ar,
                    description_fr: description_fr,
                    description_en: description_en,
                    description_ar: description_ar,
                    icon: icon,
                    status: status,
                    type: type,
                    features: JSON.stringify(features) // send array of objects
                },
                success: function(res) {
                    if (res.status === "success") {
                        Admin.toast("success", "Succès", "Pack ajouté avec succès");

                        // clear inputs
                        $("#pack-modal-add input, #pack-modal-add textarea").val("");
                        $("#features-container-add").html("");

                        Admin.closeModal('pack-modal-add');
                        loadPacks();
                    } else {
                        Admin.toast("error", "Erreur", res.message || "Erreur lors de l'ajout");
                    }
                },
                error: function(xhr) {
                    Admin.toast("error", "Erreur", "Erreur serveur");
                }
            });

        });

    });
</script>
<script>
    var featureIndex = featureIndex || 0;

    // ===== Add feature for Add Pack form =====
    function addFeatureInput(values = {
        fr: "",
        en: "",
        ar: ""
    }, containerSelector = "#features-container-add") {
        featureIndex++;

        const fr = $('<div>').text(values.fr).html();
        const en = $('<div>').text(values.en).html();
        const ar = $('<div>').text(values.ar).html();

        $(containerSelector).append(`
        <div class="feature-row mb-2" id="feature_${featureIndex}">
            <div style="display:flex; gap:10px; flex-wrap: wrap;">
                <input type="text" class="form-control-custom feature-input-fr" placeholder="Caractéristique (FR)..." value="${fr}">
                <input type="text" class="form-control-custom feature-input-en" placeholder="Feature (EN)..." value="${en}">
                <input type="text" class="form-control-custom feature-input-ar" placeholder="الميزة (AR)..." value="${ar}" dir="rtl">
                <button type="button" class="btn-glass" onclick="removeFeature(${featureIndex})">✕</button>
            </div>
        </div>
    `);
    }

    // ===== Add feature for Edit Pack form =====
    function addFeatureInputEdit(values = {
        fr: "",
        en: "",
        ar: ""
    }, containerSelector = "#edit-features-container") {
        featureIndex++;

        const fr = $('<div>').text(values.fr).html();
        const en = $('<div>').text(values.en).html();
        const ar = $('<div>').text(values.ar).html();

        $(containerSelector).append(`
        <div class="feature-row mb-2" id="feature_${featureIndex}">
            <div style="display:flex; gap:10px; flex-wrap: wrap;">
                <input type="text" class="form-control-custom feature-input-fr" placeholder="Caractéristique (FR)..." value="${fr}">
                <input type="text" class="form-control-custom feature-input-en" placeholder="Feature (EN)..." value="${en}">
                <input type="text" class="form-control-custom feature-input-ar" placeholder="الميزة (AR)..." value="${ar}" dir="rtl">
                <button type="button" class="btn-glass" onclick="removeFeature(${featureIndex})">✕</button>
            </div>
        </div>
    `);
    }

    // ===== Remove feature row =====
    function removeFeature(id) {
        $("#feature_" + id).remove();
    }
</script>
</body>
</html>
