# Ruang Latihan – Konten

Aset konten harian untuk Instagram, TikTok, Facebook, dan YouTube @ruanglatihancom.

- `template/` – template gambar (HTML) dan skrip render (Playwright). Logo Ruang Latihan (`template/assets/logo.png`) wajib tampil di kiri atas, di samping tulisan "Ruang Latihan".
- `content/` – isi tiap carousel/gambar (satu file per topik).
- `posts/<tanggal>-<topik>/` – gambar final (JPEG) dan caption yang diposting.
- `TOPIK.md` – daftar topik yang sudah dipakai, supaya tidak terulang.
- `MUSIK.md` / `musik.json` – daftar musik latar (file audionya di artifact private, bukan di repo).

Render carousel:

```bash
node template/render-carousel.js template/carousel.html content/<topik>.js out <topik>
```
