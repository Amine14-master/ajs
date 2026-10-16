<section class="faq-section" id="faq">
  <div class="container position-relative">

    <!-- ── Header ── -->
    <div class="text-center mb-4" data-reveal>
      <p class="section-eyebrow" data-i18n="faq_section_eyebrow">Algeria Job Summit 2025</p>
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

    <!-- ── Chatbar (opens chatbot) ── -->
    <div class="faq-chatbar" data-reveal data-reveal-delay="2">
      <div class="faq-chatbar-left">
        <div class="faq-chatbar-badge">✦</div>
        <div>
          <div class="faq-chatbar-title" data-i18n="faq_chatbar_title">Besoin d’une réponse immédiate ?</div>
          <div class="faq-chatbar-sub" data-i18n="faq_chatbar_sub">Discutez avec notre assistant et obtenez une réponse en quelques secondes.</div>
        </div>
      </div>
      <button type="button" class="faq-chatbar-btn" id="openChatFromFaq">
        <i class="bi bi-chat-dots-fill me-2"></i>
        <span data-i18n="faq_chat_btn">Chat maintenant</span>
      </button>
    </div>

  </div>
</section>

<script>
  (function() {
    /* ── Accordion ── */
    window.toggleFAQ = function(btn) {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item.open').forEach(el => {
        el.classList.remove('open');
        const ans = el.querySelector('.faq-answer');
        if (ans) ans.classList.remove('open');
      });

      // Open clicked if it was closed
      if (!isOpen) {
        item.classList.add('open');
        if (answer) answer.classList.add('open');
      }
    };

    /* ── Fetch FAQ ── */
    function getFaq() {
      const currentLang = localStorage.getItem("site-lang") || "FR";
      $.ajax({
        url: "assets/php/faq/get_faq.php",
        method: 'POST',
        success: function(response) {
          let data;
          try {
            data = (typeof response === 'string') ? JSON.parse(response) : response;
          } catch(e) { return; }
          
          let faq = "";
          for (let i = 0; i < data.length; i++) {
            let question = "";
            let answer = "";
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
          $('#display_faq').empty().append(faq);
        }
      });
    }

    $(document).ready(function() {
      getFaq();
      
      // Open chatbot from FAQ chatbar
      $(document).on('click', '#openChatFromFaq', function() {
        const btn = document.getElementById('cbTrigger');
        if (btn) {
          // If the chatbot is not open (doesn't have 'is-open' class), click it
          if (!btn.classList.contains('is-open')) {
            btn.click();
          } else {
            // If already open, focus the input or just ensure it's visible
            const chatInput = document.querySelector('.cb-input');
            if (chatInput) chatInput.focus();
          }
        }
      });
    });

    /* ── Scroll reveal ── */
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('#faq [data-reveal]').forEach(el => observer.observe(el));
  })();
</script>
