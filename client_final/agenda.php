<?php
include 'includes/header.php';
?>
<style>
    /* =====================================================
   CALENDAR PAGE — LIGHT THEME
   Primary : #21409a  |  Accent : #ed952b
   Fonts   : Sora (headings) · DM Sans (body)
   No CSS custom properties — all values hardcoded
   ===================================================== */


/* =====================================================
   HERO
   ===================================================== */
.page-hero {
  padding: 160px 0 90px;
  text-align: center;
  color: #fff;
  position: relative;
  overflow: hidden;

  /* Background image + gradients */
  background-image:
    url('./assets/images/01.jpg'), /* your banner image */
    radial-gradient(at 0% 0%, rgb(255, 94, 0) 0%, transparent 60%),
    radial-gradient(at 100% 0%, #7042f4 0%, transparent 50%),
    radial-gradient(at 100% 100%, #e6398b 0%, transparent 60%),
    radial-gradient(at 0% 100%, #ff4500 0%, transparent 60%);
  
  background-size: cover;
  background-position: center;
  background-blend-mode: overlay; /* blends image and gradients nicely */
}
.page-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 15% 40%, rgba(102,126,234,0.3) 0%, transparent 55%),
    radial-gradient(ellipse at 85% 70%, rgba(118,75,162,0.25) 0%, transparent 55%),
    radial-gradient(ellipse at 50% 10%, rgba(0,242,254,0.1) 0%, transparent 50%);
  pointer-events: none; /* allow clicks on buttons */
}
.page-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.35); /* adjust opacity */
  pointer-events: none;
}.page-hero .container {
  position: relative;
  z-index: 2; /* above ::before and ::after */
}
.page-hero-badge {
  display: inline-flex; align-items: center; gap: 8px;
  background: transparent; border: 1px solid rgba(102,126,234,.4);
  border-radius: 50px; padding: 8px 20px; font-size: 13px;
  color: #fff; letter-spacing: 1px; margin-bottom: 24px;
  backdrop-filter: blur(10px);
}
.page-hero h1 {
    font-size: clamp(2.2rem,5vw,3.8rem);
  font-weight: 800; line-height: 1.15; color: #fff; margin-bottom: 20px;
}
.page-hero h1 span {
  background: var(--gradient-primary);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
}
.page-hero p { color: #fff; font-size: 1.0rem; max-width: 600px; margin: 0 auto 8px; }


/* =====================================================
   EYEBROW / PAGE TITLE  (legacy, kept for compat)
   ===================================================== */
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #21409a;
  background: rgba(33,64,154,0.08);
  border: 1px solid rgba(33,64,154,0.20);
  padding: 5px 14px;
  border-radius: 100px;
  margin-bottom: 16px;
}

.eyebrow::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: linear-gradient(135deg, #21409a, #ed952b);
  animation: dot-pulse 2s infinite;
}

@keyframes dot-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.5; transform: scale(0.8); }
}

.page-title {
  font-family: 'Sora', sans-serif;
  font-size: clamp(1.6rem, 4vw, 2.8rem);
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
  color: #1a1f36;
}

.page-title span {
  background: linear-gradient(135deg, #21409a, #ed952b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-sub {
  font-size: 0.95rem;
  color: #7a82a0;
  font-weight: 400;
}

/* =====================================================
   CALENDAR TOOLBAR
   ===================================================== */
.cal-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
  flex-wrap: wrap;
  padding: 16px 20px;
  background: #ffffff;
  border: 1px solid #e2e6f0;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(33,64,154,0.06);
}

.toolbar-nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-nav-arrow {
  width: 36px;
  height: 36px;
  border-radius: 9px;
  border: 1.5px solid #dde1ef;
  background: #f5f6fa;
  color: #5a6385;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.btn-nav-arrow:hover {
  border-color: #21409a;
  background: rgba(33,64,154,0.06);
  color: #21409a;
}

.btn-today {
  padding: 7px 16px;
  border-radius: 9px;
  border: 1.5px solid #dde1ef;
  background: #f5f6fa;
  color: #5a6385;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.btn-today:hover {
  border-color: #21409a;
  color: #21409a;
  background: rgba(33,64,154,0.06);
}

.cal-month-label {
  font-family: 'Sora', sans-serif;
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: -0.01em;
  color: #1a1f36;
  white-space: nowrap;
}

.cal-month-label em {
  color: #21409a;
  font-style: normal;
}

.toolbar-right {
  display: flex;
  gap: 8px;
  align-items: center;
}

.view-btn {
  padding: 7px 16px;
  border-radius: 9px;
  border: 1.5px solid #dde1ef;
  background: #f5f6fa;
  color: #5a6385;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.view-btn.active {
  background: linear-gradient(135deg, #21409a 0%, #2d55c9 100%);
  border-color: transparent;
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(33,64,154,0.28);
}

.view-btn:not(.active):hover {
  border-color: #21409a;
  color: #21409a;
}

/* =====================================================
   LEGEND
   ===================================================== */
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
  margin-bottom: 18px;
  padding: 12px 16px;
  background: #ffffff;
  border: 1px solid #e2e6f0;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(33,64,154,0.05);
}

.legend-label {
  font-size: 0.72rem;
  color: #7a82a0;
  font-weight: 700;
  margin-right: 4px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  color: #5a6385;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
  padding: 4px 10px;
  border-radius: 100px;
  border: 1.5px solid transparent;
}

.legend-item:hover {
  color: #1a1f36;
  background: #f5f6fa;
  border-color: #e2e6f0;
}

.legend-item.active-filter {
  background: rgba(33,64,154,0.07);
  border-color: rgba(33,64,154,0.22);
  color: #21409a;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 3px;
  flex-shrink: 0;
}

/* =====================================================
   CALENDAR GRID WRAPPER
   ===================================================== */
.cal-wrap {
  background: #ffffff;
  border: 1px solid #e2e6f0;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(33,64,154,0.08);
}

/* ── Head row ── */
.cal-head {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  border-bottom: 2px solid #eef0f8;
  background: #f8f9fd;
}

.cal-head-cell {
  padding: 14px 8px;
  text-align: center;
  font-family: 'Sora', sans-serif;
  font-size: 0.70rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #7a82a0;
}

.cal-head-cell.weekend {
  color: #21409a;
}

/* ── Body grid ── */
.cal-body {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
}

.cal-day {
  min-height: 110px;
  border-right: 1px solid #eef0f8;
  border-bottom: 1px solid #eef0f8;
  padding: 10px 8px 8px;
  position: relative;
  transition: background 0.15s;
  cursor: default;
  background: #ffffff;
}

.cal-day:nth-child(7n) {
  border-right: none;
}

.cal-day:hover {
  background: #fafbff;
}

/* Other-month cells */
.cal-day.other-month {
  background: #f8f9fd;
}

.cal-day.other-month .day-num {
  color: #c4c9dc;
}

/* Weekend tint */
.cal-day.weekend {
  background: #fafbff;
}

.cal-day.other-month.weekend {
  background: #f5f6fa;
}

/* ── Day number ── */
.day-num {
  font-family: 'Sora', sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  color: #3a4060;
  line-height: 1;
  margin-bottom: 7px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  transition: all 0.2s;
}

.cal-day.weekend .day-num {
  color: #21409a;
}

.cal-day.today .day-num {
  background: linear-gradient(135deg, #21409a 0%, #2d55c9 100%);
  color: #ffffff;
  box-shadow: 0 2px 10px rgba(33,64,154,0.38);
}

/* =====================================================
   EVENT PILLS
   ===================================================== */
.event-pill {
  display: block;
  font-size: 0.65rem;
  font-weight: 700;
  padding: 3px 8px;
  border-radius: 5px;
  color: #ffffff;
  margin-bottom: 3px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: transform 0.15s, filter 0.15s;
  position: relative;
  z-index: 2;
  letter-spacing: 0.01em;
}

.event-pill:hover {
  transform: translateY(-1px);
  filter: brightness(1.08);
  box-shadow: 0 3px 10px rgba(0,0,0,0.14);
}

/* Spanning pills */
.pill-start  { border-radius: 5px 0 0 5px; margin-right: -1px; }
.pill-mid    { border-radius: 0; margin-right: -1px; margin-left: -1px; }
.pill-end    { border-radius: 0 5px 5px 0; margin-left: -1px; }
.pill-solo   { border-radius: 5px; }

/* Type colours — harmonised with the brand palette */
.pill-keynote    { background: linear-gradient(90deg, #21409a, #2d55c9); }
.pill-conference { background: linear-gradient(90deg, #1a5fa8, #2476cc); }
.pill-workshop   { background: linear-gradient(90deg, #b85c00, #ed952b); }
.pill-networking { background: linear-gradient(90deg, #5a2d82, #8b52c4); }
.pill-panel      { background: linear-gradient(90deg, #0d6b58, #13a882); }
.pill-social     { background: linear-gradient(90deg, #b02060, #d84e7a); }

/* "+N more" link */
.more-link {
  font-size: 0.65rem;
  font-weight: 700;
  color: #7a82a0;
  cursor: pointer;
  padding: 2px 6px;
  border-radius: 4px;
  margin-top: 2px;
  display: inline-block;
  transition: all 0.15s;
  background: #f0f2f8;
  border: 1px solid #dde1ef;
}

.more-link:hover {
  color: #21409a;
  background: rgba(33,64,154,0.08);
  border-color: rgba(33,64,154,0.22);
}

/* Dot on mobile */
.cal-day.has-events::after {
  display: none;
}

/* =====================================================
   DETAIL OVERLAY + PANEL
   ===================================================== */
.detail-overlay {
  position: fixed;
  inset: 0;
  background: rgba(33,64,154,0.18);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
  z-index: 500;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.25s;
}

.detail-overlay.open {
  opacity: 1;
  pointer-events: all;
}

.detail-panel {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(440px, 100vw);
  background: #ffffff;
  border-left: 1px solid #e2e6f0;
  box-shadow: -8px 0 40px rgba(33,64,154,0.12);
  padding: 0;
  z-index: 501;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.34,1.56,0.64,1);
  overflow-y: auto;
}

.detail-panel.open {
  transform: translateX(0);
}

/* Panel header — coloured band per type */
.detail-header {
  padding: 28px 24px 22px;
  border-bottom: 1px solid #eef0f8;
  position: relative;
}

.detail-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #21409a 0%, #ed952b 100%);
}

.detail-close {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1.5px solid #dde1ef;
  background: #f5f6fa;
  color: #5a6385;
  font-size: 0.9rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  font-weight: 700;
  line-height: 1;
}

.detail-close:hover {
  background: #fee8e8;
  border-color: #f5c6c6;
  color: #c0392b;
}

.detail-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 14px;
  border-radius: 100px;
  color: #ffffff;
  font-size: 0.67rem;
  font-weight: 800;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  margin-bottom: 14px;
  box-shadow: 0 3px 12px rgba(0,0,0,0.14);
}

.detail-title {
  font-family: 'Sora', sans-serif;
  font-size: 1.22rem;
  font-weight: 800;
  line-height: 1.28;
  margin-bottom: 10px;
  color: #1a1f36;
  padding-right: 36px;
}

.detail-time-loc {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 0.82rem;
  color: #5a6385;
  font-weight: 500;
}

.detail-time-loc span {
  display: flex;
  align-items: center;
  gap: 7px;
}

.detail-time-loc svg {
  flex-shrink: 0;
  opacity: 0.65;
}

/* ── Panel body ── */
.detail-body {
  padding: 22px 24px 32px;
}

.detail-desc {
  font-size: 0.88rem;
  color: #3a4060;
  line-height: 1.65;
  margin-bottom: 20px;
  padding: 14px 16px;
  background: #f8f9fd;
  border-radius: 10px;
  border-left: 3px solid #21409a;
}

/* Speaker card */
.detail-speaker {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 14px 16px;
  border-radius: 12px;
  background: #ffffff;
  border: 1.5px solid #e8ecf5;
  box-shadow: 0 2px 8px rgba(33,64,154,0.06);
  margin-bottom: 20px;
}

.d-avatar {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Sora', sans-serif;
  font-size: 0.80rem;
  font-weight: 700;
  color: #ffffff;
  flex-shrink: 0;
  border: 2.5px solid rgba(255,255,255,0.9);
  box-shadow: 0 2px 10px rgba(33,64,154,0.20);
  text-transform: uppercase;
}

.d-speaker-name {
  font-weight: 700;
  font-size: 0.92rem;
  color: #1a1f36;
  line-height: 1.2;
}

.d-speaker-role {
  font-size: 0.76rem;
  color: #7a82a0;
  margin-top: 3px;
}

/* Meta grid */
.detail-meta-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 22px;
}

.meta-box {
  padding: 13px 14px;
  border-radius: 10px;
  background: #f5f6fa;
  border: 1.5px solid #e8ecf5;
  transition: border-color 0.2s;
}

.meta-box:hover {
  border-color: rgba(33,64,154,0.22);
}

.meta-label {
  font-size: 0.65rem;
  color: #9aa0b9;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 700;
  margin-bottom: 5px;
}

.meta-val {
  font-size: 0.87rem;
  font-weight: 700;
  color: #1a1f36;
  font-family: 'Sora', sans-serif;
}

/* Buttons */
.btn-reserve {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 13px;
  border-radius: 11px;
  border: none;
  background: linear-gradient(135deg, #21409a 0%, #2d55c9 100%);
  color: #ffffff;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.90rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  margin-bottom: 10px;
  letter-spacing: 0.01em;
}

.btn-reserve:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 28px rgba(33,64,154,0.32);
}

.btn-outline {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 11px;
  border-radius: 11px;
  border: 1.5px solid #dde1ef;
  background: #ffffff;
  color: #5a6385;
  font-family: 'DM Sans', sans-serif;
  font-size: 0.84rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-outline:hover {
  border-color: #21409a;
  color: #21409a;
  background: rgba(33,64,154,0.04);
}

/* =====================================================
   DAY POPUP
   ===================================================== */
.day-popup {
  position: absolute;
  top: 40px;
  left: 50%;
  transform: translateX(-50%) scale(0.95);
  width: 210px;
  background: #ffffff;
  border: 1.5px solid #dde1ef;
  border-radius: 14px;
  padding: 13px;
  z-index: 10;
  opacity: 0;
  pointer-events: none;
  transition: all 0.2s ease;
  box-shadow: 0 12px 40px rgba(33,64,154,0.16);
}

.day-popup.show {
  opacity: 1;
  pointer-events: all;
  transform: translateX(-50%) scale(1);
}

.day-popup-title {
  font-family: 'Sora', sans-serif;
  font-size: 0.78rem;
  font-weight: 700;
  margin-bottom: 10px;
  color: #1a1f36;
  padding-bottom: 8px;
  border-bottom: 1px solid #eef0f8;
}

.day-popup-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.day-popup-item {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 0.72rem;
  font-weight: 600;
  color: #3a4060;
  padding: 6px 8px;
  border-radius: 7px;
  cursor: pointer;
  transition: all 0.15s;
  line-height: 1.3;
}

.day-popup-item:hover {
  background: #f5f6fa;
  color: #21409a;
}

.popup-dot {
  width: 8px;
  height: 8px;
  border-radius: 3px;
  flex-shrink: 0;
}

/* =====================================================
   FADE-IN ANIMATION
   ===================================================== */
.fade-in {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity 0.45s ease, transform 0.45s ease;
}

.fade-in.show {
  opacity: 1;
  transform: none;
}

/* =====================================================
   RESPONSIVE
   ===================================================== */
@media (max-width: 768px) {
  .page-hero { padding: 60px 0 44px; }

  .cal-day {
    min-height: 72px;
    padding: 7px 5px 5px;
  }

  .day-num { font-size: 0.75rem; width: 22px; height: 22px; }

  .event-pill { font-size: 0.60rem; padding: 2px 5px; }

  .cal-month-label { font-size: 1.05rem; }

  .cal-head-cell { font-size: 0.62rem; padding: 10px 4px; }

  .cal-toolbar { padding: 12px 14px; }
}

@media (max-width: 480px) {
  .cal-day { min-height: 56px; }

  .event-pill { display: none; }

  .cal-day.has-events::after {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: linear-gradient(135deg, #21409a, #ed952b);
    display: block;
    margin: 4px auto 0;
  }
}

/* =====================================================
   SCROLL PROGRESS
   ===================================================== */
.scroll-progress {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, #21409a 0%, #ed952b 100%);
  z-index: 9999;
  width: 0%;
  transition: width 0.1s linear;
  box-shadow: 0 0 6px rgba(33,64,154,0.4);
}
</style>

<!-- SCROLL PROGRESS -->
<div class="scroll-progress" id="scrollProgress"></div>

<!-- HERO -->
<!-- <section class="page-hero">
  <div class="container position-relative">
    <div class="page-hero-badge" data-aos="fade-down">
      Programme Officiel 2026
    </div>
    <h1 data-aos="fade-up" data-aos-delay="100">
      Calendrier du <span>Summit</span>
    </h1>
    <p data-aos="fade-up" data-aos-delay="200">
      Visualisez toutes les sessions, ateliers et événements sur le calendrier mensuel.
    </p>
  </div>
</section> -->



<section class="page-hero">
  <div class="container position-relative">
    <div class="page-hero-badge" data-aos="fade-down"><i class="fas fa-store"></i> Programme Officiel 2026</div>
    <h1 data-aos="fade-up" data-aos-delay="100">Calendrier du Summit</h1>
    <p data-aos="fade-up" data-aos-delay="200">Visualisez toutes les sessions, ateliers et événements sur le calendrier mensuel.</p>
    <div class="mt-4 d-flex flex-wrap justify-content-center gap-3" data-aos="fade-up" data-aos-delay="300">
      <!-- <a href="#packs" class="btn btn-cta"><i class="fas fa-box-open me-2"></i> Voir les packs</a> -->
      <!-- <a href="#inscription" class="btn btn-outline-light"><i class="fas fa-file-alt me-2"></i> Demander un devis</a> -->
    </div>
  </div>
</section>

<!-- MAIN -->
<section class="events-section" style="padding: 48px 0 60px;">
  <div class="container">

    <!-- TOOLBAR -->
    <div class="cal-toolbar fade-in">
      <div class="toolbar-nav">
        <button class="btn-nav-arrow" id="btnPrev" title="Mois précédent">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
        <button class="btn-nav-arrow" id="btnNext" title="Mois suivant">
          <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
          </svg>
        </button>
        <button class="btn-today" id="btnToday">Aujourd'hui</button>
        <h2 class="cal-month-label" id="monthLabel"></h2>
      </div>
      <div class="toolbar-right">
        <!-- <button class="view-btn active">Mois</button> -->
      </div>
    </div>

    <!-- LEGEND -->
    <div class="legend fade-in" id="legend">
      <span class="legend-label">Types :</span>
      <div class="legend-item" data-filter="keynote">
        <div class="legend-dot" style="background:linear-gradient(135deg,#21409a,#2d55c9)"></div> Keynote
      </div>
      <div class="legend-item" data-filter="conference">
        <div class="legend-dot" style="background:linear-gradient(135deg,#1a5fa8,#2476cc)"></div> Conférence
      </div>
      <div class="legend-item" data-filter="workshop">
        <div class="legend-dot" style="background:linear-gradient(135deg,#b85c00,#ed952b)"></div> Atelier
      </div>
      <div class="legend-item" data-filter="networking">
        <div class="legend-dot" style="background:linear-gradient(135deg,#5a2d82,#8b52c4)"></div> Networking
      </div>
      <div class="legend-item" data-filter="panel">
        <div class="legend-dot" style="background:linear-gradient(135deg,#0d6b58,#13a882)"></div> Panel
      </div>
      <div class="legend-item" data-filter="social">
        <div class="legend-dot" style="background:linear-gradient(135deg,#b02060,#d84e7a)"></div> Social
      </div>
    </div>

    <!-- CALENDAR -->
    <div class="cal-wrap fade-in" id="calWrap">
      <div class="cal-head" id="calHead"></div>
      <div class="cal-body" id="calBody"></div>
    </div>

  </div>
</section>

<!-- DETAIL OVERLAY + PANEL -->
<div class="detail-overlay" id="overlay" onclick="closeDetail()"></div>

<aside class="detail-panel" id="detailPanel" style="z-index:10000;">
  <div class="detail-header">
    <button class="detail-close" onclick="closeDetail()">✕</button>
    <div class="detail-badge" id="dBadge"></div>
    <div class="detail-title" id="dTitle"></div>
    <div class="detail-time-loc" id="dTimeLoc"></div>
  </div>
  <div class="detail-body">
    <p class="detail-desc" id="dDesc"></p>
    <div class="detail-speaker" id="dSpeaker"></div>
    <div class="detail-meta-grid" id="dMeta"></div>
  </div>
</aside>

<?php include 'includes/footer.php'; ?>

<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>
<script>

  /* ── AOS ── */
  AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true });

  /* ── Navbar / back-to-top ── */
  $(window).on('scroll', function () {
    const s = $(window).scrollTop();
    s >= 100 ? $('#mainNav').addClass('scrolled') : $('#mainNav').removeClass('scrolled');
    s >= 500 ? $('#backToTop').addClass('visible') : $('#backToTop').removeClass('visible');
    const wh = $(document).height() - $(window).height();
    $('.scroll-progress').css('width', (s / wh * 100) + '%');
  });

  $('#backToTop').on('click', function () {
    $('html,body').animate({ scrollTop: 0 }, 600);
  });

  /* ─────────────────────────────────────────────────
     DATA
  ───────────────────────────────────────────────── */
  let EVENTS = [];

  function fetchEvents() {
    return $.ajax({
      url: 'assets/php/events/get_events.php',
      method: 'POST',
      dataType: 'json',
      success: function (res) {
        EVENTS = res.map(ev => {
          const [sy, sm, sd] = ev.start_date.split('-').map(Number);
          const [ey, em, ed] = ev.end_date
            ? ev.end_date.split('-').map(Number)
            : [sy, sm, sd];

          return {
            id:       ev.id,
            type:     ev.type,
            title:    ev.title_fr || ev.title,
            start:    { y: sy, m: sm, d: sd },
            end:      { y: ey, m: em, d: ed },
            time:     ev.time,
            loc:      ev.location,
            desc:     ev.description_fr || ev.desc || '',
            speaker_fr:  ev.speaker_fr,
            role:     ev.role,
            initials: ev.initials || (ev.speaker || 'NA').substring(0, 2).toUpperCase(),
            gradient: TYPE_GRADS[ev.type?.toLowerCase()] || TYPE_GRADS.default,
            spots:    ev.spots,
            duration: ev.duration,
            allDay:   ev.all_day == 1
          };
        });
        render();
      },
      error: function (err) {
        console.error('Failed to fetch events:', err);
      }
    });
  }

  /* ─────────────────────────────────────────────────
     STATE
  ───────────────────────────────────────────────── */
  const today     = new Date();
  let viewYear    = 2026;
  let viewMonth   = 4; // May (0-indexed)
  let activeFilter = null;

  const DAYS   = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
  const MONTHS = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'];

  const TYPE_LABELS = {
    keynote:     'Keynote',
    conference:  'Conférence',
    workshop:    'Atelier',
    networking:  'Networking',
    panel:       'Panel',
    social:      'Social'
  };

  const TYPE_GRADS = {
    keynote:     'linear-gradient(135deg,#21409a,#2d55c9)',
    conference:  'linear-gradient(135deg,#1a5fa8,#2476cc)',
    workshop:    'linear-gradient(135deg,#b85c00,#ed952b)',
    networking:  'linear-gradient(135deg,#5a2d82,#8b52c4)',
    panel:       'linear-gradient(135deg,#0d6b58,#13a882)',
    social:      'linear-gradient(135deg,#b02060,#d84e7a)',
    default:     'linear-gradient(135deg,#21409a,#2d55c9)'
  };

  /* ─────────────────────────────────────────────────
     HELPERS
  ───────────────────────────────────────────────── */
  function dateToKey(y, m, d) {
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  }

  function getDaysInMonth(y, m) { return new Date(y, m + 1, 0).getDate(); }
  function getFirstDayOfWeek(y, m) { return new Date(y, m, 1).getDay(); }

  function isToday(y, m, d) {
    return y === today.getFullYear() && m === today.getMonth() && d === today.getDate();
  }

  function isWeekend(col) { return col === 0 || col === 6; }

  function getEventsOnDate(y, m, d) {
    const key = dateToKey(y, m, d);
    return EVENTS.filter(ev => {
      const s = dateToKey(ev.start.y, ev.start.m - 1, ev.start.d);
      const e = dateToKey(ev.end.y,   ev.end.m   - 1, ev.end.d);
      return s <= key && key <= e;
    }).filter(ev => !activeFilter || ev.type === activeFilter);
  }

  /* ─────────────────────────────────────────────────
     RENDER
  ───────────────────────────────────────────────── */
  function render() {
    document.getElementById('monthLabel').innerHTML =
      `<em>${MONTHS[viewMonth]}</em> ${viewYear}`;

    /* Head */
    const head = document.getElementById('calHead');
    head.innerHTML = '';
    DAYS.forEach((d, i) => {
      const el = document.createElement('div');
      el.className = 'cal-head-cell' + (isWeekend(i) ? ' weekend' : '');
      el.textContent = d;
      head.appendChild(el);
    });

    /* Body */
    const body = document.getElementById('calBody');
    body.innerHTML = '';

    const firstDow    = getFirstDayOfWeek(viewYear, viewMonth);
    const daysInMonth = getDaysInMonth(viewYear, viewMonth);
    const prevDays    = getDaysInMonth(viewYear, viewMonth === 0 ? 11 : viewMonth - 1);
    const totalCells  = Math.ceil((firstDow + daysInMonth) / 7) * 7;

    for (let i = 0; i < totalCells; i++) {
      let dayNum, dayYear, dayMonth, isOther = false;

      if (i < firstDow) {
        dayNum   = prevDays - firstDow + 1 + i;
        dayMonth = viewMonth === 0 ? 11 : viewMonth - 1;
        dayYear  = viewMonth === 0 ? viewYear - 1 : viewYear;
        isOther  = true;
      } else if (i >= firstDow + daysInMonth) {
        dayNum   = i - firstDow - daysInMonth + 1;
        dayMonth = viewMonth === 11 ? 0 : viewMonth + 1;
        dayYear  = viewMonth === 11 ? viewYear + 1 : viewYear;
        isOther  = true;
      } else {
        dayNum   = i - firstDow + 1;
        dayMonth = viewMonth;
        dayYear  = viewYear;
      }

      const col    = i % 7;
      const isT    = isToday(dayYear, dayMonth, dayNum);
      const events = getEventsOnDate(dayYear, dayMonth, dayNum);

      const cell = document.createElement('div');
      cell.className = 'cal-day'
        + (isOther  ? ' other-month' : '')
        + (isT      ? ' today'       : '')
        + (isWeekend(col) ? ' weekend' : '')
        + (events.length > 0 ? ' has-events' : '');

      /* Day number */
      const numEl = document.createElement('div');
      numEl.className = 'day-num';
      numEl.textContent = dayNum;
      cell.appendChild(numEl);

      /* Pills */
      const MAX_VISIBLE = window.innerWidth < 480 ? 0 : 2;
      const visible = events.slice(0, MAX_VISIBLE);
      const hidden  = events.slice(MAX_VISIBLE);

      visible.forEach(ev => {
        const key   = dateToKey(dayYear, dayMonth, dayNum);
        const sKey  = dateToKey(ev.start.y, ev.start.m - 1, ev.start.d);
        const eKey  = dateToKey(ev.end.y,   ev.end.m   - 1, ev.end.d);
        const isStart  = key === sKey;
        const isEnd    = key === eKey;
        const isMulti  = sKey !== eKey;

        const pill = document.createElement('div');
        pill.className = `event-pill pill-${ev.type}`;
        if (isMulti) {
          pill.className += isStart ? ' pill-start' : isEnd ? ' pill-end' : ' pill-mid';
        } else {
          pill.className += ' pill-solo';
        }

        pill.textContent = (!isMulti || isStart) ? ev.title : '\u00a0';

        pill.addEventListener('click', e => {
          e.stopPropagation();
          openDetail(ev);
        });
        cell.appendChild(pill);
      });

      if (hidden.length > 0) {
        const more = document.createElement('div');
        more.className = 'more-link';
        more.textContent = `+${hidden.length} autre${hidden.length > 1 ? 's' : ''}`;
        more.addEventListener('click', e => {
          e.stopPropagation();
          openDayPopup(cell, dayYear, dayMonth, dayNum, events);
        });
        cell.appendChild(more);
      }

      body.appendChild(cell);
    }
  }

  /* ─────────────────────────────────────────────────
     DAY POPUP
  ───────────────────────────────────────────────── */
  let activePopup = null;

  function openDayPopup(cell, y, m, d, events) {
    if (activePopup) { activePopup.classList.remove('show'); }

    const pop = document.createElement('div');
    pop.className = 'day-popup';
    pop.innerHTML = `
      <div class="day-popup-title">${d} ${MONTHS[m]}</div>
      <ul class="day-popup-list">
        ${events.map(ev => `
          <li class="day-popup-item" data-id="${ev.id}">
            <div class="popup-dot" style="background:${TYPE_GRADS[ev.type] || TYPE_GRADS.default}"></div>
            <span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${ev.title}</span>
          </li>`).join('')}
      </ul>`;

    cell.style.position = 'relative';
    cell.appendChild(pop);
    activePopup = pop;
    setTimeout(() => pop.classList.add('show'), 10);

    pop.querySelectorAll('.day-popup-item').forEach(li => {
      li.addEventListener('click', e => {
        e.stopPropagation();
        const ev = EVENTS.find(x => x.id === parseInt(li.dataset.id));
        pop.classList.remove('show');
        setTimeout(() => pop.remove(), 200);
        activePopup = null;
        openDetail(ev);
      });
    });

    const closeOutside = (e) => {
      if (!pop.contains(e.target)) {
        pop.classList.remove('show');
        setTimeout(() => { if (pop.parentNode) pop.remove(); }, 200);
        activePopup = null;
        document.removeEventListener('click', closeOutside);
      }
    };
    setTimeout(() => document.addEventListener('click', closeOutside), 50);
  }

  /* ─────────────────────────────────────────────────
     DETAIL PANEL
  ───────────────────────────────────────────────── */
  function openDetail(ev) {
    /* Badge */
    const badge = document.getElementById('dBadge');
    badge.textContent = TYPE_LABELS[ev.type] || ev.type;
    badge.style.background = TYPE_GRADS[ev.type] || TYPE_GRADS.default;

    /* Header accent stripe colour */
    const panel = document.getElementById('detailPanel');
    const header = panel.querySelector('.detail-header');
    header.style.setProperty('--accent-grad', TYPE_GRADS[ev.type] || TYPE_GRADS.default);

    /* Title */
    document.getElementById('dTitle').textContent = ev.title;

    /* Time + Location */
    document.getElementById('dTimeLoc').innerHTML = `
      <span>
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <circle cx="12" cy="12" r="10" stroke-width="2"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6l4 2"/>
        </svg>
        ${ev.time || '—'}
      </span>
      <span>
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0L6.343 16.657a8 8 0 1111.314 0z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
        ${ev.loc || '—'}
      </span>`;

    /* Description */
    document.getElementById('dDesc').textContent = ev.desc || '';
console.log(ev.speaker_fr)
    /* Speaker */
    document.getElementById('dSpeaker').innerHTML = `
      <div class="d-avatar" style="background:${ev.gradient}">${ev.initials}</div>
      <div>
        <div class="d-speaker-name">${ev.speaker_fr || '—'}</div>
        <div class="d-speaker-role">${ev.role || ''}</div>
      </div>`;

    /* Meta grid */
    const startDate = `${ev.start.d} ${MONTHS[ev.start.m - 1]} ${ev.start.y}`;
    document.getElementById('dMeta').innerHTML = `
      <div class="meta-box">
        <div class="meta-label">Date</div>
        <div class="meta-val">${startDate}</div>
      </div>
      <div class="meta-box">
        <div class="meta-label">Durée</div>
        <div class="meta-val">${ev.duration || '—'}</div>
      </div>
      <div class="meta-box">
        <div class="meta-label">Catégorie</div>
        <div class="meta-val">${TYPE_LABELS[ev.type] || ev.type}</div>
      </div>
      <div class="meta-box">
        <div class="meta-label">Places</div>
        <div class="meta-val">${ev.spots || '—'}</div>
      </div>`;

    document.getElementById('overlay').classList.add('open');
    document.getElementById('detailPanel').classList.add('open');
  }

  function closeDetail() {
    document.getElementById('overlay').classList.remove('open');
    document.getElementById('detailPanel').classList.remove('open');
  }

  /* ─────────────────────────────────────────────────
     NAVIGATION
  ───────────────────────────────────────────────── */
  document.getElementById('btnPrev').addEventListener('click', () => {
    viewMonth--;
    if (viewMonth < 0) { viewMonth = 11; viewYear--; }
    render();
  });

  document.getElementById('btnNext').addEventListener('click', () => {
    viewMonth++;
    if (viewMonth > 11) { viewMonth = 0; viewYear++; }
    render();
  });

  document.getElementById('btnToday').addEventListener('click', () => {
    viewYear  = 2026;
    viewMonth = 4;
    render();
  });

  /* ─────────────────────────────────────────────────
     LEGEND FILTER
  ───────────────────────────────────────────────── */
  document.querySelectorAll('.legend-item').forEach(item => {
    item.addEventListener('click', () => {
      const f = item.dataset.filter;
      if (activeFilter === f) {
        activeFilter = null;
        document.querySelectorAll('.legend-item').forEach(li => {
          li.style.opacity = '1';
          li.classList.remove('active-filter');
        });
      } else {
        activeFilter = f;
        document.querySelectorAll('.legend-item').forEach(li => {
          const match = li.dataset.filter === f;
          li.style.opacity = match ? '1' : '0.38';
          li.classList.toggle('active-filter', match);
        });
      }
      render();
    });
  });

  /* ─────────────────────────────────────────────────
     SCROLL PROGRESS
  ───────────────────────────────────────────────── */
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById('scrollProgress').style.width =
      (window.scrollY / total * 100) + '%';
  });

  /* ─────────────────────────────────────────────────
     FADE-IN OBSERVER
  ───────────────────────────────────────────────── */
  const fadeObs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting)
        setTimeout(() => e.target.classList.add('show'), i * 80);
    });
  }, { threshold: 0.05 });
  document.querySelectorAll('.fade-in').forEach(el => fadeObs.observe(el));

  /* ─────────────────────────────────────────────────
     INIT
  ───────────────────────────────────────────────── */
  fetchEvents();

</script>
</body>
</html>