<section class="programme-section" id="programme">
  <div class="bg-dots" aria-hidden="true"></div>
  <div class="container px-4 px-md-3">

    <!-- ── Header ── -->
    <div class="section-header">
      <div class="section-eyebrow">
        <i class="bi bi-calendar3"></i>
        <span data-i18n="programme_section_eyebrow">Algeria Job Summit 2026</span>
      </div>
      <h2 class="section-title">
        <span class="big-title" data-i18n="programme_section_title_line1">Program &</span>
        <span class="sub-title" data-i18n="programme_section_title_highlight"> Activities</span>
      </h2>
      <p class="section-subtitle" data-i18n="programme_section_subtitle">
        Discover the key highlights designed for both exhibitors and visitors: Conferences, Panels, Sessions, Workshops, Challenge Day, Networking, Exhibitions, and Masterclasses.
      </p>
      <div class="title-underline"></div>
    </div>

    <!-- ── Day Tabs ── -->
    <div class="day-tabs-wrapper">
      <ul class="nav nav-pills" id="scheduleTab" role="tablist">
        <!-- Tabs injected by JS -->
      </ul>
    </div>

    <!-- ── Timeline panes ── -->
    <div class="tab-content" id="scheduleTabContent">
      <!-- Panes injected by JS -->
    </div>

  </div>
</section>

<script>
  /*
  $(document).ready(function() {
    const API = 'assets/php/programme/get_schedule.php';
    const LANG = localStorage.getItem("site-lang") || "FR";
    const loadedDays = {};

    function escHtml(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    function escAttr(str) {
      return escHtml(str);
    }

    function skeletonCards(n) {
      let h = '';
      for (let i = 0; i < n; i++) {
        h += `<div class="tl-row skeleton"><div class="tl-time" style="width:40px;height:14px;background:#eee;border-radius:4px"></div><div class="tl-marker-col"></div><div class="tl-card" style="min-height:70px;background:#f9f9f9"></div></div>`;
      }
      return h;
    }

    function emptyState() {
      return `<div class="schedule-empty"><i class="fas fa-calendar-times"></i> Aucun événement pour cette journée.</div>`;
    }

    function errorState() {
      return `<div class="schedule-empty"><i class="fas fa-exclamation-triangle"></i> Erreur lors du chargement. Veuillez réessayer.</div>`;
    }

    function buildSpeaker(item) {
      if (item.speaker_name) {
        const avatar = item.speaker_avatar ?
          `<img src="${escAttr(item.speaker_avatar)}" alt="${escAttr(item.speaker_name)}" class="speaker-avatar" loading="lazy">` :
          `<i class="fas fa-user-circle me-1"></i>`;
        return avatar + `<span>${escHtml(item.speaker_name)}</span>`;
      }
      if (item.location) {
        return `<i class="fas fa-map-marker-alt me-1"></i> ${escHtml(item.location)}`;
      }
      return '';
    }

    const TYPE_MAP = {
      'Networking': { badge: 'badge-networking', dot: 'networking' },
      'Conférence': { badge: 'badge-conference', dot: 'conference' },
      'Atelier': { badge: 'badge-atelier', dot: 'workshop' },
      'Pause': { badge: 'badge-pause', dot: 'break' },
      'Panel': { badge: 'badge-panel', dot: 'panel' },
      'Social': { badge: 'badge-social', dot: 'social' },
      'Conference': { badge: 'badge-conference', dot: 'conference' },
      'Workshop': { badge: 'badge-atelier', dot: 'workshop' },
    };

    const BADGE_ICON = {
      'badge-conference': '<i class="bi bi-stars"></i>',
      'badge-panel': '<i class="bi bi-people-fill"></i>',
      'badge-atelier': '<i class="bi bi-tools"></i>',
      'badge-pause': '<i class="bi bi-cup-hot"></i>',
      'badge-networking': '<i class="bi bi-diagram-3-fill"></i>',
      'badge-social': '<i class="bi bi-balloon-heart-fill"></i>',
      'badge-default': '<i class="bi bi-calendar-event"></i>',
    };

    const revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) e.target.classList.add('revealed');
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    function revealRows($pane) {
      $pane.find('.tl-row').each(function(i, row) {
        setTimeout(function() { row.classList.add('revealed'); }, i * 80);
        revealObserver.observe(row);
      });
    }

    function renderSchedule(items, $pane) {
      if (!items || !items.length) {
        $pane.html(emptyState());
        return;
      }
      let html = '<div class="timeline-wrap">';
      $.each(items, function(i, item) {
        const info = TYPE_MAP[item.type] || { badge: 'badge-default', dot: 'conference' };
        const icon = BADGE_ICON[info.badge] || BADGE_ICON['badge-default'];
        const speaker = buildSpeaker(item);
        html += `
          <div class="tl-row" data-type="${escAttr(info.dot)}">
            <div class="tl-time">${escHtml(item.time || '')}</div>
            <div class="tl-marker-col"><div class="tl-dot"></div></div>
            <div class="tl-card">
              ${item.type ? `<div class="card-top"><span class="badge-type ${info.badge}">${icon}&nbsp;${escHtml(item.type)}</span></div>` : ''}
              <h3 class="card-title">${escHtml(item.title || '')}</h3>
              ${item.description ? `<p class="card-desc">${escHtml(item.description)}</p>` : ''}
              ${speaker ? `<div class="card-speaker">${speaker}</div>` : ''}
            </div>
          </div>`;
      });
      html += '</div>';
      $pane.html(html);
      revealRows($pane);
    }

    function loadSchedule(dayId, $pane) {
      if (loadedDays[dayId]) return;
      $pane.html(skeletonCards(3));
      $.ajax({
          url: API,
          method: 'GET',
          data: { action: 'schedule', day_id: dayId, lang: LANG },
          dataType: 'json',
        })
        .done(function(res) {
          if (!res.success) {
            $pane.html(emptyState());
            return;
          }
          renderSchedule(res.data || [], $pane);
          loadedDays[dayId] = true;
        })
        .fail(function() { $pane.html(errorState()); });
    }

    function buildTabs(days) {
      const $tabList = $('#scheduleTab').empty();
      const $tabContent = $('#scheduleTabContent').empty();
      $.each(days, function(i, day) {
        const isFirst = i === 0;
        const targetId = 'day-' + day.id;
        $tabList.append(`
          <li class="nav-item" role="presentation">
            <button class="nav-link ${isFirst ? 'active' : ''}" id="${targetId}-tab" data-bs-toggle="pill" data-bs-target="#${targetId}" data-day-id="${day.id}" type="button" role="tab" aria-controls="${targetId}" aria-selected="${isFirst}">
              <span class="tab-day">${escHtml(day.name)}</span>
              <span class="tab-date">${escHtml(day.formatted_date)}</span>
            </button>
          </li>`);
        $tabContent.append(`
          <div class="tab-pane fade ${isFirst ? 'show active' : ''}" id="${targetId}" role="tabpanel" aria-labelledby="${targetId}-tab">
            ${isFirst ? skeletonCards(3) : ''}
          </div>`);
        if (isFirst) loadSchedule(day.id, $('#' + targetId));
      });

      $(document).on('shown.bs.tab', '#scheduleTab button[data-bs-toggle="pill"]', function() {
        const dayId = parseInt($(this).data('day-id'), 10);
        const $pane = $('#day-' + dayId);
        loadSchedule(dayId, $pane);
      });
    }

    function loadDays() {
      $.ajax({
          url: API,
          method: 'GET',
          data: { action: 'days', lang: LANG },
          dataType: 'json',
        })
        .done(function(res) {
          if (!res.success || !res.data.length) {
            $('#scheduleTabContent').html(errorState());
            return;
          }
          buildTabs(res.data);
        })
        .fail(function() { $('#scheduleTabContent').html(errorState()); });
    }

    // Lazy load when section enters view
    const progSection = document.getElementById('programme');
    if (progSection) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            loadDays();
            observer.disconnect();
          }
        });
      }, { threshold: 0.1 });
      observer.observe(progSection);
    }
  });

  (function() {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('revealed');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('#programme [data-reveal]').forEach(el => observer.observe(el));
  })();
  */
</script>

