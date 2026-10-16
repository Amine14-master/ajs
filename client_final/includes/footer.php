    <!-- Footer -->
    <style>
      :root {

        --accent-light: #fff3eb;

        --blue: #2563EB;

        --bg-footer: #ffffff;
        --bg-bottom: #f9fafb;
      }




      /* ── PAGE STUB ── */
      .page-stub {
        height: 100px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: .8rem;
        color: #9ca3af;
        letter-spacing: .06em;
        background: #f3f4f6;
      }

      /* ══════════════════════════════════════
       FOOTER SHELL
    ══════════════════════════════════════ */
      .site-footer {
        background: var(--bg-footer);
        border-top: 2px solid transparent;
        background-clip: padding-box;
        position: relative;
      }

      /* Gradient top-border trick */
      .site-footer::before {
        content: '';
        position: absolute;
        top: -2px;
        left: 0;
        right: 0;
        height: 2px;
        background: linear-gradient(90deg, #ed952b 0%, var(--blue) 100%);
      }

      /* ── MAIN GRID ── */
      .footer-main {
        padding: 64px 0 48px;
      }

      /* ── BRAND ── */
      .footer-logo-wrap {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 16px;
      }

      .footer-logo-icon {
        width: 44px;
        height: 44px;
        background: linear-gradient(135deg, #ed952b 0%, #ff8533 100%);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        box-shadow: 0 4px 12px rgba(255, 102, 0, .25);
      }

      .footer-logo-icon i {
        color: #fff;
        font-size: 1.25rem;
      }

      .footer-brand-text .brand-name {
        font-family: 'Sora', sans-serif;
        font-size: 1rem;
        font-weight: 700;
        color: #f5f5f5ff;
        line-height: 1.2;
        margin: 0;
      }

      .footer-brand-text .brand-sub {
        font-size: .7rem;
        font-weight: 500;
        color: #ffffff;
        letter-spacing: .07em;
        text-transform: uppercase;
      }

      .footer-desc {
        font-size: .875rem;
        color: #ffffffff;
        line-height: 1.75;
        max-width: 270px;
      }

      /* ── SECTION HEADING ── */
      .footer-heading {
        font-family: 'Sora', sans-serif;
        font-size: .8rem;
        font-weight: 700;
        color: #ffffff;
        text-transform: uppercase;
        letter-spacing: .1em;
        margin-bottom: 20px;
        padding-bottom: 10px;
        position: relative;
      }

      .footer-heading::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 24px;
        height: 2px;
        background: #ed952b;
        border-radius: 2px;
      }

      /* ── NAV LINKS ── */
      .footer-nav {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .footer-nav li {
        margin-bottom: 10px;
      }

      .footer-nav a {
        font-size: .875rem;
        color: #f9f9f9ff;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        gap: 0;
        transition: color .2s ease, gap .2s ease;
        font-weight: 400;
      }

      .footer-nav a::before {
        content: '\F285';
        /* bi-chevron-right */
        font-family: 'bootstrap-icons';
        font-size: .65rem;
        color: #ed952b;
        opacity: 0;
        transform: translateX(-6px);
        transition: opacity .2s, transform .2s;
        line-height: 1;
      }

      .footer-nav a:hover {
        color: #ed952b;
        gap: 6px;
      }

      .footer-nav a:hover::before {
        opacity: 1;
        transform: translateX(0);
      }

      /* ── CONTACT LIST ── */
      .contact-list {
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .contact-list li {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        margin-bottom: 16px;
        font-size: .875rem;
        line-height: 1.6;
      }

      .contact-list li, 
      .contact-list li span {
        color: #ffffff !important;
      }

      .contact-icon-box {
        width: 34px;
        height: 34px;
        background: var(--accent-light);
        border-radius: 9px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        transition: background .2s;
      }

      .contact-icon-box i {
        color: #ed952b;
        font-size: .85rem;
      }

      .contact-list li:hover .contact-icon-box {
        background: #ed952b;
      }

      .contact-list li:hover .contact-icon-box i {
        color: #fff;
      }

      .contact-list a {
        color: #ffffff;
        text-decoration: none;
        transition: color .2s;
      }

      .contact-list a:hover {
        color: #ed952b;
      }

      /* ── DIVIDER ── */
      .footer-divider {
        border: none;
        border-top: 1px solid #e5e7eb;
        margin: 0;
      }

      /* ── SOCIAL + BOTTOM ── */
      .footer-bottom {
        background: var(--bg-bottom);
        padding: 20px 0;
      }

      .footer-bottom-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 16px;
      }

      .copyright {
        font-size: .8rem;
        color: #ffffff;
        margin: 0;
      }

      .copyright strong {
        color: #ffffff;
        font-weight: 500;
      }

      /* Social */
      .social-icons {
        display: flex;
        gap: 8px;
      }

      .social-btn {
        width: 36px;
        height: 36px;
        border-radius: 9px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #fff;
        border: 1px solid #e5e7eb;
        color: #6b7280;
        text-decoration: none;
        font-size: .95rem;
        transition: background .22s, border-color .22s, color .22s, transform .22s, box-shadow .22s;
      }

      .social-btn:hover {
        transform: translateY(-3px);
        box-shadow: 0 6px 16px rgba(0, 0, 0, .1);
      }

      .social-btn.fb:hover {
        background: #1877f2;
        border-color: #1877f2;
        color: #fff;
      }

      .social-btn.tw:hover {
        background: #000;
        border-color: #000;
        color: #fff;
      }

      .social-btn.li:hover {
        background: #0a66c2;
        border-color: #0a66c2;
        color: #fff;
      }

      .social-btn.ig:hover {
        background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 60%, #285aeb 90%);
        border-color: transparent;
        color: #fff;
      }

      .social-btn.tt:hover {
        background: #000;
        border-color: #000;
        color: #fff;
      }

      .bottom-links {
        display: flex;
        gap: 20px;
        flex-wrap: wrap;
      }

      .bottom-links a {
        font-size: .78rem;
        color: #d0d2d5ff;
        text-decoration: none;
        transition: color .2s;
      }

      .bottom-links a:hover {
        color: #FF6600;
      }

      /* ── RESPONSIVE TWEAKS ── */
      @media (max-width: 767.98px) {
        .footer-main {
          padding: 48px 0 32px;
        }

        .footer-desc {
          max-width: 100%;
        }

        .footer-bottom-inner {
          flex-direction: column;
          align-items: flex-start;
        }
      }
    </style>
    <!-- ══════════════════════════════════════
       FOOTER
  ══════════════════════════════════════ -->
    <footer class="site-footer">

      <!-- MAIN GRID -->
      <div class="footer-main">
        <div class="container">
          <div class="row g-5">

            <!-- ① BRAND -->
            <div class="col-12 col-md-6 col-lg-4">
              <div class="footer-logo-wrap">
                <div class="footer-logo-icon">
                  <i class="bi bi-briefcase-fill"></i>
                </div>
                <div class="footer-brand-text">
                  <p class="brand-name" data-i18n="footer_brand_name">Algeria Job Summit</p>
                  <span class="brand-sub" data-i18n="footer_brand_sub">Official Platform</span>
                </div>
              </div>
              <p class="footer-desc" data-i18n="footer_desc">
                Connecting job seekers and employers across Algeria. Bridging talent with opportunity at a national level since 2018.
              </p>
            </div>

            <!-- ② QUICK LINKS -->
            <div class="col-6 col-md-3 col-lg-2">
              <h6 class="footer-heading" data-i18n="footer_quick_links">Quick Links</h6>
              <ul class="footer-nav">
                <li><a href="index.php" data-i18n="footer_home">Home</a></li>
                <li><a href="index.php#about" data-i18n="footer_about">About Us</a></li>
                <li><a href="events.php" data-i18n="footer_events">Events</a></li>
                <li><a href="index.php#schedule" data-i18n="footer_program">Program</a></li>
                <li><a href="index.php#contact" data-i18n="footer_contact">Contact</a></li>
              </ul>
            </div>

            <!-- ③ RESOURCES -->
            <div class="col-6 col-md-3 col-lg-2">
              <h6 class="footer-heading" data-i18n="footer_resources">Resources</h6>
              <ul class="footer-nav">
                <li><a href="#" data-i18n="footer_blog">Blog</a></li>
                <li><a href="#" data-i18n="footer_faq">FAQs</a></li>
                <li><a href="#" data-i18n="footer_privacy">Privacy Policy</a></li>
                <li><a href="#" data-i18n="footer_terms">Terms &amp; Conditions</a></li>
              </ul>
            </div>

            <!-- ④ CONTACT -->
            <div class="col-12 col-md-6 col-lg-4">
              <h6 class="footer-heading" data-i18n="footer_contact_us">Contact Us</h6>
              <ul class="contact-list">
                <li>
                  <div class="contact-icon-box"><i class="bi bi-envelope-fill"></i></div>
                  <span><a href="mailto:contact@algeriajobsummit.com">contact@algeriajobsummit.com</a></span>
                </li>
                <li>
                  <div class="contact-icon-box"><i class="bi bi-telephone-fill"></i></div>
                  <span data-i18n="footer_phone" class="phone_footer">0560 03 70 22 / 0549 17 03 89</span>
                </li>
                <li>
                  <div class="contact-icon-box"><i class="bi bi-geo-alt-fill"></i></div>
                  <span data-i18n="footer_address">
                    Résidce El Moustakbel Ain
                    Allah, Delly Brahim, Alger
                  </span>
                </li>
              </ul>
            </div>

          </div><!-- /row -->
        </div><!-- /container -->
      </div><!-- /footer-main -->

      <hr class="footer-divider" />

      <!-- WhatsApp floating button -->
      <a
        href="https://wa.me/213549170389?text=Bonjour,%20j'ai%20une%20question%20concernant%20le%20Algeria%20Job%20Summit"
        class="whatsapp-float"
        target="_blank"
        rel="noopener">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp" />
      </a>
      <style>
        .whatsapp-float {
          position: fixed;
          width: 60px;
          height: 60px;
          /* Above back-to-top (~50px + margin) so they do not overlap */
          bottom: 100px;
          right: 20px;
          background-color: #25d366;
          border-radius: 50%;
          box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          transition: transform 0.3s;
          /* Floating animation */
          animation: floatUpDown 2s ease-in-out infinite;
        }

        .whatsapp-float img {
          width: 35px;
          height: 35px;
        }

        /* Hover zoom effect */
        .whatsapp-float:hover {
          transform: scale(1.1);
        }

        /* Keyframes for simple top-bottom float */
        @keyframes floatUpDown {
          0% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-8px);
          }

          100% {
            transform: translateY(0);
          }
        }

        @media (max-width: 576px) {
          .whatsapp-float {
            bottom: 88px;
            right: 16px;
            width: 54px;
            height: 54px;
          }
          .whatsapp-float img {
            width: 30px;
            height: 30px;
          }
        }

        /* ── Social Floating List ── */
        .social-float-list {
          position: fixed;
          bottom: 170px;
          right: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          z-index: 1001;
        }

        @media (max-width: 576px) {
          .social-float-list {
            bottom: 152px; /* 88 + 54 + 10 */
            right: 16px;
          }
        }
      </style>

      <div class="social-float-list">
        <a class="social-btn fb" href="https://www.facebook.com/CarrefourEmploiFormationDz?mibextid=rS40aB7S9Ucbxw6v" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><i class="bi bi-facebook"></i></a>
        <a class="social-btn tw" href="https://twitter.com/algeriajobsummit" aria-label="Twitter / X" target="_blank" rel="noopener noreferrer"><i class="bi bi-twitter-x"></i></a>
        <a class="social-btn li" href="https://www.linkedin.com/company/carrefour-emploi-et-formation-dz/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><i class="bi bi-linkedin"></i></a>
        <a class="social-btn ig" href="https://www.instagram.com/algeriajobsummit?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><i class="bi bi-instagram"></i></a>
        <a class="social-btn tt" href="https://www.tiktok.com/@algeriajobsummit?_r=1&_t=ZS-95GBXSx0N7N" aria-label="TikTok" target="_blank" rel="noopener noreferrer"><i class="bi bi-tiktok"></i></a>
      </div>

      <!-- BOTTOM BAR -->
      <div class="footer-bottom">
        <div class="container">
          <div class="footer-bottom-inner">

            <!-- Copyright -->
            <p class="copyright" data-i18n="footer_copyright">
              © 2026 Algeria Job Summit. All rights reserved.
            </p>

            <!-- Social + Bottom nav -->
            <div class="d-flex align-items-center gap-4 flex-wrap">
              <!-- Social icons moved to floating sidebar -->
            </div>
          </div>
        </div>
      </div><!-- /footer-bottom -->

    </footer>



    <!-- Back to Top Button DELETED -->

    <!-- Bootstrap JS -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" defer></script>

    <!-- GSAP -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/gsap.min.js" defer></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.4/ScrollTrigger.min.js" defer></script>

    <!-- AOS Animation -->
    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js" defer></script>

    <!-- Sticky Countdown Bar -->
    <?php include 'sections/sticky_countdown.php'; ?>

    <!-- Custom JS -->
    <script src="assets/js/script.js" defer></script>
    <script src="assets/js/menu.js" defer></script>
    <script src="chatbot/assets/chatbot.js" defer></script>
    <script src="assets/js/translations.js" defer></script>
    </body>
    </html>
