// Video 15 — Tebak aku siapa?
decorate({ghosts:['?','!','??','Aa']});
window.KEYWORDS=['peta','sunyi','salah'];
{ const t1=at('Teka-teki pertama');const s=hook(t1,{kick:'🤔 3 teka-teki',lines:[['TEBAK','y',150],['AKU SIAPA?','b',140]],emoji:'🤔'});
  show(add(s,pillH('red','Jawabannya ada di sekitar kita 👀',46)),at('Tapi jawabannya'),t1,'stamp',{rot:-2}); }
{ const t0=at('Teka-teki pertama'),t1=at('Mimpi');const s=scene(t0,t1);s.style.gap='22px';
  header(s,1,'TEKA-TEKI 1',t0,t1);
  steps(s,[[at('Aku punya kota'),pillH('white','🏙️ Punya kota, tanpa rumah',52),'slideR',-2],[at('Aku punya gunung'),pillH('white','⛰️ Punya gunung, tanpa pohon',52),'slideL',2],
    [at('Aku punya sungai'),pillH('white','🌊 Punya sungai, tanpa air',52),'slideR',-2],[at('Aku siapa'),pillH('yellow','Aku siapa?',64),'stamp',2]],t1);
  tmCorner(s,G[0],t1); }
{ const t0=at('Mimpi'),t1=at('Teka-teki kedua');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','Mimpi? ❌',84),'stamp',-3],C(at('Coba bayangkan'),'🤔 Benda yang bisa <i>dilipat</i>…')],t1);
  ANS(s,t0,t1,'🗺️','PETA ✅',at('aku adalah peta'),130); }
{ const t0=at('Teka-teki kedua'),t1=at('Kaca');const s=scene(t0,t1);
  header(s,2,'TEKA-TEKI 2',t0,t1);
  show(add(s,BIG('💥',150)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Aku langsung pecah'),'Aku langsung <b>pecah</b> begitu namaku <i>disebut</i>',null,56),[at('Aku siapa',2),pillH('yellow','Aku siapa?',64),'stamp',-2]],t1);
  tm(s,G[1],'var(--sky)'); }
{ const t0=at('Kaca'),t1=at('Teka-teki ketiga');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','Kaca? ❌',84),'stamp',-3],C(at('Begitu kamu bersuara'),'🗣️ Begitu kamu bersuara, aku <b>hilang</b>')],t1);
  ANS(s,t0,t1,'🤫','SUNYI ✅',at('aku adalah sunyi'),130); }
{ const t0=at('Teka-teki ketiga'),t1=at('Kata yang susah');const s=scene(t0,t1);s.style.gap='26px';
  header(s,3,'TEKA-TEKI 3',t0,t1);
  show(add(s,BIG('📖',140)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Ada satu kata'),'Ada 1 kata yang <b>selalu dibaca salah</b>',null,54),C(at('bahkan oleh guru'),'…bahkan oleh <i>guru bahasa</i>! 👩‍🏫',null,50),
    [at('Kata apa itu'),pillH('yellow','Kata apa itu?',60),'stamp',-2]],t1);
  tmCorner(s,G[2],t1); }
{ const t0=at('Kata yang susah'),t1=at('Teka-teki seperti ini');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','Kata yang susah diucapkan? ❌',52),'stamp',-3],C(at('Dengar lagi'),'👂 Kata itu adalah kata…'),
    [at('kata salah'),TT([['"SALAH"','y',170]]),'zoom',-2],[at('Setiap orang pasti'),pillH('green','Semua orang membacanya "salah" ✅',50),'stamp',2]],t1); }
endScene(at('Teka-teki seperti ini'),at('Berapa yang kamu tebak'),'💡',[['BERPIKIR DI LUAR','y',104],['KEBIASAAN','b',120]],'☀️ 1 teka-teki setiap hari',at('Coba tanyakan'));
ctaStd([['KAMU BENAR','y',130],['BERAPA DARI 3?','b',116]],'Berapa yang kamu tebak','Tulis skormu','Tulis skormu & bagikan ke temanmu 👇');
