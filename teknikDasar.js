/**
 * Kurikulum 8 Teknik Dasar Soft Tennis (sesuai dokumen owner: peridelisasi grafik.docx & program Fisil 1-1.docx)
 * 8 Teknik: Forehand, Backhand, Servis, Drive Volley, Half Volley, Slice, Volley, Smash.
 *
 * Kompatibilitas:
 * - Mengikuti struktur objek dataMateri.js agar seluruh fungsi render (initMateri, openBab, renderMateriList,
 *   openMateriDetail, Fuse.js search, dan pemutar video) di index.html dapat dipakai ulang langsung.
 * - Menggunakan prefix ID unik ("td-*") agar tidak bentrok jika suatu saat digabung kembali dengan dataMateri.js lama.
 */

const dataTeknikDasarBab = [
    {
        "id_bab": "td-bab-groundstroke",
        "judul_bab": "Pukulan Dasar & Slice (Forehand, Backhand, Slice)"
    },
    {
        "id_bab": "td-bab-servis-smash",
        "judul_bab": "Servis & Pukulan Atas (Servis, Smash)"
    },
    {
        "id_bab": "td-bab-net",
        "judul_bab": "Permainan Net & Transisi (Volley, Drive Volley, Half Volley)"
    }
];

const dataTeknikDasar = [
    // ==================== 1. FOREHAND ====================
    {
        "bab": "td-bab-groundstroke",
        "id": "td-forehand",
        "judul": "1. Pukulan Forehand (Forehand Stroke)",
        "latihan": {
            "pemain": "1–2 pemain (drill individu / reli berpasangan)",
            "standar": "Fondasi utama reli baseline (Wajib dikuasai)",
            "level": "Pemula"
        },
        "praktik": {
            "tujuan": "Membangun pukulan dasar sisi dominan yang konsisten, bertenaga, dan terkontrol dengan pemanfaatan rantai kinetik (kaki, pinggul, bahu, lengan) pada bola karet soft tennis.",
            "keterangan": [
                "Pegangan (Grip): Gunakan pegangan Eastern atau Semi-Western agar kepala raket stabil untuk pukulan datar (flat drive) maupun topspin.",
                "Persiapan (Unit Turn): Lakukan split-step saat lawan memukul, segera putar bahu dan pinggul menyamping sambil menarik raket ke belakang lebih awal. Tangan non-dominan menunjuk ke arah datangnya bola untuk menjaga keseimbangan.",
                "Gerak Kaki & Transfer Berat: Posisikan tubuh dengan kuda-kuda netral atau semi-terbuka (semi-open stance), tekuk lutut rendah, lalu pindahkan berat badan dari kaki belakang ke kaki depan saat mengayun.",
                "Titik Perkenaan (Contact Point): Pukul bola di depan tubuh setinggi pinggang dengan pergelangan tangan kokoh namun rileks.",
                "Gerak Lanjutan (Follow-Through): Ayunkan raket dari rendah ke tinggi (low-to-high) untuk menghasilkan topspin terkontrol hingga raket berakhir melingkari bahu sisi berlawanan."
            ],
            "fokus_pelatih": "Pastikan tangan non-dominan melacak bola hingga sesaat sebelum perkenaan dan dorongan tenaga dimulai dari rotasi pinggul, bukan hanya ayunan lengan.",
            "sumber": "International Soft Tennis Federation (ISTF) Technical Coaching Guidelines & Korea Soft Tennis Association (KSTA)."
        },
        "foto": "",
        "video": [
            "video/4_bab0-6.mp4",
            "@KoreaSoftTennisAssociaiton"
        ]
    },

    // ==================== 2. BACKHAND ====================
    {
        "bab": "td-bab-groundstroke",
        "id": "td-backhand",
        "judul": "2. Pukulan Backhand (Backhand Stroke)",
        "latihan": {
            "pemain": "1–2 pemain (drill individu / reli berpasangan)",
            "standar": "Fondasi reli sisi non-dominan (Satu atau dua tangan)",
            "level": "Pemula"
        },
        "praktik": {
            "tujuan": "Menguasai pengembalian bola di sisi non-dominan dengan stabilitas pergelangan tangan, rotasi inti tubuh (core), dan arah bola yang akurat.",
            "keterangan": [
                "Pegangan (Grip): Gunakan pegangan Continental atau Eastern Backhand (untuk dua tangan, tangan non-dominan membantu menopang di atas pegangan utama untuk stabilitas ekstra).",
                "Persiapan (Shoulder Turn): Putar bahu hingga hampir tegak lurus terhadap net, tarik raket ke belakang dengan bahu dominan menghadap arah datangnya bola.",
                "Posisi Kaki: Melangkah masuk dengan kaki depan menuju arah bola sambil menjaga pusat gravitasi tetap rendah agar tidak terjepit oleh pantulan bola karet soft tennis.",
                "Titik Perkenaan (Contact Point): Lakukan kontak bola jauh di depan pinggul depan dengan lengan lurus/stabil saat perkenaan.",
                "Gerak Lanjutan (Follow-Through): Dorong raket memanjang ke arah target lalu akhiri dengan ayunan naik terkontrol melewati bahu sisi dominan."
            ],
            "fokus_pelatih": "Utamakan rotasi batang tubuh (core rotation) daripada hanya menarik dengan lengan. Pada tahap pemula–menengah, backhand dua tangan sangat dianjurkan untuk kestabilan sebelum variasi satu tangan.",
            "sumber": "International Soft Tennis Federation (ISTF) Coaching Framework & KSTA Basic Stroke Manual."
        },
        "foto": "",
        "video": [
            "video/4_bab0-7.mp4",
            "@KoreaSoftTennisAssociaiton"
        ]
    },

    // ==================== 3. SLICE ====================
    {
        "bab": "td-bab-groundstroke",
        "id": "td-slice",
        "judul": "3. Pukulan Slice / Cut (Backspin Stroke)",
        "latihan": {
            "pemain": "2 pemain (reli taktis & pendekatan net)",
            "standar": "Variasi ritme, pertahanan, dan approach shot",
            "level": "Menengah"
        },
        "praktik": {
            "tujuan": "Menghasilkan putaran balik (backspin/underspin) agar bola meluncur rendah setelah memantul, merusak ritme lawan, dan memberi waktu transisi bertahan maupun maju ke net.",
            "keterangan": [
                "Pegangan (Grip): Gunakan pegangan Continental agar permukaan senar raket terbuka secara alami saat perkenaan.",
                "Persiapan: Putar bahu menyamping dan angkat kepala raket sedikit lebih tinggi dari ketinggian datangnya bola (posisi high-to-low).",
                "Lintasan Ayunan: Ayunkan raket menyayat diagonal dari atas ke bawah melewati bagian belakang-bawah bola dengan gerakan memanjang ke depan (bukan menebas tajam ke bawah).",
                "Titik Perkenaan (Contact Point): Sentuh bola di depan tubuh dengan pergelangan tangan terkunci kokoh dan wajah raket sedikit terbuka.",
                "Gerak Lanjutan (Follow-Through): Lanjutkan ayunan lurus ke depan menuju target dengan ketinggian sejajar dada/bahu agar bola melewati net secara tipis dan meluncur rendah."
            ],
            "fokus_pelatih": "Hindari gerakan 'membacok' (chopping) terlalu curam ke bawah karena menyebabkan bola mati di net. Arahkan ayunan diagonal memanjang menembus bola.",
            "sumber": "ISTF Technical Rules & Panduan Teknik Dasar Soft Tennis / Tenis Lapangan."
        },
        "foto": "",
        "video": []
    },

    // ==================== 4. SERVIS ====================
    {
        "bab": "td-bab-servis-smash",
        "id": "td-servis",
        "judul": "4. Servis (Service / Serve)",
        "latihan": {
            "pemain": "1 pemain (latihan mandiri dengan target kotak servis)",
            "standar": "Pembuka poin wajib — akurasi, ritme & variasi putaran",
            "level": "Pemula"
        },
        "praktik": {
            "tujuan": "Mengawali setiap poin secara sah, konsisten, dan menekan lawan melalui koordinasi lemparan bola (toss), rantai kinetik tubuh, dan pronasi pergelangan tangan.",
            "keterangan": [
                "Pegangan & Posisi Awal: Gunakan pegangan Continental. Berdiri menyamping di belakang garis baseline dengan kaki depan mengarah diagonal ke tiang net dan berat badan seimbang.",
                "Lemparan Bola (Ball Toss): Lemparkan bola dengan lengan non-dominan lurus ke atas secara halus dan konsisten, sedikit di depan tubuh pada sisi pukulan (ketinggian nyaman untuk jangkauan maksimal).",
                "Posisi Trophy & Drop Raket: Saat bola naik, tekuk lutut dan turunkan kepala raket di belakang punggung (back-scratch position) sambil pinggul dan bahu bersiap mendorong ke atas.",
                "Titik Perkenaan (Impact): Tolak dari kaki ke atas dan pukul bola pada titik jangkauan tertinggi dengan lengan lurus penuh disertai pronasi pergelangan tangan.",
                "Gerak Lanjutan (Follow-Through): Biarkan raket meluncur alami ke sisi tubuh berlawanan, mendarat stabil dengan kaki depan, lalu segera masuk posisi siap (ready stance)."
            ],
            "fokus_pelatih": "Karena servis adalah satu-satunya pukulan yang sepenuhnya berada di bawah kendali pemain, prioritaskan konsistensi lemparan bola (toss) dan irama rantai kinetik dari pergelangan kaki hingga pergelangan tangan.",
            "sumber": "International Soft Tennis Federation (ISTF) & Korea Soft Tennis Association (KSTA)."
        },
        "foto": "",
        "video": [
            "video/3_bab0-3.mp4",
            "@KoreaSoftTennisAssociaiton"
        ]
    },

    // ==================== 5. SMASH ====================
    {
        "bab": "td-bab-servis-smash",
        "id": "td-smash",
        "judul": "5. Pukulan Smes (Overhead Smash)",
        "latihan": {
            "pemain": "2 pemain (umpan lob & eksekusi smash)",
            "standar": "Pukulan penyelesaian (finishing shot) terhadap bola lob",
            "level": "Menengah"
        },
        "praktik": {
            "tujuan": "Menyelesaikan poin secara agresif dan presisi terhadap bola lob tinggi lawan dengan penempatan kaki cepat, jangkauan vertikal penuh, dan pendaratan aman.",
            "keterangan": [
                "Pegangan (Grip): Gunakan pegangan Continental agar pergelangan tangan dapat melakukan lecutan (wrist snap) dan variasi arah sudut dengan leluasa.",
                "Penyesuaian Langkah (Footwork): Begitu melihat lob lawan, segera putar tubuh menyamping dan lakukan langkah menyamping/mundur cepat (side-shuffle / crossover step) untuk berada tepat di bawah lintasan jatuh bola.",
                "Pelacakan Bola: Angkat tangan non-dominan menunjuk lurus ke arah bola di udara sebagai penyeimbang dan pengukur jarak, sementara raket ditarik ke belakang kepala.",
                "Titik Perkenaan: Pukul bola di titik tertinggi di atas-depan kepala dengan lengan terentang penuh dan lecutan pergelangan tangan mengarah ke area kosong lapangan lawan.",
                "Pendaratan & Pemulihan: Mendarat seimbang dengan lutut mengeper (menjaga keamanan ankle dan lutut), lalu segera kembali ke posisi siap."
            ],
            "fokus_pelatih": "Kunci utama smash adalah penyesuaian footwork sebelum memukul agar bola tidak berada di belakang kepala. Jaga keseimbangan pendaratan untuk mencegah cedera tungkai bawah.",
            "sumber": "ISTF Instructional Guidelines & Korea Soft Tennis Association (KSTA)."
        },
        "foto": "",
        "video": [
            "video/4_bab0-9.mp4",
            "@KoreaSoftTennisAssociaiton"
        ]
    },

    // ==================== 6. VOLLEY ====================
    {
        "bab": "td-bab-net",
        "id": "td-volley",
        "judul": "6. Pukulan Voli (Forehand & Backhand Volley)",
        "latihan": {
            "pemain": "2 pemain (reli voli depan net / formasi ganda)",
            "standar": "Teknik kunci pemain depan (net player) pada soft tennis ganda",
            "level": "Pemula"
        },
        "praktik": {
            "tujuan": "Memotong lintasan bola lawan di udara sebelum memantul guna menutup sudut lapangan, mempercepat tempo permainan, dan mematikan poin di depan net.",
            "keterangan": [
                "Pegangan (Grip): Gunakan pegangan Continental agar dapat berpindah cepat antara forehand volley dan backhand volley tanpa mengubah pegangan.",
                "Posisi Siap & Split-Step: Berdiri dengan lutut rendah, raket di depan dada, dan lakukan split-step tepat saat lawan menyentuh bola.",
                "Gerakan Memukul (Step & Punch): Hindari ayunan ke belakang (backswing) yang lebar. Melangkahlah ke depan diagonal menuju bola dengan kaki berlawanan sambil mendorong/memblok bola secara singkat dan padat (punching motion).",
                "Posisi Kepala Raket: Pertahankan kepala raket berada di atas ketinggian pergelangan tangan dengan pergelangan terkunci kuat saat perkenaan di depan tubuh.",
                "Kontrol Arah: Gunakan tenaga pantulan dari bola lawan dan arahkan sudut wajah raket ke ruang kosong atau kaki lawan, lalu segera kembali ke posisi siap."
            ],
            "fokus_pelatih": "Dalam permainan ganda soft tennis, ajarkan prinsip 'step and punch' bukan mengayun lebar, serta jaga raket tetap di depan garis pandang mata.",
            "sumber": "ISTF Doubles Strategy Guidelines & Korea Soft Tennis Association (KSTA)."
        },
        "foto": "",
        "video": [
            "video/4_bab0-8.mp4",
            "@KoreaSoftTennisAssociaiton"
        ]
    },

    // ==================== 7. DRIVE VOLLEY ====================
    {
        "bab": "td-bab-net",
        "id": "td-drive-volley",
        "judul": "7. Pukulan Drive Volley (Swinging Volley)",
        "latihan": {
            "pemain": "2 pemain (umpan bola tanggung mid-court)",
            "standar": "Pukulan serang agresif di udara dari area tengah lapangan",
            "level": "Mahir"
        },
        "praktik": {
            "tujuan": "Memanfaatkan bola tanggung/mengambang dari lawan di udara (sebelum memantul) dengan ayunan penuh untuk menekan tempo dan memaksa lawan bertahan.",
            "keterangan": [
                "Identifikasi Bola: Pilih hanya bola tanggung yang melambung setinggi pinggang hingga bahu di area tengah lapangan (mid-court) — jangan memaksakan drive volley pada bola rendah.",
                "Persiapan Cepat: Putar bahu dengan ayunan belakang yang sedikit lebih ringkas dibanding groundstroke biasa sambil bergerak maju seimbang menuju titik kontak.",
                "Titik Perkenaan (Contact Point): Pukul bola di udara di depan tubuh sekitar ketinggian dada–bahu dengan akselerasi raket penuh dan topspin agar bola menukik masuk ke dalam garis.",
                "Keseimbangan Dinamis: Jaga kepala tetap tenang, pandangan terkunci pada bola saat impact, dan hindari tubuh jatuh ke samping.",
                "Follow-Through & Transisi: Akhiri ayunan penuh melewati bahu berlawanan sambil melanjutkan langkah ke depan untuk menutup area net."
            ],
            "fokus_pelatih": "Latih akurasi timing dan keseimbangan dinamis saat bergerak maju. Mulai dengan umpan lambung pelan sebelum masuk situasi reli cepat.",
            "sumber": "ISTF Advanced Stroke Coaching & Tennis Biomechanics Reference."
        },
        "foto": "",
        "video": []
    },

    // ==================== 8. HALF VOLLEY ====================
    {
        "bab": "td-bab-net",
        "id": "td-half-volley",
        "judul": "8. Pukulan Half Volley (Transition Shot)",
        "latihan": {
            "pemain": "2 pemain (drill transisi baseline–net)",
            "standar": "Teknik penyelamatan & transisi saat bola jatuh di dekat kaki",
            "level": "Menengah"
        },
        "praktik": {
            "tujuan": "Mengembalikan bola yang jatuh tepat di dekat kaki sesaat setelah memantul (rising ball) ketika pemain berada di area transisi menuju net.",
            "keterangan": [
                "Pegangan (Grip): Gunakan pegangan Continental agar wajah raket mudah terbuka dan stabil di posisi rendah.",
                "Rendahkan Pusat Gravitasi: Tekuk lutut dalam-dalam (get low to the ball) daripada sekadar membungkukkan punggung, sehingga mata lebih sejajar dengan titik pantulan bola.",
                "Persiapan Ringkas: Turunkan kepala raket rendah dekat permukaan lapangan tanpa ayunan belakang yang panjang.",
                "Titik Perkenaan (Short-Hop Contact): Sentuh bola sesaat tepat setelah memantul dari lapangan (ketika bola baru mulai naik) dengan pergelangan tangan lembut namun stabil (soft hands) dan wajah raket sedikit terbuka.",
                "Dorongan Terkendali: Lakukan dorongan pendek halus ke depan-atas agar bola melewati net secara aman, lalu segera lanjutkan langkah ke posisi net atau pulihkan posisi."
            ],
            "fokus_pelatih": "Kunci half volley adalah kesabaran, lutut yang benar-benar ditekuk rendah, dan gerakan raket ringkas. Hindari panik atau menyentak bola terlalu keras.",
            "sumber": "ISTF Technical Guidelines & Panduan Transisi Permainan Net Soft Tennis."
        },
        "foto": "",
        "video": []
    }
];

// Daftarkan mapping video lokal yang sudah ada agar otomatis diputar di #materi-detail
if (typeof sumberVideo !== 'undefined' && Array.isArray(sumberVideo)) {
    const tdVideoMappings = [
        {
            id_materi: "td-forehand",
            url_video: "video/4_bab0-6.mp4",
            sumber: "YouTube - 대한정구협회 (@KoreaSoftTennisAssociaiton)",
            keterangan: "Teknik Dasar — Pukulan Forehand (Forehand Stroke)"
        },
        {
            id_materi: "td-backhand",
            url_video: "video/4_bab0-7.mp4",
            sumber: "YouTube - 대한정구협회 (@KoreaSoftTennisAssociaiton)",
            keterangan: "Teknik Dasar — Pukulan Backhand (Backhand Stroke)"
        },
        {
            id_materi: "td-servis",
            url_video: "video/3_bab0-3.mp4",
            sumber: "YouTube - 대한정구협회 (@KoreaSoftTennisAssociaiton)",
            keterangan: "Teknik Dasar — Tahapan Gerak Servis (Service)"
        },
        {
            id_materi: "td-volley",
            url_video: "video/4_bab0-8.mp4",
            sumber: "YouTube - 대한정구협회 (@KoreaSoftTennisAssociaiton)",
            keterangan: "Teknik Dasar — Pukulan Voli (Volley)"
        },
        {
            id_materi: "td-smash",
            url_video: "video/4_bab0-9.mp4",
            sumber: "YouTube - 대한정구협회 (@KoreaSoftTennisAssociaiton)",
            keterangan: "Teknik Dasar — Pukulan Smes (Overhead Smash)"
        }
    ];
    tdVideoMappings.forEach(item => {
        if (!sumberVideo.find(v => v.id_materi === item.id_materi)) {
            sumberVideo.push(item);
        }
    });
}

// Re-assign ke dataTeknikDasar dinonaktifkan agar aplikasi menggunakan dataMateri.js lama sebagai default.
// Data dataTeknikDasarBab & dataTeknikDasar tetap dipertahankan di file ini sebagai failsafe jika dibutuhkan kembali.
// if (typeof dataBab !== 'undefined') {
//     window.dataBabLama = dataBab;
//     dataBab = dataTeknikDasarBab;
// }
// if (typeof dataMateri !== 'undefined') {
//     window.dataMateriLama = dataMateri;
//     dataMateri = dataTeknikDasar;
// }
