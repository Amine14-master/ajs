<?php
include 'includes/header.php';
?>



<!-- ======== MAIN CONTENT ======== -->
<main class="main-content">


    <!-- =============================== EXHIBITORS SECTION =============================== -->
    <div id="page-exhibitors">
        <div class="section-header-bar">
            <div class="section-title-big">🏢 FAQ</div>
            <button class="btn-primary-grad" id="open_add_faq_modal">➕ Ajouter FAQ</button>
        </div>
        <div class="glass-card">
            <div class="card-body-custom pt-4">
                <div class="table-wrapper">
                    <table id="faq-table" class="custom-table" style="width:100%">
                        <thead>
                            <tr>
                                <th>Question</th>
                                <th>Réponse</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody></tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>


    <!------------------------------------------------- add ------------------------------------------------------->
    <div class="modal-overlay" id="faq-modal-add" style="display:none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">❓ <span id="faq-modal-title">Ajouter FAQ</span></div>
                <div class="modal-close" onclick="Admin.closeModal('faq-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <input type="hidden" id="faq_id">
                <div class="row g-3">

                    <!-- French -->
                    <div class="col-md-12">
                        <label class="form-label-custom">Question (FR) *</label>
                        <input type="text" id="question_fr_add" class="form-control-custom">
                    </div>
                    <div class="col-md-12">
                        <label class="form-label-custom">Réponse (FR)</label>
                        <textarea id="answer_fr_add" class="form-control-custom"></textarea>
                    </div>

                    <!-- English -->
                    <div class="col-md-12">
                        <label class="form-label-custom">Question (EN) *</label>
                        <input type="text" id="question_en_add" class="form-control-custom">
                    </div>
                    <div class="col-md-12">
                        <label class="form-label-custom">Réponse (EN)</label>
                        <textarea id="answer_en_add" class="form-control-custom"></textarea>
                    </div>

                    <!-- Arabic -->
                    <div class="col-md-12">
                        <label class="form-label-custom">السؤال (AR) *</label>
                        <input type="text" id="question_ar_add" class="form-control-custom">
                    </div>
                    <div class="col-md-12">
                        <label class="form-label-custom">الإجابة (AR)</label>
                        <textarea id="answer_ar_add" class="form-control-custom"></textarea>
                    </div>

                    <div class="col-md-4">
                        <label class="form-label-custom">Statut</label>
                        <select id="status_add" class="form-control-custom">
                            <option value="active">Actif</option>
                            <option value="inactive">Inactif</option>
                        </select>
                    </div>

                </div>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('faq-modal')">Annuler</button>
                <button class="btn-primary-grad" id="add_faq">💾 Sauvegarder</button>
            </div>
        </div>
    </div>


    <!------------------------------------------------- edit ------------------------------------------------------->
    <div class="modal-overlay" id="faq-modal" style="display:none;">
        <div class="modal-box">
            <div class="modal-header-custom">
                <div class="modal-title-custom">❓ <span id="faq-modal-title">Modifer FAQ</span></div>
                <div class="modal-close" onclick="Admin.closeModal('faq-modal')">✕</div>
            </div>
            <div class="modal-body-custom">
                <input type="hidden" id="faq_id">
                <div class="row g-3">

                    <!-- French -->
                    <div class="col-md-12">
                        <label class="form-label-custom">Question (FR) *</label>
                        <input type="text" id="question_fr" class="form-control-custom">
                    </div>
                    <div class="col-md-12">
                        <label class="form-label-custom">Réponse (FR)</label>
                        <textarea id="answer_fr" class="form-control-custom"></textarea>
                    </div>

                    <!-- English -->
                    <div class="col-md-12">
                        <label class="form-label-custom">Question (EN) *</label>
                        <input type="text" id="question_en" class="form-control-custom">
                    </div>
                    <div class="col-md-12">
                        <label class="form-label-custom">Réponse (EN)</label>
                        <textarea id="answer_en" class="form-control-custom"></textarea>
                    </div>

                    <!-- Arabic -->
                    <div class="col-md-12">
                        <label class="form-label-custom">السؤال (AR) *</label>
                        <input type="text" id="question_ar" class="form-control-custom">
                    </div>
                    <div class="col-md-12">
                        <label class="form-label-custom">الإجابة (AR)</label>
                        <textarea id="answer_ar" class="form-control-custom"></textarea>
                    </div>

                    <div class="col-md-4">
                        <label class="form-label-custom">Statut</label>
                        <select id="status" class="form-control-custom">
                            <option value="active">Actif</option>
                            <option value="inactive">Inactif</option>
                        </select>
                    </div>

                </div>
            </div>
            <div class="modal-footer-custom">
                <button class="btn-glass" onclick="Admin.closeModal('faq-modal')">Annuler</button>
                <button class="btn-primary-grad" id="edit_faq">💾 Sauvegarder</button>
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

        function getFAQs() {
            $.ajax({
                url: 'assets/php/faq/get_faq.php', // adjust path
                method: 'GET',
                dataType: 'json',
                success: function(data) {
                    var tbody = '';
                    data.forEach(function(faq) {
                        // Limit answer to 80 characters
                        var shortAnswer = faq.answer_fr.length > 80 ?
                            faq.answer_fr.substring(0, 80) + '...' :
                            faq.answer_fr;

                        tbody += `
                <tr data-id="${faq.id}">
                    <td>${faq.question_fr}</td>
                    <td title="${faq.answer_fr}">${shortAnswer}</td>
                    <td>
                        <span class="badge ${faq.status === 'active' ? 'badge-success' : 'badge-warning'}">
                            ${faq.status === 'active' ? 'Actif' : 'Inactif'}
                        </span>
                    </td>
                    <td>
                         <button class="btn-icon edit-faq" data-id="${faq.id}">✏️</button>
                        <button class="btn-icon delete-faq" id="deleteFaq" data-id="${faq.id}">🗑️</button>
                    </td>
                </tr>
                `;
                    });
                    $('#faq-table tbody').html(tbody);

                    
                },
                error: function(xhr, status, error) {
                    console.error('Erreur AJAX:', error);
                }
            });
        }
        getFAQs();

        /********************************************************** */
        // Use delegated event binding for dynamically created elements
        $('#faq-table').on('click', '.edit-faq', function() {
            var id = $(this).data('id');

            /******** get faq data**** */

            $.ajax({
                url: 'assets/php/faq/get_faq_by_id.php',
                method: 'POST',
                data: {
                    id: id
                },
                success: function(response) {
                    console.log(response)
                    var data = JSON.parse(response)

                    $('#question_fr').val(data[0].question_fr)
                    $('#answer_fr').val(data[0].answer_fr)
                    $('#question_en').val(data[0].question_en)
                    $('#answer_en').val(data[0].answer_en)
                    $('#question_ar').val(data[0].question_ar)
                    $('#answer_ar').val(data[0].answer_ar)
                    $('#status').val(data[0].status)
                    $('#faq_id').val(data[0].id)
                }
            })

            openEditFaq(id);
        });

        function openEditFaq(id) {

            // TODO: populate modal inputs with existing FAQ data
            Admin.openModal('faq-modal');
        }

        /***************************************** edit faq ****************************************** */


        $('#edit_faq').click(function() {
            var question_fr = $('#question_fr').val()
            var answer_fr = $('#answer_fr').val()

            var question_en = $('#question_en').val()
            var answer_en = $('#answer_en').val()

            var question_ar = $('#question_ar').val()
            var answer_ar = $('#answer_ar').val()


            var status = $('#status').val()
            var id = $('#faq_id').val()

            $.ajax({
                url: 'assets/php/faq/edit_faq.php',
                method: 'POST',
                data: {
                    question_fr: question_fr,
                    answer_fr: answer_fr,
                    question_en: question_en,
                    answer_en: answer_en,
                    question_ar: question_ar,
                    answer_ar: answer_ar,
                    status: status,
                    id: id
                },
                success: function(response) {
                    console.log(response)
                    getFAQs();
                    alert(response)
                }
            })

        })


        /********************************* DELETE FAQ ******************************* */

        $(document).on('click', '#deleteFaq', function() {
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
                        url: 'assets/php/faq/delete_faq.php',
                        method: 'POST',
                        data: {
                            id: id
                        },
                        success: function(response) {
                            if (response == "true") {
                                Swal.fire({
                                    title: "Deleted!",
                                    text: "Your faq has been deleted.",
                                    icon: "success"
                                });

                                getFAQs();
                            }
                        }
                    })







                }
            });
        })



        /********************************** add faq ************************************************ */

        $('#open_add_faq_modal').click(function() {
            Admin.openModal('faq-modal-add');
        })

        $('#add_faq').click(function() {
            var question_fr_add = $('#question_fr_add').val()
            var answer_fr_add = $('#answer_fr_add').val()

            var question_en_add = $('#question_en_add').val()
            var answer_en_add = $('#answer_en_add').val()

            var question_ar_add = $('#question_ar_add').val()
            var answer_ar_add = $('#answer_ar_add').val()


            var status_add = $('#status_add').val()

            $.ajax({
                url:'assets/php/faq/add_faq.php',
                method:'POST',
                data: {
                    question_fr: question_fr_add,
                    answer_fr: answer_fr_add,
                    question_en: question_en_add,
                    answer_en: answer_en_add,
                    question_ar: question_ar_add,
                    answer_ar: answer_ar_add,
                    status: status_add,
                    
                },
                success:function(response){
                    alert(response)
                }
            })

        })

    });
</script>
</body>
</html>
