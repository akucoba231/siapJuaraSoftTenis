/**
 * Modul Program Latihan (Bulanan | Mingguan | Harian)
 * Membaca global `dataJadwal` dari ekstraksi_jadwal-program_latihan.js
 * Modular: cukup panggil ProgramLatihanModule.init('id-container')
 */
(function (global) {
    'use strict';

    const NAMA_BULAN = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];

    const state = {
        containerId: 'program-latihan-root',
        activeView: 'bulanan', // 'bulanan' | 'mingguan' | 'harian'
        filterMonth: 'all',
        filterWeek: 'all',
        filterDayType: 'all',
        searchQuery: ''
    };

    function escapeHtml(str) {
        if (str === null || str === undefined) return '';
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function getMonthKey(dateStr) {
        return dateStr ? dateStr.slice(0, 7) : '';
    }

    function formatMonthLabel(monthKey) {
        const [year, month] = monthKey.split('-').map(Number);
        if (!year || !month) return monthKey;
        return `${NAMA_BULAN[month - 1]} ${year}`;
    }

    function formatDateIndo(dateStr) {
        const parts = dateStr.split('-').map(Number);
        if (parts.length !== 3) return dateStr;
        return `${parts[2]} ${NAMA_BULAN[parts[1] - 1]} ${parts[0]}`;
    }

    function getPhaseClass(fase = '') {
        const lower = fase.toLowerCase();
        if (lower.includes('pre-comp')) return 'pre';
        if (lower.includes('specific')) return 'sp';
        return '';
    }

    function getDataset() {
        if (typeof dataJadwal !== 'undefined' && Array.isArray(dataJadwal)) {
            return dataJadwal;
        }
        return Array.isArray(global.dataJadwal) ? global.dataJadwal : [];
    }

    function groupByMonth(items) {
        const map = new Map();
        items.forEach(item => {
            const key = getMonthKey(item.tanggal);
            if (!map.has(key)) map.set(key, []);
            map.get(key).push(item);
        });
        return Array.from(map.entries()).map(([monthKey, sessions]) => {
            const totalMinutes = sessions.reduce((sum, s) => sum + (s.durasi_menit || 0), 0);
            const avgRpe = sessions.length
                ? (sessions.reduce((sum, s) => sum + (s.rpe_rata_rata || 0), 0) / sessions.length).toFixed(1)
                : '0.0';
            const materiSet = new Set();
            sessions.forEach(s => {
                (s.materi_inti || []).forEach(m => {
                    if (m.nama_materi) materiSet.add(m.nama_materi);
                });
            });
            const first = sessions[0] || {};
            return {
                monthKey,
                monthLabel: formatMonthLabel(monthKey),
                mesosiklus: first.mesosiklus || '-',
                fase: first.fase || '-',
                sessions,
                totalSessions: sessions.length,
                totalHours: (totalMinutes / 60).toFixed(0),
                avgRpe,
                materiList: Array.from(materiSet)
            };
        });
    }

    function groupByWeek(items) {
        const map = new Map();
        items.forEach(item => {
            const wk = item.minggu_ke || 0;
            if (!map.has(wk)) map.set(wk, []);
            map.get(wk).push(item);
        });
        return Array.from(map.entries())
            .sort((a, b) => a[0] - b[0])
            .map(([mingguKe, sessions]) => {
                const totalMinutes = sessions.reduce((sum, s) => sum + (s.durasi_menit || 0), 0);
                const avgRpe = sessions.length
                    ? (sessions.reduce((sum, s) => sum + (s.rpe_rata_rata || 0), 0) / sessions.length).toFixed(1)
                    : '0.0';
                const first = sessions[0] || {};
                const last = sessions[sessions.length - 1] || first;
                return {
                    mingguKe,
                    isoWeek: first.iso_week || '-',
                    monthKey: getMonthKey(first.tanggal),
                    monthLabel: formatMonthLabel(getMonthKey(first.tanggal)),
                    fase: first.fase || '-',
                    mesosiklus: first.mesosiklus || '-',
                    dateRange: sessions.length > 1
                        ? `${formatDateIndo(first.tanggal)} – ${formatDateIndo(last.tanggal)}`
                        : formatDateIndo(first.tanggal),
                    totalHours: (totalMinutes / 60).toFixed(0),
                    avgRpe,
                    sessions
                };
            });
    }

    function renderKpiStrip(items) {
        const totalSessions = items.length;
        const weeks = new Set(items.map(i => i.minggu_ke)).size;
        const totalHours = Math.round(items.reduce((s, i) => s + (i.durasi_menit || 0), 0) / 60);
        const mesocycles = new Set(items.map(i => i.mesosiklus)).size;

        return `
            <div class="pl-kpi-grid">
                <div class="pl-kpi-card">
                    <span class="pl-kpi-label">Total Sesi Persiapan</span>
                    <span class="pl-kpi-value">${totalSessions} Sesi</span>
                    <span class="pl-kpi-sub">Juni – Oktober 2026</span>
                </div>
                <div class="pl-kpi-card">
                    <span class="pl-kpi-label">Siklus Mingguan</span>
                    <span class="pl-kpi-value">${weeks} Minggu</span>
                    <span class="pl-kpi-sub">Senin (2 Jam) & Sabtu (4 Jam)</span>
                </div>
                <div class="pl-kpi-card">
                    <span class="pl-kpi-label">Total Volume Latihan</span>
                    <span class="pl-kpi-value">${totalHours} Jam</span>
                    <span class="pl-kpi-sub">6 Jam Latihan / Minggu</span>
                </div>
                <div class="pl-kpi-card">
                    <span class="pl-kpi-label">Struktur Makrosiklus</span>
                    <span class="pl-kpi-value">${mesocycles} Mesosiklus</span>
                    <span class="pl-kpi-sub">Target Porprov: 1–7 Nov 2026</span>
                </div>
            </div>
        `;
    }

    function renderTabsBar(items) {
        const monthCount = new Set(items.map(i => getMonthKey(i.tanggal))).size;
        const weekCount = new Set(items.map(i => i.minggu_ke)).size;
        const dayCount = items.length;

        const hints = {
            bulanan: 'Ringkasan mesosiklus dan fokus materi per bulan.',
            mingguan: 'Rekap beban dan materi gabungan Senin + Sabtu tiap minggu.',
            harian: 'Rincian alur sesi menit demi menit dan tujuan latihan.'
        };

        return `
            <div class="pl-tabs-bar">
                <div class="pl-tabs" role="tablist" aria-label="Tampilan Program Latihan">
                    <button type="button" class="pl-tab-btn ${state.activeView === 'bulanan' ? 'active' : ''}"
                        onclick="ProgramLatihanModule.setView('bulanan')">
                        Bulanan <span class="pl-tab-count">${monthCount}</span>
                    </button>
                    <button type="button" class="pl-tab-btn ${state.activeView === 'mingguan' ? 'active' : ''}"
                        onclick="ProgramLatihanModule.setView('mingguan')">
                        Mingguan <span class="pl-tab-count">${weekCount}</span>
                    </button>
                    <button type="button" class="pl-tab-btn ${state.activeView === 'harian' ? 'active' : ''}"
                        onclick="ProgramLatihanModule.setView('harian')">
                        Harian <span class="pl-tab-count">${dayCount}</span>
                    </button>
                </div>
                <div class="pl-view-hint">${hints[state.activeView]}</div>
            </div>
        `;
    }

    function renderMonthlyView(items) {
        const months = groupByMonth(items);
        if (!months.length) {
            return `<div class="pl-empty">Data program latihan belum tersedia.</div>`;
        }

        const cards = months.map(m => `
            <article class="pl-month-card">
                <div>
                    <div class="pl-month-top">
                        <div>
                            <span class="pl-badge pl-badge-meso">${escapeHtml(m.mesosiklus)}</span>
                            <h3 class="pl-month-title" style="margin-top: 0.45rem;">${escapeHtml(m.monthLabel)}</h3>
                        </div>
                        <span class="pl-badge pl-badge-phase ${getPhaseClass(m.fase)}">${escapeHtml(m.fase)}</span>
                    </div>

                    <div class="pl-month-stats" style="margin-top: 0.9rem;">
                        <div class="pl-stat-item">
                            <span>Jumlah Sesi</span>
                            <strong>${m.totalSessions}x</strong>
                        </div>
                        <div class="pl-stat-item">
                            <span>Total Durasi</span>
                            <strong>${m.totalHours} Jam</strong>
                        </div>
                        <div class="pl-stat-item">
                            <span>RPE Rata-rata</span>
                            <strong>${m.avgRpe}/10</strong>
                        </div>
                    </div>

                    <div style="margin-top: 0.9rem;">
                        <div style="font-size: 0.78rem; font-weight: 600; color: #64748b; margin-bottom: 0.4rem;">
                            Fokus Materi Inti:
                        </div>
                        <div class="pl-materi-chips">
                            ${m.materiList.map(mat => `<span class="pl-chip">${escapeHtml(mat)}</span>`).join('')}
                        </div>
                    </div>
                </div>

                <div class="pl-month-actions">
                    <button type="button" class="pl-btn-link"
                        onclick="ProgramLatihanModule.jumpToMonth('mingguan', '${m.monthKey}')">
                        Lihat Mingguan &rarr;
                    </button>
                    <button type="button" class="pl-btn-secondary"
                        onclick="ProgramLatihanModule.jumpToMonth('harian', '${m.monthKey}')">
                        Detail ${m.totalSessions} Sesi
                    </button>
                </div>
            </article>
        `).join('');

        return `<div class="pl-month-grid">${cards}</div>`;
    }

    function renderFilterBar(allItems, includeWeekAndSearch) {
        const monthKeys = Array.from(new Set(allItems.map(i => getMonthKey(i.tanggal))));
        const weekNums = Array.from(new Set(
            allItems
                .filter(i => state.filterMonth === 'all' || getMonthKey(i.tanggal) === state.filterMonth)
                .map(i => i.minggu_ke)
        )).sort((a, b) => a - b);

        return `
            <div class="pl-filter-bar">
                <div class="pl-filter-group">
                    <label for="plFilterMonth">Bulan</label>
                    <select id="plFilterMonth" onchange="ProgramLatihanModule.updateFilter('filterMonth', this.value)">
                        <option value="all">Semua Bulan</option>
                        ${monthKeys.map(k => `<option value="${k}" ${state.filterMonth === k ? 'selected' : ''}>${escapeHtml(formatMonthLabel(k))}</option>`).join('')}
                    </select>
                </div>
                ${includeWeekAndSearch ? `
                    <div class="pl-filter-group">
                        <label for="plFilterWeek">Minggu Ke</label>
                        <select id="plFilterWeek" onchange="ProgramLatihanModule.updateFilter('filterWeek', this.value)">
                            <option value="all">Semua Minggu</option>
                            ${weekNums.map(w => `<option value="${w}" ${String(state.filterWeek) === String(w) ? 'selected' : ''}>Minggu ke-${w}</option>`).join('')}
                        </select>
                    </div>
                    <div class="pl-filter-group">
                        <label for="plFilterDay">Hari / Sesi</label>
                        <select id="plFilterDay" onchange="ProgramLatihanModule.updateFilter('filterDayType', this.value)">
                            <option value="all">Semua Hari</option>
                            <option value="Senin" ${state.filterDayType === 'Senin' ? 'selected' : ''}>Senin (2 Jam)</option>
                            <option value="Sabtu" ${state.filterDayType === 'Sabtu' ? 'selected' : ''}>Sabtu (4 Jam)</option>
                        </select>
                    </div>
                    <div class="pl-filter-group" style="flex: 1.5;">
                        <label for="plSearchInput">Cari Materi / Aktivitas</label>
                        <input id="plSearchInput" type="search" placeholder="Misal: Forehand, Bleep, Taktik..."
                            value="${escapeHtml(state.searchQuery)}"
                            oninput="ProgramLatihanModule.updateSearch(this.value)">
                    </div>
                ` : ''}
                <div style="align-self: flex-end;">
                    <button type="button" class="pl-btn-secondary" onclick="ProgramLatihanModule.resetFilters()">
                        Reset Filter
                    </button>
                </div>
            </div>
        `;
    }

    function renderWeeklyView(items) {
        let weeks = groupByWeek(items);
        if (state.filterMonth !== 'all') {
            weeks = weeks.filter(w => w.sessions.some(s => getMonthKey(s.tanggal) === state.filterMonth));
        }

        const filterHtml = renderFilterBar(items, false);
        if (!weeks.length) {
            return filterHtml + `<div class="pl-empty">Tidak ada jadwal minggu pada bulan yang dipilih.</div>`;
        }

        const listHtml = weeks.map(w => `
            <article class="pl-week-card">
                <div class="pl-week-header">
                    <div class="pl-week-title">
                        <h3>Minggu ke-${w.mingguKe} (${escapeHtml(w.isoWeek)})</h3>
                        <span class="pl-badge pl-badge-meso">${escapeHtml(w.mesosiklus)}</span>
                        <span class="pl-badge pl-badge-phase ${getPhaseClass(w.fase)}">${escapeHtml(w.fase)}</span>
                        <span class="pl-badge pl-badge-dur">${w.totalHours} Jam Total</span>
                        <span class="pl-badge pl-badge-rpe">RPE ${w.avgRpe}</span>
                    </div>
                    <button type="button" class="pl-btn-link"
                        onclick="ProgramLatihanModule.jumpToWeek(${w.mingguKe})">
                        Buka Detail Harian &rarr;
                    </button>
                </div>

                <div style="font-size: 0.84rem; color: #64748b; margin-bottom: 0.75rem;">
                    Rentang Tanggal: <strong>${escapeHtml(w.dateRange)}</strong>
                </div>

                <div class="pl-week-sessions">
                    ${w.sessions.map(s => `
                        <div class="pl-week-day-box">
                            <div class="pl-week-day-head">
                                <strong>Sesi #${s.no} &middot; ${escapeHtml(s.hari)}, ${escapeHtml(formatDateIndo(s.tanggal))}</strong>
                                <span class="pl-badge pl-badge-dur ${s.hari === 'Sabtu' ? 'sabtu' : ''}">${s.durasi_jam} Jam</span>
                            </div>
                            <div style="font-size: 0.78rem; color: #64748b; margin-bottom: 0.45rem;">
                                ${escapeHtml(s.sesi)}
                            </div>
                            <ul class="pl-week-materi-list">
                                ${(s.materi_inti || []).map(m => `
                                    <li>
                                        <span>&bull; ${escapeHtml(m.nama_materi)}</span>
                                        <span style="color:#64748b; font-weight:600;">${m.durasi_menit} mnt</span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    `).join('')}
                </div>
            </article>
        `).join('');

        return filterHtml + `<div class="pl-week-list">${listHtml}</div>`;
    }

    function renderDailyView(items) {
        const filterHtml = renderFilterBar(items, true);
        const q = state.searchQuery.trim().toLowerCase();

        const filtered = items.filter(item => {
            if (state.filterMonth !== 'all' && getMonthKey(item.tanggal) !== state.filterMonth) return false;
            if (state.filterWeek !== 'all' && String(item.minggu_ke) !== String(state.filterWeek)) return false;
            if (state.filterDayType !== 'all' && item.hari !== state.filterDayType) return false;
            if (q) {
                const haystack = [
                    item.fase,
                    item.mesosiklus,
                    item.utama,
                    item.tujuan_latihan,
                    ...(item.rincian_aktivitas || []).map(r => `${r.tahap} ${r.aktivitas}`)
                ].join(' ').toLowerCase();
                if (!haystack.includes(q)) return false;
            }
            return true;
        });

        const metaBar = `
            <div class="pl-daily-meta-bar">
                <span>Menampilkan <strong>${filtered.length}</strong> dari ${items.length} sesi latihan</span>
                <span>Klik filter di atas untuk menyaring per bulan, minggu, atau kata kunci materi</span>
            </div>
        `;

        if (!filtered.length) {
            return filterHtml + metaBar + `<div class="pl-empty">Tidak ditemukan sesi latihan yang sesuai dengan filter.</div>`;
        }

        const cardsHtml = filtered.map(item => {
            const rincian = item.rincian_aktivitas || [];
            const timelineHtml = rincian.map(r => {
                const tahapLower = (r.tahap || '').toLowerCase();
                const cls = tahapLower.includes('materi inti')
                    ? 'is-core'
                    : (tahapLower.includes('simulasi') ? 'is-sim' : '');
                return `
                    <div class="pl-timeline-item ${cls}">
                        <span class="pl-tahap-label">${escapeHtml(r.tahap)}</span>
                        <span class="pl-tahap-desc">${escapeHtml(r.aktivitas)}</span>
                        <span class="pl-tahap-dur">${r.durasi_menit} mnt</span>
                    </div>
                `;
            }).join('');

            const tujuanLines = (item.tujuan_latihan || '').split('\n').filter(Boolean);

            return `
                <article class="pl-day-card">
                    <div class="pl-day-header">
                        <div class="pl-day-title-wrap">
                            <div class="pl-day-title-row">
                                <span class="pl-session-no">Sesi #${item.no}</span>
                                <span class="pl-day-date">${escapeHtml(item.hari)}, ${escapeHtml(formatDateIndo(item.tanggal))}</span>
                            </div>
                            <div class="pl-day-subinfo">
                                <span>&#128337; ${escapeHtml(item.sesi)}</span>
                                <span>&#128205; ${escapeHtml(item.tempat)}</span>
                                <span>Minggu ke-${item.minggu_ke} (${escapeHtml(item.iso_week)})</span>
                            </div>
                        </div>
                        <div class="pl-day-badges">
                            <span class="pl-badge pl-badge-meso">${escapeHtml(item.mesosiklus)}</span>
                            <span class="pl-badge pl-badge-phase ${getPhaseClass(item.fase)}">${escapeHtml(item.fase)}</span>
                            <span class="pl-badge pl-badge-dur ${item.hari === 'Sabtu' ? 'sabtu' : ''}">${item.durasi_menit} mnt</span>
                            <span class="pl-badge pl-badge-rpe">RPE ${item.rpe_rata_rata}/10</span>
                        </div>
                    </div>

                    <div class="pl-day-body">
                        <div class="pl-timeline">
                            ${timelineHtml}
                        </div>
                        <aside class="pl-goal-box">
                            <h4>&#127919; Tujuan & Fokus Latihan</h4>
                            ${tujuanLines.map(line => `<p>${escapeHtml(line)}</p>`).join('')}
                        </aside>
                    </div>
                </article>
            `;
        }).join('');

        return filterHtml + metaBar + `<div class="pl-daily-list">${cardsHtml}</div>`;
    }

    function render() {
        const container = document.getElementById(state.containerId);
        if (!container) return;

        const items = getDataset();
        let bodyHtml = '';
        if (state.activeView === 'bulanan') {
            bodyHtml = renderMonthlyView(items);
        } else if (state.activeView === 'mingguan') {
            bodyHtml = renderWeeklyView(items);
        } else {
            bodyHtml = renderDailyView(items);
        }

        container.innerHTML = `
            <div class="pl-wrapper">
                <div class="pl-header">
                    <h2>Program Latihan Soft Tenis (Porprov Jabar 2026)</h2>
                    <p>Panduan terstruktur 44 sesi latihan persiapan (Juni–Oktober 2026) menuju Pekan Olahraga Provinsi Jawa Barat pada 1–7 November 2026.</p>
                </div>
                ${renderKpiStrip(items)}
                ${renderTabsBar(items)}
                <div class="pl-content">${bodyHtml}</div>
            </div>
        `;

        // Pertahankan fokus di input search saat mengetik
        if (state.activeView === 'harian' && state.searchQuery) {
            const input = document.getElementById('plSearchInput');
            if (input && document.activeElement !== input) {
                input.focus();
                const len = input.value.length;
                input.setSelectionRange(len, len);
            }
        }
    }

    const api = {
        init(containerId = 'program-latihan-root', options = {}) {
            state.containerId = containerId;
            if (options.defaultView) state.activeView = options.defaultView;
            render();
        },
        setView(view) {
            state.activeView = view;
            render();
        },
        jumpToMonth(view, monthKey) {
            state.activeView = view;
            state.filterMonth = monthKey;
            state.filterWeek = 'all';
            render();
        },
        jumpToWeek(mingguKe) {
            state.activeView = 'harian';
            state.filterMonth = 'all';
            state.filterWeek = String(mingguKe);
            render();
        },
        updateFilter(key, value) {
            state[key] = value;
            if (key === 'filterMonth') {
                state.filterWeek = 'all';
            }
            render();
        },
        updateSearch(value) {
            state.searchQuery = value;
            render();
        },
        resetFilters() {
            state.filterMonth = 'all';
            state.filterWeek = 'all';
            state.filterDayType = 'all';
            state.searchQuery = '';
            render();
        }
    };

    global.ProgramLatihanModule = api;

    document.addEventListener('DOMContentLoaded', () => {
        if (document.getElementById(state.containerId)) {
            api.init(state.containerId);
        }
    });
})(window);
