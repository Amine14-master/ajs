<section class="contact-section" id="contact">
  <div class="container">

    <!-- Header -->
    <div class="text-center mb-5" data-reveal>
      <p class="section-eyebrow" data-i18n="contact_eyebrow">Get In Touch</p>
      <h2 class="section-title" data-i18n="contact_title">
        Contact <span data-i18n="contact_title_span">Algeria Job Summit</span>
      </h2>
      <div class="section-divider mx-auto"></div>
      <p class="section-lead mx-auto" data-i18n="contact_lead">
        Have questions about the summit, partnerships, or registrations?
        Our team is here to help. Reach out and we'll respond within 24 hours.
      </p>
    </div>

    <!-- Info + Form row -->
    <div class="row g-4 align-items-stretch">

      <!-- ── Contact Information ── -->
      <div class="col-lg-5" data-reveal data-reveal-delay="1">
        <div ²class="info-card h-100">
          <div class="info-card-inner">

            <!-- Header -->
            <div class="info-card-header">
              <p class="info-card-eyebrow" data-i18n="contact_info_eyebrow">&#x2022; Reach us directly</p>
              <h3 class="info-card-title" data-i18n="contact_info_title">Contact Information</h3>
              <p class="info-card-subtitle" data-i18n="contact_info_sub">
                Our team is available Sunday through Thursday to assist you with any enquiry.
              </p>
            </div>

            <!-- Email -->
            <div class="contact-item">
              <div class="contact-icon-wrap orange">
                <i class="bi bi-envelope-fill"></i>
              </div>
              <div class="contact-item-body">
                <div class="contact-item-label" data-i18n="contact_email_label">Email Address</div>
                <div class="contact-item-value">
                  <a href="mailto:contact@algeriajobsummit.com">contact@algeriajobsummit.com</a><br />
                  <a href="mailto:carrefouremploi03@gmail.com">carrefouremploi03@gmail.com</a>
                </div>
              </div>
            </div>

            <!-- Phone -->
            <div class="contact-item">
              <div class="contact-icon-wrap blue">
                <i class="bi bi-telephone-fill"></i>
              </div>
              <div class="contact-item-body">
                <div class="contact-item-label" data-i18n="contact_phone_label">Phone Number</div>
                <div class="contact-item-value">
                  <a href="tel:+2130560037022">0560 03 70 22</a><br />
                  <a href="tel:+213549170389">0549 17 03 89</a>
                </div>
              </div>
            </div>

            <!-- Address -->
            <div class="contact-item">
              <div class="contact-icon-wrap orange">
                <i class="bi bi-geo-alt-fill"></i>
              </div>
              <div class="contact-item-body">
                <div class="contact-item-label" data-i18n="contact_address_label">Office Address</div>
                <div class="contact-item-value" data-i18n="contact_address_value">
                  Résidce El Moustakbel Ain
                  Allah, Delly Brahim, Alger
                </div>
              </div>
            </div>

            <!-- Hours -->
            <div class="contact-item" style="margin-bottom:0">
              <div class="contact-icon-wrap blue">
                <i class="bi bi-clock-fill"></i>
              </div>
              <div class="contact-item-body">
                <div class="contact-item-label" data-i18n="contact_hours_label">Office Hours</div>
                <div class="contact-item-value" data-i18n="contact_hours_value">Sunday — Thursday</div>
                <span class="hours-badge">
                  <span class="dot"></span>
                  <span data-i18n="contact_hours_time">8:00 AM – 5:00 PM (GMT+1)</span>
                </span>
              </div>
            </div>

            <hr class="info-divider" />

            <!-- Social -->
            <!-- <p class="social-title" data-i18n="contact_follow">Follow the Summit</p> -->

          </div>
        </div>
      </div>

      <!-- ── Contact Form ── -->
      <div class="col-lg-7" data-reveal data-reveal-delay="2">
        <div class="form-card h-100">
          <h3 class="form-card-title" data-i18n="contact_form_title">
            <i class="bi bi-send-fill me-2" style="color:#4f73eb"></i>
            Send Us a Message
          </h3>

          <form id="contactForm" novalidate>
            <div class="row g-3">

              <!-- Name -->
              <div class="col-sm-6">
                <label class="form-label" for="inputName" data-i18n="contact_form_name">
                  <i class="bi bi-person me-1" style="color:var(--orange)"></i> Full Name
                </label>
                <input type="text" id="inputName" name="name" class="form-control" placeholder="e.g. Amira Benali" required minlength="2" data-i18n-placeholder="contact_form_name_placeholder" />
              </div>

              <!-- Email -->
              <div class="col-sm-6">
                <label class="form-label" for="inputEmail" data-i18n="contact_form_email">
                  <i class="bi bi-envelope me-1" style="color:var(--orange)"></i> Email Address
                </label>
                <input type="email" id="inputEmail" name="email" class="form-control" placeholder="you@example.com" required data-i18n-placeholder="contact_form_email_placeholder" />
              </div>

              <!-- Phone -->
              <div class="col-sm-6">
                <label class="form-label" for="inputPhone" data-i18n="contact_form_phone">
                  <i class="bi bi-telephone me-1" style="color:#4f73eb"></i> Phone <span class="text-muted fw-normal" data-i18n="contact_form_phone_optional">(optional)</span>
                </label>
                <input type="tel" id="inputPhone" name="phone" class="form-control" placeholder="+213 5XX XXX XXX" />
              </div>

              <!-- Subject -->
              <div class="col-sm-6">
                <label class="form-label" for="inputSubject" data-i18n="contact_form_subject">Subject</label>
                <select id="inputSubject" name="subject" class="form-select" required>
                  <option value="" disabled selected data-i18n="contact_form_subject_placeholder">Select a topic…</option>
                  <option data-i18n="contact_form_subject_general">General Enquiry</option>
                  <option data-i18n="contact_form_subject_registration">Registration &amp; Tickets</option>
                  <option data-i18n="contact_form_subject_sponsor">Sponsorship &amp; Partnership</option>
                  <option data-i18n="contact_form_subject_speaker">Speaker Application</option>
                  <option data-i18n="contact_form_subject_media">Media &amp; Press</option>
                  <option data-i18n="contact_form_subject_volunteer">Volunteer</option>
                  <option data-i18n="contact_form_subject_other">Other</option>
                </select>
              </div>

              <!-- Message -->
              <div class="col-12">
                <label class="form-label" for="inputMessage" data-i18n="contact_form_message">
                  <i class="bi bi-chat-text me-1" style="color:var(--orange)"></i> Message
                </label>
                <textarea id="inputMessage" name="message" class="form-control" placeholder="Write your message here…" required minlength="20" maxlength="1000" oninput="updateCounter(this)" data-i18n-placeholder="contact_form_message_placeholder"></textarea>
                <div class="text-end text-muted mt-1" style="font-size:0.75rem;">
                  <span id="charCount">0</span>/1000
                </div>
              </div>

              <!-- Consent -->
              <div class="col-12">
                <div class="form-check">
                  <input class="form-check-input" type="checkbox" id="checkConsent" required />
                  <label class="form-check-label" for="checkConsent" style="font-size:.85rem; color:var(--mid)" data-i18n="contact_form_consent">
                    <span data-i18n="contact_form_consent01">I agree to the </span><a href="#" style="color:var(--orange)" data-i18n="contact_form_consent03">Privacy Policy</a> <span data-i18n="contact_form_consent02">and consent to being contacted by Algeria Job Summit.</span>
                  </label>
                </div>
              </div>

              <!-- Submit -->
              <div class="col-12 d-flex align-items-center gap-3 flex-wrap mt-1">
                <button type="submit" class="btn-submit">
                   <span data-i18n="contact_form_submit" style="color: white !important;">Send Message</span>
                  <i class="bi bi-arrow-right btn-icon"></i>
                </button>
                <span id="formSuccess" style="display:none; color: #10b981; font-weight: 600; font-size: 0.9rem;">
                  <i class="bi bi-check-circle-fill me-1"></i> <span data-i18n="contact_success_msg">Message sent successfully!</span>
                </span>
                <span style="font-size:.82rem; color:var(--muted)">
                  <i class="bi bi-shield-check me-1" style="color:var(--blue)"></i>
                  <span data-i18n="contact_form_privacy">We respect your privacy</span>
                </span>
              </div>

            </div>
          </form>
        </div>
      </div><!-- /col -->

    </div><!-- /row -->
  </div><!-- /container -->
</section>

<script>
  (function() {
    /* ── Character counter ── */
    window.updateCounter = function(el) {
      const counter = document.getElementById('charCount');
      if (counter) counter.textContent = el.value.length;
    };

    /* ── Form validation & submit ── */
    const form = document.getElementById('contactForm');
    if (form) {
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        e.stopPropagation();

        if (!form.checkValidity()) {
          form.classList.add('was-validated');
          return;
        }

        /* Simulate sending */
        const btn = form.querySelector('.btn-submit');
        const successMsg = document.getElementById('formSuccess');
        
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending…';

        setTimeout(() => {
          if (successMsg) {
            successMsg.style.display = 'inline-flex';
            successMsg.style.alignItems = 'center';
          }
          form.reset();
          form.classList.remove('was-validated');
          const counter = document.getElementById('charCount');
          if (counter) counter.textContent = '0';
          btn.disabled = false;
          btn.innerHTML = 'Send Message <i class="bi bi-arrow-right btn-icon"></i>';
          
          setTimeout(() => {
            if (successMsg) successMsg.style.display = 'none';
          }, 5000);
        }, 1600);
      });
    }

    /* ── Scroll reveal ── */
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('#contact [data-reveal]').forEach(el => observer.observe(el));
  })();
</script>
