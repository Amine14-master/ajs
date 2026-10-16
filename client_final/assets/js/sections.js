// ============================================================
// ALGERIA JOB SUMMIT 2026 – SECTIONS DATA & CRUD LOGIC
// ============================================================

// ======================== DATA STORE ========================
const Store = {
    speakers: [],
    schedule: [],
    tickets: [],
    sponsors: [],
    exhibitors: [],
    nextId: { speakers: 1, schedule: 1, tickets: 1, sponsors: 1, exhibitors: 1 },
};

// ======================== DASHBOARD ========================
const DashboardCharts = {
    registrationsChart: null,
    sourceChart: null,
    async init() {
        const stats = await this.fetchStats();
        if (stats) {
            this.renderRegistrations(stats.registrations);
            this.renderSource(stats.sources);
            this.renderTicketProgress(stats.tickets);
            this.updateCounters(stats.counters);
        }
    },
    updateCounters(counters) {
        if (!counters) return;
        const mapping = {
            'visitorsCount': counters.visitors,
            'revenueValue': counters.revenue,
            'speakersCount': counters.speakers,
            'sponsorsCount': counters.sponsors
        };

        for (const [id, value] of Object.entries(mapping)) {
            const el = document.getElementById(id);
            if (!el) continue;
            
            if (id === 'revenueValue') {
                el.textContent = this.formatCurrency(value);
            } else {
                el.textContent = this.formatNumber(value);
            }
        }

        if (counters.visitors_scanned !== undefined) {
            const vScan = document.getElementById('visitorsScannedCount');
            if (vScan) {
                vScan.textContent = this.formatNumber(counters.visitors_scanned);
            }
        }
        const regHint = document.getElementById('visitorsRegisteredHint');
        if (regHint && counters.visitors !== undefined) {
            regHint.textContent = this.formatNumber(counters.visitors);
        }
    },
    formatNumber(num) {
        return new Intl.NumberFormat('fr-FR').format(num);
    },
    formatCurrency(num) {
        if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
        return new Intl.NumberFormat('fr-FR').format(num);
    },
    async fetchStats() {
        try {
            const resp = await fetch('assets/php/get_dashboard_stats.php');
            if (!resp.ok) {
                console.error('Failed to fetch stats:', resp.status, resp.statusText);
                return null;
            }
            const json = await resp.json();
            return json.status === 'success' ? json.data : null;
        } catch (e) {
            console.error("Chart fetch error:", e);
            return null;
        }
    },
    renderRegistrations(data) {
        const el = document.getElementById('chart-registrations');
        if (!el || typeof Chart === 'undefined') return;
        
        // Ensure data is an array
        if (!Array.isArray(data)) {
            console.warn('renderRegistrations: data is not an array', data);
            return;
        }
        
        if (this.registrationsChart) this.registrationsChart.destroy();
        
        const isDark = document.body.classList.contains('dark-theme');
        const gridColor = isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
        const textColor = isDark ? '#94a3b8' : '#64748b';

        const labels = data.map(d => d.month);
        const values = data.map(d => d.count);

        this.registrationsChart = new Chart(el, {
            type: 'line',
            data: {
                labels,
                datasets: [{
                    label: 'Inscriptions',
                    data: values,
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99,102,241,0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#6366f1',
                    pointBorderColor: isDark ? '#020617' : '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4,
                    pointHoverRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { color: gridColor }, ticks: { color: textColor, font: { size: 11, family: 'Plus Jakarta Sans' } } },
                    y: { grid: { color: gridColor }, ticks: { color: textColor, font: { size: 11, family: 'Plus Jakarta Sans' } } }
                }
            }
        });
    },
    renderSource(data) {
        const el = document.getElementById('chart-source');
        if (!el || typeof Chart === 'undefined') return;
        
        // Ensure data is an array
        if (!Array.isArray(data)) {
            console.warn('renderSource: data is not an array', data);
            return;
        }
        
        if (this.sourceChart) this.sourceChart.destroy();

        const isDark = document.body.classList.contains('dark-theme');
        const labels = data.map(d => d.source);
        const counts = data.map(d => d.count);

        this.sourceChart = new Chart(el, {
            type: 'doughnut',
            data: {
                labels,
                datasets: [{
                    data: counts,
                    backgroundColor: ['#6366f1','#a855f7','#06b6d4','#10b981','#f59e0b'],
                    borderColor: isDark ? '#0f172a' : '#fff',
                    borderWidth: 3,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { 
                            color: isDark ? '#94a3b8' : '#64748b', 
                            font: { size: 11, family: 'Plus Jakarta Sans' }, 
                            padding: 15, 
                            boxWidth: 10, 
                            usePointStyle: true 
                        }
                    }
                },
                cutout: '75%',
            }
        });
    },
    renderTicketProgress(data) {
        const container = document.getElementById('ticket-progress');
        if (!container) return;
            
        // Ensure data is an array
        if (!Array.isArray(data)) {
            console.warn('renderTicketProgress: data is not an array', data);
            return;
        }
            
        const colors = ['#6366f1', '#a855f7', '#06b6d4', '#10b981'];
            
        container.innerHTML = data.map((item, i) => {
            const color = colors[i % colors.length];
            const pct = Math.round((item.sold / item.capacity) * 100);
            return `
            <div class="mb-4">
                <div class="flex-between mb-2">
                    <span style="font-size:13px; color:var(--text-gray); font-weight:600;">${item.name}</span>
                    <span style="font-size:12px; color:var(--text-muted);">${item.sold}/${item.capacity} <strong style="color:${color}">${pct}%</strong></span>
                </div>
                <div class="progress-custom" style="height: 8px; background: var(--bg-glass); border-radius: 10px; overflow: hidden;">
                    <div class="progress-bar-custom" style="width:${pct}%; height:100%; background:${color}; border-radius: 10px; transition: width 1s ease;"></div>
                </div>
            </div>`;
        }).join('');
    }
};


// ======================== HERO SAVE ========================
function saveAbout() {
    Admin.toast('success', 'Section About sauvegardée', 'Les modifications ont été appliquées');
}
function saveCTA() {
    Admin.toast('success', 'Section CTA sauvegardée', 'Les modifications ont été appliquées');
}
function saveContact() {
    Admin.toast('success', 'Contact sauvegardé', 'Les informations ont été mises à jour');
}
function saveFooter() {
    Admin.toast('success', 'Footer sauvegardé', 'Les modifications ont été appliquées');
}

// ======================== CTA LIVE PREVIEW ========================
function updateCTAPreview() {
    const title = document.getElementById('cta-title')?.value || '';
    const sub = document.getElementById('cta-subtitle')?.value || '';
    const btn = document.getElementById('cta-btn-text')?.value || '';
    const previewTitle = document.getElementById('cta-preview-title');
    const previewSub = document.getElementById('cta-preview-sub');
    const previewBtn = document.getElementById('cta-preview-btn');
    if (previewTitle) previewTitle.textContent = title;
    if (previewSub) previewSub.textContent = sub;
    if (previewBtn) previewBtn.textContent = btn;
}
