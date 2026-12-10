// Data Jadwal & Program Latihan Terstruktur (Juni - Oktober 2026 | 44 Sesi)
// Disinkronkan dari ekstraksi_jadwal-3.js dan Program_Latihan_Soft_Tennis_Porprov_2026.xlsx
// Senin: 16.00 - 18.00 (120 menit / 2 Jam) | Sabtu: 10.00 - 14.00 (240 menit / 4 Jam)

const dataJadwal = [
    {
        "id_jadwal": "jdwl_20260601",
        "no": 1,
        "minggu_ke": 1,
        "iso_week": "W23",
        "tanggal": "2026-06-01",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 1",
        "rpe_rata_rata": 5.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "utama": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan daya tahan jantung-paru (endurance), pengukuran VO2 Max dan ketahanan aerobik, serta kekuatan eksplosif (power) otot inti, bahu, dan lengan.\nFase: Preparation - General Prep (GP) (Mesocycle 1).\nFokus riwayat: Fisik (RPE rata-rata: 5.4/10)."
    },
    {
        "id_jadwal": "jdwl_20260606",
        "no": 2,
        "minggu_ke": 1,
        "iso_week": "W23",
        "tanggal": "2026-06-06",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 1",
        "rpe_rata_rata": 6.5,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
        "utama": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time) | Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan kelincahan langkah kaki, koordinasi, dan daya tahan, kekuatan otot penunjang ayunan raket, serta kontrol pantulan, sentuhan bola, dan konsistensi reli.\nFase: Preparation - General Prep (GP) (Mesocycle 1).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 6.5/10)."
    },
    {
        "id_jadwal": "jdwl_20260608",
        "no": 3,
        "minggu_ke": 2,
        "iso_week": "W24",
        "tanggal": "2026-06-08",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 1",
        "rpe_rata_rata": 5.6,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Endurance, Agility Footwork Cepat & Kalibrasi Gerak Dasar.",
        "utama": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time) | Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time) | Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kecepatan reaksi net dan konsistensi kontrol voli, konsistensi, kedalaman, dan akurasi pukulan dasar, serta penguasaan mekanika grip, ayunan, dan servis akurat.\nFase: Preparation - General Prep (GP) (Mesocycle 1).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 5.6/10)."
    },
    {
        "id_jadwal": "jdwl_20260613",
        "no": 4,
        "minggu_ke": 2,
        "iso_week": "W24",
        "tanggal": "2026-06-13",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 1",
        "rpe_rata_rata": 6.5,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Endurance & Agility Footwork (terintegrasi); Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
        "utama": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time) | Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time) | Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan ketepatan penempatan raket dan penyelesaian poin di net, serangan cepat di udara dengan kontrol topspin, serta variasi pukulan bertahan dan penempatan bola rendah.\nFase: Preparation - General Prep (GP) (Mesocycle 1).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 6.5/10)."
    },
    {
        "id_jadwal": "jdwl_20260615",
        "no": 5,
        "minggu_ke": 3,
        "iso_week": "W25",
        "tanggal": "2026-06-15",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 1",
        "rpe_rata_rata": 5.5,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "utama": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time) | Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kontrol bola transisi menuju area net, kekuatan dan daya tahan otot perut (core), serta penguatan punggung bawah untuk stabilitas postur.\nFase: Preparation - General Prep (GP) (Mesocycle 1).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 5.5/10)."
    },
    {
        "id_jadwal": "jdwl_20260620",
        "no": 6,
        "minggu_ke": 3,
        "iso_week": "W25",
        "tanggal": "2026-06-20",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 1",
        "rpe_rata_rata": 6.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "utama": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan stabilitas inti tubuh bagian bawah dan footwork, kekuatan otot tubuh bagian atas (upper body), serta evaluasi kelincahan, kecepatan reaksi, dan kemampuan gerak.\nFase: Preparation - General Prep (GP) (Mesocycle 1).\nFokus riwayat: Fisik (RPE rata-rata: 6.4/10)."
    },
    {
        "id_jadwal": "jdwl_20260622",
        "no": 7,
        "minggu_ke": 4,
        "iso_week": "W26",
        "tanggal": "2026-06-22",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 1",
        "rpe_rata_rata": 5.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "utama": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan daya tahan jantung-paru (endurance), pengukuran VO2 Max dan ketahanan aerobik, serta kekuatan eksplosif (power) otot inti, bahu, dan lengan.\nFase: Preparation - General Prep (GP) (Mesocycle 1).\nFokus riwayat: Fisik (RPE rata-rata: 5.4/10)."
    },
    {
        "id_jadwal": "jdwl_20260627",
        "no": 8,
        "minggu_ke": 4,
        "iso_week": "W26",
        "tanggal": "2026-06-27",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 1",
        "rpe_rata_rata": 6.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
        "utama": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time) | Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan kelincahan langkah kaki, koordinasi, dan daya tahan, kekuatan otot penunjang ayunan raket, serta kontrol pantulan, sentuhan bola, dan konsistensi reli.\nFase: Preparation - General Prep (GP) (Mesocycle 1).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 6.4/10)."
    },
    {
        "id_jadwal": "jdwl_20260629",
        "no": 9,
        "minggu_ke": 5,
        "iso_week": "W27",
        "tanggal": "2026-06-29",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 1",
        "rpe_rata_rata": 5.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Endurance, Agility Footwork Cepat & Kalibrasi Gerak Dasar.",
        "utama": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time) | Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time) | Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "[Initial Test]\nMengembangkan kecepatan reaksi net dan konsistensi kontrol voli, konsistensi, kedalaman, dan akurasi pukulan dasar, serta penguasaan mekanika grip, ayunan, dan servis akurat.\nFase: Preparation - General Prep (GP) (Mesocycle 1).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 5.4/10)."
    },
    {
        "id_jadwal": "jdwl_20260704",
        "no": 10,
        "minggu_ke": 5,
        "iso_week": "W27",
        "tanggal": "2026-07-04",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 1",
        "rpe_rata_rata": 6.7,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Endurance & Agility Footwork (terintegrasi); Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
        "utama": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time) | Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time) | Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan ketepatan penempatan raket dan penyelesaian poin di net, serangan cepat di udara dengan kontrol topspin, serta variasi pukulan bertahan dan penempatan bola rendah.\nFase: Preparation - General Prep (GP) (Mesocycle 2).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 6.7/10)."
    },
    {
        "id_jadwal": "jdwl_20260706",
        "no": 11,
        "minggu_ke": 6,
        "iso_week": "W28",
        "tanggal": "2026-07-06",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 2",
        "rpe_rata_rata": 5.5,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "utama": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time) | Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kontrol bola transisi menuju area net, kekuatan dan daya tahan otot perut (core), serta penguatan punggung bawah untuk stabilitas postur.\nFase: Preparation - General Prep (GP) (Mesocycle 2).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 5.5/10)."
    },
    {
        "id_jadwal": "jdwl_20260711",
        "no": 12,
        "minggu_ke": 6,
        "iso_week": "W28",
        "tanggal": "2026-07-11",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 2",
        "rpe_rata_rata": 6.3,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "utama": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan stabilitas inti tubuh bagian bawah dan footwork, kekuatan otot tubuh bagian atas (upper body), serta evaluasi kelincahan, kecepatan reaksi, dan kemampuan gerak.\nFase: Preparation - General Prep (GP) (Mesocycle 2).\nFokus riwayat: Fisik (RPE rata-rata: 6.3/10)."
    },
    {
        "id_jadwal": "jdwl_20260713",
        "no": 13,
        "minggu_ke": 7,
        "iso_week": "W29",
        "tanggal": "2026-07-13",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 2",
        "rpe_rata_rata": 5.5,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "utama": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan daya tahan jantung-paru (endurance), pengukuran VO2 Max dan ketahanan aerobik, serta kekuatan eksplosif (power) otot inti, bahu, dan lengan.\nFase: Preparation - General Prep (GP) (Mesocycle 2).\nFokus riwayat: Fisik (RPE rata-rata: 5.5/10)."
    },
    {
        "id_jadwal": "jdwl_20260718",
        "no": 14,
        "minggu_ke": 7,
        "iso_week": "W29",
        "tanggal": "2026-07-18",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 2",
        "rpe_rata_rata": 6.8,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
        "utama": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time) | Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan kelincahan langkah kaki, koordinasi, dan daya tahan, kekuatan otot penunjang ayunan raket, serta kontrol pantulan, sentuhan bola, dan konsistensi reli.\nFase: Preparation - General Prep (GP) (Mesocycle 2).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 6.8/10)."
    },
    {
        "id_jadwal": "jdwl_20260720",
        "no": 15,
        "minggu_ke": 8,
        "iso_week": "W30",
        "tanggal": "2026-07-20",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 2",
        "rpe_rata_rata": 5.7,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Endurance, Agility Footwork Cepat & Kalibrasi Gerak Dasar.",
        "utama": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time) | Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time) | Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kecepatan reaksi net dan konsistensi kontrol voli, konsistensi, kedalaman, dan akurasi pukulan dasar, serta penguasaan mekanika grip, ayunan, dan servis akurat.\nFase: Preparation - General Prep (GP) (Mesocycle 2).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 5.7/10)."
    },
    {
        "id_jadwal": "jdwl_20260725",
        "no": 16,
        "minggu_ke": 8,
        "iso_week": "W30",
        "tanggal": "2026-07-25",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 2",
        "rpe_rata_rata": 6.5,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Endurance & Agility Footwork (terintegrasi); Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
        "utama": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time) | Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time) | Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan ketepatan penempatan raket dan penyelesaian poin di net, serangan cepat di udara dengan kontrol topspin, serta variasi pukulan bertahan dan penempatan bola rendah.\nFase: Preparation - General Prep (GP) (Mesocycle 2).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 6.5/10)."
    },
    {
        "id_jadwal": "jdwl_20260727",
        "no": 17,
        "minggu_ke": 9,
        "iso_week": "W31",
        "tanggal": "2026-07-27",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 2",
        "rpe_rata_rata": 5.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "utama": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time) | Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kontrol bola transisi menuju area net, kekuatan dan daya tahan otot perut (core), serta penguatan punggung bawah untuk stabilitas postur.\nFase: Preparation - General Prep (GP) (Mesocycle 2).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 5.4/10)."
    },
    {
        "id_jadwal": "jdwl_20260801",
        "no": 18,
        "minggu_ke": 9,
        "iso_week": "W31",
        "tanggal": "2026-08-01",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - General Prep (GP)",
        "mesosiklus": "Mesocycle 2",
        "rpe_rata_rata": 7.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "utama": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan stabilitas inti tubuh bagian bawah dan footwork, kekuatan otot tubuh bagian atas (upper body), serta evaluasi kelincahan, kecepatan reaksi, dan kemampuan gerak.\nFase: Preparation - Specific Prep (SP) (Mesocycle 3).\nFokus riwayat: Fisik (RPE rata-rata: 7.4/10)."
    },
    {
        "id_jadwal": "jdwl_20260803",
        "no": 19,
        "minggu_ke": 10,
        "iso_week": "W32",
        "tanggal": "2026-08-03",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 3",
        "rpe_rata_rata": 6.7,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "utama": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan daya tahan jantung-paru (endurance), pengukuran VO2 Max dan ketahanan aerobik, serta kekuatan eksplosif (power) otot inti, bahu, dan lengan.\nFase: Preparation - Specific Prep (SP) (Mesocycle 3).\nFokus riwayat: Fisik (RPE rata-rata: 6.7/10)."
    },
    {
        "id_jadwal": "jdwl_20260808",
        "no": 20,
        "minggu_ke": 10,
        "iso_week": "W32",
        "tanggal": "2026-08-08",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 3",
        "rpe_rata_rata": 7.7,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
        "utama": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time) | Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan kelincahan langkah kaki, koordinasi, dan daya tahan, kekuatan otot penunjang ayunan raket, serta kontrol pantulan, sentuhan bola, dan konsistensi reli.\nFase: Preparation - Specific Prep (SP) (Mesocycle 3).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 7.7/10)."
    },
    {
        "id_jadwal": "jdwl_20260810",
        "no": 21,
        "minggu_ke": 11,
        "iso_week": "W33",
        "tanggal": "2026-08-10",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 3",
        "rpe_rata_rata": 6.6,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Endurance, Agility Footwork Cepat & Kalibrasi Gerak Dasar.",
        "utama": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time) | Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time) | Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kecepatan reaksi net dan konsistensi kontrol voli, konsistensi, kedalaman, dan akurasi pukulan dasar, serta penguasaan mekanika grip, ayunan, dan servis akurat.\nFase: Preparation - Specific Prep (SP) (Mesocycle 3).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 6.6/10)."
    },
    {
        "id_jadwal": "jdwl_20260815",
        "no": 22,
        "minggu_ke": 11,
        "iso_week": "W33",
        "tanggal": "2026-08-15",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 3",
        "rpe_rata_rata": 7.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Endurance & Agility Footwork (terintegrasi); Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
        "utama": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time) | Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time) | Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan ketepatan penempatan raket dan penyelesaian poin di net, serangan cepat di udara dengan kontrol topspin, serta variasi pukulan bertahan dan penempatan bola rendah.\nFase: Preparation - Specific Prep (SP) (Mesocycle 3).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 7.4/10)."
    },
    {
        "id_jadwal": "jdwl_20260817",
        "no": 23,
        "minggu_ke": 12,
        "iso_week": "W34",
        "tanggal": "2026-08-17",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 3",
        "rpe_rata_rata": 6.7,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "utama": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time) | Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kontrol bola transisi menuju area net, kekuatan dan daya tahan otot perut (core), serta penguatan punggung bawah untuk stabilitas postur.\nFase: Preparation - Specific Prep (SP) (Mesocycle 3).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 6.7/10)."
    },
    {
        "id_jadwal": "jdwl_20260822",
        "no": 24,
        "minggu_ke": 12,
        "iso_week": "W34",
        "tanggal": "2026-08-22",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 3",
        "rpe_rata_rata": 7.6,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "utama": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan stabilitas inti tubuh bagian bawah dan footwork, kekuatan otot tubuh bagian atas (upper body), serta evaluasi kelincahan, kecepatan reaksi, dan kemampuan gerak.\nFase: Preparation - Specific Prep (SP) (Mesocycle 3).\nFokus riwayat: Fisik (RPE rata-rata: 7.6/10)."
    },
    {
        "id_jadwal": "jdwl_20260824",
        "no": 25,
        "minggu_ke": 13,
        "iso_week": "W35",
        "tanggal": "2026-08-24",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 3",
        "rpe_rata_rata": 6.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "utama": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan daya tahan jantung-paru (endurance), pengukuran VO2 Max dan ketahanan aerobik, serta kekuatan eksplosif (power) otot inti, bahu, dan lengan.\nFase: Preparation - Specific Prep (SP) (Mesocycle 3).\nFokus riwayat: Fisik (RPE rata-rata: 6.4/10)."
    },
    {
        "id_jadwal": "jdwl_20260829",
        "no": 26,
        "minggu_ke": 13,
        "iso_week": "W35",
        "tanggal": "2026-08-29",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 3",
        "rpe_rata_rata": 7.6,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
        "utama": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time) | Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan kelincahan langkah kaki, koordinasi, dan daya tahan, kekuatan otot penunjang ayunan raket, serta kontrol pantulan, sentuhan bola, dan konsistensi reli.\nFase: Preparation - Specific Prep (SP) (Mesocycle 3).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 7.6/10)."
    },
    {
        "id_jadwal": "jdwl_20260831",
        "no": 27,
        "minggu_ke": 14,
        "iso_week": "W36",
        "tanggal": "2026-08-31",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 3",
        "rpe_rata_rata": 6.2,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Endurance, Agility Footwork Cepat & Kalibrasi Gerak Dasar.",
        "utama": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time) | Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time) | Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "[Mid Test]\nMengembangkan kecepatan reaksi net dan konsistensi kontrol voli, konsistensi, kedalaman, dan akurasi pukulan dasar, serta penguasaan mekanika grip, ayunan, dan servis akurat.\nFase: Preparation - Specific Prep (SP) (Mesocycle 3).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 6.2/10)."
    },
    {
        "id_jadwal": "jdwl_20260905",
        "no": 28,
        "minggu_ke": 14,
        "iso_week": "W36",
        "tanggal": "2026-09-05",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 3",
        "rpe_rata_rata": 7.5,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Endurance & Agility Footwork (terintegrasi); Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
        "utama": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time) | Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time) | Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan ketepatan penempatan raket dan penyelesaian poin di net, serangan cepat di udara dengan kontrol topspin, serta variasi pukulan bertahan dan penempatan bola rendah.\nFase: Preparation - Specific Prep (SP) (Mesocycle 4).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 7.5/10)."
    },
    {
        "id_jadwal": "jdwl_20260907",
        "no": 29,
        "minggu_ke": 15,
        "iso_week": "W37",
        "tanggal": "2026-09-07",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 4",
        "rpe_rata_rata": 6.5,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "utama": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time) | Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kontrol bola transisi menuju area net, kekuatan dan daya tahan otot perut (core), serta penguatan punggung bawah untuk stabilitas postur.\nFase: Preparation - Specific Prep (SP) (Mesocycle 4).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 6.5/10)."
    },
    {
        "id_jadwal": "jdwl_20260912",
        "no": 30,
        "minggu_ke": 15,
        "iso_week": "W37",
        "tanggal": "2026-09-12",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 4",
        "rpe_rata_rata": 7.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "utama": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan stabilitas inti tubuh bagian bawah dan footwork, kekuatan otot tubuh bagian atas (upper body), serta evaluasi kelincahan, kecepatan reaksi, dan kemampuan gerak.\nFase: Preparation - Specific Prep (SP) (Mesocycle 4).\nFokus riwayat: Fisik (RPE rata-rata: 7.4/10)."
    },
    {
        "id_jadwal": "jdwl_20260914",
        "no": 31,
        "minggu_ke": 16,
        "iso_week": "W38",
        "tanggal": "2026-09-14",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 4",
        "rpe_rata_rata": 6.6,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "utama": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan daya tahan jantung-paru (endurance), pengukuran VO2 Max dan ketahanan aerobik, serta kekuatan eksplosif (power) otot inti, bahu, dan lengan.\nFase: Preparation - Specific Prep (SP) (Mesocycle 4).\nFokus riwayat: Fisik (RPE rata-rata: 6.6/10)."
    },
    {
        "id_jadwal": "jdwl_20260919",
        "no": 32,
        "minggu_ke": 16,
        "iso_week": "W38",
        "tanggal": "2026-09-19",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 4",
        "rpe_rata_rata": 7.6,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
        "utama": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time) | Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan kelincahan langkah kaki, koordinasi, dan daya tahan, kekuatan otot penunjang ayunan raket, serta kontrol pantulan, sentuhan bola, dan konsistensi reli.\nFase: Preparation - Specific Prep (SP) (Mesocycle 4).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 7.6/10)."
    },
    {
        "id_jadwal": "jdwl_20260921",
        "no": 33,
        "minggu_ke": 17,
        "iso_week": "W39",
        "tanggal": "2026-09-21",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 4",
        "rpe_rata_rata": 6.3,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Endurance, Agility Footwork Cepat & Kalibrasi Gerak Dasar.",
        "utama": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time) | Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time) | Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kecepatan reaksi net dan konsistensi kontrol voli, konsistensi, kedalaman, dan akurasi pukulan dasar, serta penguasaan mekanika grip, ayunan, dan servis akurat.\nFase: Preparation - Specific Prep (SP) (Mesocycle 4).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 6.3/10)."
    },
    {
        "id_jadwal": "jdwl_20260926",
        "no": 34,
        "minggu_ke": 17,
        "iso_week": "W39",
        "tanggal": "2026-09-26",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 4",
        "rpe_rata_rata": 7.5,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Endurance & Agility Footwork (terintegrasi); Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
        "utama": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time) | Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time) | Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
        "simulasi": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
        "evaluasi": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Permainan / Full Set Taktik & Footwork Cepat (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan ketepatan penempatan raket dan penyelesaian poin di net, serangan cepat di udara dengan kontrol topspin, serta variasi pukulan bertahan dan penempatan bola rendah.\nFase: Preparation - Specific Prep (SP) (Mesocycle 4).\nFokus riwayat: Teknik Dasar (RPE rata-rata: 7.5/10)."
    },
    {
        "id_jadwal": "jdwl_20260928",
        "no": 35,
        "minggu_ke": 18,
        "iso_week": "W40",
        "tanggal": "2026-09-28",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 4",
        "rpe_rata_rata": 6.6,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "utama": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time) | Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "simulasi": "Simulasi Game & Agility Footwork Cepat (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game & Agility Footwork Cepat (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kontrol bola transisi menuju area net, kekuatan dan daya tahan otot perut (core), serta penguatan punggung bawah untuk stabilitas postur.\nFase: Preparation - Specific Prep (SP) (Mesocycle 4).\nFokus riwayat: Fisik, Teknik Dasar (RPE rata-rata: 6.6/10)."
    },
    {
        "id_jadwal": "jdwl_20261003",
        "no": 36,
        "minggu_ke": 18,
        "iso_week": "W40",
        "tanggal": "2026-10-03",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Specific Prep (SP)",
        "mesosiklus": "Mesocycle 4",
        "rpe_rata_rata": 8.5,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "utama": "TC (Training Competition): Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "simulasi": "Simulasi Pertandingan Full Set Intensif (TC) & Evaluasi Taktik (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Pertandingan Full Set Intensif (TC) & Evaluasi Taktik (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan stabilitas inti tubuh bagian bawah dan footwork, kekuatan otot tubuh bagian atas (upper body), serta evaluasi kelincahan, kecepatan reaksi, dan kemampuan gerak.\nFase: Preparation - Pre-Competition (Mesocycle 5).\nFokus riwayat: Taktik, Fisik (RPE rata-rata: 8.5/10)."
    },
    {
        "id_jadwal": "jdwl_20261005",
        "no": 37,
        "minggu_ke": 19,
        "iso_week": "W41",
        "tanggal": "2026-10-05",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Pre-Competition",
        "mesosiklus": "Mesocycle 5",
        "rpe_rata_rata": 7.6,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "utama": "TC (Training Competition): Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "simulasi": "Simulasi Pertandingan Full Set Taktik Intensif (TC) (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Pertandingan Full Set Taktik Intensif (TC) (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan daya tahan jantung-paru (endurance), pengukuran VO2 Max dan ketahanan aerobik, serta kekuatan eksplosif (power) otot inti, bahu, dan lengan.\nFase: Preparation - Pre-Competition (Mesocycle 5).\nFokus riwayat: Taktik, Fisik (RPE rata-rata: 7.6/10)."
    },
    {
        "id_jadwal": "jdwl_20261010",
        "no": 38,
        "minggu_ke": 19,
        "iso_week": "W41",
        "tanggal": "2026-10-10",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Pre-Competition",
        "mesosiklus": "Mesocycle 5",
        "rpe_rata_rata": 8.6,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
        "utama": "TC (Training Competition): Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time) | Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
        "simulasi": "Simulasi Pertandingan Full Set Intensif (TC) & Evaluasi Taktik (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Pertandingan Full Set Intensif (TC) & Evaluasi Taktik (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan kelincahan langkah kaki, koordinasi, dan daya tahan, kekuatan otot penunjang ayunan raket, serta kontrol pantulan, sentuhan bola, dan konsistensi reli.\nFase: Preparation - Pre-Competition (Mesocycle 5).\nFokus riwayat: Taktik, Fisik, Teknik Dasar (RPE rata-rata: 8.6/10)."
    },
    {
        "id_jadwal": "jdwl_20261012",
        "no": 39,
        "minggu_ke": 20,
        "iso_week": "W42",
        "tanggal": "2026-10-12",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Pre-Competition",
        "mesosiklus": "Mesocycle 5",
        "rpe_rata_rata": 7.5,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Endurance, Agility Footwork Cepat & Kalibrasi Gerak Dasar.",
        "utama": "TC (Training Competition): Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time) | Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time) | Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
        "simulasi": "Simulasi Pertandingan Full Set Taktik Intensif (TC) (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 7,
                "nama_materi": "Rally Volley",
                "aktivitas": "Rally Volley (Reli voli berpasangan di depan net) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 8,
                "nama_materi": "Rally Groundstroke Forehand & Backhand",
                "aktivitas": "Rally Groundstroke Forehand & Backhand (Reli baseline) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 9,
                "nama_materi": "Teknik Soft Tenis (Forehand, Backhand, Service)",
                "aktivitas": "Teknik Soft Tenis (Forehand, Backhand, Service) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Pertandingan Full Set Taktik Intensif (TC) (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kecepatan reaksi net dan konsistensi kontrol voli, konsistensi, kedalaman, dan akurasi pukulan dasar, serta penguasaan mekanika grip, ayunan, dan servis akurat.\nFase: Preparation - Pre-Competition (Mesocycle 5).\nFokus riwayat: Taktik, Teknik Dasar (RPE rata-rata: 7.5/10)."
    },
    {
        "id_jadwal": "jdwl_20261017",
        "no": 40,
        "minggu_ke": 20,
        "iso_week": "W42",
        "tanggal": "2026-10-17",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Pre-Competition",
        "mesosiklus": "Mesocycle 5",
        "rpe_rata_rata": 8.6,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Endurance & Agility Footwork (terintegrasi); Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
        "utama": "TC (Training Competition): Volley (Pukulan voli depan net & split-step) (40 menit + rest time) | Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time) | Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
        "simulasi": "Simulasi Pertandingan Full Set Intensif (TC) & Evaluasi Taktik (55 menit)",
        "evaluasi": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 10,
                "nama_materi": "Volley",
                "aktivitas": "Volley (Pukulan voli depan net & split-step) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 11,
                "nama_materi": "Drive Volley",
                "aktivitas": "Drive Volley (Pukulan serang bola tanggung di udara) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 12,
                "nama_materi": "Slice",
                "aktivitas": "Slice (Pukulan backspin & variasi ritme) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Pertandingan Full Set Intensif (TC) & Evaluasi Taktik (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan ketepatan penempatan raket dan penyelesaian poin di net, serangan cepat di udara dengan kontrol topspin, serta variasi pukulan bertahan dan penempatan bola rendah.\nFase: Preparation - Pre-Competition (Mesocycle 5).\nFokus riwayat: Taktik, Teknik Dasar (RPE rata-rata: 8.6/10)."
    },
    {
        "id_jadwal": "jdwl_20261019",
        "no": 41,
        "minggu_ke": 21,
        "iso_week": "W43",
        "tanggal": "2026-10-19",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Pre-Competition",
        "mesosiklus": "Mesocycle 5",
        "rpe_rata_rata": 7.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "utama": "TC (Training Competition): Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time) | Sit-up (Latihan kekuatan otot perut) (25 menit + rest time) | Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
        "simulasi": "Simulasi Pertandingan Full Set Taktik Intensif (TC) (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 13,
                "nama_materi": "Half Volley",
                "aktivitas": "Half Volley (Pengembalian bola dekat kaki saat transisi) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 14,
                "nama_materi": "Sit-up",
                "aktivitas": "Sit-up (Latihan kekuatan otot perut) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 15,
                "nama_materi": "Back-up",
                "aktivitas": "Back-up (Latihan kekuatan otot punggung bawah) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Pertandingan Full Set Taktik Intensif (TC) (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan kontrol bola transisi menuju area net, kekuatan dan daya tahan otot perut (core), serta penguatan punggung bawah untuk stabilitas postur.\nFase: Preparation - Pre-Competition (Mesocycle 5).\nFokus riwayat: Taktik, Fisik, Teknik Dasar (RPE rata-rata: 7.4/10)."
    },
    {
        "id_jadwal": "jdwl_20261024",
        "no": 42,
        "minggu_ke": 21,
        "iso_week": "W43",
        "tanggal": "2026-10-24",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Pre-Competition",
        "mesosiklus": "Mesocycle 5",
        "rpe_rata_rata": 8.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "utama": "TC (Training Competition): Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time) | Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time) | Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
        "simulasi": "Simulasi Pertandingan Full Set Intensif (TC) & Evaluasi Taktik (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 16,
                "nama_materi": "Leg up",
                "aktivitas": "Leg up (Penguatan otot perut bawah & pinggul) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 17,
                "nama_materi": "Push-up",
                "aktivitas": "Push-up (Penguatan otot dada, bahu & lengan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 18,
                "nama_materi": "Ability",
                "aktivitas": "Ability (Tes kelincahan, koordinasi & kebugaran terpadu) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Pertandingan Full Set Intensif (TC) & Evaluasi Taktik (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "Mengembangkan stabilitas inti tubuh bagian bawah dan footwork, kekuatan otot tubuh bagian atas (upper body), serta evaluasi kelincahan, kecepatan reaksi, dan kemampuan gerak.\nFase: Preparation - Pre-Competition (Mesocycle 5).\nFokus riwayat: Fisik, Taktik (RPE rata-rata: 8.4/10)."
    },
    {
        "id_jadwal": "jdwl_20261026",
        "no": 43,
        "minggu_ke": 22,
        "iso_week": "W44",
        "tanggal": "2026-10-26",
        "hari": "Senin",
        "sesi": "16.00 - 18.00 (2 Jam)",
        "durasi_menit": 120,
        "durasi_jam": 2,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Pre-Competition",
        "mesosiklus": "Mesocycle 5",
        "rpe_rata_rata": 5.4,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
        "latihan": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "utama": "TC (Training Competition): Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time) | Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time) | Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
        "simulasi": "Simulasi Game Ringan / Penerapan Strategi Pertandingan (20 menit)",
        "evaluasi": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
        "materi_inti": [
            {
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (15 menit)",
                "durasi_menit": 15
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 1,
                "nama_materi": "Lari",
                "aktivitas": "Lari (Daya Tahan Aerobik & Anaerobik) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 2,
                "nama_materi": "Bleed Test",
                "aktivitas": "Bleed Test (Bleep Test / Tes Ketahanan Kardiovaskular) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 3,
                "nama_materi": "Medicine Ball",
                "aktivitas": "Medicine Ball (Lempar-tangkap & rotasi core) (25 menit + rest time)",
                "durasi_menit": 25
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game Ringan / Penerapan Strategi Pertandingan (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Jalan santai, peregangan statis, dan evaluasi singkat (10 menit)",
                "durasi_menit": 10
            }
        ],
        "tujuan_latihan": "Mengembangkan daya tahan jantung-paru (endurance), pengukuran VO2 Max dan ketahanan aerobik, serta kekuatan eksplosif (power) otot inti, bahu, dan lengan.\nFase: Preparation - Pre-Competition (Mesocycle 5).\nFokus riwayat: Fisik, Recovery (RPE rata-rata: 5.4/10).\nPenurunan beban (tapering) menuju kesiapan puncak Porprov 2026."
    },
    {
        "id_jadwal": "jdwl_20261031",
        "no": 44,
        "minggu_ke": 22,
        "iso_week": "W44",
        "tanggal": "2026-10-31",
        "hari": "Sabtu",
        "sesi": "10.00 - 14.00 (4 Jam)",
        "durasi_menit": 240,
        "durasi_jam": 4,
        "tempat": "Lapangan Tenis Wibawa Mukti",
        "fase": "Preparation - Pre-Competition",
        "mesosiklus": "Mesocycle 5",
        "rpe_rata_rata": 6.2,
        "pemanasan": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
        "latihan": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
        "utama": "TC (Training Competition): Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time) | Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time) | Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
        "simulasi": "Simulasi Game Taktik Terkontrol & Pemantapan Strategi Bertanding (55 menit)",
        "evaluasi": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit) | Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
        "materi_inti": [
            {
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            }
        ],
        "rincian_aktivitas": [
            {
                "tahap": "Warming Up",
                "aktivitas": "Warming Up: Jogging, peregangan dinamis, kalibrasi pantulan, dan Mini Soft Tennis (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Materi Inti 1",
                "id_materi": 4,
                "nama_materi": "Skipping",
                "aktivitas": "Skipping (Lompat tali interval & variasi footwork) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 2",
                "id_materi": 5,
                "nama_materi": "Dumbell",
                "aktivitas": "Dumbell (Penguatan otot lengan, bahu & pergelangan) (40 menit + rest time)",
                "durasi_menit": 40
            },
            {
                "tahap": "Materi Inti 3",
                "id_materi": 6,
                "nama_materi": "Rally Mini Soft Tenis",
                "aktivitas": "Rally Mini Soft Tenis (Kontrol bola jarak pendek) (45 menit + rest time)",
                "durasi_menit": 45
            },
            {
                "tahap": "Istirahat",
                "aktivitas": "Istirahat, hidrasi, dan evaluasi teknik tengah sesi (20 menit)",
                "durasi_menit": 20
            },
            {
                "tahap": "Simulasi",
                "aktivitas": "Simulasi Game Taktik Terkontrol & Pemantapan Strategi Bertanding (55 menit)",
                "durasi_menit": 55
            },
            {
                "tahap": "Cooling Down",
                "aktivitas": "Cooling Down: Peregangan statis, pemulihan otot, dan evaluasi akhir sesi (20 menit)",
                "durasi_menit": 20
            }
        ],
        "tujuan_latihan": "[Final Test]\nMengembangkan kelincahan langkah kaki, koordinasi, dan daya tahan, kekuatan otot penunjang ayunan raket, serta kontrol pantulan, sentuhan bola, dan konsistensi reli.\nFase: Preparation - Pre-Competition (Mesocycle 5).\nFokus riwayat: Recovery, Fisik, Teknik Dasar, Taktik (RPE rata-rata: 6.2/10)."
    }
];
