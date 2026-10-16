/**
 * SommetPro — Main Script
 * Handles: Mega Menu, Mobile Menu, Language Switcher, Sticky Header
 */

$(function () {

  /* ═══════════════════════════════════════════════════════
     CONSTANTS & REFERENCES
  ══════════════════════════════════════════════════════ */
  const $header      = $('#site-header');
  const $overlay     = $('#megaOverlay');
  const $mobileMenu  = $('#mobileMenu');
  const $hamburger   = $('#mobileToggle');

  // Map each trigger nav-item id → its mega menu id
  const megaMap = {
    'nav-programme':   'mega-programme',
    'nav-intervenants': 'mega-intervenants',
  };

  let openMegaId   = null;   // currently open desktop mega menu id
  let megaHideTimer = null;  // debounce timer for desktop hover


  /* ═══════════════════════════════════════════════════════
     STICKY HEADER (shrink top bar on scroll)
  ══════════════════════════════════════════════════════ */
  const SCROLL_THRESHOLD = 10;

  function onScroll () {
    if (window.scrollY > SCROLL_THRESHOLD) {
      $header.addClass('scrolled');
    } else {
      $header.removeClass('scrolled');
    }
  }

  $(window).on('scroll.siteHeader', onScroll);
  onScroll(); // run once on load


  /* ═══════════════════════════════════════════════════════
     DESKTOP MEGA MENU
  ══════════════════════════════════════════════════════ */

  /**
   * Show a mega menu by its id string
   */
  function showMega (megaId) {
    if (openMegaId === megaId) return; // already open

    // Close previous
    if (openMegaId) hideMega(openMegaId, false);

    openMegaId = megaId;
    clearTimeout(megaHideTimer);

    const $mega    = $('#' + megaId);
    const triggerId = getTriggerIdByMega(megaId);
    const $trigger  = triggerId ? $('#' + triggerId).find('.nav-mega-trigger') : null;

    // Show
    $mega.addClass('is-visible').attr('aria-hidden', 'false');
    $overlay.addClass('is-active').attr('aria-hidden', 'false');

    // Update trigger state
    if ($trigger) {
      $trigger.addClass('is-open').attr('aria-expanded', 'true');
    }
  }

  /**
   * Hide a mega menu.
   * @param {string} megaId
   * @param {boolean} [animate=true]  use debounce delay
   */
  function hideMega (megaId, animate) {
    if (animate === undefined) animate = true;

    function doHide () {
      const $mega    = $('#' + megaId);
      const triggerId = getTriggerIdByMega(megaId);
      const $trigger  = triggerId ? $('#' + triggerId).find('.nav-mega-trigger') : null;

      $mega.removeClass('is-visible').attr('aria-hidden', 'true');

      if ($trigger) {
        $trigger.removeClass('is-open').attr('aria-expanded', 'false');
      }

      if (openMegaId === megaId) {
        openMegaId = null;
        $overlay.removeClass('is-active').attr('aria-hidden', 'true');
      }
    }

    if (animate) {
      megaHideTimer = setTimeout(doHide, 180);
    } else {
      clearTimeout(megaHideTimer);
      doHide();
    }
  }

  function closeAllMegas () {
    if (openMegaId) hideMega(openMegaId, false);
  }

  /** Find nav-item id from a mega-id */
  function getTriggerIdByMega (megaId) {
    return Object.keys(megaMap).find(k => megaMap[k] === megaId) || null;
  }


  /* Hover / focus on nav items with mega menus */
  $.each(megaMap, function (navItemId, megaId) {
    const $navItem = $('#' + navItemId);
    const $mega    = $('#' + megaId);

    // Hover: nav item
    $navItem
      .on('mouseenter.mega', function () {
        clearTimeout(megaHideTimer);
        showMega(megaId);
      })
      .on('mouseleave.mega', function () {
        // Don't hide yet — check if cursor moves to mega
        megaHideTimer = setTimeout(function () {
          if (!$mega.is(':hover')) hideMega(megaId);
        }, 150);
      });

    // Click: nav trigger (for keyboard / touch users)
    $navItem.find('.nav-mega-trigger').on('click.mega', function (e) {
      e.stopPropagation();
      if (openMegaId === megaId) {
        hideMega(megaId, false);
      } else {
        showMega(megaId);
      }
    });

    // Hover: keep open when over mega itself
    $mega
      .on('mouseenter.mega', function () {
        clearTimeout(megaHideTimer);
      })
      .on('mouseleave.mega', function () {
        hideMega(megaId);
      });
  });

  /* Overlay click → close */
  $overlay.on('click.mega', closeAllMegas);

  /* Escape key → close */
  $(document).on('keydown.mega', function (e) {
    if (e.key === 'Escape') closeAllMegas();
  });

  /* Click outside header → close */
  $(document).on('click.mega', function (e) {
    if (!$(e.target).closest('#site-header').length) {
      closeAllMegas();
    }
  });


  /* ═══════════════════════════════════════════════════════
     MOBILE MENU
  ══════════════════════════════════════════════════════ */

  function openMobileMenu () {
    $mobileMenu.addClass('is-open').attr('aria-hidden', 'false');
    $hamburger.addClass('is-open').attr('aria-expanded', 'true').attr('aria-label', 'Fermer le menu');
    $('body').css('overflow', 'hidden');
  }

  function closeMobileMenu () {
    $mobileMenu.removeClass('is-open').attr('aria-hidden', 'true');
    $hamburger.removeClass('is-open').attr('aria-expanded', 'false').attr('aria-label', 'Ouvrir le menu');
    $('body').css('overflow', '');
  }

  $hamburger.on('click.mobile', function () {
    if ($mobileMenu.hasClass('is-open')) {
      closeMobileMenu();
    } else {
      openMobileMenu();
      closeAllMegas(); // close any open desktop mega
    }
  });

  /* Mobile accordion sub-menus */
  $('.mobile-accordion-btn').on('click.mobileAcc', function () {
    const $btn     = $(this);
    const $subList = $btn.closest('.mobile-has-sub').find('.mobile-sub-list');

    const isOpen = $btn.hasClass('is-open');

    // Close all
    $('.mobile-accordion-btn').removeClass('is-open').attr('aria-expanded', 'false');
    $('.mobile-sub-list').removeClass('show').css('height', '');

    if (!isOpen) {
      $btn.addClass('is-open').attr('aria-expanded', 'true');

      // Animate open
      $subList.addClass('show');
    }
  });

  /* Mobile language switcher */
  $('.mobile-lang-btn').on('click.mobileLang', function () {
    const lang = $(this).data('lang');
    $('.mobile-lang-btn').removeClass('active');
    $(this).addClass('active');
    syncLangLabel(lang);
    if (typeof window.setLanguage === 'function') {
      window.setLanguage(lang);
    } else {
      localStorage.setItem('site-lang', lang);
    }
  });


  /* ═══════════════════════════════════════════════════════
     LANGUAGE SWITCHER (desktop dropdown)
  ══════════════════════════════════════════════════════ */



  /**
   * Update the displayed language label in the top bar button
   * @param {string} lang  e.g. 'FR', 'EN', 'AR'
   */
  function syncLangLabel (lang) {
    $('.lang-label').text(lang);
  }


  /* ═══════════════════════════════════════════════════════
     ACTIVE NAV LINK (simple click toggle)
  ══════════════════════════════════════════════════════ */
  $('.nav-link-item:not(.nav-mega-trigger)').on('click.activeNav', function () {
    $('.nav-link-item').removeClass('active');
    $(this).addClass('active');
  });

  $('.mobile-nav-link:not(.mobile-accordion-btn)').on('click.activeMobile', function () {
    closeMobileMenu();
  });


  /* ═══════════════════════════════════════════════════════
     WINDOW RESIZE — close mobile menu on desktop
  ══════════════════════════════════════════════════════ */
  $(window).on('resize.site', debounce(function () {
    if (window.innerWidth >= 992) {
      closeMobileMenu();
    }
  }, 150));


  /* ═══════════════════════════════════════════════════════
     UTILITIES
  ══════════════════════════════════════════════════════ */

  /**
   * Lightweight debounce
   * @param {Function} fn
   * @param {number}   wait
   */
  function debounce (fn, wait) {
    let t;
    return function () {
      const ctx  = this;
      const args = arguments;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(ctx, args); }, wait);
    };
  }

});
