// Hari 7 — Lanjutkan polanya
window.CONTENT = {
  labels: { situasi: 'Lanjutkan polanya:', strike: false, quote: false }, vars: { '1350px': { '--sfs': '62px', '--ctxfs': '64px', '--illu': '150px', '--gap': '26px' }, '1920px': { '--sfs': '68px', '--ctxfs': '70px', '--illu': '200px', '--h1c': '88px' } },
  cover: { kicker: '🔷 Tes logika', title1: 'LANJUTKAN', title2: 'POLANYA!', emoji: '🧩',
    sub: 'Jawab dulu dalam hati,<br>lalu <b>geser</b> untuk cek 👉', warn: '⚠️ No. 6 paling bikin pusing!',
    chips: ['🔴 🔵 🔴', '2, 4, 8…', 'A, C, E…', '🧠 Logika'] },
  items: [
    { ctx: '2, 4, 8, 16, ?', em: '🔢', short: '2, 4, 8, 16 → 32',
      boxes: [{ cls: 'right', lab: '✅ Jawabannya', s: '32', m: 'polanya: setiap angka × 2' }], tip: 'Ajak anak mencari <b>apa yang berubah</b> dari satu angka ke angka berikutnya.' },
    { ctx: '🔴 🔵 🔵 🔴 🔵 🔵 🔴 ?', em: '🎨', short: '🔴🔵🔵 berulang → 🔵',
      boxes: [{ cls: 'right', lab: '✅ Jawabannya', s: '🔵', m: 'polanya: merah, biru, biru, lalu berulang' }], tip: 'Pola berulang adalah <b>dasar matematika</b> untuk anak usia dini.' },
    { ctx: '1, 4, 9, 16, ?', em: '🟦', short: '1, 4, 9, 16 → 25',
      boxes: [{ cls: 'right', lab: '✅ Jawabannya', s: '25', m: 'polanya: 1×1, 2×2, 3×3, 4×4, 5×5' }], tip: 'Gambar kotak 1×1, 2×2, 3×3: anak bisa <b>melihat</b> polanya.' },
    { ctx: 'A, C, E, G, ?', em: '🔤', short: 'A, C, E, G → I',
      boxes: [{ cls: 'right', lab: '✅ Jawabannya', s: 'I', m: 'polanya: lompat satu huruf' }], tip: 'Pola juga ada di <b>huruf</b>, bukan cuma angka.' },
    { ctx: '1, 1, 2, 3, 5, 8, ?', em: '🌻', short: '1, 1, 2, 3, 5, 8 → 13',
      boxes: [{ cls: 'right', lab: '✅ Jawabannya', s: '13', m: 'polanya: jumlahkan dua angka sebelumnya (5 + 8)' }], tip: 'Pola ini ada di alam, misalnya pada susunan <b>biji bunga matahari</b>.' },
    { ctx: '3, 6, 5, 10, 9, 18, ?', em: '🌀', short: '3, 6, 5, 10, 9, 18 → 17',
      boxes: [{ cls: 'right', lab: '✅ Jawabannya', s: '17', m: 'polanya: × 2, lalu − 1, bergantian' }], tip: 'Kalau buntu, coba lihat <b>dua langkah</b> sekaligus.' },
  ],
  closing: { title1: 'KAMU BENAR', title2: 'BERAPA?', emoji: '🏆', ask: 'Tulis skormu: <b>…/6</b> di komentar 👇',
    actions: ['🔖 Simpan', '📤 Tantang anakmu'], handle: 'Follow @ruanglatihancom 💙', chips: ['🧩 Pola', '🧠 Logika'] },
};
