// Video 16 — Jadi detektif 3 detik
decorate({ghosts:['?','!','??','🔍']});
window.KEYWORDS=['berantakan','kering','februari','petunjuk'];
{ const t1=at('Kasus pertama');const s=hook(t1,{kick:'🕵️ 3 kasus',lines:[['KAMU','y',150],['DETEKTIF?','b',140]],emoji:'🕵️'});
  show(add(s,pillH('red','Perhatikan petunjuknya! 🔍',48)),at('Tiga kasus ini'),t1,'stamp',{rot:-2}); }
{ const t0=at('Kasus pertama'),t1=at('Yang rapi');const s=scene(t0,t1);s.style.gap='24px';
  header(s,1,'KASUS 1',t0,t1);
  steps(s,[[at('Di sebuah kota kecil'),pillH('white','💈 Cuma ada 2 tukang cukur',52),'pop',-2],C(at('Yang satu rambutnya'),'✂️ A: rambutnya <i>rapi sekali</i>',null,52),
    C(at('yang satu lagi'),'✂️ B: rambutnya <b>berantakan</b>',null,52),[at('Kamu mau potong'),pillH('yellow','Kamu pilih yang mana?',54),'stamp',-2]],t1);
  tmCorner(s,G[0],t1); }
{ const t0=at('Yang rapi'),t1=at('Kasus kedua');const s=scene(t0,t1);s.style.gap='24px';
  steps(s,[[t0,pillH('red','Yang rapi? ❌',80),'stamp',-3],C(at('Pikir lagi'),'Tukang cukur <b>tidak bisa</b> mencukur rambutnya sendiri',null,48),
    C(at('Yang rapi dicukur'),'Yang rapi dicukur oleh <i>yang berantakan</i>',null,48),[at('Jadi pilih'),pillH('green','Pilih yang berantakan! ✅',70),'zoom',-2]],t1); }
{ const t0=at('Kasus kedua'),t1=at('Anjingnya melompat');const s=scene(t0,t1);s.style.gap='26px';
  header(s,2,'KASUS 2',t0,t1);
  steps(s,[C(at('Seorang anak berdiri'),'🧒 Anak di tepi sungai · 🐕 anjing di seberang',null,46)],t1);
  const r=add(s,`<div class="row" style="gap:14px"></div>`);
  steps(r,[[at('tanpa basah'),pillH('white','❌ Basah',44),'pop',-3],[at('tanpa jembatan'),pillH('white','❌ Jembatan',44),'pop',2],[at('tanpa perahu'),pillH('white','❌ Perahu',44),'pop',-2]],t1);
  steps(s,[[at('Bagaimana caranya'),pillH('yellow','Bagaimana caranya? 🤔',56),'stamp',-2]],t1);
  tmCorner(s,G[1],t1); }
{ const t0=at('Anjingnya melompat'),t1=at('Kasus ketiga');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','Melompat? ❌',80),'stamp',-3]],t1);
  ANS(s,t0,t1,'🏜️','Sungainya KERING! ✅',at('Sungainya sedang kering'),84); }
{ const t0=at('Kasus ketiga'),t1=at('Jawabannya');const s=scene(t0,t1);
  header(s,3,'KASUS 3',t0,t1);
  show(add(s,BIG('👴',140)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Kakek Hasan berumur'),'Kakek Hasan berumur <i>80 tahun</i>'),C(at('tapi baru merayakan'),'🎂 Baru ulang tahun <b>20 kali</b>'),
    [at('Kok bisa'),pillH('yellow','Kok bisa? 🤔',64),'stamp',-2]],t1);
  tmCorner(s,G[2],t1); }
{ const t0=at('Jawabannya'),t1=at('Detektif yang hebat');const s=scene(t0,t1);
  show(add(s,BIG('🎂',180)),t0,t1,'zoom',{bob:10});
  steps(s,[[at('lahir tanggal'),pillH('green','Lahir 29 Februari ✅',90),'zoom',-2],C(at('yang datang empat'),'Tanggal 29 Februari cuma ada <b>4 tahun sekali</b>',null,50)],t1); }
endScene(at('Detektif yang hebat'),at('Berapa kasus'),'🔍',[['CARI PETUNJUK','y',116],['DULU, BARU JAWAB','b',96]],'🎲 Latih lewat permainan sederhana',at('Kebiasaan ini'));
cta(at('Berapa kasus'),{lines:[['BERAPA KASUS','y',120],['TERPECAHKAN?','b',116]],chips:['0/3','1/3','2/3','3/3'],
  comment:'Tulis di komentar & bagikan ke temanmu 👇',commentAt:at('Tulis di komentar'),followAt:at('Follow Ruang Latihan')});
