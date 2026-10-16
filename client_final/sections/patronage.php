<!-- Patronage Section -->
<section class="patronage-section section-padding">
  <div class="container">
    <div class="header-wrap text-center" data-aos="fade-up">
      <div class="eyebrow">
        <span data-i18n="patronage_section_eyebrow" style="color: #4f73eb;">Algeria Job Summit 2026</span>
      </div>
      <h2 class="main-title" style="color: #4f73eb; font-size: clamp(1.5rem, 4vw, 2.5rem); font-weight: 800;">
        <span data-i18n="patronage_section_title_line1" style="color: #4f73eb;">Événement organisé sous le</span>
        <strong><span data-i18n="patronage_section_title_highlight" style="display: block; color: #4f73eb;">Haut Patronage de</span></strong>
      </h2>
      <div class="title-line mx-auto" style="width: 60px; height: 4px; background: #ff6600; margin-top: 20px;"></div>
    </div>

    <div class="row g-4 cards-row justify-content-center mt-5" id="patronage-list">
      <!-- Dynamically loaded from database -->
    </div>
  </div>
</section>

<style>
  .patronage-section {
    padding: 80px 0;
    background: #f8fafc;
  }
  .patron-card {
    background: #fff;
    padding: 30px;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.05);
    transition: transform 0.3s ease;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .patron-card:hover {
    transform: translateY(-5px);
  }
</style>

<script>
$(document).ready(function() {
  function loadPatronage() {
    $.ajax({
      url: "assets/php/patronage/get_patronage.php",
      method: "GET",
      dataType: "json"
    }).done(function(data) {
      renderPatronage(data);
    }).fail(function() {
      // Hardcoded fallback updated with the ministries from your image file
      const fallbacks = [
        { 
          name: 'Ministère de l\'Économie de la Connaissance, des Start-ups et des Micro-entreprises', 
          logo: 'assets/images/patronage/start.jpeg',
          website: 'https://startup.dz'
        },
        { 
          name: 'Ministère de l\'Enseignement Supérieur et de la Recherche Scientifique', 
          logo: 'assets/images/patronage/high.jpeg',
          website: 'https://www.mesrs.dz'
        }
      ];
      renderPatronage(fallbacks);
    });
  }

  function renderPatronage(data) {
    const $container = $("#patronage-list");
    let html = "";

    data.forEach(function(item, index) {
      const logoSrc = item.logo_url || item.logo || "assets/images/logo.png";
      const name = item.name || "Patron";

      html += `
        <div class="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="${(index + 1) * 100}">
          <div class="patron-card text-center" style="min-height: 260px; padding: 40px;">
            ${item.website ? `
              <a href="${item.website}" target="_blank" rel="noopener noreferrer" style="display:block; width:100%;">
                <img src="${logoSrc}" alt="${name}" style=" max-height: 350px; width: 100%; max-width: 100%; object-fit: contain; cursor: pointer; ">
              </a>
            ` : `
              <img src="${logoSrc}" alt="${name}" style=" max-height: 350px; width: 100%; max-width: 100%; object-fit: contain; ">
            `}
          </div>
        </div>
      `;
    });

    $container.html(html);
    
    if (window.AOS) {
      AOS.refresh();
    }
  }

  loadPatronage();
});
</script>
