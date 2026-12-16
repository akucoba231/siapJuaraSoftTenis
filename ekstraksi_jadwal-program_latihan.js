// Data Jadwal & Program Latihan Fisik Terintegrasi (20 Desember 2025 - 26 Desember 2026)
// Rutin & Transisi: Sesi Sore (16.00 - 18.00 WIB) | TC 1-10 Feb: 07.00 - 16.00 WIB | Kejuaraan & Uji Coba: 07.00 - 18.00 WIB

const dataJadwal = [
    {
        "id_jadwal":  "jdwl_20251220",
        "no":  1,
        "minggu_ke":  1,
        "iso_week":  "W51",
        "tanggal":  "2025-12-20",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20251222",
        "no":  2,
        "minggu_ke":  1,
        "iso_week":  "W52",
        "tanggal":  "2025-12-22",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash) + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20251224",
        "no":  3,
        "minggu_ke":  1,
        "iso_week":  "W52",
        "tanggal":  "2025-12-24",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20251227",
        "no":  4,
        "minggu_ke":  2,
        "iso_week":  "W52",
        "tanggal":  "2025-12-27",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20251229",
        "no":  5,
        "minggu_ke":  2,
        "iso_week":  "W01",
        "tanggal":  "2025-12-29",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash) + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20251231",
        "no":  6,
        "minggu_ke":  2,
        "iso_week":  "W01",
        "tanggal":  "2025-12-31",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260103",
        "no":  7,
        "minggu_ke":  3,
        "iso_week":  "W01",
        "tanggal":  "2026-01-03",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260105",
        "no":  8,
        "minggu_ke":  3,
        "iso_week":  "W02",
        "tanggal":  "2026-01-05",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash) + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260107",
        "no":  9,
        "minggu_ke":  3,
        "iso_week":  "W02",
        "tanggal":  "2026-01-07",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260110",
        "no":  10,
        "minggu_ke":  4,
        "iso_week":  "W02",
        "tanggal":  "2026-01-10",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260112",
        "no":  11,
        "minggu_ke":  4,
        "iso_week":  "W03",
        "tanggal":  "2026-01-12",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash) + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260114",
        "no":  12,
        "minggu_ke":  4,
        "iso_week":  "W03",
        "tanggal":  "2026-01-14",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260117",
        "no":  13,
        "minggu_ke":  5,
        "iso_week":  "W03",
        "tanggal":  "2026-01-17",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260119",
        "no":  14,
        "minggu_ke":  5,
        "iso_week":  "W04",
        "tanggal":  "2026-01-19",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash) + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260121",
        "no":  15,
        "minggu_ke":  5,
        "iso_week":  "W04",
        "tanggal":  "2026-01-21",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260124",
        "no":  16,
        "minggu_ke":  6,
        "iso_week":  "W04",
        "tanggal":  "2026-01-24",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260126",
        "no":  17,
        "minggu_ke":  6,
        "iso_week":  "W05",
        "tanggal":  "2026-01-26",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash) + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260128",
        "no":  18,
        "minggu_ke":  6,
        "iso_week":  "W05",
        "tanggal":  "2026-01-28",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260131",
        "no":  19,
        "minggu_ke":  6,
        "iso_week":  "W05",
        "tanggal":  "2026-01-31",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-1)",
        "sub_fase":  "General Prep (GP-1)",
        "mesosiklus":  "Mesosiklus 1",
        "zona_intensitas":  "Rendah-Sedang (45%)",
        "event_type":  "training",
        "testing_label":  "Initial Test (20m Bleep Test)",
        "rpe_rata_rata":  5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit) + Initial Test (20m Bleep Test)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash) + Initial Test (20m Bleep Test)",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan) + Initial Test (20m Bleep Test)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Fondasi 8 teknik dasar (forehand, backhand, servis, drive volley, half volley, slice, volley, smash)",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Initial Test (20m Bleep Test)]\nPola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 1 (Rendah-Sedang (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260201",
        "no":  20,
        "minggu_ke":  7,
        "iso_week":  "W05",
        "tanggal":  "2026-02-01",
        "hari":  "Minggu",
        "sesi":  "07.00 - 16.00 WIB (TC Full Day)",
        "sesi_pagi":  "07.00 - 16.00 WIB (TC Full Day): TC Intensif Hari 1 — Akselerasi sprint pendek (5-15 m) \u0026 kelincahan perubahan arah sudut lapangan",
        "sesi_sore":  "",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Pemda Kab. Bekasi",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Pre-Kejuprov \u0026 Taper",
        "sub_fase":  "Pre-Kejuprov \u0026 Taper",
        "mesosiklus":  "Mesosiklus 2",
        "zona_intensitas":  "Tinggi (85-90%)",
        "event_type":  "intensive",
        "testing_label":  "",
        "rpe_rata_rata":  8.8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_05",
                                  "fisik_01",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
        "latihan":  "Fokus Harian Pra-Kejuprov (Hari 1): Akselerasi sprint pendek (5-15 m) \u0026 kelincahan perubahan arah sudut lapangan — Zona Intensitas: Tinggi (85-90%)",
        "utama":  "TC Intensif Hari 1 (Tinggi (85-90%)): Akselerasi sprint pendek (5-15 m) \u0026 kelincahan perubahan arah sudut lapangan | Aplikasi Drill Lapangan Soft Tennis",
        "simulasi":  "Simulasi poin cepat sesuai tema harian (20 menit)",
        "evaluasi":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik Inti",
                                      "aktivitas":  "Akselerasi sprint pendek (5-15 m) \u0026 kelincahan perubahan arah sudut lapangan [Zona: Tinggi (85-90%)]",
                                      "durasi_menit":  55
                                  },
                                  {
                                      "tahap":  "Aplikasi",
                                      "aktivitas":  "Integrasi gerak fisik ke pola pukulan \u0026 transisi lapangan",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Simulasi",
                                      "aktivitas":  "Simulasi poin cepat sesuai tema harian (20 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[TC Intensif Pra-Kejuprov — Hari 1/10]\nAkselerasi sprint pendek (5-15 m) \u0026 kelincahan perubahan arah sudut lapangan. Zona Intensitas: Tinggi (85-90%).\nFase 1: Persiapan — Mesosiklus 2."
    },
    {
        "id_jadwal":  "jdwl_20260202",
        "no":  21,
        "minggu_ke":  7,
        "iso_week":  "W06",
        "tanggal":  "2026-02-02",
        "hari":  "Senin",
        "sesi":  "07.00 - 16.00 WIB (TC Full Day)",
        "sesi_pagi":  "07.00 - 16.00 WIB (TC Full Day): TC Intensif Hari 2 — Daya tahan anaerobik berulang (interval reli cepat 20 dtk kerja : 20 dtk istirahat)",
        "sesi_sore":  "",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Pemda Kab. Bekasi",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Pre-Kejuprov \u0026 Taper",
        "sub_fase":  "Pre-Kejuprov \u0026 Taper",
        "mesosiklus":  "Mesosiklus 2",
        "zona_intensitas":  "Tinggi (85-90%)",
        "event_type":  "intensive",
        "testing_label":  "",
        "rpe_rata_rata":  8.8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_04",
                                  "fisik_03",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
        "latihan":  "Fokus Harian Pra-Kejuprov (Hari 2): Daya tahan anaerobik berulang (interval reli cepat 20 dtk kerja : 20 dtk istirahat) — Zona Intensitas: Tinggi (85-90%)",
        "utama":  "TC Intensif Hari 2 (Tinggi (85-90%)): Daya tahan anaerobik berulang (interval reli cepat 20 dtk kerja : 20 dtk istirahat) | Aplikasi Drill Lapangan Soft Tennis",
        "simulasi":  "Simulasi poin cepat sesuai tema harian (20 menit)",
        "evaluasi":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik Inti",
                                      "aktivitas":  "Daya tahan anaerobik berulang (interval reli cepat 20 dtk kerja : 20 dtk istirahat) [Zona: Tinggi (85-90%)]",
                                      "durasi_menit":  55
                                  },
                                  {
                                      "tahap":  "Aplikasi",
                                      "aktivitas":  "Integrasi gerak fisik ke pola pukulan \u0026 transisi lapangan",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Simulasi",
                                      "aktivitas":  "Simulasi poin cepat sesuai tema harian (20 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[TC Intensif Pra-Kejuprov — Hari 2/10]\nDaya tahan anaerobik berulang (interval reli cepat 20 dtk kerja : 20 dtk istirahat). Zona Intensitas: Tinggi (85-90%).\nFase 1: Persiapan — Mesosiklus 2."
    },
    {
        "id_jadwal":  "jdwl_20260203",
        "no":  22,
        "minggu_ke":  7,
        "iso_week":  "W06",
        "tanggal":  "2026-02-03",
        "hari":  "Selasa",
        "sesi":  "07.00 - 16.00 WIB (TC Full Day)",
        "sesi_pagi":  "07.00 - 16.00 WIB (TC Full Day): TC Intensif Hari 3 — Kekuatan eksplosif tungkai \u0026 rotational power pukulan (medicine ball / plyometric ringan)",
        "sesi_sore":  "",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Pemda Kab. Bekasi",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Pre-Kejuprov \u0026 Taper",
        "sub_fase":  "Pre-Kejuprov \u0026 Taper",
        "mesosiklus":  "Mesosiklus 2",
        "zona_intensitas":  "Tinggi (85%)",
        "event_type":  "intensive",
        "testing_label":  "",
        "rpe_rata_rata":  8.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_11",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
        "latihan":  "Fokus Harian Pra-Kejuprov (Hari 3): Kekuatan eksplosif tungkai \u0026 rotational power pukulan (medicine ball / plyometric ringan) — Zona Intensitas: Tinggi (85%)",
        "utama":  "TC Intensif Hari 3 (Tinggi (85%)): Kekuatan eksplosif tungkai \u0026 rotational power pukulan (medicine ball / plyometric ringan) | Aplikasi Drill Lapangan Soft Tennis",
        "simulasi":  "Simulasi poin cepat sesuai tema harian (20 menit)",
        "evaluasi":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik Inti",
                                      "aktivitas":  "Kekuatan eksplosif tungkai \u0026 rotational power pukulan (medicine ball / plyometric ringan) [Zona: Tinggi (85%)]",
                                      "durasi_menit":  55
                                  },
                                  {
                                      "tahap":  "Aplikasi",
                                      "aktivitas":  "Integrasi gerak fisik ke pola pukulan \u0026 transisi lapangan",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Simulasi",
                                      "aktivitas":  "Simulasi poin cepat sesuai tema harian (20 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[TC Intensif Pra-Kejuprov — Hari 3/10]\nKekuatan eksplosif tungkai \u0026 rotational power pukulan (medicine ball / plyometric ringan). Zona Intensitas: Tinggi (85%).\nFase 1: Persiapan — Mesosiklus 2."
    },
    {
        "id_jadwal":  "jdwl_20260204",
        "no":  23,
        "minggu_ke":  7,
        "iso_week":  "W06",
        "tanggal":  "2026-02-04",
        "hari":  "Rabu",
        "sesi":  "07.00 - 16.00 WIB (TC Full Day)",
        "sesi_pagi":  "07.00 - 16.00 WIB (TC Full Day): TC Intensif Hari 4 — Pemulihan aktif, mobilitas sendi bahu-pinggul, \u0026 koordinasi footwork ringan",
        "sesi_sore":  "",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Pemda Kab. Bekasi",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Pre-Kejuprov \u0026 Taper",
        "sub_fase":  "Pre-Kejuprov \u0026 Taper",
        "mesosiklus":  "Mesosiklus 2",
        "zona_intensitas":  "Rendah-Sedang (65%)",
        "event_type":  "intensive",
        "testing_label":  "",
        "rpe_rata_rata":  6.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
        "latihan":  "Fokus Harian Pra-Kejuprov (Hari 4): Pemulihan aktif, mobilitas sendi bahu-pinggul, \u0026 koordinasi footwork ringan — Zona Intensitas: Rendah-Sedang (65%)",
        "utama":  "TC Intensif Hari 4 (Rendah-Sedang (65%)): Pemulihan aktif, mobilitas sendi bahu-pinggul, \u0026 koordinasi footwork ringan | Aplikasi Drill Lapangan Soft Tennis",
        "simulasi":  "Simulasi poin cepat sesuai tema harian (20 menit)",
        "evaluasi":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik Inti",
                                      "aktivitas":  "Pemulihan aktif, mobilitas sendi bahu-pinggul, \u0026 koordinasi footwork ringan [Zona: Rendah-Sedang (65%)]",
                                      "durasi_menit":  55
                                  },
                                  {
                                      "tahap":  "Aplikasi",
                                      "aktivitas":  "Integrasi gerak fisik ke pola pukulan \u0026 transisi lapangan",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Simulasi",
                                      "aktivitas":  "Simulasi poin cepat sesuai tema harian (20 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[TC Intensif Pra-Kejuprov — Hari 4/10]\nPemulihan aktif, mobilitas sendi bahu-pinggul, \u0026 koordinasi footwork ringan. Zona Intensitas: Rendah-Sedang (65%).\nFase 1: Persiapan — Mesosiklus 2."
    },
    {
        "id_jadwal":  "jdwl_20260205",
        "no":  24,
        "minggu_ke":  7,
        "iso_week":  "W06",
        "tanggal":  "2026-02-05",
        "hari":  "Kamis",
        "sesi":  "07.00 - 16.00 WIB (TC Full Day)",
        "sesi_pagi":  "07.00 - 16.00 WIB (TC Full Day): TC Intensif Hari 5 — Simulasi ketahanan reli panjang (endurance akhir set) \u0026 efisiensi pernapasan",
        "sesi_sore":  "",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Pemda Kab. Bekasi",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Pre-Kejuprov \u0026 Taper",
        "sub_fase":  "Pre-Kejuprov \u0026 Taper",
        "mesosiklus":  "Mesosiklus 2",
        "zona_intensitas":  "Menengah-Tinggi (80-85%)",
        "event_type":  "intensive",
        "testing_label":  "",
        "rpe_rata_rata":  8.2,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_04",
                                  "fisik_03",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
        "latihan":  "Fokus Harian Pra-Kejuprov (Hari 5): Simulasi ketahanan reli panjang (endurance akhir set) \u0026 efisiensi pernapasan — Zona Intensitas: Menengah-Tinggi (80-85%)",
        "utama":  "TC Intensif Hari 5 (Menengah-Tinggi (80-85%)): Simulasi ketahanan reli panjang (endurance akhir set) \u0026 efisiensi pernapasan | Aplikasi Drill Lapangan Soft Tennis",
        "simulasi":  "Simulasi poin cepat sesuai tema harian (20 menit)",
        "evaluasi":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik Inti",
                                      "aktivitas":  "Simulasi ketahanan reli panjang (endurance akhir set) \u0026 efisiensi pernapasan [Zona: Menengah-Tinggi (80-85%)]",
                                      "durasi_menit":  55
                                  },
                                  {
                                      "tahap":  "Aplikasi",
                                      "aktivitas":  "Integrasi gerak fisik ke pola pukulan \u0026 transisi lapangan",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Simulasi",
                                      "aktivitas":  "Simulasi poin cepat sesuai tema harian (20 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[TC Intensif Pra-Kejuprov — Hari 5/10]\nSimulasi ketahanan reli panjang (endurance akhir set) \u0026 efisiensi pernapasan. Zona Intensitas: Menengah-Tinggi (80-85%).\nFase 1: Persiapan — Mesosiklus 2."
    },
    {
        "id_jadwal":  "jdwl_20260206",
        "no":  25,
        "minggu_ke":  8,
        "iso_week":  "W06",
        "tanggal":  "2026-02-06",
        "hari":  "Jumat",
        "sesi":  "07.00 - 16.00 WIB (TC Full Day)",
        "sesi_pagi":  "07.00 - 16.00 WIB (TC Full Day): TC Intensif Hari 6 — Kecepatan reaksi visual/suara \u0026 transisi cepat baseline-net (volley/smash)",
        "sesi_sore":  "",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Pemda Kab. Bekasi",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Pre-Kejuprov \u0026 Taper",
        "sub_fase":  "Pre-Kejuprov \u0026 Taper",
        "mesosiklus":  "Mesosiklus 2",
        "zona_intensitas":  "Menengah-Tinggi (80%)",
        "event_type":  "intensive",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_02",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
        "latihan":  "Fokus Harian Pra-Kejuprov (Hari 6): Kecepatan reaksi visual/suara \u0026 transisi cepat baseline-net (volley/smash) — Zona Intensitas: Menengah-Tinggi (80%)",
        "utama":  "TC Intensif Hari 6 (Menengah-Tinggi (80%)): Kecepatan reaksi visual/suara \u0026 transisi cepat baseline-net (volley/smash) | Aplikasi Drill Lapangan Soft Tennis",
        "simulasi":  "Simulasi poin cepat sesuai tema harian (20 menit)",
        "evaluasi":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik Inti",
                                      "aktivitas":  "Kecepatan reaksi visual/suara \u0026 transisi cepat baseline-net (volley/smash) [Zona: Menengah-Tinggi (80%)]",
                                      "durasi_menit":  55
                                  },
                                  {
                                      "tahap":  "Aplikasi",
                                      "aktivitas":  "Integrasi gerak fisik ke pola pukulan \u0026 transisi lapangan",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Simulasi",
                                      "aktivitas":  "Simulasi poin cepat sesuai tema harian (20 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[TC Intensif Pra-Kejuprov — Hari 6/10]\nKecepatan reaksi visual/suara \u0026 transisi cepat baseline-net (volley/smash). Zona Intensitas: Menengah-Tinggi (80%).\nFase 1: Persiapan — Mesosiklus 2."
    },
    {
        "id_jadwal":  "jdwl_20260207",
        "no":  26,
        "minggu_ke":  8,
        "iso_week":  "W06",
        "tanggal":  "2026-02-07",
        "hari":  "Sabtu",
        "sesi":  "07.00 - 16.00 WIB (TC Full Day)",
        "sesi_pagi":  "07.00 - 16.00 WIB (TC Full Day): TC Intensif Hari 7 — Ketepatan footwork bayangan (shadow swing) \u0026 penguatan stabilitas core",
        "sesi_sore":  "",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Pemda Kab. Bekasi",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Pre-Kejuprov \u0026 Taper",
        "sub_fase":  "Pre-Kejuprov \u0026 Taper",
        "mesosiklus":  "Mesosiklus 2",
        "zona_intensitas":  "Menengah (70-75%)",
        "event_type":  "intensive",
        "testing_label":  "",
        "rpe_rata_rata":  7.3,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
        "latihan":  "Fokus Harian Pra-Kejuprov (Hari 7): Ketepatan footwork bayangan (shadow swing) \u0026 penguatan stabilitas core — Zona Intensitas: Menengah (70-75%)",
        "utama":  "TC Intensif Hari 7 (Menengah (70-75%)): Ketepatan footwork bayangan (shadow swing) \u0026 penguatan stabilitas core | Aplikasi Drill Lapangan Soft Tennis",
        "simulasi":  "Simulasi poin cepat sesuai tema harian (20 menit)",
        "evaluasi":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik Inti",
                                      "aktivitas":  "Ketepatan footwork bayangan (shadow swing) \u0026 penguatan stabilitas core [Zona: Menengah (70-75%)]",
                                      "durasi_menit":  55
                                  },
                                  {
                                      "tahap":  "Aplikasi",
                                      "aktivitas":  "Integrasi gerak fisik ke pola pukulan \u0026 transisi lapangan",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Simulasi",
                                      "aktivitas":  "Simulasi poin cepat sesuai tema harian (20 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[TC Intensif Pra-Kejuprov — Hari 7/10]\nKetepatan footwork bayangan (shadow swing) \u0026 penguatan stabilitas core. Zona Intensitas: Menengah (70-75%).\nFase 1: Persiapan — Mesosiklus 2."
    },
    {
        "id_jadwal":  "jdwl_20260208",
        "no":  27,
        "minggu_ke":  8,
        "iso_week":  "W06",
        "tanggal":  "2026-02-08",
        "hari":  "Minggu",
        "sesi":  "07.00 - 16.00 WIB (TC Full Day)",
        "sesi_pagi":  "07.00 - 16.00 WIB (TC Full Day): TC Intensif Hari 8 — Simulasi poin singkat berintensitas tanding dengan jeda pemulihan penuh",
        "sesi_sore":  "",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Pemda Kab. Bekasi",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Pre-Kejuprov \u0026 Taper",
        "sub_fase":  "Pre-Kejuprov \u0026 Taper",
        "mesosiklus":  "Mesosiklus 2",
        "zona_intensitas":  "Menengah (70%)",
        "event_type":  "intensive",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_01",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
        "latihan":  "Fokus Harian Pra-Kejuprov (Hari 8): Simulasi poin singkat berintensitas tanding dengan jeda pemulihan penuh — Zona Intensitas: Menengah (70%)",
        "utama":  "TC Intensif Hari 8 (Menengah (70%)): Simulasi poin singkat berintensitas tanding dengan jeda pemulihan penuh | Aplikasi Drill Lapangan Soft Tennis",
        "simulasi":  "Simulasi poin cepat sesuai tema harian (20 menit)",
        "evaluasi":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik Inti",
                                      "aktivitas":  "Simulasi poin singkat berintensitas tanding dengan jeda pemulihan penuh [Zona: Menengah (70%)]",
                                      "durasi_menit":  55
                                  },
                                  {
                                      "tahap":  "Aplikasi",
                                      "aktivitas":  "Integrasi gerak fisik ke pola pukulan \u0026 transisi lapangan",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Simulasi",
                                      "aktivitas":  "Simulasi poin cepat sesuai tema harian (20 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[TC Intensif Pra-Kejuprov — Hari 8/10]\nSimulasi poin singkat berintensitas tanding dengan jeda pemulihan penuh. Zona Intensitas: Menengah (70%).\nFase 1: Persiapan — Mesosiklus 2."
    },
    {
        "id_jadwal":  "jdwl_20260209",
        "no":  28,
        "minggu_ke":  8,
        "iso_week":  "W07",
        "tanggal":  "2026-02-09",
        "hari":  "Senin",
        "sesi":  "07.00 - 16.00 WIB (TC Full Day)",
        "sesi_pagi":  "07.00 - 16.00 WIB (TC Full Day): TC Intensif Hari 9 — Tapering H-3 Kejuprov: aktivasi neuromuskular, short bursts 3-5 detik, mobilitas",
        "sesi_sore":  "",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Pemda Kab. Bekasi",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Pre-Kejuprov \u0026 Taper",
        "sub_fase":  "Pre-Kejuprov \u0026 Taper",
        "mesosiklus":  "Mesosiklus 2",
        "zona_intensitas":  "Rendah (60%)",
        "event_type":  "intensive",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
        "latihan":  "Fokus Harian Pra-Kejuprov (Hari 9): Tapering H-3 Kejuprov: aktivasi neuromuskular, short bursts 3-5 detik, mobilitas — Zona Intensitas: Rendah (60%)",
        "utama":  "TC Intensif Hari 9 (Rendah (60%)): Tapering H-3 Kejuprov: aktivasi neuromuskular, short bursts 3-5 detik, mobilitas | Aplikasi Drill Lapangan Soft Tennis",
        "simulasi":  "Rally sharpness terkontrol \u0026 briefing strategi (15 menit)",
        "evaluasi":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik Inti",
                                      "aktivitas":  "Tapering H-3 Kejuprov: aktivasi neuromuskular, short bursts 3-5 detik, mobilitas [Zona: Rendah (60%)]",
                                      "durasi_menit":  55
                                  },
                                  {
                                      "tahap":  "Aplikasi",
                                      "aktivitas":  "Integrasi gerak fisik ke pola pukulan \u0026 transisi lapangan",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Simulasi",
                                      "aktivitas":  "Rally sharpness terkontrol \u0026 briefing strategi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[TC Intensif Pra-Kejuprov — Hari 9/10]\nTapering H-3 Kejuprov: aktivasi neuromuskular, short bursts 3-5 detik, mobilitas. Zona Intensitas: Rendah (60%).\nFase 1: Persiapan — Mesosiklus 2."
    },
    {
        "id_jadwal":  "jdwl_20260210",
        "no":  29,
        "minggu_ke":  8,
        "iso_week":  "W07",
        "tanggal":  "2026-02-10",
        "hari":  "Selasa",
        "sesi":  "07.00 - 16.00 WIB (TC Full Day)",
        "sesi_pagi":  "07.00 - 16.00 WIB (TC Full Day): TC Intensif Hari 10 — Tapering H-2 Kejuprov: peregangan dinamis ringan, relaksasi otot, persiapan ke Bandung",
        "sesi_sore":  "",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Pemda Kab. Bekasi",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Pre-Kejuprov \u0026 Taper",
        "sub_fase":  "Pre-Kejuprov \u0026 Taper",
        "mesosiklus":  "Mesosiklus 2",
        "zona_intensitas":  "Sangat Rendah (50-55%)",
        "event_type":  "intensive",
        "testing_label":  "",
        "rpe_rata_rata":  5.2,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
        "latihan":  "Fokus Harian Pra-Kejuprov (Hari 10): Tapering H-2 Kejuprov: peregangan dinamis ringan, relaksasi otot, persiapan ke Bandung — Zona Intensitas: Sangat Rendah (50-55%)",
        "utama":  "TC Intensif Hari 10 (Sangat Rendah (50-55%)): Tapering H-2 Kejuprov: peregangan dinamis ringan, relaksasi otot, persiapan ke Bandung | Aplikasi Drill Lapangan Soft Tennis",
        "simulasi":  "Rally sharpness terkontrol \u0026 briefing strategi (15 menit)",
        "evaluasi":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas dinamis sendi bahu-pinggul \u0026 aktivasi footwork ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik Inti",
                                      "aktivitas":  "Tapering H-2 Kejuprov: peregangan dinamis ringan, relaksasi otot, persiapan ke Bandung [Zona: Sangat Rendah (50-55%)]",
                                      "durasi_menit":  55
                                  },
                                  {
                                      "tahap":  "Aplikasi",
                                      "aktivitas":  "Integrasi gerak fisik ke pola pukulan \u0026 transisi lapangan",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Simulasi",
                                      "aktivitas":  "Rally sharpness terkontrol \u0026 briefing strategi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, band external rotation ringan, \u0026 hidrasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[TC Intensif Pra-Kejuprov — Hari 10/10]\nTapering H-2 Kejuprov: peregangan dinamis ringan, relaksasi otot, persiapan ke Bandung. Zona Intensitas: Sangat Rendah (50-55%).\nFase 1: Persiapan — Mesosiklus 2."
    },
    {
        "id_jadwal":  "jdwl_20260212",
        "no":  30,
        "minggu_ke":  9,
        "iso_week":  "W07",
        "tanggal":  "2026-02-12",
        "hari":  "Kamis",
        "sesi":  "07.00 - 18.00 WIB (Pertandingan)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Pertandingan Resmi Kejuprov Soft Tenis Jabar (Warm-up, Babak Pertandingan \u0026 Recovery)",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Lapangan Tenis Bandung",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Competition - Intermediate Comp",
        "sub_fase":  "Intermediate Comp",
        "mesosiklus":  "Komp. Antara (Kejuprov)",
        "zona_intensitas":  "Puncak Antara (95%)",
        "event_type":  "competition",
        "testing_label":  "Evaluasi Kejuprov",
        "rpe_rata_rata":  9.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Specific Warm-up: Mobilitas dinamis sendi bahu-pinggul \u0026 rally pemanasan pra-match (20 menit)",
        "latihan":  "Aktivasi Reaksi \u0026 Match Recovery antarbabak (30 menit)",
        "utama":  "Pertandingan Resmi Kejuprov Soft Tenis Jawa Barat (Tunggal \u0026 Ganda) | Evaluasi Taktik \u0026 Ketahanan Reli",
        "simulasi":  "Match Play Resmi Kejuprov Jabar",
        "evaluasi":  "Active Cool-down, peregangan statis, rehidrasi, dan pengisian glikogen (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Specific Warm-up: Mobilitas dinamis sendi bahu-pinggul \u0026 rally pemanasan pra-match (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Kompetisi",
                                      "aktivitas":  "Pertandingan Resmi Kejuprov Soft Tenis Jabar di Lap. Tenis Bandung",
                                      "durasi_menit":  140
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Active Cool-down, peregangan statis, rehidrasi, dan pengisian glikogen (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Evaluasi Kejuprov]\nKompetisi antara untuk mengukur hasil adaptasi GP-1 dan kesiapan mental bertanding menuju target utama PORPROV.\nFase 2: Kompetisi — Komp. Antara (Kejuprov)."
    },
    {
        "id_jadwal":  "jdwl_20260213",
        "no":  31,
        "minggu_ke":  9,
        "iso_week":  "W07",
        "tanggal":  "2026-02-13",
        "hari":  "Jumat",
        "sesi":  "07.00 - 18.00 WIB (Pertandingan)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Pertandingan Resmi Kejuprov Soft Tenis Jabar (Warm-up, Babak Pertandingan \u0026 Recovery)",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Lapangan Tenis Bandung",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Competition - Intermediate Comp",
        "sub_fase":  "Intermediate Comp",
        "mesosiklus":  "Komp. Antara (Kejuprov)",
        "zona_intensitas":  "Puncak Antara (95%)",
        "event_type":  "competition",
        "testing_label":  "Evaluasi Kejuprov",
        "rpe_rata_rata":  9.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Specific Warm-up: Mobilitas dinamis sendi bahu-pinggul \u0026 rally pemanasan pra-match (20 menit)",
        "latihan":  "Aktivasi Reaksi \u0026 Match Recovery antarbabak (30 menit)",
        "utama":  "Pertandingan Resmi Kejuprov Soft Tenis Jawa Barat (Tunggal \u0026 Ganda) | Evaluasi Taktik \u0026 Ketahanan Reli",
        "simulasi":  "Match Play Resmi Kejuprov Jabar",
        "evaluasi":  "Active Cool-down, peregangan statis, rehidrasi, dan pengisian glikogen (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Specific Warm-up: Mobilitas dinamis sendi bahu-pinggul \u0026 rally pemanasan pra-match (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Kompetisi",
                                      "aktivitas":  "Pertandingan Resmi Kejuprov Soft Tenis Jabar di Lap. Tenis Bandung",
                                      "durasi_menit":  140
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Active Cool-down, peregangan statis, rehidrasi, dan pengisian glikogen (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Evaluasi Kejuprov]\nKompetisi antara untuk mengukur hasil adaptasi GP-1 dan kesiapan mental bertanding menuju target utama PORPROV.\nFase 2: Kompetisi — Komp. Antara (Kejuprov)."
    },
    {
        "id_jadwal":  "jdwl_20260214",
        "no":  32,
        "minggu_ke":  9,
        "iso_week":  "W07",
        "tanggal":  "2026-02-14",
        "hari":  "Sabtu",
        "sesi":  "07.00 - 18.00 WIB (Pertandingan)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Pertandingan Resmi Kejuprov Soft Tenis Jabar (Warm-up, Babak Pertandingan \u0026 Recovery)",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Lapangan Tenis Bandung",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Competition - Intermediate Comp",
        "sub_fase":  "Intermediate Comp",
        "mesosiklus":  "Komp. Antara (Kejuprov)",
        "zona_intensitas":  "Puncak Antara (95%)",
        "event_type":  "competition",
        "testing_label":  "Evaluasi Kejuprov",
        "rpe_rata_rata":  9.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Specific Warm-up: Mobilitas dinamis sendi bahu-pinggul \u0026 rally pemanasan pra-match (20 menit)",
        "latihan":  "Aktivasi Reaksi \u0026 Match Recovery antarbabak (30 menit)",
        "utama":  "Pertandingan Resmi Kejuprov Soft Tenis Jawa Barat (Tunggal \u0026 Ganda) | Evaluasi Taktik \u0026 Ketahanan Reli",
        "simulasi":  "Match Play Resmi Kejuprov Jabar",
        "evaluasi":  "Active Cool-down, peregangan statis, rehidrasi, dan pengisian glikogen (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Specific Warm-up: Mobilitas dinamis sendi bahu-pinggul \u0026 rally pemanasan pra-match (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Kompetisi",
                                      "aktivitas":  "Pertandingan Resmi Kejuprov Soft Tenis Jabar di Lap. Tenis Bandung",
                                      "durasi_menit":  140
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Active Cool-down, peregangan statis, rehidrasi, dan pengisian glikogen (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Evaluasi Kejuprov]\nKompetisi antara untuk mengukur hasil adaptasi GP-1 dan kesiapan mental bertanding menuju target utama PORPROV.\nFase 2: Kompetisi — Komp. Antara (Kejuprov)."
    },
    {
        "id_jadwal":  "jdwl_20260215",
        "no":  33,
        "minggu_ke":  9,
        "iso_week":  "W07",
        "tanggal":  "2026-02-15",
        "hari":  "Minggu",
        "sesi":  "07.00 - 18.00 WIB (Pertandingan)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Pertandingan Resmi Kejuprov Soft Tenis Jabar (Warm-up, Babak Pertandingan \u0026 Recovery)",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Lapangan Tenis Bandung",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Competition - Intermediate Comp",
        "sub_fase":  "Intermediate Comp",
        "mesosiklus":  "Komp. Antara (Kejuprov)",
        "zona_intensitas":  "Puncak Antara (95%)",
        "event_type":  "competition",
        "testing_label":  "Evaluasi Kejuprov",
        "rpe_rata_rata":  9.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Specific Warm-up: Mobilitas dinamis sendi bahu-pinggul \u0026 rally pemanasan pra-match (20 menit)",
        "latihan":  "Aktivasi Reaksi \u0026 Match Recovery antarbabak (30 menit)",
        "utama":  "Pertandingan Resmi Kejuprov Soft Tenis Jawa Barat (Tunggal \u0026 Ganda) | Evaluasi Taktik \u0026 Ketahanan Reli",
        "simulasi":  "Match Play Resmi Kejuprov Jabar",
        "evaluasi":  "Active Cool-down, peregangan statis, rehidrasi, dan pengisian glikogen (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Specific Warm-up: Mobilitas dinamis sendi bahu-pinggul \u0026 rally pemanasan pra-match (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Kompetisi",
                                      "aktivitas":  "Pertandingan Resmi Kejuprov Soft Tenis Jabar di Lap. Tenis Bandung",
                                      "durasi_menit":  140
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Active Cool-down, peregangan statis, rehidrasi, dan pengisian glikogen (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Evaluasi Kejuprov]\nKompetisi antara untuk mengukur hasil adaptasi GP-1 dan kesiapan mental bertanding menuju target utama PORPROV.\nFase 2: Kompetisi — Komp. Antara (Kejuprov)."
    },
    {
        "id_jadwal":  "jdwl_20260216",
        "no":  34,
        "minggu_ke":  9,
        "iso_week":  "W08",
        "tanggal":  "2026-02-16",
        "hari":  "Senin",
        "sesi":  "07.00 - 18.00 WIB (Pertandingan)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Pertandingan Resmi Kejuprov Soft Tenis Jabar (Warm-up, Babak Pertandingan \u0026 Recovery)",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Lapangan Tenis Bandung",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Competition - Intermediate Comp",
        "sub_fase":  "Intermediate Comp",
        "mesosiklus":  "Komp. Antara (Kejuprov)",
        "zona_intensitas":  "Puncak Antara (95%)",
        "event_type":  "competition",
        "testing_label":  "Evaluasi Kejuprov",
        "rpe_rata_rata":  9.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Specific Warm-up: Mobilitas dinamis sendi bahu-pinggul \u0026 rally pemanasan pra-match (20 menit)",
        "latihan":  "Aktivasi Reaksi \u0026 Match Recovery antarbabak (30 menit)",
        "utama":  "Pertandingan Resmi Kejuprov Soft Tenis Jawa Barat (Tunggal \u0026 Ganda) | Evaluasi Taktik \u0026 Ketahanan Reli",
        "simulasi":  "Match Play Resmi Kejuprov Jabar",
        "evaluasi":  "Active Cool-down, peregangan statis, rehidrasi, dan pengisian glikogen (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Specific Warm-up: Mobilitas dinamis sendi bahu-pinggul \u0026 rally pemanasan pra-match (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Kompetisi",
                                      "aktivitas":  "Pertandingan Resmi Kejuprov Soft Tenis Jabar di Lap. Tenis Bandung",
                                      "durasi_menit":  140
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Active Cool-down, peregangan statis, rehidrasi, dan pengisian glikogen (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Evaluasi Kejuprov]\nKompetisi antara untuk mengukur hasil adaptasi GP-1 dan kesiapan mental bertanding menuju target utama PORPROV.\nFase 2: Kompetisi — Komp. Antara (Kejuprov)."
    },
    {
        "id_jadwal":  "jdwl_20260218",
        "no":  35,
        "minggu_ke":  10,
        "iso_week":  "W08",
        "tanggal":  "2026-02-18",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Pemulihan Aktif (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  4.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Pemulihan aktif pasca-Kejuprov \u0026 kontrol ritme pukulan",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Pemulihan aktif pasca-Kejuprov \u0026 kontrol ritme pukulan",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Pemulihan Aktif (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260221",
        "no":  36,
        "minggu_ke":  10,
        "iso_week":  "W08",
        "tanggal":  "2026-02-21",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Pemulihan Aktif (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  4.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Pemulihan aktif pasca-Kejuprov \u0026 kontrol ritme pukulan",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Pemulihan aktif pasca-Kejuprov \u0026 kontrol ritme pukulan",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Pemulihan Aktif (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260223",
        "no":  37,
        "minggu_ke":  10,
        "iso_week":  "W09",
        "tanggal":  "2026-02-23",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Pemulihan Aktif (45%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  4.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Pemulihan aktif pasca-Kejuprov \u0026 kontrol ritme pukulan",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Pemulihan aktif pasca-Kejuprov \u0026 kontrol ritme pukulan + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Pemulihan Aktif (45%))."
    },
    {
        "id_jadwal":  "jdwl_20260225",
        "no":  38,
        "minggu_ke":  11,
        "iso_week":  "W09",
        "tanggal":  "2026-02-25",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260228",
        "no":  39,
        "minggu_ke":  11,
        "iso_week":  "W09",
        "tanggal":  "2026-02-28",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260302",
        "no":  40,
        "minggu_ke":  11,
        "iso_week":  "W10",
        "tanggal":  "2026-03-02",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260304",
        "no":  41,
        "minggu_ke":  12,
        "iso_week":  "W10",
        "tanggal":  "2026-03-04",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260307",
        "no":  42,
        "minggu_ke":  12,
        "iso_week":  "W10",
        "tanggal":  "2026-03-07",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260309",
        "no":  43,
        "minggu_ke":  12,
        "iso_week":  "W11",
        "tanggal":  "2026-03-09",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260311",
        "no":  44,
        "minggu_ke":  13,
        "iso_week":  "W11",
        "tanggal":  "2026-03-11",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260314",
        "no":  45,
        "minggu_ke":  13,
        "iso_week":  "W11",
        "tanggal":  "2026-03-14",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260316",
        "no":  46,
        "minggu_ke":  13,
        "iso_week":  "W12",
        "tanggal":  "2026-03-16",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260318",
        "no":  47,
        "minggu_ke":  14,
        "iso_week":  "W12",
        "tanggal":  "2026-03-18",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260321",
        "no":  48,
        "minggu_ke":  14,
        "iso_week":  "W12",
        "tanggal":  "2026-03-21",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260323",
        "no":  49,
        "minggu_ke":  14,
        "iso_week":  "W13",
        "tanggal":  "2026-03-23",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260325",
        "no":  50,
        "minggu_ke":  15,
        "iso_week":  "W13",
        "tanggal":  "2026-03-25",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260328",
        "no":  51,
        "minggu_ke":  15,
        "iso_week":  "W13",
        "tanggal":  "2026-03-28",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260330",
        "no":  52,
        "minggu_ke":  15,
        "iso_week":  "W14",
        "tanggal":  "2026-03-30",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260401",
        "no":  53,
        "minggu_ke":  16,
        "iso_week":  "W14",
        "tanggal":  "2026-04-01",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260404",
        "no":  54,
        "minggu_ke":  16,
        "iso_week":  "W14",
        "tanggal":  "2026-04-04",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260406",
        "no":  55,
        "minggu_ke":  16,
        "iso_week":  "W15",
        "tanggal":  "2026-04-06",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260408",
        "no":  56,
        "minggu_ke":  17,
        "iso_week":  "W15",
        "tanggal":  "2026-04-08",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260411",
        "no":  57,
        "minggu_ke":  17,
        "iso_week":  "W15",
        "tanggal":  "2026-04-11",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260413",
        "no":  58,
        "minggu_ke":  17,
        "iso_week":  "W16",
        "tanggal":  "2026-04-13",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260415",
        "no":  59,
        "minggu_ke":  18,
        "iso_week":  "W16",
        "tanggal":  "2026-04-15",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260418",
        "no":  60,
        "minggu_ke":  18,
        "iso_week":  "W16",
        "tanggal":  "2026-04-18",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260420",
        "no":  61,
        "minggu_ke":  18,
        "iso_week":  "W17",
        "tanggal":  "2026-04-20",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260422",
        "no":  62,
        "minggu_ke":  19,
        "iso_week":  "W17",
        "tanggal":  "2026-04-22",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260425",
        "no":  63,
        "minggu_ke":  19,
        "iso_week":  "W17",
        "tanggal":  "2026-04-25",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260427",
        "no":  64,
        "minggu_ke":  19,
        "iso_week":  "W18",
        "tanggal":  "2026-04-27",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260429",
        "no":  65,
        "minggu_ke":  20,
        "iso_week":  "W18",
        "tanggal":  "2026-04-29",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260502",
        "no":  66,
        "minggu_ke":  20,
        "iso_week":  "W18",
        "tanggal":  "2026-05-02",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260504",
        "no":  67,
        "minggu_ke":  20,
        "iso_week":  "W19",
        "tanggal":  "2026-05-04",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260506",
        "no":  68,
        "minggu_ke":  21,
        "iso_week":  "W19",
        "tanggal":  "2026-05-06",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260509",
        "no":  69,
        "minggu_ke":  21,
        "iso_week":  "W19",
        "tanggal":  "2026-05-09",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260511",
        "no":  70,
        "minggu_ke":  21,
        "iso_week":  "W20",
        "tanggal":  "2026-05-11",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260513",
        "no":  71,
        "minggu_ke":  22,
        "iso_week":  "W20",
        "tanggal":  "2026-05-13",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260516",
        "no":  72,
        "minggu_ke":  22,
        "iso_week":  "W20",
        "tanggal":  "2026-05-16",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260518",
        "no":  73,
        "minggu_ke":  22,
        "iso_week":  "W21",
        "tanggal":  "2026-05-18",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260520",
        "no":  74,
        "minggu_ke":  23,
        "iso_week":  "W21",
        "tanggal":  "2026-05-20",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260523",
        "no":  75,
        "minggu_ke":  23,
        "iso_week":  "W21",
        "tanggal":  "2026-05-23",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260525",
        "no":  76,
        "minggu_ke":  23,
        "iso_week":  "W22",
        "tanggal":  "2026-05-25",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Teknik advance \u0026 spin serta penguatan max strength + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260527",
        "no":  77,
        "minggu_ke":  24,
        "iso_week":  "W22",
        "tanggal":  "2026-05-27",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260530",
        "no":  78,
        "minggu_ke":  24,
        "iso_week":  "W22",
        "tanggal":  "2026-05-30",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - General Prep (GP-2)",
        "sub_fase":  "General Prep (GP-2)",
        "mesosiklus":  "Mesosiklus 3",
        "zona_intensitas":  "Sedang (55%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Teknik advance \u0026 spin serta penguatan max strength",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Teknik advance \u0026 spin serta penguatan max strength",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 3 (Sedang (55%))."
    },
    {
        "id_jadwal":  "jdwl_20260601",
        "no":  79,
        "minggu_ke":  25,
        "iso_week":  "W23",
        "tanggal":  "2026-06-01",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Drill taktik kombinasi pukulan dan transisi baseline-net + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260603",
        "no":  80,
        "minggu_ke":  25,
        "iso_week":  "W23",
        "tanggal":  "2026-06-03",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260606",
        "no":  81,
        "minggu_ke":  25,
        "iso_week":  "W23",
        "tanggal":  "2026-06-06",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260608",
        "no":  82,
        "minggu_ke":  26,
        "iso_week":  "W24",
        "tanggal":  "2026-06-08",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Drill taktik kombinasi pukulan dan transisi baseline-net + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260610",
        "no":  83,
        "minggu_ke":  26,
        "iso_week":  "W24",
        "tanggal":  "2026-06-10",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260613",
        "no":  84,
        "minggu_ke":  26,
        "iso_week":  "W24",
        "tanggal":  "2026-06-13",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260615",
        "no":  85,
        "minggu_ke":  27,
        "iso_week":  "W25",
        "tanggal":  "2026-06-15",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Drill taktik kombinasi pukulan dan transisi baseline-net + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260617",
        "no":  86,
        "minggu_ke":  27,
        "iso_week":  "W25",
        "tanggal":  "2026-06-17",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260620",
        "no":  87,
        "minggu_ke":  27,
        "iso_week":  "W25",
        "tanggal":  "2026-06-20",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260622",
        "no":  88,
        "minggu_ke":  28,
        "iso_week":  "W26",
        "tanggal":  "2026-06-22",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Drill taktik kombinasi pukulan dan transisi baseline-net + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260624",
        "no":  89,
        "minggu_ke":  28,
        "iso_week":  "W26",
        "tanggal":  "2026-06-24",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260627",
        "no":  90,
        "minggu_ke":  28,
        "iso_week":  "W26",
        "tanggal":  "2026-06-27",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260629",
        "no":  91,
        "minggu_ke":  29,
        "iso_week":  "W27",
        "tanggal":  "2026-06-29",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Drill taktik kombinasi pukulan dan transisi baseline-net + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260701",
        "no":  92,
        "minggu_ke":  29,
        "iso_week":  "W27",
        "tanggal":  "2026-07-01",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260704",
        "no":  93,
        "minggu_ke":  29,
        "iso_week":  "W27",
        "tanggal":  "2026-07-04",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260706",
        "no":  94,
        "minggu_ke":  30,
        "iso_week":  "W28",
        "tanggal":  "2026-07-06",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Drill taktik kombinasi pukulan dan transisi baseline-net + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260708",
        "no":  95,
        "minggu_ke":  30,
        "iso_week":  "W28",
        "tanggal":  "2026-07-08",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260711",
        "no":  96,
        "minggu_ke":  30,
        "iso_week":  "W28",
        "tanggal":  "2026-07-11",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260713",
        "no":  97,
        "minggu_ke":  31,
        "iso_week":  "W29",
        "tanggal":  "2026-07-13",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Drill taktik kombinasi pukulan dan transisi baseline-net + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260715",
        "no":  98,
        "minggu_ke":  31,
        "iso_week":  "W29",
        "tanggal":  "2026-07-15",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260718",
        "no":  99,
        "minggu_ke":  31,
        "iso_week":  "W29",
        "tanggal":  "2026-07-18",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260720",
        "no":  100,
        "minggu_ke":  32,
        "iso_week":  "W30",
        "tanggal":  "2026-07-20",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Drill taktik kombinasi pukulan dan transisi baseline-net + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260722",
        "no":  101,
        "minggu_ke":  32,
        "iso_week":  "W30",
        "tanggal":  "2026-07-22",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260725",
        "no":  102,
        "minggu_ke":  32,
        "iso_week":  "W30",
        "tanggal":  "2026-07-25",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260727",
        "no":  103,
        "minggu_ke":  33,
        "iso_week":  "W31",
        "tanggal":  "2026-07-27",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Drill taktik kombinasi pukulan dan transisi baseline-net",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Drill taktik kombinasi pukulan dan transisi baseline-net + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260729",
        "no":  104,
        "minggu_ke":  33,
        "iso_week":  "W31",
        "tanggal":  "2026-07-29",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-1)",
        "sub_fase":  "Specific Prep (SP-1)",
        "mesosiklus":  "Mesosiklus 4",
        "zona_intensitas":  "Menengah (65%)",
        "event_type":  "training",
        "testing_label":  "Mid Test (20m Bleep Test)",
        "rpe_rata_rata":  7,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit) + Mid Test (20m Bleep Test)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Drill taktik kombinasi pukulan dan transisi baseline-net + Mid Test (20m Bleep Test)",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi) + Mid Test (20m Bleep Test)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Drill taktik kombinasi pukulan dan transisi baseline-net",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Mid Test (20m Bleep Test)]\nPola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 4 (Menengah (65%))."
    },
    {
        "id_jadwal":  "jdwl_20260801",
        "no":  105,
        "minggu_ke":  34,
        "iso_week":  "W31",
        "tanggal":  "2026-08-01",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260803",
        "no":  106,
        "minggu_ke":  34,
        "iso_week":  "W32",
        "tanggal":  "2026-08-03",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Simulasi pertandingan nomor tunggal dan ganda + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260805",
        "no":  107,
        "minggu_ke":  34,
        "iso_week":  "W32",
        "tanggal":  "2026-08-05",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260808",
        "no":  108,
        "minggu_ke":  35,
        "iso_week":  "W32",
        "tanggal":  "2026-08-08",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260810",
        "no":  109,
        "minggu_ke":  35,
        "iso_week":  "W33",
        "tanggal":  "2026-08-10",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Simulasi pertandingan nomor tunggal dan ganda + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260812",
        "no":  110,
        "minggu_ke":  35,
        "iso_week":  "W33",
        "tanggal":  "2026-08-12",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260815",
        "no":  111,
        "minggu_ke":  36,
        "iso_week":  "W33",
        "tanggal":  "2026-08-15",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260817",
        "no":  112,
        "minggu_ke":  36,
        "iso_week":  "W34",
        "tanggal":  "2026-08-17",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Simulasi pertandingan nomor tunggal dan ganda + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260819",
        "no":  113,
        "minggu_ke":  36,
        "iso_week":  "W34",
        "tanggal":  "2026-08-19",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260822",
        "no":  114,
        "minggu_ke":  37,
        "iso_week":  "W34",
        "tanggal":  "2026-08-22",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260824",
        "no":  115,
        "minggu_ke":  37,
        "iso_week":  "W35",
        "tanggal":  "2026-08-24",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Simulasi pertandingan nomor tunggal dan ganda + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260826",
        "no":  116,
        "minggu_ke":  37,
        "iso_week":  "W35",
        "tanggal":  "2026-08-26",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260829",
        "no":  117,
        "minggu_ke":  38,
        "iso_week":  "W35",
        "tanggal":  "2026-08-29",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260831",
        "no":  118,
        "minggu_ke":  38,
        "iso_week":  "W36",
        "tanggal":  "2026-08-31",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Simulasi pertandingan nomor tunggal dan ganda + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260902",
        "no":  119,
        "minggu_ke":  38,
        "iso_week":  "W36",
        "tanggal":  "2026-09-02",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260905",
        "no":  120,
        "minggu_ke":  39,
        "iso_week":  "W36",
        "tanggal":  "2026-09-05",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260907",
        "no":  121,
        "minggu_ke":  39,
        "iso_week":  "W37",
        "tanggal":  "2026-09-07",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Simulasi pertandingan nomor tunggal dan ganda + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260909",
        "no":  122,
        "minggu_ke":  39,
        "iso_week":  "W37",
        "tanggal":  "2026-09-09",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260912",
        "no":  123,
        "minggu_ke":  40,
        "iso_week":  "W37",
        "tanggal":  "2026-09-12",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260914",
        "no":  124,
        "minggu_ke":  40,
        "iso_week":  "W38",
        "tanggal":  "2026-09-14",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Simulasi pertandingan nomor tunggal dan ganda + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260916",
        "no":  125,
        "minggu_ke":  40,
        "iso_week":  "W38",
        "tanggal":  "2026-09-16",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260919",
        "no":  126,
        "minggu_ke":  41,
        "iso_week":  "W38",
        "tanggal":  "2026-09-19",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260921",
        "no":  127,
        "minggu_ke":  41,
        "iso_week":  "W39",
        "tanggal":  "2026-09-21",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Simulasi pertandingan nomor tunggal dan ganda + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260923",
        "no":  128,
        "minggu_ke":  41,
        "iso_week":  "W39",
        "tanggal":  "2026-09-23",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260926",
        "no":  129,
        "minggu_ke":  41,
        "iso_week":  "W39",
        "tanggal":  "2026-09-26",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260928",
        "no":  130,
        "minggu_ke":  41,
        "iso_week":  "W40",
        "tanggal":  "2026-09-28",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Simulasi pertandingan nomor tunggal dan ganda + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20260930",
        "no":  131,
        "minggu_ke":  41,
        "iso_week":  "W40",
        "tanggal":  "2026-09-30",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 1: Persiapan",
        "fase":  "Preparation - Specific Prep (SP-2)",
        "sub_fase":  "Specific Prep (SP-2)",
        "mesosiklus":  "Mesosiklus 5",
        "zona_intensitas":  "Tinggi (80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Simulasi pertandingan nomor tunggal dan ganda",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Simulasi pertandingan nomor tunggal dan ganda",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 1: Persiapan — Mesosiklus 5 (Tinggi (80%))."
    },
    {
        "id_jadwal":  "jdwl_20261003",
        "no":  132,
        "minggu_ke":  42,
        "iso_week":  "W40",
        "tanggal":  "2026-10-03",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tinggi (90%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 2: Kompetisi — Mesosiklus 6 (Tinggi (90%))."
    },
    {
        "id_jadwal":  "jdwl_20261005",
        "no":  133,
        "minggu_ke":  42,
        "iso_week":  "W41",
        "tanggal":  "2026-10-05",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tinggi (90%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 2: Kompetisi — Mesosiklus 6 (Tinggi (90%))."
    },
    {
        "id_jadwal":  "jdwl_20261007",
        "no":  134,
        "minggu_ke":  42,
        "iso_week":  "W41",
        "tanggal":  "2026-10-07",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tinggi (90%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 2: Kompetisi — Mesosiklus 6 (Tinggi (90%))."
    },
    {
        "id_jadwal":  "jdwl_20261010",
        "no":  135,
        "minggu_ke":  43,
        "iso_week":  "W41",
        "tanggal":  "2026-10-10",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tinggi (90%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 2: Kompetisi — Mesosiklus 6 (Tinggi (90%))."
    },
    {
        "id_jadwal":  "jdwl_20261011",
        "no":  136,
        "minggu_ke":  43,
        "iso_week":  "W41",
        "tanggal":  "2026-10-11",
        "hari":  "Minggu",
        "sesi":  "07.00 - 18.00 WIB (Uji Coba)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Uji Coba Tunggal \u0026 Ganda vs Tim Kota Bandung (Lap. Caringin) + Evaluasi",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Lapangan Tenis Caringin, Bandung",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tinggi (90%)",
        "event_type":  "trial",
        "testing_label":  "",
        "rpe_rata_rata":  9,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 split-step aktivasi (20 menit)",
        "latihan":  "Evaluasi Ketahanan Fisik \u0026 Taktik Laga Tandang (30 menit)",
        "utama":  "Uji Coba Resmi vs Tim Kota Bandung (Lapangan Tenis Caringin, Bandung) | Simulasi Full Match Tunggal \u0026 Ganda | Evaluasi Fisik-Taktik",
        "simulasi":  "Trial Match Resmi vs Tim Kota Bandung",
        "evaluasi":  "Peregangan statis, hidrasi, dan evaluasi menyeluruh menjelang tapering PORPROV (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 split-step aktivasi (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Uji Coba",
                                      "aktivitas":  "Trial Match Tunggal \u0026 Ganda melawan Tim Kota Bandung di Lap. Caringin",
                                      "durasi_menit":  110
                                  },
                                  {
                                      "tahap":  "Evaluasi",
                                      "aktivitas":  "Analisis kesiapan fisik, ketahanan reli, dan pola strategi",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, hidrasi, dan evaluasi menyeluruh menjelang tapering PORPROV (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Uji Coba Kota Bandung]\nTolok ukur kesiapan fisik dan taktik sebelum memasuki fase tapering akhir menuju PORPROV 2026.\nFase 2: Kompetisi — Mesosiklus 6."
    },
    {
        "id_jadwal":  "jdwl_20261012",
        "no":  137,
        "minggu_ke":  43,
        "iso_week":  "W42",
        "tanggal":  "2026-10-12",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tinggi (90%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 2: Kompetisi — Mesosiklus 6 (Tinggi (90%))."
    },
    {
        "id_jadwal":  "jdwl_20261014",
        "no":  138,
        "minggu_ke":  43,
        "iso_week":  "W42",
        "tanggal":  "2026-10-14",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tinggi (90%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 2: Kompetisi — Mesosiklus 6 (Tinggi (90%))."
    },
    {
        "id_jadwal":  "jdwl_20261017",
        "no":  139,
        "minggu_ke":  44,
        "iso_week":  "W42",
        "tanggal":  "2026-10-17",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tinggi (90%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 2: Kompetisi — Mesosiklus 6 (Tinggi (90%))."
    },
    {
        "id_jadwal":  "jdwl_20261019",
        "no":  140,
        "minggu_ke":  44,
        "iso_week":  "W43",
        "tanggal":  "2026-10-19",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tinggi (90%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 2: Kompetisi — Mesosiklus 6 (Tinggi (90%))."
    },
    {
        "id_jadwal":  "jdwl_20261021",
        "no":  141,
        "minggu_ke":  44,
        "iso_week":  "W43",
        "tanggal":  "2026-10-21",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tinggi (90%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  8.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 2: Kompetisi — Mesosiklus 6 (Tinggi (90%))."
    },
    {
        "id_jadwal":  "jdwl_20261024",
        "no":  142,
        "minggu_ke":  45,
        "iso_week":  "W43",
        "tanggal":  "2026-10-24",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tinggi (90%)",
        "event_type":  "training",
        "testing_label":  "Final Test (20m Bleep Test)",
        "rpe_rata_rata":  8.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit) + Final Test (20m Bleep Test)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap + Final Test (20m Bleep Test)",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan) + Final Test (20m Bleep Test)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Final Test (20m Bleep Test)]\nPola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 2: Kompetisi — Mesosiklus 6 (Tinggi (90%))."
    },
    {
        "id_jadwal":  "jdwl_20261026",
        "no":  143,
        "minggu_ke":  45,
        "iso_week":  "W44",
        "tanggal":  "2026-10-26",
        "hari":  "Senin",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Senin — Aerobic, Speed \u0026 Footwork (45-60 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tapering Akhir (70-80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_01",
                                  "fisik_02",
                                  "fisik_03",
                                  "fisik_04",
                                  "fisik_05",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
        "latihan":  "Shuttle Run Menyamping \u0026 Split-Step Lateral Shuffle (20 menit) | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint Pendek 5-15 m + Rem (15 menit)",
        "utama":  "Senin (Aerobic, Speed \u0026 Footwork): Shuttle Run Menyamping \u0026 Split-Step | Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit) | Akselerasi Sprint 5-15 m | Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Simulasi reli tempo stabil \u0026 kontrol pernapasan (15 menit)",
        "evaluasi":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi: arm circles, leg swings, hip openers, \u0026 jogging ringan (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kelincahan)",
                                      "aktivitas":  "Shuttle Run Menyamping \u0026 Split-Step + Lateral Shuffle to Stick",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Daya Tahan)",
                                      "aktivitas":  "Interval Shuttle Pendek / Lompat Tali Ritme Terkendali (25 menit)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Kecepatan)",
                                      "aktivitas":  "Akselerasi Sprint Pendek 5-15 m + Rem + Backpedal",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Teknik \u0026 Simulasi",
                                      "aktivitas":  "Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap + reli tempo terkontrol",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis tungkai \u0026 evaluasi beban RPE (10 menit)",
                                      "durasi_menit":  10
                                  }
                              ],
        "tujuan_latihan":  "Pola Senin (Aerobic, Speed \u0026 Footwork): Meningkatkan kapasitas kardiorespirasi, akselerasi awal, dan efisiensi footwork split-step.\nFase 2: Kompetisi — Mesosiklus 6 (Tapering Akhir (70-80%))."
    },
    {
        "id_jadwal":  "jdwl_20261028",
        "no":  144,
        "minggu_ke":  45,
        "iso_week":  "W44",
        "tanggal":  "2026-10-28",
        "hari":  "Rabu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Rabu — Strength, Core \u0026 Rotational Power (45-55 mnt Fisik + 60 mnt Lapangan)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tapering Akhir (70-80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_11",
                                  "fisik_12",
                                  "fisik_09",
                                  "fisik_10",
                                  "fisik_13",
                                  "fisik_08"
                              ],
        "pemanasan":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
        "latihan":  "Sirkuit Kekuatan: Split Squat Bergantian \u0026 Step-Up Bangku Kokoh 3-4 set (25 menit) | Power: Lemparan Medicine Ball Rotasi \u0026 CMJ/Lateral Bound (20 menit) | Core: Plank Bahu Menyilang (15 menit)",
        "utama":  "Rabu (Strength, Core \u0026 Rotational Power): Split Squat \u0026 Step-Up | Lemparan Medicine Ball Rotasi \u0026 CMJ | Plank Bahu Menyilang | Aplikasi Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Aplikasi rotational power pada forehand, backhand, dan servis (15 menit)",
        "evaluasi":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Mobilitas Dinamis Sendi \u0026 aktivasi otot bahu-pinggul (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Kekuatan)",
                                      "aktivitas":  "Split Squat Bergantian \u0026 Step-Up Bangku Kokoh (3-4 set)",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Power)",
                                      "aktivitas":  "Lemparan Medicine Ball Rotasi \u0026 Countermovement Jump / Lateral Bound",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Fisik 3 (Core)",
                                      "aktivitas":  "Plank Bahu Menyilang (core anti-rotasi)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Aplikasi Teknik",
                                      "aktivitas":  "Transfer power pada pukulan \u0026 Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan Statis \u0026 Band External Rotation Bahu (pencegahan cedera) (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Rabu (Strength, Core \u0026 Rotational Power): Membangun kekuatan tungkai unilateral, stabilitas core, dan daya ledak rotasi pukulan.\nFase 2: Kompetisi — Mesosiklus 6 (Tapering Akhir (70-80%))."
    },
    {
        "id_jadwal":  "jdwl_20261031",
        "no":  145,
        "minggu_ke":  46,
        "iso_week":  "W44",
        "tanggal":  "2026-10-31",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 18.00 (2 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 18.00 WIB: Sesi Sabtu — Match-Play Conditioning \u0026 Simulasi (45-60 mnt Fisik + 60 mnt Match Play)",
        "durasi_menit":  120,
        "durasi_jam":  2,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Preparation - Pre-Comp \u0026 Tapering",
        "sub_fase":  "Pre-Comp \u0026 Tapering",
        "mesosiklus":  "Mesosiklus 6",
        "zona_intensitas":  "Tapering Akhir (70-80%)",
        "event_type":  "training",
        "testing_label":  "",
        "rpe_rata_rata":  6.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_02",
                                  "fisik_06",
                                  "fisik_04",
                                  "fisik_08"
                              ],
        "pemanasan":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
        "latihan":  "Split-Step Lateral Shuffle \u0026 Reaksi Start Transisi Baseline-Net (25 menit) | Interval Reli Intensitas Tinggi menyerupai rasio kerja-istirahat poin pertandingan (30 menit)",
        "utama":  "Sabtu (Match-Play Conditioning): Split-Step \u0026 Reaksi Start Baseline-Net | Interval Reli Intensitas Tinggi | Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
        "simulasi":  "Simulasi Game / Pertandingan Full Set Taktik Intensif (35 menit)",
        "evaluasi":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Pemanasan spesifik lapangan: Mobilitas dinamis \u0026 mini soft tennis (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Fisik 1 (Agility \u0026 Speed)",
                                      "aktivitas":  "Split-Step + Lateral Shuffle \u0026 Reaksi Start Baseline-Net",
                                      "durasi_menit":  25
                                  },
                                  {
                                      "tahap":  "Fisik 2 (Conditioning)",
                                      "aktivitas":  "Interval reli intensitas tinggi (rasio poin pertandingan)",
                                      "durasi_menit":  30
                                  },
                                  {
                                      "tahap":  "Simulasi Laga",
                                      "aktivitas":  "Match-Play Full Set \u0026 Spesialisasi taktik, pemeliharaan kecepatan, dan tapering bertahap",
                                      "durasi_menit":  35
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis, fleksibilitas bahu-pinggul, \u0026 evaluasi mingguan (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "Pola Sabtu (Match-Play Conditioning): Mengintegrasikan kelincahan, kecepatan reaksi, dan ketahanan reli dalam atmosfer pertandingan.\nFase 2: Kompetisi — Mesosiklus 6 (Tapering Akhir (70-80%))."
    },
    {
        "id_jadwal":  "jdwl_20261101",
        "no":  146,
        "minggu_ke":  47,
        "iso_week":  "W44",
        "tanggal":  "2026-11-01",
        "hari":  "Minggu",
        "sesi":  "07.00 - 18.00 WIB (Pertandingan)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Main Event PORPROV Jawa Barat 2026 (Warm-up, Babak Pertandingan \u0026 Recovery)",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Venue PORPROV Jawa Barat",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Competition - Main Competition",
        "sub_fase":  "Main Competition",
        "mesosiklus":  "Komp. Puncak (PORPROV)",
        "zona_intensitas":  "Peak (100%)",
        "event_type":  "competition",
        "testing_label":  "",
        "rpe_rata_rata":  10,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
        "latihan":  "Peak Performance Maintenance \u0026 Manajemen Pemulihan Antarbabak (20 menit)",
        "utama":  "Main Event PORPROV Jawa Barat 2026 (Tunggal, Ganda \u0026 Beregu) | Implementasi Strategi \u0026 Peak Power",
        "simulasi":  "Pertandingan Puncak PORPROV Jawa Barat 2026",
        "evaluasi":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Main Event",
                                      "aktivitas":  "Pertandingan Utama PORPROV Jawa Barat 2026 (Peak Performance)",
                                      "durasi_menit":  140
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Main Event PORPROV 2026]\nMencapai dan mempertahankan puncak kebugaran (peak performance) selama 6 hari pertandingan PORPROV Jawa Barat 2026.\nFase 2: Kompetisi — Komp. Puncak (PORPROV)."
    },
    {
        "id_jadwal":  "jdwl_20261102",
        "no":  147,
        "minggu_ke":  47,
        "iso_week":  "W45",
        "tanggal":  "2026-11-02",
        "hari":  "Senin",
        "sesi":  "07.00 - 18.00 WIB (Pertandingan)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Main Event PORPROV Jawa Barat 2026 (Warm-up, Babak Pertandingan \u0026 Recovery)",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Venue PORPROV Jawa Barat",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Competition - Main Competition",
        "sub_fase":  "Main Competition",
        "mesosiklus":  "Komp. Puncak (PORPROV)",
        "zona_intensitas":  "Peak (100%)",
        "event_type":  "competition",
        "testing_label":  "",
        "rpe_rata_rata":  10,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
        "latihan":  "Peak Performance Maintenance \u0026 Manajemen Pemulihan Antarbabak (20 menit)",
        "utama":  "Main Event PORPROV Jawa Barat 2026 (Tunggal, Ganda \u0026 Beregu) | Implementasi Strategi \u0026 Peak Power",
        "simulasi":  "Pertandingan Puncak PORPROV Jawa Barat 2026",
        "evaluasi":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Main Event",
                                      "aktivitas":  "Pertandingan Utama PORPROV Jawa Barat 2026 (Peak Performance)",
                                      "durasi_menit":  140
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Main Event PORPROV 2026]\nMencapai dan mempertahankan puncak kebugaran (peak performance) selama 6 hari pertandingan PORPROV Jawa Barat 2026.\nFase 2: Kompetisi — Komp. Puncak (PORPROV)."
    },
    {
        "id_jadwal":  "jdwl_20261103",
        "no":  148,
        "minggu_ke":  47,
        "iso_week":  "W45",
        "tanggal":  "2026-11-03",
        "hari":  "Selasa",
        "sesi":  "07.00 - 18.00 WIB (Pertandingan)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Main Event PORPROV Jawa Barat 2026 (Warm-up, Babak Pertandingan \u0026 Recovery)",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Venue PORPROV Jawa Barat",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Competition - Main Competition",
        "sub_fase":  "Main Competition",
        "mesosiklus":  "Komp. Puncak (PORPROV)",
        "zona_intensitas":  "Peak (100%)",
        "event_type":  "competition",
        "testing_label":  "",
        "rpe_rata_rata":  10,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
        "latihan":  "Peak Performance Maintenance \u0026 Manajemen Pemulihan Antarbabak (20 menit)",
        "utama":  "Main Event PORPROV Jawa Barat 2026 (Tunggal, Ganda \u0026 Beregu) | Implementasi Strategi \u0026 Peak Power",
        "simulasi":  "Pertandingan Puncak PORPROV Jawa Barat 2026",
        "evaluasi":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Main Event",
                                      "aktivitas":  "Pertandingan Utama PORPROV Jawa Barat 2026 (Peak Performance)",
                                      "durasi_menit":  140
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Main Event PORPROV 2026]\nMencapai dan mempertahankan puncak kebugaran (peak performance) selama 6 hari pertandingan PORPROV Jawa Barat 2026.\nFase 2: Kompetisi — Komp. Puncak (PORPROV)."
    },
    {
        "id_jadwal":  "jdwl_20261104",
        "no":  149,
        "minggu_ke":  47,
        "iso_week":  "W45",
        "tanggal":  "2026-11-04",
        "hari":  "Rabu",
        "sesi":  "07.00 - 18.00 WIB (Pertandingan)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Main Event PORPROV Jawa Barat 2026 (Warm-up, Babak Pertandingan \u0026 Recovery)",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Venue PORPROV Jawa Barat",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Competition - Main Competition",
        "sub_fase":  "Main Competition",
        "mesosiklus":  "Komp. Puncak (PORPROV)",
        "zona_intensitas":  "Peak (100%)",
        "event_type":  "competition",
        "testing_label":  "",
        "rpe_rata_rata":  10,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
        "latihan":  "Peak Performance Maintenance \u0026 Manajemen Pemulihan Antarbabak (20 menit)",
        "utama":  "Main Event PORPROV Jawa Barat 2026 (Tunggal, Ganda \u0026 Beregu) | Implementasi Strategi \u0026 Peak Power",
        "simulasi":  "Pertandingan Puncak PORPROV Jawa Barat 2026",
        "evaluasi":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Main Event",
                                      "aktivitas":  "Pertandingan Utama PORPROV Jawa Barat 2026 (Peak Performance)",
                                      "durasi_menit":  140
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Main Event PORPROV 2026]\nMencapai dan mempertahankan puncak kebugaran (peak performance) selama 6 hari pertandingan PORPROV Jawa Barat 2026.\nFase 2: Kompetisi — Komp. Puncak (PORPROV)."
    },
    {
        "id_jadwal":  "jdwl_20261105",
        "no":  150,
        "minggu_ke":  47,
        "iso_week":  "W45",
        "tanggal":  "2026-11-05",
        "hari":  "Kamis",
        "sesi":  "07.00 - 18.00 WIB (Pertandingan)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Main Event PORPROV Jawa Barat 2026 (Warm-up, Babak Pertandingan \u0026 Recovery)",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Venue PORPROV Jawa Barat",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Competition - Main Competition",
        "sub_fase":  "Main Competition",
        "mesosiklus":  "Komp. Puncak (PORPROV)",
        "zona_intensitas":  "Peak (100%)",
        "event_type":  "competition",
        "testing_label":  "",
        "rpe_rata_rata":  10,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
        "latihan":  "Peak Performance Maintenance \u0026 Manajemen Pemulihan Antarbabak (20 menit)",
        "utama":  "Main Event PORPROV Jawa Barat 2026 (Tunggal, Ganda \u0026 Beregu) | Implementasi Strategi \u0026 Peak Power",
        "simulasi":  "Pertandingan Puncak PORPROV Jawa Barat 2026",
        "evaluasi":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Main Event",
                                      "aktivitas":  "Pertandingan Utama PORPROV Jawa Barat 2026 (Peak Performance)",
                                      "durasi_menit":  140
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Main Event PORPROV 2026]\nMencapai dan mempertahankan puncak kebugaran (peak performance) selama 6 hari pertandingan PORPROV Jawa Barat 2026.\nFase 2: Kompetisi — Komp. Puncak (PORPROV)."
    },
    {
        "id_jadwal":  "jdwl_20261106",
        "no":  151,
        "minggu_ke":  47,
        "iso_week":  "W45",
        "tanggal":  "2026-11-06",
        "hari":  "Jumat",
        "sesi":  "07.00 - 18.00 WIB (Pertandingan)",
        "sesi_pagi":  "07.00 - 18.00 WIB: Main Event PORPROV Jawa Barat 2026 (Warm-up, Babak Pertandingan \u0026 Recovery)",
        "sesi_sore":  "",
        "durasi_menit":  180,
        "durasi_jam":  3,
        "tempat":  "Venue PORPROV Jawa Barat",
        "fase_makro":  "Fase 2: Kompetisi",
        "fase":  "Competition - Main Competition",
        "sub_fase":  "Main Competition",
        "mesosiklus":  "Komp. Puncak (PORPROV)",
        "zona_intensitas":  "Peak (100%)",
        "event_type":  "competition",
        "testing_label":  "",
        "rpe_rata_rata":  10,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_06",
                                  "fisik_08"
                              ],
        "pemanasan":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
        "latihan":  "Peak Performance Maintenance \u0026 Manajemen Pemulihan Antarbabak (20 menit)",
        "utama":  "Main Event PORPROV Jawa Barat 2026 (Tunggal, Ganda \u0026 Beregu) | Implementasi Strategi \u0026 Peak Power",
        "simulasi":  "Pertandingan Puncak PORPROV Jawa Barat 2026",
        "evaluasi":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Specific Warm-up: Aktivasi neuromuskular, dynamic stretch, dan pemanasan pukulan pra-laga (20 menit)",
                                      "durasi_menit":  20
                                  },
                                  {
                                      "tahap":  "Main Event",
                                      "aktivitas":  "Pertandingan Utama PORPROV Jawa Barat 2026 (Peak Performance)",
                                      "durasi_menit":  140
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Active Cool-down, recovery stretch, rehidrasi, dan pengisian glikogen antarbabak (20 menit)",
                                      "durasi_menit":  20
                                  }
                              ],
        "tujuan_latihan":  "[Main Event PORPROV 2026]\nMencapai dan mempertahankan puncak kebugaran (peak performance) selama 6 hari pertandingan PORPROV Jawa Barat 2026.\nFase 2: Kompetisi — Komp. Puncak (PORPROV)."
    },
    {
        "id_jadwal":  "jdwl_20261107",
        "no":  152,
        "minggu_ke":  48,
        "iso_week":  "W45",
        "tanggal":  "2026-11-07",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261109",
        "no":  153,
        "minggu_ke":  48,
        "iso_week":  "W46",
        "tanggal":  "2026-11-09",
        "hari":  "Senin",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261114",
        "no":  154,
        "minggu_ke":  49,
        "iso_week":  "W46",
        "tanggal":  "2026-11-14",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261116",
        "no":  155,
        "minggu_ke":  49,
        "iso_week":  "W47",
        "tanggal":  "2026-11-16",
        "hari":  "Senin",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261121",
        "no":  156,
        "minggu_ke":  50,
        "iso_week":  "W47",
        "tanggal":  "2026-11-21",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261123",
        "no":  157,
        "minggu_ke":  50,
        "iso_week":  "W48",
        "tanggal":  "2026-11-23",
        "hari":  "Senin",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261128",
        "no":  158,
        "minggu_ke":  51,
        "iso_week":  "W48",
        "tanggal":  "2026-11-28",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261130",
        "no":  159,
        "minggu_ke":  51,
        "iso_week":  "W49",
        "tanggal":  "2026-11-30",
        "hari":  "Senin",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261205",
        "no":  160,
        "minggu_ke":  52,
        "iso_week":  "W49",
        "tanggal":  "2026-12-05",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261207",
        "no":  161,
        "minggu_ke":  52,
        "iso_week":  "W50",
        "tanggal":  "2026-12-07",
        "hari":  "Senin",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261212",
        "no":  162,
        "minggu_ke":  53,
        "iso_week":  "W50",
        "tanggal":  "2026-12-12",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261214",
        "no":  163,
        "minggu_ke":  53,
        "iso_week":  "W51",
        "tanggal":  "2026-12-14",
        "hari":  "Senin",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261219",
        "no":  164,
        "minggu_ke":  54,
        "iso_week":  "W51",
        "tanggal":  "2026-12-19",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261221",
        "no":  165,
        "minggu_ke":  54,
        "iso_week":  "W52",
        "tanggal":  "2026-12-21",
        "hari":  "Senin",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    },
    {
        "id_jadwal":  "jdwl_20261226",
        "no":  166,
        "minggu_ke":  55,
        "iso_week":  "W52",
        "tanggal":  "2026-12-26",
        "hari":  "Sabtu",
        "sesi":  "16.00 - 17.30 (1,5 Jam)",
        "sesi_pagi":  "",
        "sesi_sore":  "16.00 - 17.30 WIB: Pemulihan Aktif, Mobilitas Sendi \u0026 Evaluasi Pasca-PORPROV",
        "durasi_menit":  90,
        "durasi_jam":  1.5,
        "tempat":  "Lapangan Tenis Wibawa Mukti",
        "fase_makro":  "Fase 3: Transisi",
        "fase":  "Transition - Active Recovery",
        "sub_fase":  "Active Recovery \u0026 Evaluasi",
        "mesosiklus":  "Fase Transisi",
        "zona_intensitas":  "Sangat Rendah (30-35%)",
        "event_type":  "transition",
        "testing_label":  "",
        "rpe_rata_rata":  3.5,
        "latihan_fisik_ids":  [
                                  "fisik_07",
                                  "fisik_08",
                                  "fisik_03"
                              ],
        "pemanasan":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
        "latihan":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
        "utama":  "Active Recovery \u0026 Regenerasi Pasca-PORPROV | Evaluasi Makrosiklus 2026 \u0026 Perawatan Otot/Sendi",
        "simulasi":  "Mini game santai tanpa tekanan skor (15 menit)",
        "evaluasi":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
        "rincian_aktivitas":  [
                                  {
                                      "tahap":  "Warming Up",
                                      "aktivitas":  "Jogging santai \u0026 mobilitas dinamis sendi (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Active Recovery",
                                      "aktivitas":  "Pemulihan Aktif: Permainan rekreasi ringan / lompat tali ritme santai \u0026 pencegahan cedera bahu (45 menit)",
                                      "durasi_menit":  45
                                  },
                                  {
                                      "tahap":  "Rekreasi",
                                      "aktivitas":  "Mini game santai tanpa tekanan skor (15 menit)",
                                      "durasi_menit":  15
                                  },
                                  {
                                      "tahap":  "Cooling Down",
                                      "aktivitas":  "Peregangan statis menyeluruh \u0026 relaksasi (15 menit)",
                                      "durasi_menit":  15
                                  }
                              ],
        "tujuan_latihan":  "[Fase 3: Transisi]\nPemulihan fisik dan psikologis menyeluruh pasca-PORPROV (Nov-Des) agar atlet kembali bugar untuk siklus makro berikutnya.\nFase 3: Transisi — Fase Transisi."
    }
];
