/**
 * Katalog 13 Variasi Latihan Fisik Soft Tennis (Opsi A — 6 Kategori Biomotor Pembimbing)
 * Setiap item memiliki 5 atribut wajib Pembimbing + slot kosong gambar_latihan & video_latihan.
 * Modular: dapat langsung di-import ke aplikasi utama.
 */

const kategoriFisik = [
    { id: 'Kelincahan', nama: 'Kelincahan (Agility)', ikon: '⚡', warna: '#0284c7', deskripsi: 'Kemampuan mengubah arah gerak dengan cepat dan stabil di seluruh sisi lapangan.' },
    { id: 'Daya Tahan', nama: 'Daya Tahan (Endurance)', ikon: '🫀', warna: '#059669', deskripsi: 'Fondasi stamina aerobik dan anaerobik untuk mempertahankan kualitas reli hingga akhir set.' },
    { id: 'Kecepatan', nama: 'Kecepatan (Speed)', ikon: '🚀', warna: '#dc2626', deskripsi: 'Akselerasi langkah awal, kecepatan reaksi, dan transisi cepat baseline menuju net.' },
    { id: 'Fleksibilitas', nama: 'Fleksibilitas (Flexibility)', ikon: '🧘', warna: '#7c3aed', deskripsi: 'Rentang gerak sendi bahu, pinggul, dan ankle serta pencegahan cedera otot.' },
    { id: 'Power', nama: 'Power (Daya Ledak)', ikon: '💥', warna: '#d97706', deskripsi: 'Kombinasi kekuatan dan kecepatan untuk pukulan bertenaga dan tolakan eksplosif.' },
    { id: 'Kekuatan', nama: 'Kekuatan (Strength)', ikon: '💪', warna: '#1e3a8a', deskripsi: 'Kekuatan otot tungkai, stabilitas inti (core), dan penopang posisi lunge saat bertanding.' }
];

const dataLatihanFisik = [
    // ==================== 1. KELINCAHAN (2) ====================
    {
        id_latihan: 'fisik_01',
        kategori: 'Kelincahan',
        nama_latihan: 'Shuttle Run Menyamping (Lateral Court Shuttle)',
        tujuan_latihan: 'Meningkatkan kelincahan gerak lateral, kecepatan akselerasi-deselerasi, serta daya tahan interval untuk menjangkau bola di sisi kiri dan kanan lapangan saat reli berlangsung.',
        alat_latihan: 'Cone atau marker (4 buah), meteran/patokan garis lapangan (jarak 6–10 m), dan stopwatch.',
        gerak_latihan: 'Gerakan side-shuffle menyamping rendah dengan pusat gravitasi stabil, sentuh penanda dengan satu tangan, lalu perubahan arah eksplosif kembali ke titik awal.',
        dosis_latihan: '3–5 set × 20–40 detik kerja | Istirahat 60–90 detik antar set | RPE 6–8',
        cara_melakukan: [
            'Pasang dua penanda berjarak sekitar 6–10 meter (sesuaikan dengan tingkat kebugaran dan ruang gerak).',
            'Mulai dari posisi ready stance (lutut sedikit ditekuk, berat badan bertumpu pada telapak kaki depan) di garis awal.',
            'Bergerak menyamping (side-shuffle) atau lari cepat menuju penanda seberang, sentuh lantai atau penanda dengan satu tangan sambil menurunkan pusat gravitasi, lalu berbalik arah kembali ke garis awal.',
            'Pertahankan dada tetap tegak dan pandangan ke depan; ulangi selama 20–40 detik per set (3–5 set) dengan waktu istirahat 60–90 detik antar set.'
        ],
        gambar_latihan: 'assets/fisik_01.jpg',
        video_latihan: 'video/fisik_01.mp4',
        sumber_video: 'YouTube - Coach Brian Lebo (@coachbrianlebo3493)',
        url_video_sumber: 'https://www.youtube.com/watch?v=omvckxoF9OI',
        sumber: 'latihan fisik.docx'
    },
    {
        id_latihan: 'fisik_02',
        kategori: 'Kelincahan',
        nama_latihan: 'Split-Step + Lateral Shuffle to Stick',
        tujuan_latihan: 'Melatih ketepatan waktu split-step sebelum bola dipukul lawan, pengereman lateral yang aman bagi lutut/ankle, serta kesiapan memukul dari posisi seimbang.',
        alat_latihan: 'Cone/marker (jarak 2–3 meter ke kiri dan kanan) dan permukaan lapangan rata.',
        gerak_latihan: 'Lompatan kecil split-step mendarat elastis di ujung kaki, dilanjutkan 2–3 langkah lateral shuffle cepat lalu berhenti stabil (stick) selama 1–2 detik.',
        dosis_latihan: '3–4 set × 3–4 rep/sisi | Istirahat 60–90 detik | RPE 6–7',
        cara_melakukan: [
            'Berdiri di tengah di antara dua cone berjarak 2–3 meter di sisi kiri dan kanan.',
            'Lakukan split-step ringan (lompatan rendah dengan kaki sedikit melebar dari bahu) saat aba-aba suara atau isyarat tangan pelatih.',
            'Segera lakukan lateral shuffle cepat menuju cone kiri atau kanan tanpa menyilangkan kaki.',
            'Berhenti penuh (stick) dalam posisi kuda-kuda rendah stabil selama 1–2 detik, lalu kembali ke tengah dan ulangi ke sisi berlawanan.'
        ],
        gambar_latihan: 'assets/fisik_02.jpg',
        video_latihan: 'video/fisik_02.mp4',
        sumber_video: 'YouTube - Top Tennis Training - Pro Tennis Lessons (@TopTennisTrainingOfficial)',
        url_video_sumber: 'https://www.youtube.com/watch?v=J1UhPl1UrYs',
        sumber: 'Program Latihan Fisik Soft Tennis.md (#6)'
    },

    // ==================== 2. DAYA TAHAN (2) ====================
    {
        id_latihan: 'fisik_03',
        kategori: 'Daya Tahan',
        nama_latihan: 'Lompat Tali Ritme Terkendali (Jump Rope)',
        tujuan_latihan: 'Membangun daya tahan kardiovaskular, elastisitas pergelangan kaki (ankle stiffness), dan ritme langkah yang ringan sepanjang pertandingan.',
        alat_latihan: 'Tali lompat (skipping rope) sesuai tinggi badan, sepatu olahraga yang mendukung, dan permukaan rata.',
        gerak_latihan: 'Lompatan vertikal rendah (2–3 cm) berirama konstan menggunakan putaran pergelangan tangan dengan pendaratan lembut pada bagian depan telapak kaki.',
        dosis_latihan: '3–4 set × 1–2 menit | Istirahat 45–60 detik antar set | RPE 6–7',
        cara_melakukan: [
            'Pegang ujung gagang tali di samping pinggul dengan siku dekat ke sisi tubuh.',
            'Putar tali menggunakan gerakan pergelangan tangan (bukan ayunan lengan lebar) dan lakukan lompatan rendah sekitar 2–3 cm dari permukaan.',
            'Mendaratlah secara lembut pada bagian depan telapak kaki (balls of the feet) dengan lutut sedikit mengeper.',
            'Atur pola napas agar tetap stabil; lakukan 1–2 menit per set (3–4 set) dengan istirahat 45–60 detik.'
        ],
        gambar_latihan: 'assets/fisik_03.jpg',
        video_latihan: 'video/fisik_03.mp4',
        sumber_video: 'YouTube - Well+Good (@Wellandgood)',
        url_video_sumber: 'https://www.youtube.com/watch?v=u3zgHI8QnqE',
        sumber: 'latihan fisik.docx'
    },
    {
        id_latihan: 'fisik_04',
        kategori: 'Daya Tahan',
        nama_latihan: 'Interval Shuttle Pendek & 20m Bleep Test',
        tujuan_latihan: 'Mengembangkan kapasitas aerobik (VO2Max) dan daya tahan anaerobik berulang yang menyerupai rasio kerja-istirahat reli pertandingan soft tennis.',
        alat_latihan: 'Cone/garis 20 meter, audio/speaker 20m Bleep Test (saat tes berkala), dan stopwatch.',
        gerak_latihan: 'Lari bolak-balik interval intensitas terukur (20 detik kerja : 40–80 detik jalan pemulihan, atau mengikuti tempo bunyi beep pada 20m Bleep Test).',
        dosis_latihan: '5–7 rep × 20 detik kerja / 60–80 detik jalan (atau protokol 20m Bleep Test berkala) | RPE 7–8',
        cara_melakukan: [
            'Tentukan lintasan lurus berjarak 15–20 meter di lapangan dengan penanda jelas di kedua ujung.',
            'Untuk sesi interval: lari bolak-balik dengan tempo cepat selama 20 detik, lalu berjalan santai 60–80 detik untuk pemulihan aktif.',
            'Untuk sesi tes berkala (Initial/Mid/Final Test): berlari bolak-balik sejauh 20 meter mengikuti irama audio 20m Bleep Test hingga batas maksimal atlet.',
            'Catat jumlah level/shuttle atau rata-rata RPE setelah sesi selesai untuk pemantauan progres.'
        ],
        gambar_latihan: 'assets/fisik_04.jpg',
        video_latihan: 'video/fisik_04.mp4',
        sumber_video: 'YouTube - Seconds Interval Timer (@SecondsIntervalTimer)',
        url_video_sumber: 'https://www.youtube.com/watch?v=WVXTMqpPkj0',
        sumber: 'Program Latihan Fisik Soft Tennis.md (#17) & Periodisasi'
    },

    // ==================== 3. KECEPATAN (2) ====================
    {
        id_latihan: 'fisik_05',
        kategori: 'Kecepatan',
        nama_latihan: 'Akselerasi Sprint Pendek 5–15 m + Rem + Backpedal',
        tujuan_latihan: 'Meningkatkan daya ledak akselerasi langkah pertama untuk mengejar bola pendek/dropshot, kemampuan deselerasi aman, serta pemulihan posisi mundur.',
        alat_latihan: 'Cone/marker pada jarak 5 m, 10 m, dan 15 m serta stopwatch.',
        gerak_latihan: 'Start ledakan ke depan dengan dorongan tubuh condong, pengereman terkendali dalam 2–3 langkah pendek, lalu backpedal cepat kembali ke garis awal.',
        dosis_latihan: '4–6 repetisi × 5–15 m | Istirahat jalan balik + 60 detik | Intensitas 75–90% (RPE 7–8)',
        cara_melakukan: [
            'Berdiri di garis start (baseline) dalam posisi siap bertanding dengan berat badan condong sedikit ke depan.',
            'Lakukan akselerasi sprint maksimal ke depan sejauh 5–15 meter menuju cone target.',
            'Lakukan pengereman terkendali dengan menurunkan pinggul dan langkah pendek tepat di garis target tanpa terpeleset.',
            'Segera bergerak mundur (backpedal) atau side-step kembali ke posisi awal, istirahat penuh 60 detik sebelum repetisi berikutnya.'
        ],
        gambar_latihan: 'assets/fisik_05.jpg',
        video_latihan: 'video/fisik_05.mp4',
        sumber_video: 'YouTube - EARTHSTRONG TRAINING (@CoachBrix)',
        url_video_sumber: 'https://www.youtube.com/watch?v=WVmGIlxUMLU',
        sumber: 'Program Latihan Fisik Soft Tennis.md (#8) & program Fisil 1-1.docx (Hari 1 Feb)'
    },
    {
        id_latihan: 'fisik_06',
        kategori: 'Kecepatan',
        nama_latihan: 'Reaksi Start & Transisi Cepat Baseline–Net',
        tujuan_latihan: 'Melatih kecepatan reaksi terhadap stimulus visual/suara pelatih dan kecepatan transisi dari garis belakang ke posisi serang depan net (volley/smash).',
        alat_latihan: 'Lapangan soft tennis, raket (opsional shadow swing), dan 2–3 cone area net.',
        gerak_latihan: 'Reaksi spontan dari split-step pada baseline menuju area depan net secepat mungkin, berhenti seimbang melakukan gerak volley/smash bayangan, lalu recovery.',
        dosis_latihan: '3–4 set × 4–6 repetisi | Istirahat 60–90 detik antar set | Intensitas 80–85%',
        cara_melakukan: [
            'Ambil posisi siap di belakang garis baseline sambil memegang raket (atau tanpa raket saat fase awal).',
            'Begitu pelatih memberi aba-aba suara atau isyarat arah tangan (kiri/kanan/depan net), segera lakukan split-step dan sprint menuju cone di area service line / net.',
            'Berhenti stabil dan lakukan gerak ayunan volley atau smash bayangan dengan postur seimbang.',
            'Kembali jogging ringan ke baseline dan tunggu pemulihan napas sebelum repetisi berikutnya.'
        ],
        gambar_latihan: 'assets/fisik_06.jpg',
        video_latihan: 'video/fisik_06.mp4',
        sumber_video: 'YouTube - Online Tennis Instruction (@OnlineTennisInstruction)',
        url_video_sumber: 'https://www.youtube.com/watch?v=D3yagun47-4',
        sumber: 'program Fisil 1-1.docx (Hari 6 & 8 Feb)'
    },

    // ==================== 4. FLEKSIBILITAS (2) ====================
    {
        id_latihan: 'fisik_07',
        kategori: 'Fleksibilitas',
        nama_latihan: 'Mobilitas Dinamis Sendi (Ankle, Pinggul, Torakal, Bahu)',
        tujuan_latihan: 'Mempersiapkan rentang gerak sendi secara aktif, meningkatkan suhu otot, dan melancarkan rotasi bahu-pinggul sebelum memasuki latihan inti.',
        alat_latihan: 'Area lapangan datar dan matras olahraga (opsional).',
        gerak_latihan: 'Rangkaian gerak dinamis terkontrol meliputi arm circles, leg swings depan-samping, hip openers (world greatest stretch), dan rotasi torakal.',
        dosis_latihan: '8–10 menit di awal sesi | 8–10 repetisi per gerakan | RPE 3–4 (ringan)',
        cara_melakukan: [
            'Awali dengan jalan cepat atau jogging ringan selama 2–3 menit mengelilingi lapangan.',
            'Lakukan putaran lengan (arm circles) kecil ke besar ke depan dan belakang masing-masing 10 repetisi.',
            'Lakukan ayunan kaki (leg swings) ke depan-belakang dan menyamping masing-masing 8–10 kali per kaki sambil menjaga keseimbangan.',
            'Lanjutkan dengan hip openers (lunge rendah disertai rotasi dada ke atas) 6–8 kali per sisi dan mobilitas pergelangan kaki sebelum masuk latihan utama.'
        ],
        gambar_latihan: 'assets/fisik_07.jpg',
        video_latihan: 'video/fisik_07.mp4',
        sumber_video: 'YouTube - Squat University (@SquatUniversity)',
        url_video_sumber: 'https://www.youtube.com/watch?v=-CiWQ2IvY34',
        sumber: 'latihan fisik.docx (Catatan Tambahan) & .md (Pemanasan)'
    },
    {
        id_latihan: 'fisik_08',
        kategori: 'Fleksibilitas',
        nama_latihan: 'Peregangan Statis & Band External Rotation Bahu',
        tujuan_latihan: 'Memulihkan kelenturan otot tungkai/pinggul pasca-latihan sekaligus menjaga kesehatan rotator cuff bahu dominan agar terhindar dari cedera servis/smash.',
        alat_latihan: 'Matras olahraga, resistance band ringan, dan handuk kecil (diselipkan di sisi rusuk).',
        gerak_latihan: 'Rotasi eksternal bahu 0° terkendali menggunakan resistance band (tempo 2-1-3) dilanjutkan peregangan statis betis, fleksor pinggul, hamstring, dan punggung.',
        dosis_latihan: 'Band ER: 2 set × 12–15 rep/sisi (RPE 5–6) | Peregangan statis: tahan 20–30 detik/otot (5–8 menit)',
        cara_melakukan: [
            'Untuk pencegahan cedera bahu: berdiri tegak dengan siku menempel di samping tubuh (selipkan handuk kecil di antara siku dan rusuk) dan pegang resistance band.',
            'Putar lengan bawah menjauh ke luar secara perlahan (2 detik keluar, tahan 1 detik, 3 detik kembali) sebanyak 12–15 repetisi per sisi tanpa mengangkat bahu.',
            'Lanjutkan pendinginan dengan peregangan statis otot betis, paha depan, hamstring, fleksor pinggul, dan dada-punggung masing-masing ditahan 20–30 detik.',
            'Atur pernapasan lambat dan hindari peregangan bahu yang dipaksakan hingga menimbulkan nyeri tajam.'
        ],
        gambar_latihan: 'assets/fisik_08.jpg',
        video_latihan: 'video/fisik_08.mp4',
        sumber_video: 'YouTube - Momenta Chiropractic (@momentachiropractic)',
        url_video_sumber: 'https://www.youtube.com/watch?v=8UZT_SElGlc',
        sumber: 'latihan fisik.docx & Program Latihan Fisik Soft Tennis.md (#14 & Pendinginan)'
    },

    // ==================== 5. POWER (2) ====================
    {
        id_latihan: 'fisik_09',
        kategori: 'Power',
        nama_latihan: 'Lemparan Medicine Ball Rotasi (Rotational Medicine Ball Throw)',
        tujuan_latihan: 'Mengembangkan daya ledak rotasi batang tubuh (trunk rotational power) serta koordinasi pinggul dan bahu yang berperan penting pada kecepatan ayunan raket dan servis.',
        alat_latihan: 'Medicine ball berbobot ringan hingga sedang (2–4 kg) dan dinding yang kokoh atau area lapang berpasangan.',
        gerak_latihan: 'Putaran eksplosif berurutan dari tungkai, pinggul, hingga batang tubuh untuk melempar medicine ball ke samping target dengan kecepatan tinggi namun terkontrol.',
        dosis_latihan: '3 set × 6–10 lemparan/sisi | Istirahat 60–90 detik antar set | RPE 7–8',
        cara_melakukan: [
            'Berdiri menyamping terhadap dinding atau target dengan kaki selebar bahu dan lutut sedikit ditekuk.',
            'Pegang medicine ball di dekat pinggul sisi luar, lalu putar pinggul dan batang tubuh ke arah target sambil melempar bola dengan gerakan eksplosif namun terkontrol.',
            'Tangkap pantulan bola (jika menggunakan dinding) atau ambil kembali dengan postur aman, lalu ulangi.',
            'Lakukan 6–10 lemparan per sisi selama 3 set dengan istirahat 60–90 detik; fokus pada kecepatan lemparan, bukan menambah beban terlalu berat.'
        ],
        gambar_latihan: 'assets/fisik_09.jpg',
        video_latihan: 'video/fisik_09.mp4',
        sumber_video: 'YouTube - Muscle & Motion (@MuscleandMotion)',
        url_video_sumber: 'https://www.youtube.com/watch?v=862y57v-u5k',
        sumber: 'latihan fisik.docx'
    },
    {
        id_latihan: 'fisik_10',
        kategori: 'Power',
        nama_latihan: 'Countermovement Jump to Stick & Lateral Bound',
        tujuan_latihan: 'Melatih daya ledak vertikal (untuk lompatan smash/servis) dan daya ledak tolakan menyamping (untuk menjangkau bola lebar) dengan kontrol pendaratan yang aman.',
        alat_latihan: 'Area permukaan rata yang tidak licin (lapangan/rumput sintetis) dan sepatu olahraga.',
        gerak_latihan: 'Tolakan lompat vertikal (CMJ) atau lompat satu kaki menyamping (lateral bound) secara eksplosif lalu mendarat senyap dan stabil (stick) selama 2 detik.',
        dosis_latihan: '3 set × 3–4 repetisi (atau 3 rep/sisi untuk lateral bound) | Istirahat 90–120 detik | RPE 7–8',
        cara_melakukan: [
            'Berdiri dengan kaki selebar bahu, tekuk lutut dan pinggul cepat (countermovement) sambil mengayun lengan ke belakang.',
            'Lompat setinggi mungkin ke atas (CMJ) atau tolak kuat menyamping ke satu sisi (lateral bound).',
            'Mendaratlah dengan lembut dan senyap pada posisi setengah jongkok stabil (lutut sejajar jari kaki, tidak ambruk ke dalam) dan tahan (stick) selama 2 detik.',
            'Berhenti atau kurangi set apabila tinggi lompatan menurun drastis atau pendaratan mulai berisik/tidak stabil.'
        ],
        gambar_latihan: 'assets/fisik_10.jpg',
        video_latihan: 'video/fisik_10.mp4',
        sumber_video: 'YouTube - Pat Cormier (@patcormier7849)',
        url_video_sumber: 'https://www.youtube.com/watch?v=o3RHQZZ3ocU',
        sumber: 'Program Latihan Fisik Soft Tennis.md (#4 & #7)'
    },

    // ==================== 6. KEKUATAN (3 — SEMUA ASLI OWNER) ====================
    {
        id_latihan: 'fisik_11',
        kategori: 'Kekuatan',
        nama_latihan: 'Split Squat Bergantian (Alternating Split Squat)',
        tujuan_latihan: 'Menguatkan otot paha depan (quadriceps), bokong (gluteus), dan stabilitas lutut untuk menopang posisi lunge serta jangkauan bola yang jauh.',
        alat_latihan: 'Matras olahraga (opsional), area datar yang cukup luas, dan dumbbell ringan (opsional progresi).',
        gerak_latihan: 'Penurunan pinggul lurus vertikal dalam posisi kuda-kuda split hingga sudut lutut mendekati 90°, diikuti dorongan kuat melalui telapak kaki depan.',
        dosis_latihan: '3 set × 8–12 repetisi/sisi | Tempo 2-1-1 | Istirahat 60–90 detik | RPE 6–7',
        cara_melakukan: [
            'Berdiri tegak, lalu langkahkan satu kaki ke depan dan satu kaki ke belakang dengan jarak sekitar satu langkah panjang, menjaga lebar kaki sejajar pinggul.',
            'Turunkan pinggul lurus ke bawah hingga lutut depan dan belakang mendekati sudut 90 derajat, pastikan lutut depan tidak mengarah ke dalam secara berlebihan.',
            'Dorong tubuh kembali ke posisi awal melalui telapak kaki depan sambil menjaga punggung tetap netral.',
            'Lakukan 8–12 repetisi per sisi selama 3 set dengan istirahat sekitar 60 detik antar set.'
        ],
        gambar_latihan: 'assets/fisik_11.jpg',
        video_latihan: 'video/fisik_11.mp4',
        sumber_video: 'YouTube - Get Exercise Confident (@GetExerciseConfident)',
        url_video_sumber: 'https://www.youtube.com/watch?v=la0pLPq-3A8',
        sumber: 'latihan fisik.docx'
    },
    {
        id_latihan: 'fisik_12',
        kategori: 'Kekuatan',
        nama_latihan: 'Step-Up Bangku Kokoh (Bench Step-Up)',
        tujuan_latihan: 'Meningkatkan kekuatan dan daya tahan otot kaki secara unilateral untuk mendukung akselerasi berulang dan perubahan ketinggian tubuh saat bermain.',
        alat_latihan: 'Bangku latihan atau plyo box yang kokoh dan tidak licin (tinggi setinggi lutut atau sedikit di bawahnya).',
        gerak_latihan: 'Dorongan naik satu kaki penuh di atas bangku tanpa menghentak kaki belakang, berdiri tegak stabil, lalu turun kembali secara terkendali.',
        dosis_latihan: '3 set × 10–14 repetisi/kaki | Istirahat 60 detik antar set | RPE 6–7',
        cara_melakukan: [
            'Berdiri menghadap bangku dengan kaki selebar pinggul.',
            'Letakkan seluruh telapak kaki kanan di atas bangku, lalu dorong tubuh naik hingga berdiri tegak di atas bangku tanpa menghentak.',
            'Turunkan kaki kiri kembali ke lantai secara terkendali, diikuti kaki kanan.',
            'Lakukan 10–14 repetisi per kaki selama 3 set dengan istirahat 60 detik.'
        ],
        gambar_latihan: 'assets/fisik_12.jpg',
        video_latihan: 'video/fisik_12.mp4',
        sumber_video: 'YouTube - Criticalbench (@Criticalbench)',
        url_video_sumber: 'https://www.youtube.com/watch?v=2Aql4qSJ9YY',
        sumber: 'latihan fisik.docx'
    },
    {
        id_latihan: 'fisik_13',
        kategori: 'Kekuatan',
        nama_latihan: 'Plank Bahu Menyilang (Plank Shoulder Tap)',
        tujuan_latihan: 'Melatih stabilitas otot inti (core) anti-rotasi dan ketahanan otot bahu agar transfer tenaga saat forehand, backhand, maupun smash tetap konsisten ketika mulai lelah.',
        alat_latihan: 'Matras olahraga dan permukaan datar.',
        gerak_latihan: 'Menahan posisi high plank lurus dari kepala hingga tumit sambil mengangkat satu tangan menyentuh bahu berlawanan secara bergantian tanpa pinggul bergoyang.',
        dosis_latihan: '3 set × 6–10 sentuhan/sisi | Istirahat 45–60 detik antar set | RPE 6–7',
        cara_melakukan: [
            'Mulai dari posisi high plank dengan telapak tangan tepat di bawah bahu dan kaki sedikit lebih lebar dari pinggul agar lebih stabil.',
            'Kencangkan otot perut dan bokong sehingga tubuh membentuk garis lurus dari kepala hingga tumit.',
            'Angkat satu tangan dan sentuh bahu sisi berlawanan secara perlahan tanpa membiarkan pinggul miring atau bergoyang, lalu turunkan kembali dan ganti sisi.',
            'Lakukan 6–10 sentuhan per sisi selama 3 set dengan istirahat 45–60 detik.'
        ],
        gambar_latihan: 'assets/fisik_13.jpg',
        video_latihan: 'video/fisik_13.mp4',
        sumber_video: 'YouTube - The Active Life (@TheActiveLife)',
        url_video_sumber: 'https://www.youtube.com/watch?v=8rgurWd-PB8',
        sumber: 'latihan fisik.docx'
    }
];
