(function (window, document) {
  'use strict';

  var MODAL_ID = 'ajs-register-modal';

  function ensureModal() {
    var root = document.getElementById(MODAL_ID);
    if (root) return root;

    var html =
      '<div id="' +
      MODAL_ID +
      '" class="ajs-reg-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="ajs-reg-modal-title">' +
      '<div class="ajs-reg-modal__dialog">' +
      '<button type="button" class="ajs-reg-modal__close" aria-label="Fermer">&times;</button>' +
      '<div class="ajs-reg-modal__glow"></div>' +
      '<div class="ajs-reg-modal__body">' +
      '<div class="ajs-reg-modal__icon" id="ajs-reg-modal-icon-wrap"><i class="fas fa-check"></i></div>' +
      '<h2 class="ajs-reg-modal__title" id="ajs-reg-modal-title">Merci !</h2>' +
      '<p class="ajs-reg-modal__subtitle" id="ajs-reg-modal-subtitle"></p>' +
      '<div id="ajs-reg-modal-code-wrap" style="display:none;">' +
      '<span class="ajs-reg-modal__code-label" id="ajs-reg-modal-code-label">Référence</span>' +
      '<div class="ajs-reg-modal__code" id="ajs-reg-modal-code"></div>' +
      '</div>' +
      '<div class="ajs-reg-modal__actions" id="ajs-reg-modal-actions"></div>' +
      '</div></div></div>';

    document.body.insertAdjacentHTML('beforeend', html);
    root = document.getElementById(MODAL_ID);

    root.addEventListener('click', function (e) {
      if (e.target === root) hide();
    });
    root.querySelector('.ajs-reg-modal__close').addEventListener('click', hide);
    document.addEventListener('keydown', function esc(e) {
      if (e.key === 'Escape' && root.classList.contains('is-open')) hide();
    });

    return root;
  }

  function hide() {
    var root = document.getElementById(MODAL_ID);
    if (!root) return;
    root.classList.remove('is-open');
    root.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function show(opts) {
    opts = opts || {};
    var root = ensureModal();
    var title = opts.title != null ? opts.title : 'Inscription enregistrée';
    var subtitle =
      opts.subtitle != null
        ? opts.subtitle
        : 'Votre demande a bien été enregistrée. Vous recevrez un email de confirmation prochainement.';

    document.getElementById('ajs-reg-modal-title').textContent = title;
    document.getElementById('ajs-reg-modal-subtitle').textContent = subtitle;

    var codeWrap = document.getElementById('ajs-reg-modal-code-wrap');
    var codeEl = document.getElementById('ajs-reg-modal-code');
    var codeLabel = document.getElementById('ajs-reg-modal-code-label');
    if (opts.code) {
      codeLabel.textContent = opts.codeLabel || 'Référence';
      codeEl.textContent = opts.code;
      codeWrap.style.display = 'block';
    } else {
      codeWrap.style.display = 'none';
    }

    var actions = document.getElementById('ajs-reg-modal-actions');
    actions.innerHTML = '';

    if (opts.primaryHref && opts.primaryText) {
      var a = document.createElement('a');
      a.href = opts.primaryHref;
      a.target = '_blank';
      a.rel = 'noopener';
      a.className = 'ajs-reg-modal__btn ajs-reg-modal__btn--primary';
      a.innerHTML =
        '<i class="fas fa-external-link-alt"></i> ' +
        String(opts.primaryText);
      actions.appendChild(a);
    }

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'ajs-reg-modal__btn ajs-reg-modal__btn--ghost';
    closeBtn.textContent = opts.closeText || 'Fermer';
    closeBtn.addEventListener('click', hide);
    actions.appendChild(closeBtn);

    root.classList.add('is-open');
    root.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    try {
      if (typeof gsap !== 'undefined') {
        gsap.fromTo(
          root.querySelector('.ajs-reg-modal__dialog'),
          { y: 24, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' }
        );
      }
    } catch (e) { /* ignore */ }
  }

  window.RegisterSuccessModal = { show: show, hide: hide };
})(window, document);
