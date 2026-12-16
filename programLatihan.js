/**
 * Modul Program Latihan & Variasi Latihan Fisik Soft Tennis
 * - Merender #program-latihan-root (Bulanan | Mingguan Pagi–Sore | Harian)
 * - Merender #variasi-latihan-root (Katalog 13 Variasi Latihan Fisik dalam 6 Kategori Pembimbing)
 * - Menyediakan modal detail 5 atribut wajib Pembimbing + slot gambar & video siap isi
 */
(function (global) {
    'use strict';

    const NAMA_BULAN = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];

    const state = {
        programContainerId: 'program-latihan-root',
        variasiContainerId: 'variasi-latihan-root',
        detailContainerId: 'variasi-latihan-detail-root',
        activeView: 'bulanan', // 'bulanan' | 'mingguan' | 'harian'
        filterMonth: 'all',
        filterWeek: 'all',
        filterFase: 'all',
        filterDayType: 'all',
        searchQuery: '',
        varKategori: 'all',
        varSearch: '',
        activeExerciseId: null,
        detailOriginSection: 'variasi-latihan'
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

    function getDataset() {
        if (typeof dataJadwal !== 'undefined' && Array.isArray(dataJadwal)) return dataJadwal;
        return Array.isArray(global.dataJadwal) ? global.dataJadwal : [];
    }

    function getVariasi() {
        if (typeof dataLatihanFisik !== 'undefined' && Array.isArray(dataLatihanFisik)) return dataLatihanFisik;
        return Array.isArray(global.dataLatihanFisik) ? global.dataLatihanFisik : [];
    }

    function getKategori() {
        if (typeof kategoriFisik !== 'undefined' && Array.isArray(kategoriFisik)) return kategoriFisik;
        return Array.isArray(global.kategoriFisik) ? global.kategoriFisik : [];
    }

    function findExerciseById(id) {
        return getVariasi().find(v => v.id_latihan === id);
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
        if (lower.includes('transisi') || lower.includes('transition')) return 'trans';
        if (lower.includes('pre-comp') || lower.includes('comp')) return 'pre';
        if (lower.includes('specific')) return 'sp';
        return '';
    }

    function getSessionColorClass(item) {
        if (!item) return 'pl-border-rutin';
        if (item.event_type === 'competition') return 'pl-border-kejuprov';
        if (item.event_type === 'trial') return 'pl-border-ujicoba';
        if (item.testing_label) return 'pl-border-tes';
        if (item.event_type === 'intensive' || (item.tanggal >= '2026-10-10' && item.tanggal <= '2026-10-24')) return 'pl-border-tc';
        if (item.event_type === 'transition') return 'pl-border-transisi';
        return 'pl-border-rutin';
    }

    function getGroupColorClass(sessions) {
        if (!sessions || !sessions.length) return 'pl-border-rutin';
        const types = sessions.map(getSessionColorClass);
        const priority = [
            'pl-border-kejuprov',
            'pl-border-ujicoba',
            'pl-border-tes',
            'pl-border-tc',
            'pl-border-transisi',
            'pl-border-rutin'
        ];
        for (const p of priority) {
            if (types.includes(p)) return p;
        }
        return 'pl-border-rutin';
    }

    function renderExerciseChipsHtml(ids) {
        if (!ids || !ids.length) return '';
        const chips = ids.map(id => {
            const ex = findExerciseById(id);
            if (!ex) return '';
            const shortName = ex.nama_latihan.split('(')[0].trim();
            return `<button type="button" class="pl-ex-chip" onclick="ProgramLatihanModule.openExerciseDetail('${ex.id_latihan}')" title="Klik untuk membuka halaman detail 5 atribut">${escapeHtml(shortName)}</button>`;
        }).filter(Boolean).join('');
        return chips ? `<div class="pl-ex-chip-row">${chips}</div>` : '';
    }

    // ===================== PROGRAM LATIHAN =====================
    function renderKpiStrip(items) {
        const totalSessions = items.length;
        const weeks = new Set(items.map(i => i.minggu_ke)).size;
        const totalHours = Math.round(items.reduce((s, i) => s + (i.durasi_menit || 0), 0) / 60);
        const variasiCount = getVariasi().length;

        return `
            <div class="pl-kpi-grid">
                <div class="pl-kpi-card">
                    <span class="pl-kpi-label">Total Agenda Makrosiklus</span>
                    <span class="pl-kpi-value">${totalSessions} Agenda</span>
                    <span class="pl-kpi-sub">20 Des 2025 – Des 2026 (3 Fase)</span>
                </div>
                <div class="pl-kpi-card">
                    <span class="pl-kpi-label">Siklus Mingguan</span>
                    <span class="pl-kpi-value">${weeks} Mikrosiklus</span>
                    <span class="pl-kpi-sub">Sen, Rab, Sab + Harian 1–10 Feb</span>
                </div>
                <div class="pl-kpi-card">
                    <span class="pl-kpi-label">Total Volume Latihan</span>
                    <span class="pl-kpi-value">${totalHours} Jam</span>
                    <span class="pl-kpi-sub">Termasuk Kompetisi &amp; Transisi</span>
                </div>
                <div class="pl-kpi-card">
                    <span class="pl-kpi-label">Variasi Latihan Fisik</span>
                    <span class="pl-kpi-value">${variasiCount} Gerakan</span>
                    <span class="pl-kpi-sub">6 Kategori Biomotor Pembimbing</span>
                </div>
            </div>
        `;
    }

    function renderTabsBar(items) {
        const monthCount = new Set(items.map(i => getMonthKey(i.tanggal))).size;
        const weekCount = new Set(items.map(i => i.minggu_ke)).size;
        const dayCount = items.length;

        const hints = {
            bulanan: 'Ringkasan mesosiklus, fase makro, dan variasi fisik per bulan.',
            mingguan: 'Rekap mikrosiklus mingguan (Sesi Sore untuk rutin/transisi; Pagi–Selesai untuk TC, Uji Coba & Kejuaraan).',
            harian: 'Rincian alur sesi menit demi menit, 1–10 Feb harian, dan klik chip untuk detail gerakan.'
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
        const map = new Map();
        items.forEach(item => {
            const key = getMonthKey(item.tanggal);
            if (!map.has(key)) map.set(key, []);
            map.get(key).push(item);
        });

        const cards = Array.from(map.entries()).map(([monthKey, sessions]) => {
            const totalMinutes = sessions.reduce((sum, s) => sum + (s.durasi_menit || 0), 0);
            const avgRpe = sessions.length
                ? (sessions.reduce((sum, s) => sum + (s.rpe_rata_rata || 0), 0) / sessions.length).toFixed(1)
                : '0.0';
            const mesos = Array.from(new Set(sessions.map(s => s.mesosiklus))).join(' · ');
            const faseMakro = Array.from(new Set(sessions.map(s => s.fase_makro || s.fase))).join(' / ');
            const exIds = Array.from(new Set(sessions.flatMap(s => s.latihan_fisik_ids || []))).slice(0, 6);

            return `
                <article class="pl-month-card ${getGroupColorClass(sessions)}">
                    <div>
                        <div class="pl-month-top">
                            <span class="pl-badge pl-badge-meso">${escapeHtml(mesos)}</span>
                            <h3 class="pl-month-title">${escapeHtml(formatMonthLabel(monthKey))}</h3>
                            <span class="pl-badge pl-badge-phase ${getPhaseClass(faseMakro)}">${escapeHtml(faseMakro)}</span>
                        </div>

                        <div class="pl-month-stats" style="margin-top: 0.85rem;">
                            <div class="pl-stat-item">
                                <span>Agenda</span>
                                <strong>${sessions.length}x</strong>
                            </div>
                            <div class="pl-stat-item">
                                <span>Total Durasi</span>
                                <strong>${Math.round(totalMinutes / 60)} Jam</strong>
                            </div>
                            <div class="pl-stat-item">
                                <span>RPE Rata-rata</span>
                                <strong>${avgRpe}/10</strong>
                            </div>
                        </div>

                        <div style="margin-top: 0.85rem;">
                            <div style="font-size: 0.76rem; font-weight: 600; color: #64748b; margin-bottom: 0.35rem;">
                                Variasi Latihan Fisik (klik untuk 5 atribut):
                            </div>
                            ${renderExerciseChipsHtml(exIds)}
                        </div>
                    </div>

                    <div class="pl-month-actions">
                        <button type="button" class="pl-btn-link"
                            onclick="ProgramLatihanModule.jumpToMonth('mingguan', '${monthKey}')">
                            Lihat Mingguan &rarr;
                        </button>
                        <button type="button" class="pl-btn-secondary"
                            onclick="ProgramLatihanModule.jumpToMonth('harian', '${monthKey}')">
                            Detail ${sessions.length} Sesi
                        </button>
                    </div>
                </article>
            `;
        }).join('');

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
                <div class="pl-filter-group">
                    <label for="plFilterFase">Fase Makro</label>
                    <select id="plFilterFase" onchange="ProgramLatihanModule.updateFilter('filterFase', this.value)">
                        <option value="all">Semua Fase</option>
                        <option value="Fase 1: Persiapan" ${state.filterFase === 'Fase 1: Persiapan' ? 'selected' : ''}>Fase 1: Persiapan</option>
                        <option value="Fase 2: Kompetisi" ${state.filterFase === 'Fase 2: Kompetisi' ? 'selected' : ''}>Fase 2: Kompetisi</option>
                        <option value="Fase 3: Transisi" ${state.filterFase === 'Fase 3: Transisi' ? 'selected' : ''}>Fase 3: Transisi</option>
                    </select>
                </div>
                ${includeWeekAndSearch ? `
                    <div class="pl-filter-group">
                        <label for="plFilterWeek">Mikrosiklus</label>
                        <select id="plFilterWeek" onchange="ProgramLatihanModule.updateFilter('filterWeek', this.value)">
                            <option value="all">Semua Mikro</option>
                            ${weekNums.map(w => `<option value="${w}" ${String(state.filterWeek) === String(w) ? 'selected' : ''}>Mikro ${w}</option>`).join('')}
                        </select>
                    </div>
                    <div class="pl-filter-group">
                        <label for="plFilterDay">Hari</label>
                        <select id="plFilterDay" onchange="ProgramLatihanModule.updateFilter('filterDayType', this.value)">
                            <option value="all">Semua Hari</option>
                            <option value="Senin" ${state.filterDayType === 'Senin' ? 'selected' : ''}>Senin</option>
                            <option value="Rabu" ${state.filterDayType === 'Rabu' ? 'selected' : ''}>Rabu</option>
                            <option value="Sabtu" ${state.filterDayType === 'Sabtu' ? 'selected' : ''}>Sabtu</option>
                            <option value="Minggu" ${state.filterDayType === 'Minggu' ? 'selected' : ''}>Minggu</option>
                            <option value="Selasa" ${state.filterDayType === 'Selasa' ? 'selected' : ''}>Selasa</option>
                            <option value="Kamis" ${state.filterDayType === 'Kamis' ? 'selected' : ''}>Kamis</option>
                            <option value="Jumat" ${state.filterDayType === 'Jumat' ? 'selected' : ''}>Jumat</option>
                        </select>
                    </div>
                    <div class="pl-filter-group" style="flex: 1.4;">
                        <label for="plSearchInput">Cari Sesi / Latihan</label>
                        <input id="plSearchInput" type="search" placeholder="Misal: 1-10 Feb, Bleep, Medicine Ball..."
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
        const filterHtml = renderFilterBar(items, false);
        const wkMap = new Map();
        items.forEach(item => {
            if (state.filterMonth !== 'all' && getMonthKey(item.tanggal) !== state.filterMonth) return;
            if (state.filterFase !== 'all' && item.fase_makro !== state.filterFase) return;
            if (!wkMap.has(item.minggu_ke)) wkMap.set(item.minggu_ke, []);
            wkMap.get(item.minggu_ke).push(item);
        });

        const weeks = Array.from(wkMap.entries()).sort((a, b) => a[0] - b[0]);
        if (!weeks.length) {
            return filterHtml + `<div class="pl-empty">Tidak ada mikrosiklus yang cocok dengan filter.</div>`;
        }

        const listHtml = weeks.map(([wk, list]) => {
            const first = list[0];
            const last = list[list.length - 1];
            const dateRange = list.length > 1
                ? `${formatDateIndo(first.tanggal)} – ${formatDateIndo(last.tanggal)}`
                : formatDateIndo(first.tanggal);
            return `
                <article class="pl-week-card ${getGroupColorClass(list)}">
                    <div class="pl-week-header">
                        <div class="pl-week-title">
                            <h3>Mikro ${wk} (${escapeHtml(first.iso_week)})</h3>
                            <span class="pl-badge pl-badge-meso">${escapeHtml(first.mesosiklus)}</span>
                            <span class="pl-badge pl-badge-phase ${getPhaseClass(first.fase_makro)}">${escapeHtml(first.fase_makro)}</span>
                            <span class="pl-badge pl-badge-dur">${list.length} Sesi</span>
                        </div>
                        <button type="button" class="pl-btn-link" onclick="ProgramLatihanModule.jumpToWeek(${wk})">
                            Buka Detail Harian &rarr;
                        </button>
                    </div>
                    <div style="font-size: 0.83rem; color: #64748b; margin-bottom: 0.7rem;">
                        Rentang Tanggal: <strong>${escapeHtml(dateRange)}</strong>
                    </div>
                    <div class="pl-micro-table-wrap">
                        <table class="pl-micro-table">
                            <thead>
                                <tr>
                                    <th>Hari &amp; Tanggal</th>
                                    <th>Jadwal &amp; Fokus Sesi</th>
                                    <th>Zona / Lokasi</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${list.map(s => {
                                    const isFullDay = Boolean(s.sesi_pagi && !s.sesi_sore);
                                    const slotBadge = isFullDay
                                        ? `<span class="pl-badge pl-badge-phase sp" style="margin-bottom:0.3rem;">&#9728;&#65039; Sesi Pagi &ndash; Selesai</span>`
                                        : `<span class="pl-badge pl-badge-phase" style="margin-bottom:0.3rem;">&#127749; Sesi Sore</span>`;
                                    const slotText = isFullDay ? s.sesi_pagi : (s.sesi_sore || s.sesi);
                                    return `
                                    <tr>
                                        <td><strong>${escapeHtml(s.hari)}</strong><br><small>${escapeHtml(formatDateIndo(s.tanggal))}</small></td>
                                        <td>
                                            ${slotBadge}
                                            <div>${escapeHtml(slotText)}</div>
                                            ${renderExerciseChipsHtml((s.latihan_fisik_ids || []).slice(0, 4))}
                                        </td>
                                        <td>
                                            <span class="pl-badge pl-badge-rpe">${escapeHtml(s.zona_intensitas || 'RPE ' + s.rpe_rata_rata)}</span><br>
                                            <small style="color:#64748b;">${escapeHtml(s.tempat)}</small>
                                        </td>
                                    </tr>
                                `;
                                }).join('')}
                            </tbody>
                        </table>
                    </div>
                </article>
            `;
        }).join('');

        return filterHtml + `<div class="pl-week-list">${listHtml}</div>`;
    }

    function renderDailyView(items) {
        const filterHtml = renderFilterBar(items, true);
        const q = state.searchQuery.trim().toLowerCase();

        const filtered = items.filter(item => {
            if (state.filterMonth !== 'all' && getMonthKey(item.tanggal) !== state.filterMonth) return false;
            if (state.filterFase !== 'all' && item.fase_makro !== state.filterFase) return false;
            if (state.filterWeek !== 'all' && String(item.minggu_ke) !== String(state.filterWeek)) return false;
            if (state.filterDayType !== 'all' && item.hari !== state.filterDayType) return false;
            if (q) {
                const haystack = [
                    item.tanggal, item.hari, item.fase, item.fase_makro,
                    item.mesosiklus, item.utama, item.tujuan_latihan, item.tempat,
                    ...(item.rincian_aktivitas || []).map(r => `${r.tahap} ${r.aktivitas}`)
                ].join(' ').toLowerCase();
                if (!haystack.includes(q)) return false;
            }
            return true;
        });

        const metaBar = `
            <div class="pl-daily-meta-bar">
                <span>Menampilkan <strong>${filtered.length}</strong> dari ${items.length} sesi</span>
                <span>Klik chip gerakan pada tiap sesi untuk membuka 5 atribut lengkap latihan fisik</span>
            </div>
        `;

        if (!filtered.length) {
            return filterHtml + metaBar + `<div class="pl-empty">Tidak ditemukan sesi latihan yang sesuai filter.</div>`;
        }

        const cardsHtml = filtered.map(item => {
            const rincian = item.rincian_aktivitas || [];
            const timelineHtml = rincian.map(r => {
                const tahapLower = (r.tahap || '').toLowerCase();
                const cls = tahapLower.includes('fisik') || tahapLower.includes('materi')
                    ? 'is-core'
                    : (tahapLower.includes('simulasi') || tahapLower.includes('uji') || tahapLower.includes('kompetisi') ? 'is-sim' : '');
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
                <article class="pl-day-card ${getSessionColorClass(item)}">
                    <div class="pl-day-header">
                        <div class="pl-day-title-wrap">
                            <div class="pl-day-title-row">
                                <span class="pl-session-no">Sesi #${item.no}</span>
                                <span class="pl-day-date">${escapeHtml(item.hari)}, ${escapeHtml(formatDateIndo(item.tanggal))}</span>
                            </div>
                            <div class="pl-day-subinfo">
                                <span>&#128337; ${escapeHtml(item.sesi)}</span>
                                <span>&#128205; ${escapeHtml(item.tempat)}</span>
                                <span>Mikro ${item.minggu_ke} (${escapeHtml(item.iso_week)})</span>
                            </div>
                        </div>
                        <div class="pl-day-badges">
                            <span class="pl-badge pl-badge-meso">${escapeHtml(item.mesosiklus)}</span>
                            <span class="pl-badge pl-badge-phase ${getPhaseClass(item.fase_makro)}">${escapeHtml(item.zona_intensitas || item.fase)}</span>
                            <span class="pl-badge pl-badge-rpe">RPE ${item.rpe_rata_rata}/10</span>
                            ${item.testing_label ? `<span class="pl-badge pl-badge-phase pre">${escapeHtml(item.testing_label)}</span>` : ''}
                        </div>
                    </div>

                    <div class="pl-pagi-sore-grid" style="grid-template-columns: 1fr;">
                        ${item.sesi_pagi
                            ? `<div class="pl-slot-box pagi"><strong>&#9728;&#65039; Sesi Pagi &ndash; Selesai:</strong> ${escapeHtml(item.sesi_pagi)}</div>`
                            : `<div class="pl-slot-box sore"><strong>&#127749; Sesi Sore:</strong> ${escapeHtml(item.sesi_sore || item.sesi)}</div>`
                        }
                    </div>

                    <div class="pl-day-body">
                        <aside class="pl-goal-box">
                            <h4>&#127919; Tujuan &amp; Fokus Latihan</h4>
                            ${tujuanLines.map(line => `<p>${escapeHtml(line)}</p>`).join('')}
                        </aside>
                        <div class="pl-timeline">
                            ${timelineHtml}
                            ${item.latihan_fisik_ids && item.latihan_fisik_ids.length ? `
                                <div style="margin-top:0.45rem;">
                                    <div style="font-size:0.75rem; font-weight:700; color:#64748b; margin-bottom:0.3rem;">
                                        Variasi Latihan Fisik Terkait (klik untuk detail 5 atribut):
                                    </div>
                                    ${renderExerciseChipsHtml(item.latihan_fisik_ids)}
                                </div>
                            ` : ''}
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        return filterHtml + metaBar + `<div class="pl-daily-list">${cardsHtml}</div>`;
    }

    function renderProgram() {
        const container = document.getElementById(state.programContainerId);
        if (!container) return;

        const items = getDataset();
        let bodyHtml = '';
        if (state.activeView === 'bulanan') bodyHtml = renderMonthlyView(items);
        else if (state.activeView === 'mingguan') bodyHtml = renderWeeklyView(items);
        else bodyHtml = renderDailyView(items);

        container.innerHTML = `
            <div class="pl-wrapper">
                <div class="pl-header">
                    <h2>Program Latihan Fisik Soft Tenis (PORPROV Jabar 2026)</h2>
                    <p>Panduan terintegrasi 166 agenda lintas 3 fase (Persiapan, Kompetisi, Transisi), slot Sesi Pagi/Sore, rincian harian 1–10 Feb, dan tautan ke 13 Variasi Latihan Fisik.</p>
                </div>
                ${renderKpiStrip(items)}
                ${renderTabsBar(items)}
                <div class="cal-legend" style="margin-bottom: 1rem;">
                    <span><i class="cal-dot training"></i> Biru: Rutin</span>
                    <span><i class="cal-dot intensive"></i> Hijau: TC</span>
                    <span><i class="cal-dot testing"></i> Merah: Tes Berkala</span>
                    <span><i class="cal-dot trial"></i> Ungu: Uji Coba</span>
                    <span><i class="cal-dot competition"></i> Orange: Kejuprov / PORPROV</span>
                    <span><i class="cal-dot transition"></i> Abu-abu: Transisi</span>
                </div>
                <div class="pl-content">${bodyHtml}</div>
            </div>
        `;

        if (state.activeView === 'harian' && state.searchQuery) {
            const input = document.getElementById('plSearchInput');
            if (input && document.activeElement !== input) {
                input.focus();
                input.setSelectionRange(input.value.length, input.value.length);
            }
        }
    }

    // ===================== VARIASI LATIHAN FISIK (6 KATEGORI) =====================
    function renderVariasi() {
        const container = document.getElementById(state.variasiContainerId);
        if (!container) return;

        const kats = getKategori();
        const allEx = getVariasi();
        const q = state.varSearch.trim().toLowerCase();

        const filtered = allEx.filter(ex => {
            if (state.varKategori !== 'all' && ex.kategori !== state.varKategori) return false;
            if (q) {
                const hay = `${ex.nama_latihan} ${ex.kategori} ${ex.tujuan_latihan} ${ex.alat_latihan} ${ex.gerak_latihan}`.toLowerCase();
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        const katButtons = `
            <button type="button" class="vl-kat-btn ${state.varKategori === 'all' ? 'active' : ''}"
                onclick="ProgramLatihanModule.setVarKategori('all')">
                Semua Kategori (${allEx.length})
            </button>
            ${kats.map(k => {
                const cnt = allEx.filter(e => e.kategori === k.id).length;
                return `
                    <button type="button" class="vl-kat-btn ${state.varKategori === k.id ? 'active' : ''}"
                        onclick="ProgramLatihanModule.setVarKategori('${k.id}')">
                        ${k.ikon} ${escapeHtml(k.id)} (${cnt})
                    </button>
                `;
            }).join('')}
        `;

        const cardsHtml = filtered.map(ex => {
            const katObj = kats.find(k => k.id === ex.kategori) || { ikon: '🏋️', warna: '#1e3a8a' };
            const mediaPreview = ex.gambar_latihan
                ? `<img src="${escapeHtml(ex.gambar_latihan)}" alt="${escapeHtml(ex.nama_latihan)}" class="vl-img-real">`
                : `<div class="vl-img-placeholder">
                        <div class="vl-ph-icon">${katObj.ikon}</div>
                        <div class="vl-ph-text">Slot Gambar Latihan<br><small>field: <code>gambar_latihan</code> (siap diisi)</small></div>
                   </div>`;

            const videoTag = ex.video_latihan
                ? `<span class="pl-badge pl-badge-phase">&#127909; Video Tersedia</span>`
                : `<span class="pl-badge pl-badge-dur">&#127909; Slot Video Kosong</span>`;

            return `
                <article class="vl-card">
                    ${mediaPreview}
                    <div class="vl-card-body">
                        <div class="vl-card-top">
                            <span class="pl-badge" style="background:${katObj.warna}18; color:${katObj.warna};">${katObj.ikon} ${escapeHtml(ex.kategori)}</span>
                            ${videoTag}
                        </div>
                        <h3>${escapeHtml(ex.nama_latihan)}</h3>
                        <p class="vl-tujuan"><strong>Tujuan:</strong> ${escapeHtml(ex.tujuan_latihan)}</p>
                        <div class="vl-meta">
                            <div><strong>Alat:</strong> ${escapeHtml(ex.alat_latihan)}</div>
                            <div><strong>Dosis:</strong> ${escapeHtml(ex.dosis_latihan)}</div>
                        </div>
                        <button type="button" class="vl-btn-detail" onclick="ProgramLatihanModule.openExerciseDetail('${ex.id_latihan}', 'variasi-latihan')">
                            Buka Halaman Detail (5 Atribut &amp; Panduan) &rarr;
                        </button>
                    </div>
                </article>
            `;
        }).join('');

        container.innerHTML = `
            <div class="pl-wrapper">
                <div class="pl-header">
                    <h2>Variasi Latihan Fisik Soft Tennis (6 Kategori Biomotor)</h2>
                    <p>Katalog 13 variasi latihan fisik mencakup <strong>Kelincahan, Daya Tahan, Kecepatan, Fleksibilitas, Power, dan Kekuatan</strong> lengkap dengan 5 atribut panduan serta slot gambar &amp; video siap isi.</p>
                </div>

                <div class="vl-kat-bar">${katButtons}</div>

                <div class="pl-filter-bar" style="margin-bottom: 1.25rem;">
                    <div class="pl-filter-group">
                        <label for="vlSearchInput">Cari Variasi Latihan Fisik</label>
                        <input id="vlSearchInput" type="search" placeholder="Cari nama latihan, alat, atau tujuan..."
                            value="${escapeHtml(state.varSearch)}"
                            oninput="ProgramLatihanModule.updateVarSearch(this.value)">
                    </div>
                </div>

                <div class="vl-grid">
                    ${cardsHtml || '<div class="pl-empty">Tidak ada variasi latihan fisik yang cocok.</div>'}
                </div>
            </div>
        `;

        if (state.varSearch) {
            const inp = document.getElementById('vlSearchInput');
            if (inp && document.activeElement !== inp) {
                inp.focus();
                inp.setSelectionRange(inp.value.length, inp.value.length);
            }
        }
    }

    // ===================== HALAMAN DETAIL 5 ATRIBUT LATIHAN FISIK (1 KOLOM) =====================
    function detectOriginSection() {
        const activeSec = document.querySelector('.section.active');
        if (activeSec && activeSec.id && activeSec.id !== 'variasi-latihan-detail') {
            return activeSec.id;
        }
        return 'variasi-latihan';
    }

    function updateDetailNavigationControls(ex) {
        const breadcrumbEl = document.getElementById('vlDetailBreadcrumb');
        if (breadcrumbEl && ex) {
            breadcrumbEl.textContent = `Variasi Latihan Fisik > ${ex.kategori} > ${ex.nama_latihan}`;
        }

        const originBtn = document.getElementById('vlDetailOriginBackBtn');
        if (originBtn) {
            if (state.detailOriginSection && state.detailOriginSection !== 'variasi-latihan') {
                const originLabels = {
                    'program-latihan': '← Kembali ke Program Latihan',
                    'jadwal': '← Kembali ke Jadwal'
                };
                originBtn.textContent = originLabels[state.detailOriginSection] || '← Kembali ke Halaman Sebelumnya';
                originBtn.style.display = 'inline-flex';
            } else {
                originBtn.style.display = 'none';
            }
        }
    }

    function renderExerciseDetailPage(ex) {
        const container = document.getElementById(state.detailContainerId);
        if (!container || !ex) return;

        const katObj = getKategori().find(k => k.id === ex.kategori) || { ikon: '🏋️', warna: '#1e3a8a', nama: ex.kategori };

        const imgBlock = ex.gambar_latihan
            ? `<img src="${escapeHtml(ex.gambar_latihan)}" alt="${escapeHtml(ex.nama_latihan)}" class="vl-detail-img-real">`
            : `<div class="vl-modal-ph">
                    <span style="font-size:2.1rem;">${katObj.ikon}</span>
                    <strong>Gambar Peragaan Belum Tersedia</strong>
                    <small>Dokumentasi foto gerakan latihan akan ditampilkan di sini.</small>
               </div>`;

        const sumberVideoText = ex.sumber_video || '';
        const videoOverlayHtml = sumberVideoText
            ? `<div class="video-source-overlay"><span class="video-source-dot"></span><span>Sumber: ${escapeHtml(sumberVideoText)}</span></div>`
            : '';

        const vidBlock = ex.video_latihan
            ? `<div class="vl-video-box">
                    <div class="video-player-frame">
                        <video playsinline controls preload="metadata" class="vl-detail-video" src="${escapeHtml(ex.video_latihan)}"></video>
                        ${videoOverlayHtml}
                    </div>
                    ${sumberVideoText ? `<p class="vl-video-credit"><i>Sumber / Pemilik Video: ${escapeHtml(sumberVideoText)}</i></p>` : ''}
               </div>`
            : `<div class="vl-modal-ph video">
                    <span style="font-size:1.7rem;">&#127909;</span>
                    <strong>Video Peragaan Belum Tersedia</strong>
                    <small>Video demonstrasi gerakan latihan akan ditampilkan di sini.</small>
               </div>`;

        container.innerHTML = `
            <div class="pl-wrapper">
                <article class="vl-detail-page-card">
                    <header class="vl-detail-header">
                        <span class="pl-badge" style="background:${katObj.warna}18; color:${katObj.warna}; font-size:0.84rem; padding:0.32rem 0.8rem;">
                            ${katObj.ikon} ${escapeHtml(katObj.nama || ex.kategori)}
                        </span>
                        <h2 class="vl-detail-title">${escapeHtml(ex.nama_latihan)}</h2>
                    </header>

                    <div class="vl-detail-stack">
                        <div class="vl-detail-media-stack">
                            ${imgBlock}
                            ${vidBlock}
                        </div>

                        <div class="vl-attr-box">
                            <span class="vl-attr-tag">1. Nama Latihan</span>
                            <h4 style="margin:0; font-size:1.08rem; color: var(--text-dark);">${escapeHtml(ex.nama_latihan)}</h4>
                        </div>
                        <div class="vl-attr-box">
                            <span class="vl-attr-tag">2. Tujuan Latihan</span>
                            <p style="margin:0; line-height:1.6;">${escapeHtml(ex.tujuan_latihan)}</p>
                        </div>
                        <div class="vl-attr-box">
                            <span class="vl-attr-tag">3. Alat &amp; Media Latihan</span>
                            <p style="margin:0; line-height:1.6;">${escapeHtml(ex.alat_latihan)}</p>
                        </div>
                        <div class="vl-attr-box">
                            <span class="vl-attr-tag">4. Gerak Latihan &amp; Dosis</span>
                            <p style="margin:0; line-height:1.6;">${escapeHtml(ex.gerak_latihan)}</p>
                            <div class="vl-dosis-pill">&#9201;&#65039; ${escapeHtml(ex.dosis_latihan)}</div>
                        </div>
                        <div class="vl-attr-box">
                            <span class="vl-attr-tag">5. Cara Melakukan Latihan</span>
                            <ol class="vl-steps-ol">
                                ${(ex.cara_melakukan || []).map(st => `<li>${escapeHtml(st)}</li>`).join('')}
                            </ol>
                        </div>
                    </div>

                    <div class="vl-detail-footer-actions">
                        <button type="button" class="btn-back" onclick="ProgramLatihanModule.goBackToVariasi()">
                            &#8592; Kembali ke Variasi Latihan Fisik
                        </button>
                    </div>
                </article>
            </div>
        `;
    }

    function openExerciseDetail(id, originSection = null) {
        const ex = findExerciseById(id);
        if (!ex) return;

        // Pastikan modal lain (misal modal kalender) tertutup saat berpindah ke halaman detail
        if (typeof global.hideModal === 'function') {
            try { global.hideModal(); } catch (e) {}
        }
        closeExerciseModal();

        state.activeExerciseId = ex.id_latihan;
        state.detailOriginSection = originSection || detectOriginSection();

        updateDetailNavigationControls(ex);
        renderExerciseDetailPage(ex);

        if (typeof global.navigateTo === 'function') {
            global.navigateTo('variasi-latihan-detail');
        }
    }

    function renderCurrentExerciseDetail() {
        const fallback = getVariasi()[0];
        const ex = (state.activeExerciseId && findExerciseById(state.activeExerciseId)) || fallback;
        if (!ex) return;
        updateDetailNavigationControls(ex);
        renderExerciseDetailPage(ex);
    }

    function goBackToVariasi() {
        closeExerciseModal();
        if (typeof global.navigateTo === 'function') {
            global.navigateTo('variasi-latihan');
        }
    }

    function goBackToOrigin() {
        const target = state.detailOriginSection || 'variasi-latihan';
        if (typeof global.navigateTo === 'function') {
            global.navigateTo(target);
        }
    }

    function openExerciseModal(id, originSection = null) {
        openExerciseDetail(id, originSection);
    }

    function closeExerciseModal() {
        const modal = document.getElementById('exerciseDetailModal');
        if (modal) modal.classList.remove('active');
    }

    const api = {
        init(containerId = 'program-latihan-root', options = {}) {
            state.programContainerId = containerId;
            if (options.defaultView) state.activeView = options.defaultView;
            renderProgram();
        },
        initVariasi(containerId = 'variasi-latihan-root') {
            state.variasiContainerId = containerId;
            renderVariasi();
        },
        setView(view) {
            state.activeView = view;
            renderProgram();
        },
        jumpToMonth(view, monthKey) {
            state.activeView = view;
            state.filterMonth = monthKey;
            state.filterWeek = 'all';
            renderProgram();
        },
        jumpToWeek(mingguKe) {
            state.activeView = 'harian';
            state.filterMonth = 'all';
            state.filterWeek = String(mingguKe);
            renderProgram();
        },
        updateFilter(key, value) {
            state[key] = value;
            if (key === 'filterMonth') state.filterWeek = 'all';
            renderProgram();
        },
        updateSearch(value) {
            state.searchQuery = value;
            renderProgram();
        },
        resetFilters() {
            state.filterMonth = 'all';
            state.filterWeek = 'all';
            state.filterFase = 'all';
            state.filterDayType = 'all';
            state.searchQuery = '';
            renderProgram();
        },
        setVarKategori(k) {
            state.varKategori = k;
            renderVariasi();
        },
        updateVarSearch(v) {
            state.varSearch = v;
            renderVariasi();
        },
        renderExerciseChipsHtml,
        openExerciseDetail,
        renderCurrentExerciseDetail,
        goBackToVariasi,
        goBackToOrigin,
        openExerciseModal,
        closeExerciseModal
    };

    global.ProgramLatihanModule = api;

    document.addEventListener('DOMContentLoaded', () => {
        if (document.getElementById(state.programContainerId)) {
            api.init(state.programContainerId);
        }
        if (document.getElementById(state.variasiContainerId)) {
            api.initVariasi(state.variasiContainerId);
        }
    });
})(window);
