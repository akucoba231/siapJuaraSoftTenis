// Logika untuk halaman Catatan Latihan

function renderLatihanSection() {
    const userStr = sessionStorage.getItem('loggedInUser');
    if (!userStr) return;
    const user = JSON.parse(userStr);

    const atletView = document.getElementById('atletLatihanView');
    const pelatihView = document.getElementById('pelatihLatihanView');

    if (user.role === 'pelatih') {
        atletView.style.display = 'none';
        pelatihView.style.display = 'block';
        renderDaftarPersetujuan(user.nama_pelatih);
    } else {
        atletView.style.display = 'block';
        pelatihView.style.display = 'none';
        renderGridMateriAtlet();
    }
}

// ---------------- ALUR ATLET ----------------

function renderGridMateriAtlet() {
    const grid = document.getElementById('gridMateriLatihan');
    grid.innerHTML = '';
    
    listMateriLatihan.forEach(materi => {
        const item = document.createElement('div');
        item.className = 'materi-item';
        
        item.innerHTML = `<strong>${materi}</strong> <span style="font-size: 1.2rem; font-weight: bold;">&#8250;</span>`;
        
        item.onclick = () => openFormLatihan(materi);
        grid.appendChild(item);
    });
}

function openFormLatihan(materi) {
    document.getElementById('atletLatihanTitle').innerText = `Form Latihan: ${materi}`;
    document.getElementById('atletMateriName').value = materi;
    document.getElementById('atletTanggal').value = new Date().toISOString().split('T')[0];
    navigateTo('form-latihan');
}

async function submitLatihanAtlet(e) {
    e.preventDefault();
    const user = JSON.parse(sessionStorage.getItem('loggedInUser'));
    
    const newRecord = {
        id_latihan: "lat-" + Date.now(),
        id_atlet: user.id_atlet,
        tempat_latihan: document.getElementById('atletTempat').value,
        tanggal_latihan: document.getElementById('atletTanggal').value,
        materi_latihan: document.getElementById('atletMateriName').value,
        waktu: document.getElementById('atletWaktu').value,
        target: document.getElementById('atletTarget').value,
        jumlah: document.getElementById('atletJumlah').value,
        benar: document.getElementById('atletBenar').value,
        salah: document.getElementById('atletSalah').value,
        koreksi: document.getElementById('atletKoreksi').value,
        nilai: document.getElementById('atletNilai').value,
        evaluasi: document.getElementById('atletEvaluasi').value,
        catatan: document.getElementById('atletCatatan').value,
        status: "diajukan"
    };

    console.log("Data form catatan latihan:", newRecord);

    try {
        const res = await fetch(`${API_BASE}/latihan`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newRecord)
        });
        if (res.ok) {
            await fetchAllData(); // Ambil ulang data dari server
            document.getElementById('atletLatihanForm').reset();
            showNotification("Catatan latihan berhasil diajukan!", "success");
            navigateTo('grafik-riwayat'); // Kembali ke grafik & riwayat
        } else {
            showNotification("Gagal menyimpan latihan.", "error");
        }
    } catch(err) {
        showNotification("Terjadi kesalahan koneksi.", "error");
    }
}

function renderRiwayatAtlet(id_atlet) {
    const container = document.getElementById('riwayatLatihanAtlet');
    if (!container) return; // safeguard if element is not in DOM
    const myData = dataLatihan.filter(d => d.id_atlet === id_atlet);
    
    if(myData.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:var(--text-light)">Belum ada riwayat latihan.</p>';
        return;
    }
    
    let html = '';
    myData.forEach(d => {
        let statusBadge = d.status === 'diajukan' ? 
            `<span class="badge" style="background:var(--secondary); color:black;">Diajukan</span>` : 
            `<span class="badge" style="background:var(--primary); color:white;">Dinilai (Skor: ${d.nilai})</span>`;
            
        html += `
        <div class="card" style="margin-bottom: 1rem; border-left: 4px solid ${d.status === 'diajukan' ? 'var(--secondary)' : 'var(--primary)'}">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.5rem;">
                <strong>${d.materi_latihan}</strong>
                ${statusBadge}
            </div>
            <div style="font-size: 0.9rem; color: var(--text-light); margin-bottom: 0.5rem;">
                📅 ${d.tanggal_latihan} | 📍 ${d.tempat_latihan}
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; font-size: 0.85rem; background: var(--bg-hover); padding: 0.5rem; border-radius: 4px;">
                <div>Waktu: ${d.waktu || '-'}</div>
                <div>Target/Jml: ${d.target || '-'}/${d.jumlah || '-'}</div>
                <div>Benar/Salah: ${d.benar || '-'}/${d.salah || '-'}</div>
            </div>
            ${d.nilai ? `
            <div style="margin-top: 1rem; font-size: 0.9rem; border-top: 1px dashed var(--border); padding-top: 0.5rem;">
                <p><strong>Koreksi:</strong> ${d.koreksi}</p>
                <p><strong>Evaluasi:</strong> ${d.evaluasi}</p>
                <p><strong>Catatan:</strong> ${d.catatan}</p>
            </div>
            ` : ''}
        </div>
        `;
    });
    container.innerHTML = html;
}

// ---------------- ALUR PELATIH ----------------

function updateBadgeNotifEvaluasi() {
    const badge = document.getElementById('badgeNotifEvaluasi');
    if (!badge) return;
    
    // Hitung jumlah pengajuan yang belum dinilai (status = 'diajukan')
    const pendingData = dataLatihan.filter(d => d.status === 'diajukan');
    const count = pendingData.length;
    
    if (count > 0) {
        badge.innerText = count > 9 ? '9+' : count;
        badge.style.display = 'inline-block';
    } else {
        badge.style.display = 'none';
        badge.innerText = '';
    }
}


function renderDaftarPersetujuan(nama_pelatih) {
    const container = document.getElementById('listPersetujuanLatihan');
    const pendingData = dataLatihan.filter(d => d.status === 'diajukan');
    
    if(pendingData.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:var(--text-light)">Tidak ada pengajuan latihan yang menunggu persetujuan.</p>';
        return;
    }
    
    let html = '';
    pendingData.forEach(d => {
        // Cari nama atlet
        const atlet = dataAtlet.find(a => a.id_atlet === d.id_atlet);
        const namaAtlet = atlet ? atlet.nama_atlet : 'Atlet Unknown';
        
        html += `
        <div class="card" style="margin-bottom: 1rem; display:flex; justify-content:space-between; align-items:center; border-left: 4px solid var(--secondary);">
            <div>
                <strong>${namaAtlet}</strong> - ${d.materi_latihan}<br>
                <small style="color: var(--text-light)">📅 ${d.tanggal_latihan} | 📍 ${d.tempat_latihan}</small>
            </div>
            <button class="btn" style="padding: 0.5rem 1rem; font-size: 0.9rem;" onclick="openPelatihLatihanModal('${d.id_latihan}')">Nilai & Setujui</button>
        </div>
        `;
    });
    container.innerHTML = html;
}

function openPelatihLatihanModal(id_latihan) {
    const record = dataLatihan.find(d => d.id_latihan === id_latihan);
    if(!record) return;
    
    const atlet = dataAtlet.find(a => a.id_atlet === record.id_atlet);
    
    document.getElementById('pelatihLatihanId').value = id_latihan;
    document.getElementById('evalNamaAtlet').innerText = atlet ? atlet.nama_atlet : 'Unknown';
    document.getElementById('evalMateri').innerText = record.materi_latihan;
    document.getElementById('evalTanggal').innerText = record.tanggal_latihan;
    document.getElementById('evalWaktu').innerText = record.waktu || '-';
    document.getElementById('evalTargetJml').innerText = `${record.target || '-'}/${record.jumlah || '-'}`;
    document.getElementById('evalBenarSalah').innerText = `${record.benar || '-'}/${record.salah || '-'}`;
    
    document.getElementById('pelatihLatihanModal').classList.add('active');
}

function hidePelatihLatihanModal() {
    document.getElementById('pelatihLatihanModal').classList.remove('active');
}
function closePelatihLatihanModal(e) {
    if(e.target.id === 'pelatihLatihanModal') hidePelatihLatihanModal();
}

async function submitEvaluasiPelatih(e) {
    e.preventDefault();
    const user = JSON.parse(sessionStorage.getItem('loggedInUser'));
    const id_latihan = document.getElementById('pelatihLatihanId').value;
    
    const payload = {
        nilai: document.getElementById('evalNilai').value,
        koreksi: document.getElementById('evalKoreksi').value,
        evaluasi: document.getElementById('evalEvaluasi').value,
        catatan: document.getElementById('evalCatatan').value,
        status: `disetujui oleh ${user.nama_pelatih}`
    };

    try {
        const res = await fetch(`${API_BASE}/latihan/${id_latihan}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (res.ok) {
            await fetchAllData();
            hidePelatihLatihanModal();
            document.getElementById('pelatihLatihanForm').reset();
            showNotification("Penilaian berhasil disimpan!", "success");
            renderDaftarPersetujuan(user.nama_pelatih);
            if (typeof updateBadgeNotifEvaluasi === 'function') {
                updateBadgeNotifEvaluasi();
            }
        } else {
            showNotification("Gagal menyimpan penilaian.", "error");
        }
    } catch(err) {
        showNotification("Terjadi kesalahan koneksi.", "error");
    }
}

// ---------------- ALUR GRAFIK & RIWAYAT ----------------
function renderGrafikRiwayat() {
    const userStr = sessionStorage.getItem('loggedInUser');
    if (!userStr) return;
    const user = JSON.parse(userStr);

    let myData = [];
    if (user.role === 'atlet') {
        myData = dataLatihan.filter(d => d.id_atlet === user.id_atlet);
    } else {
        myData = dataLatihan;
    }

    // --- Render DataTables ---
    if ($.fn.DataTable.isDataTable('#riwayatTable')) {
        $('#riwayatTable').DataTable().destroy();
    }
    
    const tbody = document.querySelector('#riwayatTable tbody');
    if (tbody) {
        tbody.innerHTML = '';
        
        myData.forEach((d, index) => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${index + 1}</td>
                <td>${d.tanggal_latihan}</td>
                <td>${d.materi_latihan}</td>
                <td>${d.waktu || '-'}</td>
                <td>${d.benar !== "" ? d.benar : '-'}</td>
                <td>${d.salah !== "" ? d.salah : '-'}</td>
                <td>${d.target !== "" ? d.target : '-'}</td>
                <td>${d.jumlah !== "" ? d.jumlah : '-'}</td>
                <td>${d.koreksi || '-'}</td>
                <td>${d.nilai || '-'}</td>
                <td>${d.evaluasi ? `<div style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis; white-space: pre-wrap; cursor: pointer; min-width: 150px; max-width: 250px;" onclick="showFullCatatan('${encodeURIComponent(d.evaluasi).replace(/'/g, "%27")}')" title="Klik untuk lihat selengkapnya">${d.evaluasi}</div>` : '-'}</td>
                <td>${d.catatan ? `<div style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis; white-space: pre-wrap; cursor: pointer; min-width: 150px; max-width: 250px;" onclick="showFullCatatan('${encodeURIComponent(d.catatan).replace(/'/g, "%27")}')" title="Klik untuk lihat selengkapnya">${d.catatan}</div>` : '-'}</td>
                <td>${d.status === 'diajukan' ? '<span style="background:var(--accent); color:black; padding:2px 5px; border-radius:4px; font-size:12px; font-weight:600;">Diajukan</span>' : '<span style="background:var(--primary); color:white; padding:2px 5px; border-radius:4px; font-size:12px; font-weight:600;">Disetujui Pelatih</span>'}</td>
                <td style="display: flex; flex-direction: column; gap: 4px; align-items: center; justify-content: center; height: 100%;">
                    <button class="btn" style="width: 100%; padding: 4px 8px; font-size: 12px; background: var(--secondary);" onclick="editLatihan('${d.id_latihan}')">Ubah</button>
                    <button class="btn" style="width: 100%; padding: 4px 8px; font-size: 12px; background: #ef4444;" onclick="hapusLatihan('${d.id_latihan}')">Hapus</button>
                </td>
            `;
            tbody.appendChild(tr);
        });

        $('#riwayatTable').DataTable({
            "pageLength": 10,
            "language": {
                "search": "Cari:",
                "lengthMenu": "Tampilkan _MENU_ entri",
                "info": "Menampilkan _START_ sampai _END_ dari _TOTAL_ entri",
                "emptyTable": "Tidak ada riwayat latihan tersedia",
                "paginate": {
                    "first": "Pertama",
                    "last": "Terakhir",
                    "next": "Selanjutnya",
                    "previous": "Sebelumnya"
                }
            }
        });

        // Setup eksternal filter materi latihan
        var table = $('#riwayatTable').DataTable();
        var select = $('#filterMateriLatihan');
        
        // Kosongkan dan isi ulang opsi select berdasarkan data di tabel
        select.empty();
        select.append('<option value="">Semua Materi</option>');
        table.column(2).data().unique().sort().each(function (d, j) {
            select.append('<option value="' + d + '">' + d + '</option>');
        });

        // Listener untuk filter dropdown eksternal
        select.off('change').on('change', function () {
            var val = $.fn.dataTable.util.escapeRegex($(this).val());
            table.column(2)
                 .search(val ? '^' + val + '$' : '', true, false)
                 .draw();
        });
    }

    // --- Render Chart.js ---
    // Urutkan data berdasarkan tanggal untuk grafik, dan hanya ambil yang sudah dinilai
    const chartData = [...myData]
        .filter(d => d.nilai && !isNaN(d.nilai))
        .sort((a, b) => new Date(a.tanggal_latihan) - new Date(b.tanggal_latihan));
    
    // Label sumbu X: "Tanggal (Materi)"
    // 1. Populate Dropdown Filter for Line Chart
    const uniqueMateri = [...new Set(chartData.map(d => d.materi_latihan))];
    const selectMateri = $('#filterChartMateri');
    const currentSelected = selectMateri.val();
    selectMateri.empty();
    
    if(uniqueMateri.length > 0) {
        uniqueMateri.forEach(m => {
            selectMateri.append(`<option value="${m}">${m}</option>`);
        });
        if (currentSelected && uniqueMateri.includes(currentSelected)) {
            selectMateri.val(currentSelected);
        }
    } else {
        selectMateri.append('<option value="">Belum ada data nilai</option>');
    }

    const selectedMateri = selectMateri.val();

    // 2. Render Line Chart (Filtered by Dropdown) — dimampatkan agar pas di kontainer
    const lineDataFiltered = chartData.filter(d => d.materi_latihan === selectedMateri);
    const compactedLine = typeof compactDailyOrWeeklySeries === 'function'
        ? compactDailyOrWeeklySeries(lineDataFiltered.map(d => ({
            tanggal: d.tanggal_latihan,
            nilai: parseInt(d.nilai)
        })), ['nilai'], 38)
        : lineDataFiltered.map(d => ({ label: d.tanggal_latihan, values: { nilai: parseInt(d.nilai) }, count: 1 }));

    const lineLabels = compactedLine.map(p => p.label);
    const lineNilai = compactedLine.map(p => p.values.nilai);

    if (window.myPerkembanganChart) {
        window.myPerkembanganChart.destroy();
    }

    if (typeof setChartHorizontalScrollWidth === 'function') {
        setChartHorizontalScrollWidth('perkembanganChartInner', 520);
    }

    const ctxLine = document.getElementById('perkembanganChart');
    if (ctxLine && selectedMateri) {
        window.myPerkembanganChart = new Chart(ctxLine, {
            type: 'line',
            data: {
                labels: lineLabels,
                datasets: [{
                    label: `Perkembangan: ${selectedMateri}`,
                    data: lineNilai,
                    borderColor: '#065f46',
                    backgroundColor: 'rgba(6, 95, 70, 0.1)',
                    borderWidth: 2,
                    pointBackgroundColor: '#f59e0b',
                    pointRadius: lineLabels.length > 28 ? 2.5 : 4.5,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        ticks: { autoSkip: true, maxTicksLimit: 12, maxRotation: 35, minRotation: 0 }
                    },
                    y: {
                        beginAtZero: true,
                        max: 5,
                        ticks: { stepSize: 1 }
                    }
                },
                plugins: {
                    legend: { position: 'top', align: 'start' }
                }
            }
        });
    }

    // 3. Render Radar Chart (Dilewati jika card disembunyikan)
    if (window.myRadarChart) {
        window.myRadarChart.destroy();
    }

    const radarCard = document.getElementById('radarChartCard');
    const ctxRadar = document.getElementById('profilAtletChart');
    const isRadarHidden = radarCard && radarCard.style.display === 'none';

    const latestScores = {};
    chartData.forEach(d => {
        latestScores[d.materi_latihan] = parseInt(d.nilai);
    });

    const radarLabels = Object.keys(latestScores);
    const radarData = Object.values(latestScores);

    if (!isRadarHidden && ctxRadar && radarLabels.length > 0) {
        window.myRadarChart = new Chart(ctxRadar, {
            type: 'radar',
            data: {
                labels: radarLabels,
                datasets: [{
                    label: 'Profil Kekuatan Terkini',
                    data: radarData,
                    backgroundColor: 'rgba(59, 130, 246, 0.2)',
                    borderColor: 'rgba(59, 130, 246, 1)',
                    pointBackgroundColor: 'rgba(59, 130, 246, 1)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgba(59, 130, 246, 1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { display: true },
                        suggestedMin: 0,
                        suggestedMax: 5,
                        ticks: { stepSize: 1 }
                    }
                }
            }
        });
    }
}

// ---------------- GRAFIK PROFIL PELATIH ----------------
function renderProfilGrafik(id_atlet) {
    if (!id_atlet) return;
    
    // Ambil data spesifik atlet ini dari dataRiwayatLatihan (hanya yang memiliki nilai teknik valid)
    const sourceData = (typeof dataRiwayatLatihan !== 'undefined' && dataRiwayatLatihan.length > 0) 
        ? dataRiwayatLatihan 
        : (typeof dataLatihan !== 'undefined' ? dataLatihan : []);

    const chartData = sourceData
        .filter(d => d.id_atlet === id_atlet && (d.teknik !== null && !isNaN(d.teknik) || d.nilai !== null && !isNaN(d.nilai)))
        .sort((a, b) => new Date(a.tanggal || a.tanggal_latihan) - new Date(b.tanggal || b.tanggal_latihan));
    
    // Helper function untuk resolusi nama materi
    const getMateriName = (d) => {
        if (d.nama_materi) return d.nama_materi;
        if (d.materi_latihan) return d.materi_latihan;
        if (typeof dataMateriPenilaian !== 'undefined' && dataMateriPenilaian.length > 0) {
            const found = dataMateriPenilaian.find(m => m.id_materi === d.id_materi);
            if (found) return found.nama_materi;
        }
        if (typeof listMateriLatihan !== 'undefined' && d.id_materi && listMateriLatihan[d.id_materi - 1]) {
            return listMateriLatihan[d.id_materi - 1];
        }
        return `Materi ${d.id_materi || '-'}`;
    };

    // Helper function untuk mengambil nilai teknik (prioritas: d.teknik, fallback: d.nilai)
    const getTeknikScore = (d) => {
        if (d.teknik !== null && !isNaN(d.teknik) && d.teknik !== undefined) return parseInt(d.teknik);
        if (d.nilai !== null && !isNaN(d.nilai) && d.nilai !== undefined) return parseInt(d.nilai);
        return 0;
    };

    // 1 & 2. Render Line Chart Perkembangan Latihan (jika elemen tersedia di DOM)
    if (typeof renderRiwayatLatihanGrafik === 'function') {
        renderRiwayatLatihanGrafik(id_atlet);
    }

    // 3. Radar Chart disembunyikan pada UI baru, hancurkan instance lama jika ada
    if (window.myRadarChartPelatih) {
        window.myRadarChartPelatih.destroy();
        window.myRadarChartPelatih = null;
    }

    const radarCardPelatih = document.getElementById('radarChartCardPelatih');
    const ctxRadar = document.getElementById('profilAtletChartPelatih');
    if (radarCardPelatih && radarCardPelatih.style.display !== 'none' && ctxRadar) {
        const latestScores = {};
        chartData.forEach(d => {
            latestScores[getMateriName(d)] = getTeknikScore(d);
        });
        const radarLabels = Object.keys(latestScores);
        const radarData = Object.values(latestScores);
        if (radarLabels.length > 0) {
            window.myRadarChartPelatih = new Chart(ctxRadar, {
                type: 'radar',
                data: {
                    labels: radarLabels,
                    datasets: [{
                        label: 'Profil Penguasaan Teknik Terkini',
                        data: radarData,
                        backgroundColor: 'rgba(59, 130, 246, 0.2)',
                        borderColor: 'rgba(59, 130, 246, 1)',
                        pointBackgroundColor: 'rgba(59, 130, 246, 1)',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: 'rgba(59, 130, 246, 1)'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        r: {
                            angleLines: { display: true },
                            suggestedMin: 0,
                            suggestedMax: 5,
                            ticks: { stepSize: 1 }
                        }
                    }
                }
            });
        }
    }

    // 4. Render Line Chart Parameter Kesiapan (Fisik & Intensitas RPE) — hanya jika panel grafik aktif tampil
    if (window.myKesiapanChartPelatih) {
        window.myKesiapanChartPelatih.destroy();
        window.myKesiapanChartPelatih = null;
    }

    const latihanGrafikView = document.getElementById('latihanGrafikView');
    const isLatihanGrafikHidden = latihanGrafikView && latihanGrafikView.style.display === 'none';
    const ctxKesiapan = document.getElementById('chartKesiapanAtletPelatih');
    if (!isLatihanGrafikHidden && ctxKesiapan && chartData.length > 0) {
        const rawEntries = chartData
            .map(d => {
                const tgl = (d.tanggal || d.tanggal_latihan || '').toString().trim();
                if (!tgl) return null;
                const fVal = (d.fisik !== null && !isNaN(d.fisik) && d.fisik !== undefined) ? parseFloat(d.fisik) : 3;
                const iVal = (d.intensitas !== null && !isNaN(d.intensitas) && d.intensitas !== undefined) ? parseFloat(d.intensitas) / 2 : 2.5;
                return {
                    tanggal: tgl,
                    fisik: fVal,
                    intensitas: iVal,
                    materi: getMateriName(d)
                };
            })
            .filter(Boolean);

        const compactedPoints = compactDailyOrWeeklySeries(rawEntries, ['fisik', 'intensitas'], 38);
        const kesiapanLabels = compactedPoints.map(p => p.label);
        const dataFisik = compactedPoints.map(p => p.values.fisik);
        const dataIntensitas = compactedPoints.map(p => p.values.intensitas);
        const ptRadius = compactedPoints.length > 28 ? 2.5 : 4;

        setChartHorizontalScrollWidth('kesiapanChartInnerPelatih', 540);

        window.myKesiapanChartPelatih = new Chart(ctxKesiapan, {
            type: 'line',
            data: {
                labels: kesiapanLabels,
                datasets: [
                    {
                        label: 'Fisik (Skala 1-5)',
                        data: dataFisik,
                        borderColor: '#10b981',
                        backgroundColor: 'rgba(16, 185, 129, 0.12)',
                        borderWidth: 2.5,
                        pointBackgroundColor: '#10b981',
                        pointBorderColor: '#fff',
                        pointRadius: ptRadius,
                        pointHoverRadius: 6,
                        fill: false,
                        tension: 0.25
                    },
                    {
                        label: 'Intensitas (RPE / 2)',
                        data: dataIntensitas,
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        borderWidth: 2.5,
                        borderDash: [5, 4],
                        pointBackgroundColor: '#ef4444',
                        pointBorderColor: '#fff',
                        pointRadius: ptRadius,
                        pointHoverRadius: 6,
                        fill: false,
                        tension: 0.25
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: 'index', intersect: false },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 6,
                        ticks: { stepSize: 1 },
                        title: {
                            display: true,
                            text: 'Rata-rata Skala (Maks 5)'
                        }
                    },
                    x: {
                        ticks: {
                            autoSkip: true,
                            maxTicksLimit: 12,
                            maxRotation: 35,
                            minRotation: 0
                        },
                        title: {
                            display: true,
                            text: compactedPoints[0] && compactedPoints[0].isGrouped ? 'Periode Mingguan Sesi Latihan' : 'Tanggal Sesi Latihan'
                        }
                    }
                },
                plugins: {
                    legend: { position: 'top', align: 'center' },
                    tooltip: {
                        callbacks: {
                            title: function(context) {
                                const idx = context[0].dataIndex;
                                const pt = compactedPoints[idx];
                                const rangeText = pt.startDate !== pt.endDate ? `${pt.startDate} s.d. ${pt.endDate}` : pt.startDate;
                                const previewMateri = pt.materiList.slice(0, 3).join(', ');
                                const extra = pt.materiList.length > 3 ? ` (+${pt.materiList.length - 3} materi)` : '';
                                return `${rangeText} (${pt.count} evaluasi${previewMateri ? ': ' + previewMateri + extra : ''})`;
                            },
                            label: function(context) {
                                if (context.dataset.label.includes('Intensitas')) {
                                    const rawRpe = parseFloat((context.parsed.y * 2).toFixed(1));
                                    return ` Intensitas: RPE ${rawRpe}/10 (Normalisasi: ${context.parsed.y}/5)`;
                                }
                                return ` ${context.dataset.label}: ${context.parsed.y} / 5`;
                            }
                        }
                    }
                }
            }
        });
    }

    // 5. Render Grafik & Ringkasan Tes Fisik 3 Fase (Bleep Test / tabel_tes_fisik)
    if (typeof renderTesFisikGrafik === 'function') {
        renderTesFisikGrafik(id_atlet);
    }
}

/**
 * Mengelompokkan data per tanggal lalu memampatkan ke rentang mingguan/2-mingguan
 * apabila jumlah titik melebihi batas agar grafik pas di layar tanpa scroll panjang.
 */
function compactDailyOrWeeklySeries(entries, numericKeys, maxPoints = 38) {
    const dailyMap = new Map();
    entries.forEach(item => {
        const tgl = (item.tanggal || '').toString().trim();
        if (!tgl) return;
        if (!dailyMap.has(tgl)) {
            const sums = {};
            numericKeys.forEach(k => { sums[k] = 0; });
            dailyMap.set(tgl, { tanggal: tgl, sums, count: 0, materiList: [] });
        }
        const bucket = dailyMap.get(tgl);
        numericKeys.forEach(k => {
            const v = parseFloat(item[k]);
            if (!isNaN(v)) bucket.sums[k] += v;
        });
        bucket.count += 1;
        if (item.materi && !bucket.materiList.includes(item.materi)) {
            bucket.materiList.push(item.materi);
        }
    });

    const daily = Array.from(dailyMap.values()).sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
    if (daily.length <= maxPoints) {
        return daily.map(b => {
            const values = {};
            numericKeys.forEach(k => { values[k] = parseFloat((b.sums[k] / b.count).toFixed(2)); });
            return {
                label: b.tanggal,
                startDate: b.tanggal,
                endDate: b.tanggal,
                count: b.count,
                materiList: b.materiList,
                isGrouped: false,
                values
            };
        });
    }

    // Kelompokkan per 7 hari (atau 14 hari jika masih melebihi maxPoints)
    const groupDays = Math.ceil(daily.length / maxPoints) > 1 && daily.length > 75 ? 14 : 7;
    const minTime = new Date(daily[0].tanggal).getTime();
    const msPerBucket = groupDays * 86400000;
    const periodMap = new Map();

    daily.forEach(d => {
        const t = new Date(d.tanggal).getTime();
        const idx = Math.floor((t - minTime) / msPerBucket);
        if (!periodMap.has(idx)) {
            const sums = {};
            numericKeys.forEach(k => { sums[k] = 0; });
            periodMap.set(idx, {
                startDate: d.tanggal,
                endDate: d.tanggal,
                sums,
                count: 0,
                materiList: []
            });
        }
        const p = periodMap.get(idx);
        p.endDate = d.tanggal;
        numericKeys.forEach(k => { p.sums[k] += d.sums[k]; });
        p.count += d.count;
        d.materiList.forEach(m => {
            if (!p.materiList.includes(m)) p.materiList.push(m);
        });
    });

    const shortMonth = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return Array.from(periodMap.values()).map(p => {
        const dt = new Date(p.startDate);
        const label = isNaN(dt.getTime()) ? p.startDate : `${dt.getDate()} ${shortMonth[dt.getMonth()]} '${String(dt.getFullYear()).slice(-2)}`;
        const values = {};
        numericKeys.forEach(k => { values[k] = parseFloat((p.sums[k] / p.count).toFixed(2)); });
        return {
            label,
            startDate: p.startDate,
            endDate: p.endDate,
            count: p.count,
            materiList: p.materiList,
            isGrouped: true,
            values
        };
    });
}

/**
 * Menjaga lebar minimum responsif kontainer chart tanpa memanjangkan scroll berlebihan.
 */
function setChartHorizontalScrollWidth(innerElId, minBaseWidth = 540) {
    const innerEl = document.getElementById(innerElId);
    if (!innerEl) return;
    innerEl.style.minWidth = `${minBaseWidth}px`;
    innerEl.style.width = '100%';
}

/**
 * Mengambil & mengurutkan data tes fisik milik seorang atlet (Initial -> Mid -> Final -> Tanggal).
 */
async function getSortedTesFisikByAtlet(id_atlet) {
    if (!id_atlet) return [];
    const phaseOrder = { 'Initial Test': 1, 'Mid Test': 2, 'Final Test': 3 };
    let records = (typeof dataTesFisik !== 'undefined' && Array.isArray(dataTesFisik))
        ? dataTesFisik.filter(r => r.id_atlet === id_atlet)
        : [];

    if (records.length === 0 && window.tesFisikApi && typeof window.tesFisikApi.getWhere === 'function') {
        try {
            const fetched = await window.tesFisikApi.getWhere('id_atlet', id_atlet);
            if (Array.isArray(fetched) && fetched.length > 0) {
                records = fetched;
                if (typeof dataTesFisik !== 'undefined' && Array.isArray(dataTesFisik)) {
                    fetched.forEach(item => {
                        if (!dataTesFisik.some(existing => existing.id_tes === item.id_tes)) {
                            dataTesFisik.push(item);
                        }
                    });
                }
            }
        } catch (err) {
            console.warn('Gagal memuat data tes fisik dari API:', err);
        }
    }

    return [...records].sort((a, b) => {
        const oa = phaseOrder[a.periode_tes] || 99;
        const ob = phaseOrder[b.periode_tes] || 99;
        if (oa !== ob) return oa - ob;
        return new Date(a.tanggal_tes) - new Date(b.tanggal_tes);
    });
}

/**
 * Mengambil dan merender grafik hasil Tes Fisik 3 Fase (Initial, Mid, Final Test)
 * pada halaman Profil Atlet (fokus grafik & ringkasan progres).
 */
async function renderTesFisikGrafik(id_atlet) {
    if (!id_atlet) return;

    const tesGrafikView = document.getElementById('tesFisikGrafikView');
    if (tesGrafikView && tesGrafikView.style.display === 'none') {
        if (window.myTesFisikChartPelatih) {
            window.myTesFisikChartPelatih.destroy();
            window.myTesFisikChartPelatih = null;
        }
        return;
    }

    const summaryEl = document.getElementById('tesFisikSummaryPelatih');
    const ctxTes = document.getElementById('chartTesFisikPelatih');
    if (!ctxTes) return;

    const records = await getSortedTesFisikByAtlet(id_atlet);
    const activeAtletId = (typeof siswaIni !== 'undefined' && siswaIni) ? siswaIni : (typeof currentViewedAtletId !== 'undefined' ? currentViewedAtletId : null);
    if (activeAtletId && activeAtletId !== id_atlet) {
        return;
    }

    if (window.myTesFisikChartPelatih) {
        window.myTesFisikChartPelatih.destroy();
        window.myTesFisikChartPelatih = null;
    }

    if (records.length === 0) {
        if (summaryEl) {
            summaryEl.innerHTML = `
                <div style="grid-column: 1 / -1; background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 8px; padding: 1rem; text-align: center; color: #64748b; font-size: 0.9rem;">
                    Belum ada data Tes Fisik 3 Fase untuk atlet ini (pastikan tabel <code>tabel_tes_fisik</code> sudah diimpor dan endpoint backend aktif).
                </div>`;
        }
        return;
    }

    const first = records[0];
    const last = records[records.length - 1];
    const calcDeltaPct = (v1, v2, lowerIsBetter = false) => {
        const n1 = parseFloat(v1);
        const n2 = parseFloat(v2);
        if (!n1 || isNaN(n1) || isNaN(n2)) return '-';
        const pct = ((n2 - n1) / n1) * 100;
        const improved = lowerIsBetter ? pct < 0 : pct > 0;
        const sign = pct > 0 ? '+' : '';
        const color = improved ? '#059669' : '#dc2626';
        return `<span style="color: ${color}; font-weight: 700;">${sign}${pct.toFixed(1)}%</span>`;
    };

    if (summaryEl) {
        summaryEl.innerHTML = `
            <div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 8px; padding: 0.85rem 1rem;">
                <div style="font-size: 0.78rem; color: #047857; font-weight: 700;">VO2Max (20m Bleep Test)</div>
                <div style="font-size: 1.15rem; font-weight: 700; color: #064e3b; margin-top: 0.2rem;">${first.vo2max ?? '-'} &rarr; ${last.vo2max ?? '-'} <span style="font-size: 0.8rem; font-weight: 500;">ml/kg/min</span></div>
                <div style="font-size: 0.8rem; margin-top: 0.2rem;">Peningkatan: ${calcDeltaPct(first.vo2max, last.vo2max, false)}</div>
            </div>
            <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 8px; padding: 0.85rem 1rem;">
                <div style="font-size: 0.78rem; color: #1d4ed8; font-weight: 700;">Capaian Level Bleep Test</div>
                <div style="font-size: 1.15rem; font-weight: 700; color: #1e3a8a; margin-top: 0.2rem;">${first.bleep_level || '-'} &rarr; ${last.bleep_level || '-'}</div>
                <div style="font-size: 0.8rem; color: #475569; margin-top: 0.2rem;">Daya Tahan Kardiorespirasi</div>
            </div>
            <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 8px; padding: 0.85rem 1rem;">
                <div style="font-size: 0.78rem; color: #475569; font-weight: 700;">Periode Pengujian</div>
                <div style="font-size: 1.15rem; font-weight: 700; color: #0f172a; margin-top: 0.2rem;">${records.length} Sesi Tes</div>
                <div style="font-size: 0.8rem; color: #64748b; margin-top: 0.2rem;">${first.periode_tes || '-'} &rarr; ${last.periode_tes || '-'}</div>
            </div>`;
    }

    const labels = records.map(r => `${r.periode_tes || 'Tes'} (${r.tanggal_tes || '-'})`);
    const values = records.map(r => (r.vo2max !== null && r.vo2max !== undefined) ? parseFloat(r.vo2max) : null);

    setChartHorizontalScrollWidth('tesFisikChartInnerPelatih', 480);

    window.myTesFisikChartPelatih = new Chart(ctxTes, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'VO2Max — 20m Bleep Test (ml/kg/min)',
                data: values,
                borderColor: '#059669',
                backgroundColor: 'rgba(5, 150, 105, 0.15)',
                borderWidth: 3,
                pointBackgroundColor: ['#0284c7', '#f59e0b', '#059669'],
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 7,
                pointHoverRadius: 9,
                fill: true,
                tension: 0.25
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: false,
                    grace: '15%',
                    title: {
                        display: true,
                        text: 'VO2Max (ml/kg/min)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Periode 20m Bleep Test (3 Fase)'
                    }
                }
            },
            plugins: {
                legend: { position: 'top', align: 'center' },
                tooltip: {
                    callbacks: {
                        afterBody: function(context) {
                            const idx = context[0].dataIndex;
                            const rec = records[idx];
                            if (!rec) return [];
                            const lines = [
                                `Level Bleep Test: ${rec.bleep_level || '-'}`,
                                `VO2Max: ${rec.vo2max ?? '-'} ml/kg/min`
                            ];
                            if (rec.catatan) lines.push(`Catatan: ${rec.catatan}`);
                            return lines;
                        }
                    }
                }
            }
        }
    });
}

/**
 * Merender tabel Hasil Tes Fisik (tabel_tes_fisik) di halaman Riwayat Latihan Atlet
 * lengkap dengan aksi Edit (PUT) & Hapus (DELETE).
 */
async function renderTesFisikTable(id_atlet) {
    const tableContainer = document.getElementById('tesFisikTableContainerRiwayat');
    if (!tableContainer || !id_atlet) return;

    const records = await getSortedTesFisikByAtlet(id_atlet);
    if (records.length === 0) {
        tableContainer.innerHTML = `
            <div style="background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 8px; padding: 1rem; text-align: center; color: #64748b; font-size: 0.9rem;">
                Belum ada data Tes Fisik untuk atlet ini. Klik tombol <strong>+ Lakukan Penilaian</strong> di kanan atas untuk menambahkan data.
            </div>`;
        return;
    }

    const rowsHtml = records.map(r => `
        <tr style="border-bottom: 1px solid #e2e8f0;">
            <td style="padding: 0.55rem 0.7rem; font-weight: 600; color: var(--text-dark); white-space: nowrap;">${r.periode_tes || '-'}</td>
            <td style="padding: 0.55rem 0.7rem; white-space: nowrap;">${r.tanggal_tes || '-'}</td>
            <td style="padding: 0.55rem 0.7rem; white-space: nowrap;"><strong style="color: #047857;">${r.vo2max ?? '-'}</strong> <span style="font-size: 0.76rem; color: #1d4ed8;">(${r.bleep_level || '-'})</span></td>
            <td style="padding: 0.55rem 0.7rem;">${r.agility_detik ?? '-'}</td>
            <td style="padding: 0.55rem 0.7rem;">${r.speed_detik ?? '-'}</td>
            <td style="padding: 0.55rem 0.7rem;">${r.flexibility_cm ?? '-'}</td>
            <td style="padding: 0.55rem 0.7rem;">${r.power_meter ?? '-'}</td>
            <td style="padding: 0.55rem 0.7rem;">${r.strength_reps ?? '-'}</td>
            <td style="padding: 0.55rem 0.7rem; font-size: 0.82rem; color: #475569; min-width: 150px;">${r.catatan || '-'}</td>
            <td data-coach-only style="padding: 0.55rem 0.7rem; white-space: nowrap;">
                <div style="display: flex; gap: 0.4rem;">
                    <button type="button" class="btn" style="padding: 0.35rem 0.65rem; font-size: 0.78rem; background: var(--secondary); color: #fff; border: none; border-radius: 5px; cursor: pointer;" onclick="editTesFisik('${r.id_tes}')">Edit</button>
                    <button type="button" class="btn" style="padding: 0.35rem 0.65rem; font-size: 0.78rem; background: #dc2626; color: #fff; border: none; border-radius: 5px; cursor: pointer;" onclick="hapusTesFisik('${r.id_tes}', '${r.id_atlet}')">Hapus</button>
                </div>
            </td>
        </tr>`).join('');

    tableContainer.innerHTML = `
        <table style="width: 100%; border-collapse: collapse; font-size: 0.85rem; text-align: left;">
            <thead>
                <tr style="background: #f1f5f9; border-bottom: 2px solid #cbd5e1; color: var(--text-dark);">
                    <th style="padding: 0.6rem 0.7rem;">Fase Tes</th>
                    <th style="padding: 0.6rem 0.7rem;">Tanggal</th>
                    <th style="padding: 0.6rem 0.7rem;">Daya Tahan (VO2Max / Bleep)</th>
                    <th style="padding: 0.6rem 0.7rem;">Kelincahan (s)</th>
                    <th style="padding: 0.6rem 0.7rem;">Kecepatan (s)</th>
                    <th style="padding: 0.6rem 0.7rem;">Fleksibilitas (cm)</th>
                    <th style="padding: 0.6rem 0.7rem;">Daya Ledak (m)</th>
                    <th style="padding: 0.6rem 0.7rem;">Kekuatan (reps)</th>
                    <th style="padding: 0.6rem 0.7rem;">Catatan</th>
                    <th data-coach-only style="padding: 0.6rem 0.7rem;">Aksi</th>
                </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
        </table>`;
}

// ---------------- ALUR EDIT DAN HAPUS LATIHAN ----------------
function editLatihan(id) {
    const record = dataLatihan.find(d => d.id_latihan === id);
    if (!record) return;

    document.getElementById('editLatihanId').value = record.id_latihan;
    document.getElementById('editTempat').value = record.tempat_latihan || "";
    document.getElementById('editTanggal').value = record.tanggal_latihan || "";
    document.getElementById('editWaktu').value = record.waktu || "";
    document.getElementById('editTarget').value = record.target || "";
    document.getElementById('editJumlah').value = record.jumlah || "";
    document.getElementById('editBenar').value = record.benar || "";
    document.getElementById('editSalah').value = record.salah || "";
    document.getElementById('editKoreksi').value = record.koreksi || "";
    document.getElementById('editNilai').value = record.nilai || "";
    document.getElementById('editEvaluasi').value = record.evaluasi || "";
    document.getElementById('editCatatan').value = record.catatan || "";

    document.getElementById('editLatihanModal').classList.add('active');
}

function hideEditLatihanModal() {
    document.getElementById('editLatihanModal').classList.remove('active');
}

function closeEditLatihanModal(e) {
    if (e.target.id === 'editLatihanModal') {
        hideEditLatihanModal();
    }
}

async function submitEditLatihan(e) {
    e.preventDefault();

    const id = document.getElementById('editLatihanId').value;
    const payload = {
        tempat_latihan: document.getElementById('editTempat').value,
        tanggal_latihan: document.getElementById('editTanggal').value,
        waktu: document.getElementById('editWaktu').value,
        target: document.getElementById('editTarget').value,
        jumlah: document.getElementById('editJumlah').value,
        benar: document.getElementById('editBenar').value,
        salah: document.getElementById('editSalah').value,
        koreksi: document.getElementById('editKoreksi').value,
        nilai: document.getElementById('editNilai').value,
        evaluasi: document.getElementById('editEvaluasi').value,
        catatan: document.getElementById('editCatatan').value,
        status: "diajukan"
    };

    try {
        const res = await fetch(`${API_BASE}/latihan/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (res.ok) {
            await fetchAllData();
            hideEditLatihanModal();
            showNotification("Catatan latihan berhasil diperbarui!", "success");
            renderGrafikRiwayat();
        } else {
            showNotification("Gagal mengubah catatan.", "error");
        }
    } catch(err) {
        showNotification("Terjadi kesalahan koneksi.", "error");
    }
}

async function hapusLatihan(id) {
    if (confirm("Apakah Anda yakin ingin menghapus catatan latihan ini?")) {
        try {
            const res = await fetch(`${API_BASE}/latihan/${id}`, {
                method: 'DELETE'
            });
            if (res.ok) {
                await fetchAllData();
                showNotification("Catatan latihan berhasil dihapus!", "success");
                renderGrafikRiwayat();
            } else {
                showNotification("Gagal menghapus catatan.", "error");
            }
        } catch(err) {
            showNotification("Terjadi kesalahan koneksi.", "error");
        }
    }
}

function showFullCatatan(encodedText) {
    const text = decodeURIComponent(encodedText);
    showNotification(text.replace(/\n/g, '<br>'), 'success');
}




// --- MANAJEMEN ATLET & NILAI (PELATIH) ---

let dtAtlet = null;
let dtNilai = null;
let dtProfilNilai = null;

function syncCoachDataTableColumns() {
    const isCoach = (typeof pelatih !== 'undefined' && pelatih === true);
    try {
        if (dtAtlet) dtAtlet.column(3).visible(isCoach, false).columns.adjust().draw(false);
    } catch (e) {}
    try {
        if (dtNilai) dtNilai.column(3).visible(isCoach, false).columns.adjust().draw(false);
    } catch (e) {}
    try {
        if (dtProfilNilai) dtProfilNilai.column(6).visible(isCoach, false).columns.adjust().draw(false);
    } catch (e) {}
}

function renderTabelManajemenAtlet() {
    const isCoach = (typeof pelatih !== 'undefined' && pelatih === true);
    if (dtAtlet) {
        dtAtlet.clear().rows.add(dataAtlet).draw();
        dtAtlet.column(3).visible(isCoach);
        return;
    }
    
    dtAtlet = $('#tabelAtlet').DataTable({
        data: dataAtlet,
        columns: [
            { 
                data: null, 
                render: function (data, type, row, meta) { return meta.row + 1; }
            },
            { data: 'nama_atlet' },
            { data: 'club' },
            { data: 'ttl', visible: isCoach },
            { 
                data: null,
                render: function (data, type, row) {
                    return `<button class="btn" style="padding: 0.5rem 1.5rem; font-size: 0.8rem; margin: 0.5vmin;" onclick="lihatProfilAtlet('${row.id_atlet}')">Profil</button>
                            <button class="btn" data-coach-only style="padding: 0.5rem 1.5rem; font-size: 0.8rem; margin: 0.5vmin; background: #dc2626;" onclick="hapusAtlet('${row.id_atlet}')">Hapus</button>`;
                }
            }
        ]
    });
}

function kembaliOn(){
    let kembali = document.getElementById('kembaliKeAtlet');
    const userStr = sessionStorage.getItem('loggedInUser');
    const user = userStr ? JSON.parse(userStr) : null;
    if(pelatih === true || !user){
        kembali.style.display = "inline-block";
        kembali.onclick = () => {
            navigateTo('manajemen-atlet');
        }
    }
    else {
        kembali.style.display = "none";
        kembali.onclick = "";
    }
}

let siswaIni = "";
function lihatProfilAtlet(id_atlet) {
    siswaIni = id_atlet;
    if (typeof renderProfil === 'function') {
        document.getElementById('profilTag').textContent = "Profil Akun Atlet";
        kembaliOn();
        renderProfil(id_atlet);
        if (typeof renderProfilGrafik === 'function') {
            renderProfilGrafik(id_atlet);
        }
        
        const wrapperGrafik = document.getElementById('profilGrafikWrapper');
        if (wrapperGrafik) wrapperGrafik.style.display = 'block';
        
        navigateTo('profil');
    }
}

async function hapusAtlet(id_atlet) {
    if (typeof requireCoachAuth === 'function' && !requireCoachAuth()) return;
    if (!confirm('Apakah Anda yakin ingin menghapus atlet ini?')) return;
    
    try {
        const res = await fetch(`${API_BASE}/atlet/${id_atlet}`, {
            method: 'DELETE'
        });
        if (res.ok) {
            showNotification('Atlet berhasil dihapus', 'success');
            await fetchAllData();
            renderTabelManajemenAtlet();
        } else {
            showNotification('Gagal menghapus atlet', 'error');
        }
    } catch (err) {
        showNotification('Terjadi kesalahan koneksi', 'error');
    }
}

function renderTabelManajemenNilai() {
    const isCoach = (typeof pelatih !== 'undefined' && pelatih === true);
    if (dtNilai) {
        dtNilai.clear().rows.add(dataAtlet).draw();
        dtNilai.column(3).visible(isCoach);
        return;
    }

    dtNilai = $('#tabelNilai').DataTable({
        data: dataAtlet,
        columns: [
            { 
                data: null, 
                render: function (data, type, row, meta) { return meta.row + 1; }
            },
            { data: 'nama_atlet' },
            { data: 'club' },
            { data: 'ttl', visible: isCoach },
            { 
                data: null,
                render: function (data, type, row) {
                    return `<button class="btn" style="padding: 0.55rem 1.1rem; font-size: 0.85rem; background: var(--primary); color: white; font-weight: 600; border: none; border-radius: 6px; cursor: pointer; text-align: center; white-space: nowrap;" onclick="bukaRiwayatLatihanAtlet('${row.id_atlet}', 'manajemen-nilai')">Buka Penilaian</button>`;
                }
            }
        ]
    });
}

let riwayatReturnTarget = 'profil';

function kembaliDariRiwayatLatihan() {
    if (riwayatReturnTarget === 'manajemen-nilai') {
        navigateTo('manajemen-nilai');
    } else if (typeof siswaIni !== 'undefined' && siswaIni) {
        lihatProfilAtlet(siswaIni);
    } else {
        navigateTo('manajemen-atlet');
    }
}

function resetRiwayatCardViews() {
    const pairs = [
        { tabel: 'latihanTabelView', grafik: 'latihanGrafikView', btn: 'btnToggleLatihanView' },
        { tabel: 'tesFisikTabelView', grafik: 'tesFisikGrafikView', btn: 'btnToggleTesFisikView' }
    ];
    pairs.forEach(p => {
        const elTabel = document.getElementById(p.tabel);
        const elGrafik = document.getElementById(p.grafik);
        const elBtn = document.getElementById(p.btn);
        if (elTabel) elTabel.style.display = 'block';
        if (elGrafik) elGrafik.style.display = 'none';
        if (elBtn) elBtn.textContent = 'Lihat Grafik';
    });
}

function toggleRiwayatCardView(section) {
    const isLatihan = section === 'latihan';
    const elTabel = document.getElementById(isLatihan ? 'latihanTabelView' : 'tesFisikTabelView');
    const elGrafik = document.getElementById(isLatihan ? 'latihanGrafikView' : 'tesFisikGrafikView');
    const elBtn = document.getElementById(isLatihan ? 'btnToggleLatihanView' : 'btnToggleTesFisikView');
    if (!elTabel || !elGrafik || !elBtn) return;

    const showGrafik = elGrafik.style.display === 'none';
    if (showGrafik) {
        elTabel.style.display = 'none';
        elGrafik.style.display = 'block';
        elBtn.textContent = 'Lihat Tabel';
        if (typeof siswaIni !== 'undefined' && siswaIni) {
            if (isLatihan && typeof renderProfilGrafik === 'function') {
                renderProfilGrafik(siswaIni);
            } else if (!isLatihan && typeof renderTesFisikGrafik === 'function') {
                renderTesFisikGrafik(siswaIni);
            }
        }
    } else {
        elGrafik.style.display = 'none';
        elTabel.style.display = 'block';
        elBtn.textContent = 'Lihat Grafik';
        if (isLatihan && typeof dtProfilNilai !== 'undefined' && dtProfilNilai) {
            setTimeout(() => {
                try { dtProfilNilai.columns.adjust().draw(false); } catch (e) {}
            }, 30);
        }
    }
}

function bukaRiwayatLatihanAtlet(id_atlet, returnTarget = 'profil') {
    siswaIni = id_atlet;
    riwayatReturnTarget = returnTarget || 'profil';
    resetRiwayatCardViews();
    const btnKembali = document.getElementById('btnKembaliRiwayat');
    if (btnKembali) {
        btnKembali.innerHTML = riwayatReturnTarget === 'manajemen-nilai'
            ? '&#8592; Kembali ke Daftar Penilaian'
            : '&#8592; Kembali ke Profil Atlet';
    }
    const atlet = (typeof dataAtlet !== 'undefined') ? dataAtlet.find(a => a.id_atlet === id_atlet) : null;
    const elNama = document.getElementById('riwayatLatihanNamaAtlet');
    const elSub = document.getElementById('riwayatLatihanSubTitle');
    if (atlet) {
        if (elNama) elNama.textContent = `${atlet.nama_atlet}`;
        if (elSub) elSub.innerHTML = `Klub/Sekolah: ${atlet.club || '-'}<span data-coach-only> | TTL: ${atlet.ttl || '-'}</span>`;
    } else {
        if (elNama) elNama.textContent = "Riwayat Latihan Atlet";
        if (elSub) elSub.textContent = "Memantau riwayat aktivitas dan sesi latihan individual atlet.";
    }
    navigateTo('riwayat-latihan-atlet');
    setTimeout(() => {
        renderRiwayatLatihanGrafik(id_atlet);
        if (typeof renderAspekFisikGrafik === 'function') {
            renderAspekFisikGrafik(id_atlet);
        }
        if (typeof renderTesFisikTable === 'function') {
            renderTesFisikTable(id_atlet);
        }
        renderProfilNilai(id_atlet);
    }, 60);
}

// ---------------- PEMETAAN 6 ASPEK FISIK PEMBIMBING & GRAFIK MULTIGARIS ----------------
const ASPEK_FISIK_LIST = [
    { key: 'Kelincahan',    color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
    { key: 'Daya Tahan',    color: '#059669', bg: '#ecfdf5', border: '#a7f3d0' },
    { key: 'Kecepatan',     color: '#dc2626', bg: '#fef2f2', border: '#fecaca' },
    { key: 'Fleksibilitas', color: '#0284c7', bg: '#f0f9ff', border: '#bae6fd' },
    { key: 'Daya Ledak',    color: '#7c3aed', bg: '#faf5ff', border: '#d8b4fe' },
    { key: 'Kekuatan',      color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' }
];

function getKategoriAspekByMateriId(id_materi) {
    const idNum = parseInt(id_materi, 10);
    if (idNum === 1 || idNum === 2) return 'Kelincahan';
    if (idNum === 3 || idNum === 4) return 'Daya Tahan';
    if (idNum === 5 || idNum === 6) return 'Kecepatan';
    if (idNum === 7 || idNum === 8) return 'Fleksibilitas';
    if (idNum === 9 || idNum === 10) return 'Daya Ledak';
    if (idNum === 11 || idNum === 12 || idNum === 13) return 'Kekuatan';

    if (typeof dataLatihanFisik !== 'undefined' && Array.isArray(dataLatihanFisik) && idNum > 0) {
        const padded = String(idNum).padStart(2, '0');
        const found = dataLatihanFisik.find(item => item.id_latihan === `fisik_${padded}`);
        if (found && found.kategori) {
            return found.kategori === 'Power' ? 'Daya Ledak' : found.kategori;
        }
    }
    return 'Fisik Umum';
}

function getAspekBadgeStyle(aspek) {
    const found = ASPEK_FISIK_LIST.find(a => a.key === aspek);
    if (!found) return { color: '#475569', bg: '#f1f5f9', border: '#cbd5e1' };
    return found;
}

function updatePenilaianKategoriHint() {
    const hintEl = document.getElementById('penilaianKategoriHint');
    const selectEl = document.getElementById('penilaianMateri');
    if (!hintEl || !selectEl) return;

    const val = selectEl.value;
    if (!val) {
        hintEl.innerHTML = '';
        return;
    }
    const aspek = getKategoriAspekByMateriId(val);
    const st = getAspekBadgeStyle(aspek);
    hintEl.innerHTML = `<span style="display: inline-block; padding: 0.25rem 0.65rem; border-radius: 999px; font-size: 0.8rem; font-weight: 700; color: ${st.color}; background: ${st.bg}; border: 1px solid ${st.border};">Kategori Aspek Pembimbing: ${aspek}</span>`;
}

const DEFAULT_ATLET_FOTO = 'assets/default_atlet.png';

function getAtletFotoUrl(foto) {
    if (!foto || typeof foto !== 'string') return DEFAULT_ATLET_FOTO;
    const trimmed = foto.trim();
    if (!trimmed || trimmed === 'null' || trimmed === 'undefined') return DEFAULT_ATLET_FOTO;
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('assets/') || trimmed.startsWith('data:')) {
        return trimmed;
    }
    return (typeof SERVER_BASE !== 'undefined') ? `${SERVER_BASE}/${trimmed}` : trimmed;
}

function renderAspekFisikGrafik(id_atlet, options = {}) {
    if (!id_atlet) return;
    const canvasId = options.canvasId || 'chartAspekFisikPelatih';
    const innerId = options.innerId || 'aspekFisikChartInner';
    const instanceKey = options.instanceKey || 'myAspekFisikChartPelatih';

    const ctx = document.getElementById(canvasId);
    if (!ctx) return;

    if (window[instanceKey]) {
        window[instanceKey].destroy();
        window[instanceKey] = null;
    }

    const sourceData = (typeof dataRiwayatLatihan !== 'undefined' && dataRiwayatLatihan.length > 0)
        ? dataRiwayatLatihan
        : [];
    const rows = sourceData
        .filter(d => {
            const tgl = (d.tanggal || d.tanggal_latihan || '').toString().trim();
            return d.id_atlet === id_atlet && d.fisik !== null && !isNaN(d.fisik) && tgl && tgl < '2026-11-01';
        })
        .sort((a, b) => new Date(a.tanggal || a.tanggal_latihan) - new Date(b.tanggal || b.tanggal_latihan));

    if (rows.length === 0) return;

    // Kumpulkan tanggal unik lalu kelompokkan ke rentang mingguan/2-mingguan agar pas & rapi
    const uniqueDates = [...new Set(rows.map(r => (r.tanggal || r.tanggal_latihan).toString().trim()))]
        .sort((a, b) => new Date(a) - new Date(b));

    const maxPoints = 36;
    const useBuckets = uniqueDates.length > maxPoints;
    const groupDays = uniqueDates.length > 75 ? 14 : 7;
    const minTime = new Date(uniqueDates[0]).getTime();
    const msPerBucket = groupDays * 86400000;
    const shortMonth = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

    const bucketMap = new Map();
    rows.forEach(r => {
        const tgl = (r.tanggal || r.tanggal_latihan).toString().trim();
        const aspek = getKategoriAspekByMateriId(r.id_materi);
        const fVal = parseFloat(r.fisik);
        if (isNaN(fVal)) return;

        const key = useBuckets ? Math.floor((new Date(tgl).getTime() - minTime) / msPerBucket) : tgl;
        if (!bucketMap.has(key)) {
            const sums = {};
            const counts = {};
            ASPEK_FISIK_LIST.forEach(a => { sums[a.key] = 0; counts[a.key] = 0; });
            bucketMap.set(key, { startDate: tgl, endDate: tgl, sums, counts });
        }
        const b = bucketMap.get(key);
        if (new Date(tgl) < new Date(b.startDate)) b.startDate = tgl;
        if (new Date(tgl) > new Date(b.endDate)) b.endDate = tgl;
        if (b.sums[aspek] !== undefined) {
            b.sums[aspek] += fVal;
            b.counts[aspek] += 1;
        }
    });

    const buckets = Array.from(bucketMap.values()).sort((a, b) => new Date(a.startDate) - new Date(b.startDate));
    const labels = buckets.map(b => {
        if (!useBuckets) return b.startDate;
        const dt = new Date(b.startDate);
        return isNaN(dt.getTime()) ? b.startDate : `${dt.getDate()} ${shortMonth[dt.getMonth()]} '${String(dt.getFullYear()).slice(-2)}`;
    });

    const ptRadius = buckets.length > 26 ? 2.5 : 4;
    const datasets = ASPEK_FISIK_LIST.map(a => ({
        label: a.key,
        data: buckets.map(b => b.counts[a.key] > 0 ? parseFloat((b.sums[a.key] / b.counts[a.key]).toFixed(2)) : null),
        borderColor: a.color,
        backgroundColor: a.bg,
        borderWidth: 2.2,
        pointBackgroundColor: a.color,
        pointBorderColor: '#fff',
        pointRadius: ptRadius,
        pointHoverRadius: 6,
        fill: false,
        spanGaps: true,
        tension: 0.25
    }));

    setChartHorizontalScrollWidth(innerId, 540);

    window[instanceKey] = new Chart(ctx, {
        type: 'line',
        data: { labels, datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 5.5,
                    ticks: { stepSize: 1 },
                    title: { display: true, text: 'Rata-rata Performa Fisik (1-5)' }
                },
                x: {
                    ticks: { autoSkip: true, maxTicksLimit: 12, maxRotation: 35, minRotation: 0 },
                    title: { display: true, text: useBuckets ? 'Periode Mingguan / 2-Mingguan Latihan' : 'Tanggal Sesi Latihan' }
                }
            },
            plugins: {
                legend: { position: 'top', align: 'center' },
                tooltip: {
                    callbacks: {
                        title: function(context) {
                            const b = buckets[context[0].dataIndex];
                            if (!b) return '';
                            return b.startDate !== b.endDate ? `${b.startDate} s.d. ${b.endDate}` : b.startDate;
                        },
                        label: function(context) {
                            if (context.parsed.y === null || context.parsed.y === undefined) return null;
                            return ` ${context.dataset.label}: ${context.parsed.y} / 5`;
                        }
                    }
                }
            }
        }
    });
}

// ---------------- CAROUSEL DOKUMENTASI PERKEMBANGAN ATLET ----------------
let dokumentasiCarouselIndex = 0;
let dokumentasiAutoTimer = null;
let dokumentasiAutoEnabled = true;

function updateDokumentasiAutoButton() {
    const btn = document.getElementById('btnToggleDokAuto');
    if (!btn) return;
    if (dokumentasiAutoEnabled) {
        btn.innerHTML = '&#9208; Jeda Auto-Slide';
        btn.style.borderColor = '#0284c7';
        btn.style.color = '#0284c7';
        btn.style.background = 'transparent';
    } else {
        btn.innerHTML = '&#9654; Aktifkan Auto-Slide';
        btn.style.borderColor = '#94a3b8';
        btn.style.color = '#475569';
        btn.style.background = '#f8fafc';
    }
}

function stopDokumentasiAutoPlay() {
    if (dokumentasiAutoTimer) {
        clearInterval(dokumentasiAutoTimer);
        dokumentasiAutoTimer = null;
    }
}

function startDokumentasiAutoPlay() {
    stopDokumentasiAutoPlay();
    updateDokumentasiAutoButton();
    if (!dokumentasiAutoEnabled) return;
    dokumentasiAutoTimer = setInterval(() => {
        const dokSection = document.getElementById('dokumentasi');
        if (!dokSection || !dokSection.classList.contains('active') || !dokumentasiAutoEnabled) {
            stopDokumentasiAutoPlay();
            return;
        }
        stepDokumentasiCarousel(1, true);
    }, 5000);
}

function toggleDokumentasiAutoPlay() {
    dokumentasiAutoEnabled = !dokumentasiAutoEnabled;
    if (dokumentasiAutoEnabled) {
        startDokumentasiAutoPlay();
    } else {
        stopDokumentasiAutoPlay();
        updateDokumentasiAutoButton();
    }
}

function stepDokumentasiCarousel(delta, isAuto = false) {
    if (typeof dataAtlet === 'undefined' || !Array.isArray(dataAtlet) || dataAtlet.length === 0) return;
    const total = dataAtlet.length;
    dokumentasiCarouselIndex = (dokumentasiCarouselIndex + delta + total) % total;
    renderDokumentasiCarousel(dokumentasiCarouselIndex);
    if (!isAuto && dokumentasiAutoEnabled) {
        startDokumentasiAutoPlay();
    }
}

function goToDokumentasiSlide(index) {
    if (typeof dataAtlet === 'undefined' || !Array.isArray(dataAtlet) || dataAtlet.length === 0) return;
    if (index < 0 || index >= dataAtlet.length) return;
    dokumentasiCarouselIndex = index;
    renderDokumentasiCarousel(dokumentasiCarouselIndex);
    if (dokumentasiAutoEnabled) {
        startDokumentasiAutoPlay();
    }
}

function renderDokumentasiCarousel(index = null) {
    const profilEl = document.getElementById('dokAtletProfil');
    const chipsEl = document.getElementById('dokCarouselChips');
    const counterEl = document.getElementById('dokCarouselCounter');
    if (!profilEl) return;

    if (typeof dataAtlet === 'undefined' || !Array.isArray(dataAtlet) || dataAtlet.length === 0) {
        if (counterEl) counterEl.textContent = '0 Atlet';
        if (chipsEl) chipsEl.innerHTML = '';
        profilEl.innerHTML = `<div style="text-align: center; padding: 2rem; color: var(--text-light);">Data atlet belum tersedia atau sedang dimuat...</div>`;
        return;
    }

    if (index !== null && !isNaN(index)) {
        dokumentasiCarouselIndex = Math.max(0, Math.min(dataAtlet.length - 1, index));
    } else if (dokumentasiCarouselIndex >= dataAtlet.length) {
        dokumentasiCarouselIndex = 0;
    }

    const atlet = dataAtlet[dokumentasiCarouselIndex];
    if (counterEl) {
        counterEl.textContent = `Atlet ${dokumentasiCarouselIndex + 1} / ${dataAtlet.length}`;
    }

    if (chipsEl) {
        chipsEl.innerHTML = dataAtlet.map((a, idx) => {
            const isActive = idx === dokumentasiCarouselIndex;
            const style = isActive
                ? 'background: #0284c7; color: #ffffff; border: 1px solid #0284c7; font-weight: 700; box-shadow: 0 3px 8px rgba(2,132,199,0.22);'
                : 'background: #ffffff; color: var(--text-dark); border: 1px solid #cbd5e1; font-weight: 500;';
            return `<button type="button" onclick="goToDokumentasiSlide(${idx})" style="padding: 0.42rem 0.85rem; border-radius: 999px; font-size: 0.84rem; cursor: pointer; transition: all 0.2s; ${style}">${idx + 1}. ${a.nama_atlet || 'Atlet'}</button>`;
        }).join('');
    }

    const fotoUrl = getAtletFotoUrl(atlet.foto);
    const posisiText = Array.isArray(atlet.posisi_pemain)
        ? atlet.posisi_pemain.join(' / ')
        : (atlet.posisi_pemain || '-');
    let tinggi = atlet.tinggi_badan || '-';
    if (tinggi !== '-' && !String(tinggi).toLowerCase().includes('cm')) {
        tinggi = `${tinggi} cm`;
    }

    profilEl.innerHTML = `
        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1.5rem;">
            <div style="width: 120px; height: 155px; border-radius: 12px; overflow: hidden; border: 2px solid #e2e8f0; background: #f1f5f9; flex-shrink: 0; box-shadow: 0 4px 10px rgba(15,23,42,0.06);">
                <img src="${fotoUrl}" alt="Foto ${atlet.nama_atlet || 'Atlet'}" onerror="this.onerror=null; this.src='${DEFAULT_ATLET_FOTO}';" style="width: 100%; height: 100%; object-fit: cover; display: block;">
            </div>
            <div style="flex: 1; min-width: 240px;">
                <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; margin-bottom: 0.5rem;">
                    <h3 style="margin: 0; font-size: 1.4rem; color: var(--text-dark);">${atlet.nama_atlet || '-'}</h3>
                    <span class="training-badge" style="margin: 0; font-size: 0.78rem;">Atlet ${atlet.level_atlet || '-'}</span>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 0.5rem 1.2rem; font-size: 0.88rem; color: var(--text-light); margin-bottom: 1rem;">
                    <div><strong style="color: var(--text-dark);">Klub / Sekolah:</strong> ${atlet.club || atlet.sekolah || '-'}</div>
                    <div><strong style="color: var(--text-dark);">Usia:</strong> ${atlet.usia ? atlet.usia + ' Tahun' : '-'}</div>
                    <div><strong style="color: var(--text-dark);">Tinggi Badan:</strong> ${tinggi}</div>
                    <div><strong style="color: var(--text-dark);">Posisi Pemain:</strong> ${posisiText}</div>
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 0.65rem;">
                    <button type="button" class="sb-btn sb-btn-outline" style="padding: 0.5rem 1rem; font-size: 0.86rem; font-weight: 600;" onclick="lihatProfilAtlet('${atlet.id_atlet}')">
                        Lihat Profil Lengkap
                    </button>
                    <button type="button" class="btn" style="padding: 0.5rem 1.1rem; font-size: 0.86rem; font-weight: 600; background: #0284c7; color: #fff; border: none; border-radius: 6px; cursor: pointer;" onclick="bukaRiwayatLatihanAtlet('${atlet.id_atlet}', 'profil')">
                        Lihat Riwayat &rarr;
                    </button>
                </div>
            </div>
        </div>
    `;

    renderAspekFisikGrafik(atlet.id_atlet, {
        canvasId: 'chartDokumentasiAspek',
        innerId: 'dokAspekChartInner',
        instanceKey: 'myDokumentasiAspekChart'
    });
}

function renderRiwayatLatihanGrafik(id_atlet) {
    if (!id_atlet) return;

    const perkembanganCard = document.getElementById('perkembangan-container');
    if (perkembanganCard && perkembanganCard.style.display === 'none') {
        if (window.myPerkembanganChartPelatih) {
            window.myPerkembanganChartPelatih.destroy();
            window.myPerkembanganChartPelatih = null;
        }
        return;
    }

    const sourceData = (typeof dataRiwayatLatihan !== 'undefined' && dataRiwayatLatihan.length > 0) 
        ? dataRiwayatLatihan 
        : (typeof dataLatihan !== 'undefined' ? dataLatihan : []);

    const chartData = sourceData
        .filter(d => d.id_atlet === id_atlet && (d.teknik !== null && !isNaN(d.teknik) || d.nilai !== null && !isNaN(d.nilai)))
        .sort((a, b) => new Date(a.tanggal || a.tanggal_latihan) - new Date(b.tanggal || b.tanggal_latihan));

    const getMateriName = (d) => {
        if (d.nama_materi) return d.nama_materi;
        if (d.materi_latihan) return d.materi_latihan;
        if (typeof dataMateriPenilaian !== 'undefined' && dataMateriPenilaian.length > 0) {
            const found = dataMateriPenilaian.find(m => m.id_materi === d.id_materi);
            if (found) return found.nama_materi;
        }
        if (typeof listMateriLatihan !== 'undefined' && d.id_materi && listMateriLatihan[d.id_materi - 1]) {
            return listMateriLatihan[d.id_materi - 1];
        }
        return `Materi ${d.id_materi || '-'}`;
    };

    const getTeknikScore = (d) => {
        if (d.teknik !== null && !isNaN(d.teknik) && d.teknik !== undefined) return parseInt(d.teknik);
        if (d.nilai !== null && !isNaN(d.nilai) && d.nilai !== undefined) return parseInt(d.nilai);
        return 0;
    };

    const uniqueMateri = [...new Set(chartData.map(d => getMateriName(d)))];
    const selectMateri = $('#filterChartMateriPelatih');
    const currentSelected = selectMateri.val();
    selectMateri.empty();
    
    if (uniqueMateri.length > 0) {
        uniqueMateri.forEach(m => {
            selectMateri.append(`<option value="${m}">${m}</option>`);
        });
        if (currentSelected && uniqueMateri.includes(currentSelected)) {
            selectMateri.val(currentSelected);
        }
    } else {
        selectMateri.append('<option value="">Belum ada data nilai</option>');
    }

    const selectedMateri = selectMateri.val();
    const lineDataFiltered = chartData.filter(d => getMateriName(d) === selectedMateri);
    const compactedLinePelatih = typeof compactDailyOrWeeklySeries === 'function'
        ? compactDailyOrWeeklySeries(lineDataFiltered.map(d => ({
            tanggal: d.tanggal || d.tanggal_latihan,
            teknik: getTeknikScore(d)
        })), ['teknik'], 38)
        : lineDataFiltered.map(d => ({ label: d.tanggal || d.tanggal_latihan, values: { teknik: getTeknikScore(d) } }));

    const lineLabels = compactedLinePelatih.map(p => p.label);
    const lineNilai = compactedLinePelatih.map(p => p.values.teknik);

    if (window.myPerkembanganChartPelatih) {
        window.myPerkembanganChartPelatih.destroy();
    }

    if (typeof setChartHorizontalScrollWidth === 'function') {
        setChartHorizontalScrollWidth('perkembanganChartInnerPelatih', 520);
    }

    const ctxLine = document.getElementById('perkembanganChartPelatih');
    if (ctxLine && selectedMateri && lineLabels.length > 0) {
        window.myPerkembanganChartPelatih = new Chart(ctxLine, {
            type: 'line',
            data: {
                labels: lineLabels,
                datasets: [{
                    label: `Perkembangan Teknik: ${selectedMateri}`,
                    data: lineNilai,
                    borderColor: '#065f46',
                    backgroundColor: 'rgba(6, 95, 70, 0.1)',
                    borderWidth: 2,
                    pointBackgroundColor: '#f59e0b',
                    pointRadius: lineLabels.length > 28 ? 2.5 : 4.5,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        ticks: { autoSkip: true, maxTicksLimit: 12, maxRotation: 35, minRotation: 0 }
                    },
                    y: {
                        beginAtZero: true,
                        max: 6,
                        ticks: { stepSize: 1 }
                    }
                },
                plugins: {
                    legend: { position: 'top', align: 'start' }
                }
            }
        });
    }
}

function bukaModalPenilaian(id_atlet) {
    if (typeof requireCoachAuth === 'function' && !requireCoachAuth()) return;
    const atlet = dataAtlet.find(a => a.id_atlet === id_atlet);
    if (!atlet) {
        showNotification("Data atlet tidak ditemukan", "error");
        return;
    }

    const editInput = document.getElementById('penilaianEditId');
    if (editInput) editInput.value = '';
    const titleEl = document.getElementById('modalPenilaianTitle');
    if (titleEl) titleEl.textContent = 'Form Tambah Latihan Atlet';
    const btnEl = document.getElementById('btnSubmitPenilaian');
    if (btnEl) {
        btnEl.textContent = 'Simpan Penilaian';
        btnEl.style.background = 'var(--primary)';
    }

    // Set info atlet
    document.getElementById('penilaianIdAtlet').value = atlet.id_atlet;
    document.getElementById('penilaianNamaAtlet').innerText = atlet.nama_atlet || '-';
    document.getElementById('penilaianKlubAtlet').innerText = atlet.club || '-';
    document.getElementById('penilaianTtlAtlet').innerText = atlet.ttl || '-';

    // Set default tanggal hari ini
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('penilaianTanggal').value = today;

    // Populate dropdown materi penilaian
    const selectMateri = document.getElementById('penilaianMateri');
    selectMateri.innerHTML = '<option value="">-- Pilih Materi Latihan --</option>';

    if (typeof dataMateriPenilaian !== 'undefined' && dataMateriPenilaian.length > 0) {
        dataMateriPenilaian.forEach(m => {
            selectMateri.innerHTML += `<option value="${m.id_materi}">${m.nama_materi}</option>`;
        });
    } else if (typeof listMateriLatihan !== 'undefined' && listMateriLatihan.length > 0) {
        listMateriLatihan.forEach((m, idx) => {
            selectMateri.innerHTML += `<option value="${idx + 1}">${m}</option>`;
        });
    }

    // Reset nilai form default (mental & teknik disembunyikan dengan default 4)
    document.getElementById('penilaianFokus').value = 'fisik';
    document.getElementById('penilaianIntensitas').value = 5;
    document.getElementById('rpeDisplayVal').innerText = '5';
    document.getElementById('penilaianFisik').value = '';
    document.getElementById('penilaianMental').value = '4';
    document.getElementById('penilaianTeknik').value = '4';
    document.getElementById('penilaianCatatan').value = '';
    if (typeof updatePenilaianKategoriHint === 'function') updatePenilaianKategoriHint();

    const modal = document.getElementById('modalPenilaianAtlet');
    if (modal) {
        modal.classList.add('active');
        const modalContent = document.getElementById('modalKeatas');
        if (modalContent) 
            {
                setTimeout(()=>{
                    modalContent.scrollTo(
                    {
                        top: 0,
                        behavior: 'smooth'
                    }
                    );
                }, 200);
            }
        modal.scrollTop = 0;
    }
}

function tutupModalPenilaian() {
    const modal = document.getElementById('modalPenilaianAtlet');
    if (modal) {
        modal.classList.remove('active');
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) modalContent.scrollTop = 0;
    }
}

function closeModalPenilaianOverlay(e) {
    if (e.target.id === 'modalPenilaianAtlet') {
        tutupModalPenilaian();
    }
}

// ---------------- MODAL & CRUD TES FISIK (BLEEP TEST / tabel_tes_fisik) ----------------
function bukaModalTesFisik(id_atlet) {
    if (typeof requireCoachAuth === 'function' && !requireCoachAuth()) return;
    const atlet = (typeof dataAtlet !== 'undefined') ? dataAtlet.find(a => a.id_atlet === id_atlet) : null;
    if (!atlet) {
        showNotification("Data atlet tidak ditemukan", "error");
        return;
    }

    const editInput = document.getElementById('tesFisikEditId');
    if (editInput) editInput.value = '';
    const titleEl = document.getElementById('modalTesFisikTitle');
    if (titleEl) titleEl.textContent = 'Form Penilaian Tes Fisik (Bleep Test & Biomotor)';
    const btnEl = document.getElementById('btnSubmitTesFisik');
    if (btnEl) {
        btnEl.textContent = 'Simpan Hasil Tes Fisik';
        btnEl.style.background = '#0284c7';
    }

    document.getElementById('tesFisikIdAtlet').value = atlet.id_atlet;
    document.getElementById('tesFisikNamaAtletInput').value = atlet.nama_atlet || '';
    document.getElementById('tesFisikNamaAtlet').innerText = atlet.nama_atlet || '-';
    document.getElementById('tesFisikKlubAtlet').innerText = atlet.club || '-';
    document.getElementById('tesFisikTtlAtlet').innerText = atlet.ttl || '-';

    document.getElementById('tesFisikPeriode').value = 'Initial Test';
    document.getElementById('tesFisikTanggal').value = new Date().toISOString().split('T')[0];
    document.getElementById('tesFisikVo2max').value = '';
    document.getElementById('tesFisikBleepLevel').value = '';
    document.getElementById('tesFisikAgility').value = '';
    document.getElementById('tesFisikSpeed').value = '';
    document.getElementById('tesFisikPower').value = '';
    document.getElementById('tesFisikStrength').value = '';
    document.getElementById('tesFisikFlexibility').value = '';
    document.getElementById('tesFisikCatatan').value = '';

    const modal = document.getElementById('modalTesFisik');
    if (modal) {
        modal.classList.add('active');
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) modalContent.scrollTop = 0;
        modal.scrollTop = 0;
    }
}

function editTesFisik(id_tes) {
    if (typeof requireCoachAuth === 'function' && !requireCoachAuth()) return;
    const rec = (typeof dataTesFisik !== 'undefined') ? dataTesFisik.find(r => r.id_tes === id_tes) : null;
    if (!rec) {
        showNotification("Data tes fisik tidak ditemukan.", "error");
        return;
    }

    bukaModalTesFisik(rec.id_atlet);

    document.getElementById('tesFisikEditId').value = rec.id_tes;
    const titleEl = document.getElementById('modalTesFisikTitle');
    if (titleEl) titleEl.textContent = 'Form Edit Hasil Tes Fisik (Update)';
    const btnEl = document.getElementById('btnSubmitTesFisik');
    if (btnEl) {
        btnEl.textContent = 'Simpan Perubahan Tes Fisik';
        btnEl.style.background = '#d97706';
    }

    const periodeSelect = document.getElementById('tesFisikPeriode');
    if (rec.periode_tes && !Array.from(periodeSelect.options).some(o => o.value === rec.periode_tes)) {
        const opt = document.createElement('option');
        opt.value = rec.periode_tes;
        opt.textContent = rec.periode_tes;
        periodeSelect.appendChild(opt);
    }
    periodeSelect.value = rec.periode_tes || 'Initial Test';
    document.getElementById('tesFisikTanggal').value = rec.tanggal_tes || '';
    document.getElementById('tesFisikVo2max').value = rec.vo2max ?? '';
    document.getElementById('tesFisikBleepLevel').value = rec.bleep_level || '';
    document.getElementById('tesFisikAgility').value = rec.agility_detik ?? '';
    document.getElementById('tesFisikSpeed').value = rec.speed_detik ?? '';
    document.getElementById('tesFisikPower').value = rec.power_meter ?? '';
    document.getElementById('tesFisikStrength').value = rec.strength_reps ?? '';
    document.getElementById('tesFisikFlexibility').value = rec.flexibility_cm ?? '';
    document.getElementById('tesFisikCatatan').value = rec.catatan || '';
}

function tutupModalTesFisik() {
    const modal = document.getElementById('modalTesFisik');
    if (modal) {
        modal.classList.remove('active');
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) modalContent.scrollTop = 0;
    }
}

function closeModalTesFisikOverlay(e) {
    if (e.target.id === 'modalTesFisik') {
        tutupModalTesFisik();
    }
}

async function submitTesFisik(e) {
    e.preventDefault();
    if (typeof requireCoachAuth === 'function' && !requireCoachAuth()) return;
    const editId = document.getElementById('tesFisikEditId').value.trim();
    const id_atlet = document.getElementById('tesFisikIdAtlet').value;
    const nama_atlet = document.getElementById('tesFisikNamaAtletInput').value;
    const periode_tes = document.getElementById('tesFisikPeriode').value;
    const tanggal_tes = document.getElementById('tesFisikTanggal').value;
    const vo2max = parseFloat(document.getElementById('tesFisikVo2max').value);
    const bleep_level = document.getElementById('tesFisikBleepLevel').value.trim();
    const agility_detik = parseFloat(document.getElementById('tesFisikAgility').value);
    const speed_detik = parseFloat(document.getElementById('tesFisikSpeed').value);
    const power_meter = parseFloat(document.getElementById('tesFisikPower').value);
    const strength_reps = parseInt(document.getElementById('tesFisikStrength').value, 10);
    const flexibility_cm = parseFloat(document.getElementById('tesFisikFlexibility').value);
    const catatan = document.getElementById('tesFisikCatatan').value.trim();

    if (!id_atlet || isNaN(vo2max) || !bleep_level || isNaN(agility_detik) || isNaN(speed_detik) || isNaN(power_meter) || isNaN(strength_reps) || isNaN(flexibility_cm)) {
        showNotification("Harap lengkapi seluruh nilai tes fisik dengan angka yang valid.", "error");
        return;
    }

    const payload = {
        id_atlet,
        nama_atlet,
        periode_tes,
        tanggal_tes,
        vo2max,
        bleep_level,
        agility_detik,
        power_meter,
        strength_reps,
        speed_detik,
        flexibility_cm,
        catatan
    };

    showLoading();
    try {
        if (editId) {
            if (window.tesFisikApi && typeof window.tesFisikApi.update === 'function') {
                await window.tesFisikApi.update(editId, payload);
            } else {
                const res = await fetch(`${API_BASE}/tabel_tes_fisik/${encodeURIComponent(editId)}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (!res.ok) {
                    const err = await res.json().catch(() => ({}));
                    throw new Error(err.error || "Gagal memperbarui data tes fisik.");
                }
                if (typeof fetchAllData === 'function') await fetchAllData();
            }
            showNotification("Hasil tes fisik berhasil diperbarui!", "success");
        } else {
            payload.id_tes = "tes-" + Date.now();
            if (window.tesFisikApi && typeof window.tesFisikApi.create === 'function') {
                await window.tesFisikApi.create(payload);
            } else {
                const res = await fetch(`${API_BASE}/tabel_tes_fisik`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                if (!res.ok) {
                    const err = await res.json().catch(() => ({}));
                    throw new Error(err.error || "Gagal menyimpan data tes fisik.");
                }
                if (typeof fetchAllData === 'function') await fetchAllData();
            }
            showNotification("Hasil tes fisik berhasil disimpan ke server!", "success");
        }

        tutupModalTesFisik();
        document.getElementById('formTesFisik').reset();
        if (typeof renderTesFisikTable === 'function') renderTesFisikTable(id_atlet);
        if (typeof renderTesFisikGrafik === 'function') renderTesFisikGrafik(id_atlet);
    } catch (err) {
        showNotification(err.message || "Terjadi kesalahan saat menyimpan tes fisik.", "error");
    } finally {
        hideLoading();
    }
}

async function hapusTesFisik(id_tes, id_atlet) {
    if (typeof requireCoachAuth === 'function' && !requireCoachAuth()) return;
    if (!confirm('Apakah Anda yakin ingin menghapus data tes fisik ini?')) return;
    showLoading();
    try {
        if (window.tesFisikApi && typeof window.tesFisikApi.remove === 'function') {
            await window.tesFisikApi.remove(id_tes);
        } else {
            const res = await fetch(`${API_BASE}/tabel_tes_fisik/${encodeURIComponent(id_tes)}`, {
                method: 'DELETE'
            });
            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err.error || "Gagal menghapus data tes fisik.");
            }
            if (typeof fetchAllData === 'function') await fetchAllData();
        }
        showNotification("Data tes fisik berhasil dihapus!", "success");
        const targetAtlet = id_atlet || siswaIni;
        if (typeof renderTesFisikTable === 'function') renderTesFisikTable(targetAtlet);
        if (typeof renderTesFisikGrafik === 'function') renderTesFisikGrafik(targetAtlet);
    } catch (err) {
        showNotification(err.message || "Gagal menghapus data tes fisik.", "error");
    } finally {
        hideLoading();
    }
}

function editRiwayatLatihan(id_riwayat) {
    if (typeof requireCoachAuth === 'function' && !requireCoachAuth()) return;
    const sourceData = (typeof dataRiwayatLatihan !== 'undefined' && dataRiwayatLatihan.length > 0)
        ? dataRiwayatLatihan
        : (typeof dataLatihan !== 'undefined' ? dataLatihan : []);
    const rec = sourceData.find(r => r.id_riwayat_latihan === id_riwayat);
    if (!rec) {
        showNotification("Data riwayat latihan tidak ditemukan.", "error");
        return;
    }

    bukaModalPenilaian(rec.id_atlet || siswaIni);

    document.getElementById('penilaianEditId').value = rec.id_riwayat_latihan;
    const titleEl = document.getElementById('modalPenilaianTitle');
    if (titleEl) titleEl.textContent = 'Form Edit Riwayat Latihan (Update)';
    const btnEl = document.getElementById('btnSubmitPenilaian');
    if (btnEl) {
        btnEl.textContent = 'Simpan Perubahan Latihan';
        btnEl.style.background = '#d97706';
    }

    document.getElementById('penilaianMateri').value = rec.id_materi ?? '';
    document.getElementById('penilaianTanggal').value = rec.tanggal || rec.tanggal_latihan || '';
    document.getElementById('penilaianFokus').value = (rec.fokus || 'fisik').toLowerCase();
    const rpeVal = rec.intensitas ?? 5;
    document.getElementById('penilaianIntensitas').value = rpeVal;
    document.getElementById('rpeDisplayVal').innerText = String(rpeVal);
    document.getElementById('penilaianFisik').value = rec.fisik ?? '';
    document.getElementById('penilaianMental').value = '4';
    document.getElementById('penilaianTeknik').value = '4';
    document.getElementById('penilaianCatatan').value = rec.catatan || '';
    if (typeof updatePenilaianKategoriHint === 'function') updatePenilaianKategoriHint();
}

async function hapusRiwayatLatihan(id_riwayat) {
    if (typeof requireCoachAuth === 'function' && !requireCoachAuth()) return;
    if (!id_riwayat) {
        showNotification("ID riwayat latihan tidak valid.", "error");
        return;
    }
    if (!confirm('Apakah Anda yakin ingin menghapus catatan latihan ini?')) return;
    showLoading();
    try {
        const res = await fetch(`${API_BASE}/tabel_riwayat_latihan/${encodeURIComponent(id_riwayat)}`, {
            method: 'DELETE'
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.error || "Gagal menghapus riwayat latihan.");
        }
        showNotification("Riwayat latihan berhasil dihapus!", "success");
        if (typeof fetchAllData === 'function') await fetchAllData();
        if (typeof siswaIni !== 'undefined' && siswaIni) {
            renderProfilNilai(siswaIni);
            if (typeof renderAspekFisikGrafik === 'function') renderAspekFisikGrafik(siswaIni);
            if (typeof renderProfilGrafik === 'function') renderProfilGrafik(siswaIni);
        }
    } catch (err) {
        showNotification(err.message || "Terjadi kesalahan saat menghapus riwayat latihan.", "error");
    } finally {
        hideLoading();
    }
}

async function submitPenilaianAtlet(e) {
    e.preventDefault();
    if (typeof requireCoachAuth === 'function' && !requireCoachAuth()) return;
    const editId = document.getElementById('penilaianEditId').value.trim();
    const id_atlet = document.getElementById('penilaianIdAtlet').value;
    const id_materi = document.getElementById('penilaianMateri').value;
    const tanggal = document.getElementById('penilaianTanggal').value;
    const fokus = document.getElementById('penilaianFokus').value;
    const intensitas = document.getElementById('penilaianIntensitas').value;
    const fisik = document.getElementById('penilaianFisik').value;
    const catatan = document.getElementById('penilaianCatatan').value;

    if (!id_materi) {
        showNotification("Silakan pilih materi latihan terlebih dahulu", "error");
        return;
    }
    if (!fisik) {
        showNotification("Harap lengkapi nilai performa fisik (skala 1-5)", "error");
        return;
    }

    const payload = {
        id_materi: parseInt(id_materi),
        id_atlet: id_atlet,
        tanggal: tanggal,
        fokus: fokus,
        intensitas: parseInt(intensitas),
        fisik: parseInt(fisik),
        mental: 4,
        teknik: 4,
        catatan: catatan
    };
    if (!editId) {
        payload.id_riwayat_latihan = "rwl-" + Date.now();
    }

    showLoading();
    try {
        const url = editId
            ? `${API_BASE}/tabel_riwayat_latihan/${encodeURIComponent(editId)}`
            : `${API_BASE}/tabel_riwayat_latihan`;
        const res = await fetch(url, {
            method: editId ? 'PUT' : 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (res.ok) {
            tutupModalPenilaian();
            document.getElementById('formPenilaianAtlet').reset();
            showNotification(editId ? "Riwayat latihan berhasil diperbarui!" : "Penilaian atlet berhasil disimpan ke database!", "success");
            if (typeof fetchAllData === 'function') {
                await fetchAllData();
            }
            if (typeof siswaIni !== 'undefined' && siswaIni) {
                renderProfilNilai(siswaIni);
                if (typeof renderAspekFisikGrafik === 'function') {
                    renderAspekFisikGrafik(siswaIni);
                }
                if (typeof renderProfilGrafik === 'function') {
                    renderProfilGrafik(siswaIni);
                }
            }
        } else {
            const err = await res.json().catch(() => ({}));
            showNotification(err.error || "Gagal menyimpan penilaian.", "error");
        }
    } catch (err) {
        showNotification("Terjadi kesalahan koneksi ke server.", "error");
    }
    finally {
        hideLoading();
    }
}

function renderProfilNilai(id_atlet) {
    const sourceData = (typeof dataRiwayatLatihan !== 'undefined' && dataRiwayatLatihan.length > 0)
        ? dataRiwayatLatihan
        : (typeof dataLatihan !== 'undefined' ? dataLatihan : []);

    const riwayat = sourceData.filter(d => d.id_atlet === id_atlet);

    const getMateriName = (d) => {
        if (d.nama_materi) return d.nama_materi;
        if (d.materi_latihan) return d.materi_latihan;
        if (typeof dataMateriPenilaian !== 'undefined' && dataMateriPenilaian.length > 0) {
            const found = dataMateriPenilaian.find(m => m.id_materi === d.id_materi);
            if (found) return found.nama_materi;
        }
        if (typeof listMateriLatihan !== 'undefined' && d.id_materi && listMateriLatihan[d.id_materi - 1]) {
            return listMateriLatihan[d.id_materi - 1];
        }
        return `Materi ${d.id_materi || '-'}`;
    };
    
    const isCoach = (typeof pelatih !== 'undefined' && pelatih === true);

    if (dtProfilNilai) {
        dtProfilNilai.clear().rows.add(riwayat).draw();
        dtProfilNilai.column(6).visible(isCoach);
        return;
    }
    
    dtProfilNilai = $('#tabelProfilNilai').DataTable({
        data: riwayat,
        order: [[0, 'desc']],
        columns: [
            { 
                data: null,
                render: function(d) {
                    return d.tanggal || d.tanggal_latihan || '-';
                }
            },
            { 
                data: null,
                render: function(d) {
                    return getMateriName(d);
                }
            },
            { 
                data: null,
                render: function(d) {
                    const aspek = getKategoriAspekByMateriId(d.id_materi);
                    const st = getAspekBadgeStyle(aspek);
                    return `<span style="display: inline-block; padding: 0.2rem 0.55rem; border-radius: 999px; font-size: 0.78rem; font-weight: 700; color: ${st.color}; background: ${st.bg}; border: 1px solid ${st.border}; white-space: nowrap;">${aspek}</span>`;
                }
            },
            { 
                data: null,
                render: function(d) {
                    const fokusText = d.fokus || (d.status ? d.status : 'Fisik');
                    return `<span class="badge" style="background: var(--bg-hover); color: var(--text-dark); text-transform: capitalize; padding: 0.25rem 0.5rem; border-radius: 4px; font-weight: 600;">${fokusText}</span>`;
                }
            },
            { 
                data: null,
                render: function(d) {
                    const skor = (d.intensitas !== null && d.intensitas !== undefined) ? d.intensitas : '-';
                    return `<strong style="color: #dc2626; font-size: 0.92rem; white-space: nowrap;">RPE ${skor}/10</strong>`;
                }
            },
            { 
                data: null,
                render: function(d) {
                    const skor = (d.fisik !== null && d.fisik !== undefined) ? d.fisik : (d.nilai || '-');
                    let translasi = cekFisik(Number(skor));
                    return `<strong style="color: var(--primary); font-size: 0.92rem; white-space: nowrap;">${skor} — ${translasi}</strong>`;
                }
            },
            {
                data: null,
                orderable: false,
                visible: isCoach,
                render: function(d) {
                    if (!d.id_riwayat_latihan) return '<span style="color:#94a3b8; font-size:0.8rem;">-</span>';
                    return `
                        <div data-coach-only style="display: flex; gap: 0.35rem; white-space: nowrap;">
                            <button type="button" class="btn" style="padding: 0.35rem 0.65rem; font-size: 0.78rem; background: var(--secondary); color: #fff; border: none; border-radius: 5px; cursor: pointer;" onclick="editRiwayatLatihan('${d.id_riwayat_latihan}')">Edit</button>
                            <button type="button" class="btn" style="padding: 0.35rem 0.65rem; font-size: 0.78rem; background: #dc2626; color: #fff; border: none; border-radius: 5px; cursor: pointer;" onclick="hapusRiwayatLatihan('${d.id_riwayat_latihan}')">Hapus</button>
                        </div>
                    `;
                }
            }
        ],
        searching: false,
        lengthChange: false,
        pageLength: 5
    });
}

// ---------------- DASHBOARD ADMIN (SB ADMIN 2 INSPIRED) ----------------
let adminTeamRadarChart = null;

function renderDashboardAdmin() {
    const userStr = sessionStorage.getItem('loggedInUser');
    const user = userStr ? JSON.parse(userStr) : null;
    if (user && user.role !== 'pelatih') return;

    // 1. Update nama pelatih di greeting
    const greetingEl = document.getElementById('dashCoachName');
    if (greetingEl && user.nama_pelatih) {
        greetingEl.innerText = user.nama_pelatih;
    }

    // 2. Total Atlet
    const totalAtletEl = document.getElementById('dashTotalAtlet');
    if (totalAtletEl && typeof dataAtlet !== 'undefined') {
        totalAtletEl.innerText = dataAtlet.length;
    }

    // 3. Sesi Selesai (latihan dengan nilai)
    const totalSesiEl = document.getElementById('dashTotalSesi');
    if (totalSesiEl && typeof dataLatihan !== 'undefined') {
        const dinilaiCount = dataLatihan.filter(d => d.status !== 'diajukan').length;
        totalSesiEl.innerText = dinilaiCount;
    }

    // 4. Pending Evaluasi
    const pendingEvaluasiEl = document.getElementById('dashPendingEvaluasi');
    const pendingData = (typeof dataLatihan !== 'undefined') ? dataLatihan.filter(d => d.status === 'diajukan') : [];
    if (pendingEvaluasiEl) {
        pendingEvaluasiEl.innerText = pendingData.length;
    }

    // 5. Countdown Porprov
    const countdownEl = document.getElementById('dashCountdown');
    if (countdownEl) {
        const target = new Date("2026-11-01T08:00:00").getTime();
        const diff = target - new Date().getTime();
        const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
        countdownEl.innerText = days;
    }

    // 6. Render Tabel Mini Antrean Pengajuan Latihan
    const tableContainer = document.getElementById('dashPendingTableBody');
    if (tableContainer) {
        if (pendingData.length === 0) {
            tableContainer.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; color: var(--text-light); padding: 1.8rem;">
                        🎉 Tidak ada pengajuan latihan yang menunggu evaluasi saat ini. Semua telah dinilai!
                    </td>
                </tr>
            `;
        } else {
            tableContainer.innerHTML = pendingData.slice(0, 5).map((row) => {
                const atlet = dataAtlet.find(a => a.id_atlet === row.id_atlet);
                const nama = atlet ? atlet.nama_atlet : 'Atlet Unknown';
                return `
                    <tr>
                        <td style="font-weight: 600;">${row.tanggal_latihan || '-'}</td>
                        <td style="font-weight: 600; color: var(--secondary);">${nama}</td>
                        <td>${row.materi_latihan || '-'}</td>
                        <td><span class="badge" style="background: #fef3c7; color: #b45309; font-weight: 700; padding: 3px 8px; border-radius: 6px; font-size: 0.78rem;">Menunggu</span></td>
                        <td>
                            <button class="btn" style="padding: 0.35rem 0.8rem; font-size: 0.8rem; background: var(--primary);" onclick="openPelatihLatihanModal('${row.id_latihan}')">
                                Evaluasi
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');
        }
    }

    // 7. Render Team Radar Chart (Soft Tennis Skill Pillars)
    const ctxRadar = document.getElementById('dashTeamRadarChart');
    if (ctxRadar) {
        if (adminTeamRadarChart) {
            adminTeamRadarChart.destroy();
        }

        const categories = ['Forehand', 'Backhand', 'Service', 'Volley', 'Slice', 'Fisik'];
        const values = [4.2, 3.8, 4.0, 3.6, 3.9, 4.5]; // Metrik tim representatif

        adminTeamRadarChart = new Chart(ctxRadar, {
            type: 'radar',
            data: {
                labels: categories,
                datasets: [
                    {
                        label: 'Rata-rata Tim Saat Ini',
                        data: values,
                        backgroundColor: 'rgba(78, 115, 223, 0.25)',
                        borderColor: '#4e73df',
                        borderWidth: 2,
                        pointBackgroundColor: '#4e73df',
                        pointBorderColor: '#fff',
                        pointHoverBackgroundColor: '#fff',
                        pointHoverBorderColor: '#4e73df'
                    },
                    {
                        label: 'Target Standar Porprov Emas',
                        data: [4.8, 4.5, 4.8, 4.5, 4.5, 5.0],
                        backgroundColor: 'rgba(28, 200, 138, 0.1)',
                        borderColor: '#1cc88a',
                        borderWidth: 2,
                        borderDash: [4, 4],
                        pointBackgroundColor: '#1cc88a'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: '#e2e8f0' },
                        grid: { color: '#f1f5f9' },
                        suggestedMin: 0,
                        suggestedMax: 5,
                        ticks: { stepSize: 1, backdropColor: 'transparent', font: { size: 10 } }
                    }
                },
                plugins: {
                    legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 11 } } }
                }
            }
        });
    }

    updateBadgeNotifEvaluasi();
}

const originalNavigateTo = navigateTo;
navigateTo = function(targetId) {
    originalNavigateTo(targetId);
    if (targetId === 'dashboard-admin') {
        renderDashboardAdmin();
    } else if (targetId === 'manajemen-atlet') {
        renderTabelManajemenAtlet();
    } else if (targetId === 'manajemen-nilai') {
        renderTabelManajemenNilai();
    } else if (targetId === 'profil') {
        const userStr = sessionStorage.getItem('loggedInUser');
        if (userStr) {
            const user = JSON.parse(userStr);
            if (user.role !== 'pelatih' && document.getElementById('profilNilaiWrapper')) {
                document.getElementById('profilNilaiWrapper').style.display = 'none';
            }
        }
    }
};

function cekTeknik(int){
    switch(int){
        case 5 :
        return "Pukulan sangat akurat dan konsisten";
        break;
        case 4 :
        return "Pukulan cukup akurat";
        break;
        case 3 :
        return "Pukulan cukup namun kurang konsisten";
        break;
        case 2 :
        return "Pukulan kurang tepat";
        break;
        default :
        return "Pukulan tidak tepat";
        break;
    }
}

function cekFisik(int){
    switch(int){
        case 5 :
        return "Sangat Baik";
        break;
        case 4 :
        return "Baik";
        break;
        case 3 :
        return "Cukup";
        break;
        case 2 :
        return "Kurang";
        break;
        default :
        return "Sangat Kurang";
        break;
    }
}

function cekMental(int){
    switch(int){
        case 5 :
        return "Kondisi Puncak / Prima";
        break;
        case 4 :
        return "Fokus terkontrol";
        break;
        case 3 :
        return "Kurang Fokus";
        break;
        case 2 :
        return "Gelisah / Cemas";
        break;
        default :
        return "Kelelahan Mental";
        break;
    }
}

function cekIntensitas(int){
    if(int >= 0) {
        return "Sangat Ringan";
    }
    else if (int >= 2) {
        return "Ringan";
    }
    else if (int >= 4) {
        return "Sedang-Ringan";
    }
    else if (int >= 5) {
        return "Sedang";
    }
    else if (int >= 7) {
        return "Keras";
    }
    else if (int >= 8) {
        return "Sangat Keras";
    }
    else if (int >= 10) {
        return "Maksimal";
    }
}
