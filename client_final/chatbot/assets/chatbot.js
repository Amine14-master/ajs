/**
 * ══════════════════════════════════════════════════════
 *  ALGERIA JOB SUMMIT – CHATBOT.JS
 *  Pure jQuery · AJAX → chat.php backend
 *  No dependencies beyond jQuery (loaded by parent page)
 * ══════════════════════════════════════════════════════
 */

(function ($) {
  "use strict";

  /* ── Config ─────────────────────────────────────── */
  const CHAT_API  = "chatbot/api/chat.php";
  const BOT_NAME  = "Noura";
  const SUGGESTIONS = [
    { label: "📅 Date & Lieu",    msg: "Quand et où a lieu l'événement Algeria Job Summit ?" },
    { label: "📝 Inscription",    msg: "Comment s'inscrire à Algeria Job Summit ?" },
    { label: "🎤 Speakers",       msg: "Qui sont les speakers de l'événement ?" },
    { label: "📋 Programme",      msg: "Quel est le programme des conférences ?" },
    { label: "ℹ️ À propos",       msg: "C'est quoi Algeria Job Summit ?" },
    { label: "🎟 Tarifs",         msg: "L'entrée est-elle payante ?" },
  ];

  /* ── Build HTML ──────────────────────────────────── */
  const WIDGET_HTML = `
  <button class="cb-trigger" id="cbTrigger" aria-label="Ouvrir l'assistant">
    <span class="cb-trigger-icon" id="cbTriggerIcon">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    </span>
    <span class="cb-trigger-label" id="cbTriggerLabel">Aide</span>
  </button>

  <div class="cb-window" id="cbWindow" role="dialog" aria-label="Assistant Algeria Job Summit">
    <!-- Header -->
    <div class="cb-header">
      <div class="cb-header-left">
        <div class="cb-avatar-bot">✦</div>
        <div>
          <div class="cb-header-name">${BOT_NAME} <span class="cb-verified">✦</span></div>
          <div class="cb-header-status">
            <span class="cb-status-dot"></span> Assistant Algeria Job Summit
          </div>
        </div>
      </div>
      <div class="cb-header-actions">
        <button class="cb-hbtn" id="cbClearBtn" title="Effacer la conversation">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>
        </button>
        <button class="cb-hbtn" id="cbCloseBtn" title="Fermer">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>
    </div>

    <!-- Messages -->
    <div class="cb-messages" id="cbMessages"></div>

    <!-- Quick suggestions -->
    <div class="cb-suggestions" id="cbSuggestions"></div>

    <!-- Input -->
    <div class="cb-input-area">
      <div class="cb-input-wrapper">
        <textarea id="cb-textarea" placeholder="Posez votre question…" rows="1" aria-label="Message"></textarea>
        <button class="cb-send-btn" id="cbSendBtn" aria-label="Envoyer">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </button>
      </div>
      <div class="cb-input-footer">Propulsé par <strong>IA locale</strong> · Algeria Job Summit</div>
    </div>
  </div>`;

  /* ── State ───────────────────────────────────────── */
  let isOpen       = false;
  let isTyping     = false;
  let msgCount     = 0;
  const SESSION_KEY = "ajsChatHistory";

  /* ── Init ────────────────────────────────────────── */
  function init() {
    // Inject widget into body
    $("body").append(WIDGET_HTML);

    // Build suggestion chips
    const $sugg = $("#cbSuggestions");
    SUGGESTIONS.forEach(function (s) {
      $("<button>")
        .addClass("cb-chip")
        .text(s.label)
        .attr("data-msg", s.msg)
        .appendTo($sugg);
    });

    // Load history or show welcome
    const history = loadHistory();
    if (history.length === 0) {
      showWelcome();
    } else {
      history.forEach(function (m) {
        renderMessage(m.role, m.content, m.time, false);
      });
    }

    bindEvents();
  }

  /* ── Events ──────────────────────────────────────── */
  function bindEvents() {
    // Toggle
    $(document).on("click", "#cbTrigger", toggleChat);
    $(document).on("click", "#cbCloseBtn", closeChat);

    // Send
    $(document).on("click", "#cbSendBtn", handleSend);
    $(document).on("keydown", "#cb-textarea", function (e) {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    });

    // Auto-resize textarea
    $(document).on("input", "#cb-textarea", function () {
      this.style.height = "auto";
      this.style.height = Math.min(this.scrollHeight, 110) + "px";
    });

    // Quick chips
    $(document).on("click", ".cb-chip", function () {
      const msg = $(this).data("msg");
      $("#cb-textarea").val(msg);
      handleSend();
      hideSuggestions();
    });

    // Clear conversation
    $(document).on("click", "#cbClearBtn", function () {
      clearHistory();
      $("#cbMessages").empty();
      showWelcome();
      showSuggestions();
    });

    // Close on backdrop click (optional)
    $(document).on("click", function (e) {
      if (isOpen &&
          !$(e.target).closest("#cbWindow, #cbTrigger").length) {
        // Uncomment below to close on outside click:
        // closeChat();
      }
    });
  }

  /* ── Toggle / Open / Close ───────────────────────── */
  function toggleChat() {
    isOpen ? closeChat() : openChat();
  }
  function openChat() {
    isOpen = true;
    $("#cbWindow").addClass("is-open");
    $("#cbTrigger").addClass("is-open");
    $("#cbTriggerLabel").text("Fermer");
    $("#cbTriggerIcon").html(
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
    );
    scrollToBottom();
    setTimeout(function () { $("#cb-textarea").focus(); }, 320);
  }
  function closeChat() {
    isOpen = false;
    $("#cbWindow").removeClass("is-open");
    $("#cbTrigger").removeClass("is-open");
    $("#cbTriggerLabel").text("Aide");
    $("#cbTriggerIcon").html(
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>'
    );
  }

  /* ── Send Message ────────────────────────────────── */
  function handleSend() {
    const $ta  = $("#cb-textarea");
    const text = $ta.val().trim();
    if (!text || isTyping) return;

    // Render user bubble
    const now = getTime();
    renderMessage("user", text, now, true);
    saveMessage("user", text, now);

    // Reset input
    $ta.val("").css("height", "auto").trigger("input");
    hideSuggestions();

    // Show typing
    showTyping();
    isTyping = true;
    $("#cbSendBtn").prop("disabled", true);

    // AJAX to PHP backend
    $.ajax({
      url: CHAT_API,
      method: "POST",
      data: {
        message: text,
        _token: getCsrfToken()
      },
      dataType: "json",
      timeout: 30000
    })
    .done(function (res) {
      hideTyping();
      isTyping = false;
      $("#cbSendBtn").prop("disabled", false);

      const reply = res && res.reply
        ? res.reply
        : "Désolé, je n'ai pas pu obtenir de réponse. Veuillez réessayer.";
      const t = getTime();
      renderMessage("bot", reply, t, true);
      saveMessage("bot", reply, t);
      // Keep suggestion chips visible after each answer
      showSuggestions();
    })
    .fail(function (xhr) {
      hideTyping();
      isTyping = false;
      $("#cbSendBtn").prop("disabled", false);

      let errMsg = "⚠️ Connexion impossible. Vérifiez votre connexion et réessayez.";
      if (xhr.responseJSON && xhr.responseJSON.reply) {
        errMsg = xhr.responseJSON.reply;
      }
      const t = getTime();
      renderMessage("bot", errMsg, t, true, true);
      // Keep suggestion chips visible after error, too
      showSuggestions();
    });
  }

  /* ── Render Message ──────────────────────────────── */
  function renderMessage(role, text, time, animate, isError) {
    msgCount++;
    const isBot = (role === "bot");

    const $row = $("<div>").addClass("cb-msg-row " + (isBot ? "bot" : "user"));
    if (!animate) $row.css("animation", "none");

    // Avatar
    const $av = $("<div>").addClass("cb-msg-avatar");
    $av.text(isBot ? "✦" : "👤");
    $row.append($av);

    // Bubble wrapper
    const $wrap = $("<div>");
    const $bubble = $("<div>")
      .addClass("cb-bubble")
      .html(formatText(text));
    if (isError) $bubble.addClass("cb-error-bubble");

    const $time = $("<span>").addClass("cb-bubble-time").text(time);
    $wrap.append($bubble, $time);
    $row.append($wrap);

    if (msgCount === 1 || (msgCount % 10 === 0)) {
      const $sep = $("<div>").addClass("cb-date-sep").text(getToday());
      $("#cbMessages").append($sep);
    }

    $("#cbMessages").append($row);
    scrollToBottom();
  }

  /* ── Format text (convert newlines & basic markdown) */
  function formatText(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br>");
  }

  /* ── Welcome Message ─────────────────────────────── */
  function showWelcome() {
    const $welcome = $("<div>").addClass("cb-welcome").html(`
      <div class="cb-welcome-icon">✦</div>
      <h3>Bonjour ! Je suis ${BOT_NAME}</h3>
      <p>Votre assistant virtuel pour <strong>Algeria Job Summit 2026</strong>.<br>
      Comment puis-je vous aider aujourd'hui ?</p>
    `);
    $("#cbMessages").append($welcome);
  }

  /* ── Typing indicator ────────────────────────────── */
  function showTyping() {
    const $row = $("<div>").addClass("cb-typing-row").attr("id", "cbTyping");
    const $av = $("<div>").addClass("cb-msg-avatar").text("✦");
    const $bubble = $("<div>").addClass("cb-typing-bubble").html(
      '<span class="cb-dot"></span><span class="cb-dot"></span><span class="cb-dot"></span>'
    );
    $row.append($av, $bubble);
    $("#cbMessages").append($row);
    scrollToBottom();
  }
  function hideTyping() {
    $("#cbTyping").remove();
  }

  /* ── Suggestions ─────────────────────────────────── */
  function hideSuggestions() { $("#cbSuggestions").hide(); }
  function showSuggestions()  { $("#cbSuggestions").show(); }

  /* ── Scroll ──────────────────────────────────────── */
  function scrollToBottom() {
    const el = document.getElementById("cbMessages");
    if (el) el.scrollTop = el.scrollHeight;
  }

  /* ── Session history (sessionStorage) ───────────── */
  function loadHistory() {
    try {
      return JSON.parse(sessionStorage.getItem(SESSION_KEY) || "[]");
    } catch (e) { return []; }
  }
  function saveMessage(role, content, time) {
    try {
      const h = loadHistory();
      h.push({ role, content, time });
      // Keep last 40 messages
      if (h.length > 40) h.splice(0, h.length - 40);
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(h));
    } catch (e) {}
  }
  function clearHistory() {
    try { sessionStorage.removeItem(SESSION_KEY); } catch (e) {}
    msgCount = 0;
  }

  /* ── Helpers ─────────────────────────────────────── */
  function getTime() {
    const d = new Date();
    return d.getHours().toString().padStart(2,"0") + ":" +
           d.getMinutes().toString().padStart(2,"0");
  }
  function getToday() {
    return new Date().toLocaleDateString("fr-DZ", { day:"numeric", month:"long", year:"numeric" });
  }
  function getCsrfToken() {
    // Read meta tag if available: <meta name="csrf-token" content="...">
    return $('meta[name="csrf-token"]').attr("content") || "";
  }

  /* ── Bootstrap on DOM ready ──────────────────────── */
  $(document).ready(function () {
    init();
  });

})(jQuery);
