# Musik Latar

File audio **tidak** disimpan di repo ini (repo publik; lisensi YouTube Audio Library tidak mengizinkan menyebarkan file mentah).

**Lokasi file:** artifact private "Perpustakaan Musik Ruang Latihan"
- URL: https://claude.ai/artifact/F27kAznAEdxT6ALvMGSzZh
- Slug: `7187d763-9cef-4106-ae52-4eedcee3b484`
- Path tiap lagu: `musik/musikNN.mp3` (MP3 192 kbps, maks. 4 MB per file)
- Daftar lengkap & saran pemakaian: `musik.json` (salinan ada juga di repo ini)

**Cara mengambil (untuk Claude):** `read_file` (claude-artifacts) dengan `slug` di atas dan `paths: ["musik/musik01.mp3", ...]`. File tersimpan di disk, lalu salin ke folder kerja.

**Menambah lagu:** encode ke MP3 192 kbps (≤4 MB), tambahkan ke `musik/`, perbarui `musik.json` di artifact dan di repo ini, lalu publish ulang artifact dengan `publish_files` (mode patch).

| ID | Judul | Artis | Durasi | Suasana | Cocok untuk |
|---|---|---|---|---|---|
| musik01 | Youthful Thinking | Baby Shark | 2:28 | Ceria & energik | Kuis, tantangan, trik hitung cepat |
| musik02 | Hush Little Baby | Relaxing Guru | 2:33 | Lembut & tenang | Parenting yang menyentuh, tips sebelum tidur |
| musik03 | Above and Beyond | Silent Partner | 2:14 | Semangat & megah | Hook kuat, tes fokus, teknologi |
| musik04 | Walking The Dog | Jeremy Korpas | 1:38 | Santai & jenaka | Fakta unik, bahasa, tes ingatan |
| musik05 | Happy | Baby Sleep Music | 2:21 | Lembut & ceria | Tips parenting, anak usia dini |

Target: 15 lagu (5 sudah, 10 menyusul).
