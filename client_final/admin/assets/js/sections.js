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
    packsChart: null,
    wilayasChart: null,
    // Store data for export
    lastData: null,
    async init() {
        const stats = await this.fetchStats();
        if (stats) {
            this.lastData = stats;
            this.renderRegistrations(stats.registrations);
            this.renderSource(stats.sources);
            this.renderTicketProgress(stats.tickets);
            this.renderPacks(stats.pack_distribution);
            this.renderWilayas(stats.wilaya_distribution);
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
            if (vScan) vScan.textContent = this.formatNumber(counters.visitors_scanned);
        }
        if (counters.visitors !== undefined) {
            const regHint = document.getElementById('visitorsRegisteredHint');
            if (regHint) regHint.textContent = this.formatNumber(counters.visitors);
        }
        if (counters.visitors_scanned !== undefined && counters.visitors !== undefined) {
            const entryRate = document.getElementById('visitorsEntryRate');
            if (entryRate) {
                const rate = counters.visitors > 0 ? (100 * counters.visitors_scanned / counters.visitors).toFixed(1) : 0;
                entryRate.textContent = rate;
            }
        }
    },
    exportData(type) {
        if (!this.lastData) {
            Admin.toast('warning', 'Export', 'Données non chargées');
            return;
        }
        let data = [];
        let filename = 'export_' + type + '_' + new Date().toISOString().split('T')[0] + '.csv';
        
        switch(type) {
            case 'registrations': 
                data = this.lastData.registrations.map(d => ({ Mois: d.month, Total: d.count })); break;
            case 'sources': 
                data = this.lastData.sources.map(d => ({ Source: d.source, Total: d.count })); break;
            case 'tickets': 
                data = this.lastData.tickets.map(d => ({ Type: d.name, Vendus: d.sold, Capacite: d.capacity })); break;
            default: return;
        }
        
        if (data.length === 0) {
            Admin.toast('warning', 'Export', 'Aucune donnée à exporter');
            return;
        }

        const headers = Object.keys(data[0]).join(",");
        const rows = data.map(row => Object.values(row).join(",")).join("\n");
        const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + headers + "\n" + rows;

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        Admin.toast('success', 'Export', 'Données exportées avec succès');
    },
    formatNumber(num) {
        return new Intl.NumberFormat('fr-FR').format(num || 0);
    },
    formatCurrency(num) {
        if (!num) return '0';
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
        
        if (!Array.isArray(data)) return;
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
                    x: { grid: { color: gridColor }, ticks: { color: textColor, font: { size: 10, family: 'Plus Jakarta Sans' } } },
                    y: { grid: { color: gridColor }, ticks: { color: textColor, font: { size: 10, family: 'Plus Jakarta Sans' } } }
                }
            }
        });
    },
    renderSource(data) {
        const el = document.getElementById('chart-source');
        if (!el || typeof Chart === 'undefined') return;
        
        if (!Array.isArray(data)) return;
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
                    borderWidth: 2,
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
                            font: { size: 10, family: 'Plus Jakarta Sans' }, 
                            padding: 10, 
                            boxWidth: 8, 
                            usePointStyle: true 
                        }
                    }
                },
                cutout: '70%',
            }
        });
    },
    renderPacks(data) {
        const el = document.getElementById('chart-packs');
        if (!el || typeof Chart === 'undefined') return;
        if (!Array.isArray(data) || data.length === 0) {
             el.parentElement.innerHTML = '<div class="flex-center h-100 text-muted">Données packs indisponibles</div>';
             return;
        }
        if (this.packsChart) this.packsChart.destroy();
        const isDark = document.body.classList.contains('dark-theme');
        this.packsChart = new Chart(el, {
            type: 'bar',
            data: {
                labels: data.map(d => d.pack),
                datasets: [{
                    label: 'Exposants',
                    data: data.map(d => d.count),
                    backgroundColor: '#a855f7',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { display: false }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
                    y: { grid: { color: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } }
                }
            }
        });
    },
    renderWilayas(data) {
        const el = document.getElementById('chart-wilayas');
        if (!el || typeof Chart === 'undefined') return;
        if (!Array.isArray(data) || data.length === 0) {
             el.parentElement.innerHTML = '<div class="flex-center h-100 text-muted">Données wilayas indisponibles</div>';
             return;
        }
        if (this.wilayasChart) this.wilayasChart.destroy();
        const isDark = document.body.classList.contains('dark-theme');
        this.wilayasChart = new Chart(el, {
            type: 'bar',
            data: {
                labels: data.map(d => d.wilaya),
                datasets: [{
                    label: 'Visiteurs',
                    data: data.map(d => d.count),
                    backgroundColor: '#06b6d4',
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { display: false }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } },
                    y: { grid: { color: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }, ticks: { color: isDark ? '#94a3b8' : '#64748b' } }
                }
            }
        });
    },
    renderTicketProgress(data) {
        const container = document.getElementById('ticket-progress');
        if (!container) return;
            
        if (!Array.isArray(data) || data.length === 0) {
             container.innerHTML = '<div class="text-center py-4 text-muted">Aucune catégorie de billet</div>';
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
