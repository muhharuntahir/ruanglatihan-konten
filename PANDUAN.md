# Panduan Konten Otomatis Ruang Latihan

Urutan yang disarankan: **1 → 2 → 3**. Bagian 4 dan 5 boleh menyusul.

| # | Langkah | Waktu | Wajib? |
|---|---|---|---|
| 1 | Buat 10 narasi di ElevenLabs lalu kirim ke Claude | ±30 menit | ✅ Wajib |
| 2 | Pilih musik latar | ±10 menit | Opsional |
| 3 | Cek & setujui 10 video + 10 carousel, lalu jadwal otomatis jalan | ±15 menit | ✅ Wajib |
| 4 | Sambungkan Facebook Page | ±15 menit | Disarankan |
| 5 | TikTok & YouTube | ±30–60 menit | Opsional (ada batasan, baca dulu) |

---

## 1. Buat narasi di ElevenLabs

1. Buka file naskah: `naskah/narasi-batch-01.md` (di repo `ruanglatihan-konten`).
2. Di ElevenLabs, pilih **Text to Speech**, lalu pilih **satu suara** untuk semua video (ceria dan hangat, bahasa Indonesia).
   - Model: **Multilingual** (versi terbaru yang ada).
   - Stability **40–50%**, Similarity **75%**, Style **20–30%**, Speed **1.0**.
3. Salin teks dari kotak abu-abu tiap narasi (mulai dari kalimat pertama sampai "Follow Ruang Latihan"). Jangan ikut menyalin caption atau judulnya.
4. Klik **Generate**, dengarkan sebentar:
   - Kalau ada kata yang salah baca, ubah ejaannya sesuai bunyi (contoh: "nai-ki"), lalu generate ulang.
   - Kalau durasinya **lebih dari 90 detik**, naikkan Speed ke 1.05–1.1.
5. **Download sebagai MP3**, lalu beri nama sesuai nomornya: `narasi1.mp3`, `narasi2.mp3`, … `narasi10.mp3`.
6. Kirim ke Claude di chat ini, boleh semua sekaligus. Tulis: **"ini narasi 1–10"**.

> Jangan ubah isi naskahnya terlalu banyak. Kalau mau mengganti kalimat, beri tahu Claude supaya teks di layar videonya ikut disesuaikan.

---

## 2. Musik latar (opsional)

Postingan lewat API tidak bisa memakai musik dari koleksi Instagram. Musiknya harus ditanam langsung di file video.

**Pilihan A, paling mudah:** tidak perlu melakukan apa-apa. Claude akan membuat musik latar sederhana yang ceria.

**Pilihan B, kualitas lebih bagus dan gratis:**
1. Buka **studio.youtube.com**, lalu **Audio Library** di menu kiri.
2. Filter: **Attribution not required** (tidak perlu mencantumkan nama pembuat).
3. Cari suasana **Happy, Bright, atau Playful**, durasi lebih dari 1 menit.
4. Download **3–5 lagu**, beri nama `musik1.mp3`, `musik2.mp3`, dan seterusnya, lalu kirim ke Claude.

---

## 3. Cek hasil & jadwal otomatis

Setelah narasi diterima, Claude akan:
1. Membuat **10 video Reels** (9:16, 1–1,5 menit, logo di kiri atas, subtitle besar, musik latar).
2. Membuat **10 carousel** (4:5 untuk Instagram dan 9:16 untuk TikTok).
3. Mengirim semuanya untuk Anda **cek dulu**. Belum ada yang diposting.
4. Setelah Anda balas **"setuju"**, Claude memasang jadwal otomatis:
   - setiap hari pukul **19.00 WIB**: 1 Reels dan 1 carousel di @ruanglatihancom,
   - lengkap dengan caption dan hashtag,
   - topik yang sudah tayang dicatat di `TOPIK.md`, supaya tidak ada yang terulang.

Yang perlu Anda lakukan setiap hari: **balas komentar di 1 jam pertama**. Ini paling membantu jangkauan.

Untuk 10 hari berikutnya: minta Claude membuat **"naskah batch 02"**, lalu ulangi langkah 1.

---

## 4. Sambungkan Facebook Page ✅ (sudah tersambung 8 Des 2026)

Tujuannya supaya video dan carousel juga tayang di Facebook Page Ruang Latihan, dan supaya Claude punya **token permanen** yang tidak kedaluwarsa.

1. Buka **business.facebook.com/settings**, lalu pilih portofolio bisnis Ruang Latihan.
2. Menu **Users → System users**, lalu pilih **"Ruang Latihan App Wa System User"** (yang sudah ada).
3. Klik **Assign assets**:
   - **Pages** → pilih Page Ruang Latihan → aktifkan **Full control**.
   - **Instagram accounts** → pilih @ruanglatihancom → aktifkan **Full control**.
   - Klik **Save**.
4. Klik **Generate new token**:
   - App: pilih aplikasi yang kemarin dibuat.
   - Token expiration: **Never**.
   - Centang permissions: `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `instagram_basic`, `instagram_content_publish`, `business_management`.
   - Klik **Generate token**, lalu **Copy**.
5. Di Claude: buka pengaturan **environment "Default"**, bagian **network secrets**, lalu **ganti** isi secret **"Instagram ruanglatihancom token (Unified Login)"** dengan token baru ini. Host-nya tetap `graph.facebook.com`.
6. Tulis ke Claude: **"token Facebook sudah diganti"**.

> Token ini dipakai untuk Instagram dan Facebook sekaligus, dan tidak kedaluwarsa. Jangan bagikan token ke siapa pun, dan jangan tempel di chat.

---

## 5. TikTok & YouTube (baca dulu batasannya)

### TikTok
- TikTok hanya mengizinkan posting otomatis **publik** untuk aplikasi yang sudah **lolos audit TikTok**. Prosesnya beberapa hari sampai minggu, dan butuh website, kebijakan privasi, serta video demo.
- Sebelum lolos audit, posting otomatis hanya bisa **private**, atau dikirim sebagai **draf ke inbox TikTok**.
- **Saran:** pakai cara **semi-otomatis**. Setiap hari Claude menyiapkan video dan carousel versi TikTok beserta captionnya di folder `posts/<tanggal>/`. Anda tinggal upload dari HP (±2 menit), dan bisa memilih musik TikTok yang sedang tren. Musik tren sering justru membantu jangkauan.
- Kalau tetap ingin otomatis penuh: daftar di **developers.tiktok.com**, buat aplikasi, tambahkan **Content Posting API**, lalu ajukan audit. Claude bisa memandu sampai selesai.

### YouTube Shorts
- Video yang di-upload lewat API dari proyek Google yang **belum diaudit** otomatis dikunci **private** oleh YouTube. Audit perlu diajukan ke Google, dan prosesnya bisa beberapa minggu.
- **Saran:** sama seperti TikTok, mulai dengan cara **semi-otomatis**: upload video dari folder `posts/<tanggal>/` lewat aplikasi YouTube.
- Kalau ingin otomatis penuh, Claude bisa memandu: membuat proyek di **console.cloud.google.com**, mengaktifkan **YouTube Data API v3**, lalu mengajukan audit.

---

## Catatan penting
- Semua file ada di repo **github.com/muhharuntahir/ruanglatihan-konten** (publik). Jangan simpan password atau token di repo ini.
- Token disimpan aman di pengaturan environment Claude, bukan di repo dan bukan di chat.
- Kuota Instagram: maksimal 100 posting per 24 jam. Kita hanya memakai 2 per hari.
- Setiap kali jadwal otomatis berjalan, kuota penggunaan Claude Anda ikut terpakai.
