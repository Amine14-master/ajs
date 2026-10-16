<?php
/**
 * Sticky Countdown Bar
 * Inspired by VivaTech.com
 */
?>
<div id="sticky-countdown-bar" class="sticky-countdown-bar">
    <div class="sticky-cd-container">
        <!-- Close Button -->
        <button id="close-sticky-cd" class="sticky-cd-close" aria-label="Close countdown bar">
            <i class="bi bi-x"></i>
        </button>

        <div class="sticky-cd-content">
            <!-- Countdown Part -->
            <div class="sticky-cd-timer">
                <div class="sticky-cd-item">
                    <span id="sticky-days" class="sticky-cd-value">00</span>
                    <span class="sticky-cd-label" data-i18n="countdown_days_short">Jours</span>
                </div>
                <div class="sticky-cd-sep">:</div>
                <div class="sticky-cd-item">
                    <span id="sticky-hours" class="sticky-cd-value">00</span>
                    <span class="sticky-cd-label" data-i18n="countdown_hours_short">Heures</span>
                </div>
                <div class="sticky-cd-sep">:</div>
                <div class="sticky-cd-item">
                    <span id="sticky-minutes" class="sticky-cd-value">00</span>
                    <span class="sticky-cd-label" data-i18n="countdown_minutes_short">Min</span>
                </div>
                <div class="sticky-cd-sep">:</div>
                <div class="sticky-cd-item">
                    <span id="sticky-seconds" class="sticky-cd-value">00</span>
                    <span class="sticky-cd-label" data-i18n="countdown_seconds_short">Sec</span>
                </div>
            </div>

            <!-- Text Part -->
            <div class="sticky-cd-text">
                <h4 data-i18n="sticky_cd_title">Ne manquez pas l'événement !</h4>
                <p data-i18n="sticky_cd_subtitle">Algeria Job Summit commence le 02 Juin 2026.</p>
            </div>

            <!-- Action Part -->
            <div class="sticky-cd-action">
                <a href="visiteurs.php" class="sticky-cd-btn">
                    <span data-i18n="sticky_cd_button">S'inscrire gratuitement</span>
                    <i class="bi bi-arrow-right-short"></i>
                </a>
            </div>
        </div>
    </div>
</div>

<style>
/* ── Sticky Countdown Bar ── */
.sticky-countdown-bar {
    position: fixed;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%) translateY(150%);
    width: 70%;
    max-width: 1250px;
    background: linear-gradient(90deg, #142a5c 0%, #21409a 100%); /* Deep Blue */
    border-radius: 24px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.6), 0 0 20px rgba(237, 149, 43, 0.3);
    z-index: 9999;
    padding: 10px 30px;
    transition: transform 1s cubic-bezier(0.19, 1, 0.22, 1);
    border: 1px solid rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(15px);
}

.sticky-countdown-bar.is-visible {
    transform: translateX(-50%) translateY(0);
}

.sticky-cd-container {
    position: relative;
    width: 100%;
}

.sticky-cd-close {
    position: absolute;
    top: -5px;
    right: -15px;
    background: rgba(255, 255, 255, 0.1);
    border: none;
    color: #fff;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    font-size: 16px;
    transition: all 0.3s ease;
}

.sticky-cd-close:hover {
    background: #ff4d4d;
    transform: rotate(90deg);
}

.sticky-cd-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 30px;
}

/* Timer */
.sticky-cd-timer {
    display: flex;
    align-items: center;
    gap: 12px;
}

.sticky-cd-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    min-width: 45px;
}

.sticky-cd-value {
    font-size: 24px;
    font-weight: 800;
    color: #fff;
    line-height: 1;
    font-family: 'Sora', sans-serif;
}

.sticky-cd-label {
    font-size: 10px;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.7);
    font-weight: 600;
    letter-spacing: 0.5px;
}

.sticky-cd-sep {
    font-size: 20px;
    color: #fff;
    font-weight: 800;
    margin-top: -10px;
    opacity: 0.5;
}

/* Text */
.sticky-cd-text {
    flex-grow: 1;
}

.sticky-cd-text h4 {
    margin: 0;
    color: #fff;
    font-size: 18px;
    font-weight: 700;
}

.sticky-cd-text p {
    margin: 0;
    color: rgba(255, 255, 255, 0.8);
    font-size: 13px;
}

/* Action */
.sticky-cd-action {
    display: flex;
    align-items: center;
}

.sticky-cd-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    background: linear-gradient(90deg, #ff8a00 0%, #ff5e00 100%);
    color: #ffffff !important;
    text-decoration: none !important;
    padding: 10px 24px;
    border-radius: 50px;
    font-weight: 700;
    font-size: 14px;
    white-space: nowrap;
    transition: all 0.3s cubic-bezier(0.19, 1, 0.22, 1);
    box-shadow: 0 4px 15px rgba(255, 94, 0, 0.3);
}
.sticky-cd-btn, .sticky-cd-btn * {
    color: #ffffff !important;
}

.sticky-cd-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 6px 20px rgba(255, 94, 0, 0.5);
    background: linear-gradient(90deg, #ff5e00 0%, #ff8a00 100%);
}

.sticky-cd-btn i {
    font-size: 20px;
}

/* Responsive */
@media (max-width: 991px) {
    .sticky-cd-content {
        gap: 20px;
    }
    .sticky-cd-text {
        display: none; /* Hide text on tablets/mobile to keep it compact */
    }
}

@media (max-width: 767px) {
    .sticky-countdown-bar {
        bottom: 10px;
        padding: 10px 15px;
    }
    .sticky-cd-content {
        gap: 15px;
    }
    .sticky-cd-value {
        font-size: 20px;
    }
    .sticky-cd-btn {
        padding: 8px 16px;
        font-size: 12px;
    }
    .sticky-cd-close {
        right: -5px;
    }
}

@media (max-width: 480px) {
    .sticky-cd-label {
        font-size: 8px;
    }
    .sticky-cd-item {
        min-width: 35px;
    }
    .sticky-cd-sep {
        font-size: 16px;
    }
}
</style>

<script>
(function() {
    'use strict';

    const TARGET_DATE = new Date('2026-06-02T08:00:00').getTime();
    const bar = document.getElementById('sticky-countdown-bar');
    const closeBtn = document.getElementById('close-sticky-cd');
    const elDays = document.getElementById('sticky-days');
    const elHours = document.getElementById('sticky-hours');
    const elMinutes = document.getElementById('sticky-minutes');
    const elSeconds = document.getElementById('sticky-seconds');

    function updateTimer() {
        const now = Date.now();
        const diff = TARGET_DATE - now;

        if (diff <= 0) {
            if (bar) bar.style.display = 'none';
            return;
        }

        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const minutes = Math.floor((diff % 3600000) / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);

        if (elDays) elDays.textContent = String(days).padStart(2, '0');
        if (elHours) elHours.textContent = String(hours).padStart(2, '0');
        if (elMinutes) elMinutes.textContent = String(minutes).padStart(2, '0');
        if (elSeconds) elSeconds.textContent = String(seconds).padStart(2, '0');
    }

    // Initialize visibility
    setTimeout(() => {
        if (!localStorage.getItem('sticky_cd_closed_v2')) {
            bar.classList.add('is-visible');
        }
    }, 2000);

    // Close button
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            bar.classList.remove('is-visible');
            localStorage.setItem('sticky_cd_closed_v2', 'true');
            // Remove from DOM after transition
            setTimeout(() => {
                bar.style.display = 'none';
            }, 800);
        });
    }

    setInterval(updateTimer, 1000);
    updateTimer();
})();
</script>
