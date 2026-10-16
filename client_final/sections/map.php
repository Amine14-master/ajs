<section class="map-section">
  <div class="container" data-reveal>

    <!-- Map heading -->
    <div class="d-flex align-items-center gap-2 mb-3">
      <i class="bi bi-map-fill" style="color:var(--orange); font-size:1.2rem"></i>
      <span style="font-weight:700; font-size:1.1rem; color:var(--dark)" data-i18n="map_heading">
        Find Us in Algiers
      </span>
      <span class="ms-2" style="font-size:.82rem; color:var(--muted)" data-i18n="map_subheading">
        Arlan Data Technologies (ADT) — 272 Résidence El Moustakbel, Dely Ibrahim
      </span>
    </div>

    <div class="map-wrapper">
      <!-- Map label overlay -->
      <div class="map-label" data-i18n="map_label">
        <i class="bi bi-geo-alt-fill"></i>
        Algeria Job Summit — Arlan Data Technologies
      </div>

      <!-- Google Maps embed: https://maps.app.goo.gl/7KavMaf1mGK4L7s7A -->
      <iframe
        title="Algeria Job Summit — Arlan Data Technologies (ADT), Dely Ibrahim"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3067.5!2d3.1260672!3d36.7230976!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fb1dd775dae3d%3A0x444a2d04e3f1ccd5!2sArlan%20Data%20Technologies%20(ADT)%2C%20272%20R%C3%A9sidence%20El%20Moustakbel%2C%20Dely%20Ibrahim!5e0!3m2!1sfr!2sdz!4v1743170400!5m2!1sfr!2sdz"
        allowfullscreen=""
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>

    <div class="d-flex flex-wrap justify-content-end align-items-center gap-2 mt-3">
      <a
        class="btn map-itinerary-btn"
        href="https://www.google.com/maps/dir/?api=1&amp;destination=36.7230976,3.1260672"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i class="bi bi-signpost-2-fill me-1" aria-hidden="true"></i>
        <span data-i18n="map_itinerary_btn">Itinéraire</span>
      </a>
    </div>

  </div>
</section>

<script>
  (function() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.map-section [data-reveal]').forEach(el => observer.observe(el));
  })();
</script>
