// Toggle Server: Aktifkan localhost untuk pengembangan lokal, atau beri komentar untuk beralih ke server produksi
//const SERVER_BASE = 'http://localhost:3000';
const SERVER_BASE = 'https://mypjokserver.com/server/public';

const API_BASE = `${SERVER_BASE}/api`;
let dataMateriPenilaian = [];
let dataTesFisik = [];

function normalizeTesFisikRow(d) {
    if (!d || typeof d !== 'object') return d;
    if (d.vo2max !== null && d.vo2max !== undefined) d.vo2max = parseFloat(d.vo2max);
    if (d.agility_detik !== null && d.agility_detik !== undefined) d.agility_detik = parseFloat(d.agility_detik);
    if (d.power_meter !== null && d.power_meter !== undefined) d.power_meter = parseFloat(d.power_meter);
    if (d.strength_reps !== null && d.strength_reps !== undefined) d.strength_reps = parseInt(d.strength_reps, 10);
    if (d.speed_detik !== null && d.speed_detik !== undefined) d.speed_detik = parseFloat(d.speed_detik);
    if (d.flexibility_cm !== null && d.flexibility_cm !== undefined) d.flexibility_cm = parseFloat(d.flexibility_cm);
    return d;
}

async function fetchAllData() {
    if (typeof showLoading === 'function') showLoading();
    try {
        // Fetch Atlet
        const resAtlet = await fetch(`${API_BASE}/atlet`);
        if (resAtlet.ok) {
            const data = await resAtlet.json();
            // Parse JSON field for posisi_pemain if it's stored as string
            dataAtlet = data.map(atlet => {
                try {
                    if(typeof atlet.posisi_pemain === 'string' && atlet.posisi_pemain.startsWith('[')){
                        atlet.posisi_pemain = JSON.parse(atlet.posisi_pemain);
                    }
                } catch(e) {}
                return atlet;
            });
        } else {
            const errData = await resAtlet.json().catch(() => ({}));
            throw new Error(errData.error || `Gagal mengambil data atlet (${resAtlet.status})`);
        }

        // Fetch Pelatih
        const resPelatih = await fetch(`${API_BASE}/pelatih`);
        if (resPelatih.ok) {
            dataPelatih = await resPelatih.json();
        } else {
            const errData = await resPelatih.json().catch(() => ({}));
            throw new Error(errData.error || `Gagal mengambil data pelatih (${resPelatih.status})`);
        }

        // Fetch Latihan
        const resLatihan = await fetch(`${API_BASE}/latihan`);
        if (resLatihan.ok) {
            dataLatihan = await resLatihan.json();
            // Konversi tipe data numerik yang dari DB mungkin menjadi string
            dataLatihan.forEach(d => {
                if (d.target !== null) d.target = parseInt(d.target);
                if (d.jumlah !== null) d.jumlah = parseInt(d.jumlah);
                if (d.benar !== null) d.benar = parseInt(d.benar);
                if (d.salah !== null) d.salah = parseInt(d.salah);
                if (d.nilai !== null) d.nilai = parseInt(d.nilai);
            });
        }

        // Fetch Materi Latihan (Opsional, timpa array listMateriLatihan)
        const resMateri = await fetch(`${API_BASE}/materi_penilaian`);
        if (resMateri.ok) {
            const materiList = await resMateri.json();
            dataMateriPenilaian = materiList;
            listMateriLatihan = materiList.map(m => m.nama_materi);
        }

        // Fetch Riwayat Latihan (Evaluasi Pelatih Terstruktur)
        try {
            const resRiwayat = await fetch(`${API_BASE}/tabel_riwayat_latihan`);
            if (resRiwayat.ok) {
                const riwayatList = await resRiwayat.json();
                if (Array.isArray(riwayatList)) {
                    dataRiwayatLatihan = riwayatList;
                    dataRiwayatLatihan.forEach(d => {
                        if (d.id_materi !== null) d.id_materi = parseInt(d.id_materi);
                        if (d.intensitas !== null) d.intensitas = parseInt(d.intensitas);
                        if (d.fisik !== null) d.fisik = parseInt(d.fisik);
                        if (d.mental !== null) d.mental = parseInt(d.mental);
                        if (d.teknik !== null) d.teknik = parseInt(d.teknik);
                    });
                }
            }
        } catch (e) {
            console.warn("Gagal memuat tabel_riwayat_latihan:", e);
        }

        // Fetch Tes Fisik Berkala (Initial, Mid, Final Test)
        try {
            const resTesFisik = await fetch(`${API_BASE}/tabel_tes_fisik`);
            if (resTesFisik.ok) {
                const tesList = await resTesFisik.json();
                if (Array.isArray(tesList)) {
                    dataTesFisik = tesList.map(normalizeTesFisikRow);
                }
            }
        } catch (e) {
            console.warn("Gagal memuat tabel_tes_fisik:", e);
        }

        console.log("Data berhasil dimuat dari server!");
        
        // Update badge notifikasi jika login sebagai pelatih
        if (typeof updateBadgeNotifEvaluasi === 'function') {
            updateBadgeNotifEvaluasi();
        }
    } catch (error) {
        console.error("Gagal terhubung ke API Server:", error);
        if (typeof showNotification === 'function') {
            showNotification(error.message || "Gagal memuat data dari server.", "error");
        }
    } finally {
        if (typeof hideLoading === 'function') hideLoading();
    }
}

// --- CRUD HELPERS: TABEL TES FISIK BERKALA ---
async function requestTesFisikJson(url, options = {}) {
    const res = await fetch(url, options);
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
        throw new Error(body.error || `Permintaan tabel_tes_fisik gagal (${res.status})`);
    }
    return body;
}

/**
 * Ambil data tes fisik (opsional filter query: id_atlet, periode_tes, tanggal_tes, nama_atlet)
 */
async function getTesFisik(filters = {}) {
    const qs = new URLSearchParams();
    ['id_atlet', 'periode_tes', 'tanggal_tes', 'nama_atlet'].forEach(key => {
        if (filters[key] !== undefined && filters[key] !== null && String(filters[key]).trim() !== '') {
            qs.set(key, String(filters[key]).trim());
        }
    });
    const query = qs.toString();
    const url = `${API_BASE}/tabel_tes_fisik${query ? '?' + query : ''}`;
    const list = await requestTesFisikJson(url);
    const normalized = Array.isArray(list) ? list.map(normalizeTesFisikRow) : [];
    if (!query) dataTesFisik = normalized;
    return normalized;
}

/**
 * Ambil data tes fisik menggunakan endpoint path filter: /api/tabel_tes_fisik/where/{field}/{value}
 */
async function getTesFisikWhere(field, value) {
    const url = `${API_BASE}/tabel_tes_fisik/where/${encodeURIComponent(field)}/${encodeURIComponent(value)}`;
    const list = await requestTesFisikJson(url);
    return Array.isArray(list) ? list.map(normalizeTesFisikRow) : [];
}

/**
 * Ambil satu data tes fisik berdasarkan id_tes
 */
async function getTesFisikById(idTes) {
    const row = await requestTesFisikJson(`${API_BASE}/tabel_tes_fisik/${encodeURIComponent(idTes)}`);
    return normalizeTesFisikRow(row);
}

/**
 * Tambah data tes fisik baru (POST /api/tabel_tes_fisik)
 */
async function createTesFisik(payload) {
    const result = await requestTesFisikJson(`${API_BASE}/tabel_tes_fisik`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    await getTesFisik().catch(() => {});
    return result;
}

/**
 * Perbarui data tes fisik (PUT /api/tabel_tes_fisik/{id})
 */
async function updateTesFisik(idTes, payload) {
    const result = await requestTesFisikJson(`${API_BASE}/tabel_tes_fisik/${encodeURIComponent(idTes)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });
    await getTesFisik().catch(() => {});
    return result;
}

/**
 * Hapus data tes fisik (DELETE /api/tabel_tes_fisik/{id})
 */
async function deleteTesFisik(idTes) {
    const result = await requestTesFisikJson(`${API_BASE}/tabel_tes_fisik/${encodeURIComponent(idTes)}`, {
        method: 'DELETE'
    });
    await getTesFisik().catch(() => {});
    return result;
}

window.tesFisikApi = {
    getAll: getTesFisik,
    getWhere: getTesFisikWhere,
    getById: getTesFisikById,
    create: createTesFisik,
    update: updateTesFisik,
    remove: deleteTesFisik
};
