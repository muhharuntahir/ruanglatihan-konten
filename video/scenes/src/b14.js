// Video 14 — Jebakan logika sehari-hari
decorate({ghosts:['?','!','??','Aa']});
window.KEYWORDS=['tangga','lilin','sekali','lantai'];
{ const t1=at('Teka-teki pertama');const s=hook(t1,{kick:'🛑 3 jebakan logika',lines:[['JANGAN','y',140],['BURU-BURU','b',130],['JAWAB!','b',150]],emoji:'🛑'});
  show(add(s,pillH('red','Sepele… tapi banyak yang salah 😅',46)),at('Tapi justru karena'),t1,'stamp',{rot:-2}); }
{ const t0=at('Teka-teki pertama'),t1=at('merah muda dengar');const s=scene(t0,t1);s.style.gap='26px';
  header(s,1,'TEKA-TEKI 1',t0,t1);
  steps(s,[C(at('Ada rumah satu lantai'),'🏠 Rumah <i>1 lantai</i> serba <b>merah muda</b>',null,52)],t1);
  const r=add(s,`<div class="row" style="gap:16px"></div>`);
  steps(r,[[at('Dindingnya'),pillH('white','🧱 Dinding',44),'pop',-3],[at('lantainya'),pillH('white','🟫 Lantai',44),'pop',2],[at('pintunya'),pillH('white','🚪 Pintu',44),'pop',-2]],t1);
  steps(s,[[at('Tangganya warna'),pillH('yellow','Tangganya warna apa?',54),'stamp',-2]],t1);
  tmCorner(s,G[0],t1); }
{ const t0=at('merah muda dengar'),t1=at('Teka-teki kedua');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','Merah muda? ❌',76),'stamp',-3],C(at('Dengar lagi'),'👂 Rumahnya <b>1 lantai</b>')],t1);
  ANS(s,t0,t1,null,'Tidak ada tangga! ✅',at('Jadi tidak ada'),90); }
{ const t0=at('Teka-teki kedua'),t1=at('Tujuh');const s=scene(t0,t1);
  header(s,2,'TEKA-TEKI 2',t0,t1);
  show(add(s,BIG('🕯️',150)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Di atas meja'),'<i>10 lilin</i> menyala'),C(at('Angin bertiup'),'💨 Angin memadamkan <b>3 lilin</b>'),
    [at('Berapa lilin'),pillH('yellow','Berapa lilin yang tersisa?',52),'stamp',-2]],t1);
  tm(s,G[1],'var(--sky)'); }
{ const t0=at('Tujuh'),t1=at('Teka-teki ketiga');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','7? ❌',90),'stamp',-3],C(at('Lilin yang terus'),'🔥 Yang terus menyala akan <b>habis terbakar</b>',null,50)],t1);
  ANS(s,t0,t1,null,'Sisa 3 lilin ✅',at('Yang tersisa hanya')); }
{ const t0=at('Teka-teki ketiga'),t1=at('Lima kali');const s=scene(t0,t1);
  header(s,3,'TEKA-TEKI 3',t0,t1);
  show(add(s,BIG('➖',150)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Berapa kali kamu bisa'),'Berapa kali bisa mengurangi <i>5</i> dari <i>25</i>?',null,60)],t1);
  tm(s,G[2],'var(--green)'); }
{ const t0=at('Lima kali'),t1=at('Membaca soal');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','5 kali? ❌',84),'stamp',-3],C(at('Setelah dikurangi'),'Setelah dikurangi, angkanya jadi <b>20</b>, bukan 25',null,50)],t1);
  ANS(s,t0,t1,null,'Cuma SEKALI ✅',at('Cuma sekali'),100); }
endScene(at('Membaca soal'),at('Berapa yang kamu tebak'),'📖',[['BACA SOAL','y',130],['DENGAN TELITI','b',110]],'✨ Bisa dilatih sejak kecil',at('kemampuan yang bisa'));
ctaStd([['KAMU BENAR','y',130],['BERAPA DARI 3?','b',116]],'Berapa yang kamu tebak','Tulis skormu','Tulis skormu & bagikan ke temanmu 👇');
