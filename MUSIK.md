# Musik Latar

File audio **tidak** disimpan di repo ini (repo publik; lisensi YouTube Audio Library tidak mengizinkan menyebarkan file mentah).

**Lokasi file:** artifact private "Perpustakaan Musik Ruang Latihan"
- URL: https://claude.ai/artifact/F27kAznAEdxT6ALvMGSzZh
- Slug: `7187d763-9cef-4106-ae52-4eedcee3b484`
- Path tiap lagu: `musik/musikNN.mp3` (MP3 176–192 kbps, maks. 4 MB per file)
- Daftar lengkap & saran pemakaian: `musik.json` (salinan ada juga di repo ini)

**Cara mengambil (untuk Claude):** `read_file` (claude-artifacts) dengan `slug` di atas dan `paths: ["musik/musik01.mp3", ...]`. File tersimpan di disk, lalu salin ke folder kerja.

**Menambah lagu:** encode ke MP3 192 kbps (≤4 MB), tambahkan ke `musik/`, perbarui `musik.json` di artifact dan di repo ini, lalu publish ulang artifact dengan `publish_files` (mode patch).

| ID | Judul | Artis | Durasi | Suasana | Cocok untuk |
|---|---|---|---|---|---|
| musik01 | Youthful Thinking | Baby Shark | 2:28 | Ceria & energik | Kuis, tantangan, trik hitung cepat |
| musik02 | Hush Little Baby | Relaxing Guru | 2:33 | Lembut & tenang | Parenting yang menyentuh, cerita ibu, tips sebelum tidur |
| musik03 | Above and Beyond | Silent Partner | 2:14 | Semangat & megah (paling keras) | Hook kuat, tes fokus, teknologi, motivasi |
| musik04 | Walking The Dog | Jeremy Korpas | 1:38 | Santai & jenaka | Fakta unik, bahasa, tes ingatan |
| musik05 | Happy | Baby Sleep Music | 2:21 | Lembut & ceria | Tips parenting, edukasi anak usia dini |
| musik06 | At the Ballgame (Play Song) | Baby Music | 2:40 | Ceria & sporty | Kuis, tantangan, kamu vs anakmu |
| musik07 | How it Began | Silent Partner | 3:02 | Hangat & inspiratif | Cerita, testimoni ibu, pembuka yang menyentuh |
| musik08 | Sour Tennessee Red | John Deley and the 41 Players | 2:11 | Jenaka & cepat (nuansa country) | Teka-teki, fakta lucu, konten receh |
| musik09 | Ouagadougou Shuffle | The Mini Vandals ft. Mamadou Koita & Lasso | 2:57 | Groovy & riang (nuansa Afrika) | Bahasa & budaya, fakta unik dunia |
| musik10 | Turtle Music Dance Dance | Deep Sleep | 2:05 | Lucu & lembut | Balita, calistung, anak usia dini |
| musik11 | Splashing Around | Baby Sleep Music | 2:36 | Ceria & ringan | Kegiatan di rumah, tes ingatan, tips cepat |
| musik12 | Robot Music (Jump to Bed) | Baby's Nursery Music | 2:18 | Robotik & lucu | Coding, AI, teknologi untuk anak |
| musik13 | Springtime in a New Year (Jump to Bed) | Baby's Nursery Music | 1:51 | Riang & segar | Tantangan baru, awal minggu, promo |
| musik14 | After School Jamboree | David Scott | 2:23 | Riang sepulang sekolah | PR, belajar setelah sekolah, rutinitas anak |
| musik15 | London Bridge | David Scott | 2:14 | Lagu anak klasik | Bahasa Inggris anak, lagu & hafalan |

Lengkap: 15 lagu. musik07 & musik09 disimpan 176 kbps (agar ≤4 MB), lainnya 192 kbps. Suasana = perkiraan dari tempo & volume.
