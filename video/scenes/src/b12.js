// Video 12 — Jawabannya bikin tepuk jidat
decorate({ghosts:['?','!','??','Aa']});
window.KEYWORDS=['sopir','jalan','botak','kembar','berjalan'];
{ const t1=at('Teka-teki pertama');const s=hook(t1,{kick:'🤦 3 teka-teki',lines:[['JAWABANNYA','y',140],['BIKIN TEPUK','b',120],['JIDAT!','b',150]],emoji:'🤦'});
  show(add(s,pillH('red','Kedengarannya mustahil… 😵',48)),at('Tapi begitu tahu'),t1,'stamp',{rot:-2}); }
{ const t0=at('Teka-teki pertama'),t1=at('Polisinya temannya');const s=scene(t0,t1);
  header(s,1,'TEKA-TEKI 1',t0,t1);
  show(add(s,BIG('🚚',140)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Seorang sopir truk'),'Sopir truk <b>melawan arah</b> di jalan satu arah',null,50),C(at('Ada polisi'),'👮 Polisi melihat, tapi <i>tidak menilang</i>',null,50),
    [at('Kenapa'),pillH('yellow','Kenapa? 🤔',64),'stamp',-2]],t1);
  tmCorner(s,G[0],t1); }
{ const t0=at('Polisinya temannya'),t1=at('Teka-teki kedua');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','Polisinya temannya? ❌',66),'stamp',-3],C(at('Dengar lagi'),'👂 Sopir itu sedang <b>BERJALAN</b>')],t1);
  ANS(s,t0,t1,'🚶','Jalan kaki! ✅',at('Dia jalan kaki')); }
{ const t0=at('Teka-teki kedua'),t1=at('Rambutnya pakai minyak');const s=scene(t0,t1);s.style.gap='26px';
  header(s,2,'TEKA-TEKI 2',t0,t1);
  show(add(s,BIG('🌧️',140)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Seorang bapak'),'Hujan deras, <b>tanpa</b> payung, topi, jas hujan',null,48),C(at('Bajunya basah kuyup'),'Baju basah kuyup, tapi <i>rambutnya tidak basah</i>',null,48),
    [at('Bagaimana bisa'),pillH('yellow','Bagaimana bisa? 🤔',60),'stamp',-2]],t1);
  tmCorner(s,G[1],t1); }
{ const t0=at('Rambutnya pakai minyak'),t1=at('Teka-teki ketiga');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','Pakai minyak rambut? ❌',62),'stamp',-3]],t1);
  ANS(s,t0,t1,'👨‍🦲','BOTAK! ✅',at('Bapak itu'),130); }
{ const t0=at('Teka-teki ketiga'),t1=at('Lahirnya beda jam');const s=scene(t0,t1);
  header(s,3,'TEKA-TEKI 3',t0,t1);
  show(add(s,BIG('👶👶',140)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Dua anak lahir'),'Ibu sama · hari, bulan, tahun <i>sama</i>',null,50),C(at('Tapi mereka bukan'),'Tapi <b>BUKAN anak kembar</b>'),
    [at('Kok bisa'),pillH('yellow','Kok bisa? 🤔',64),'stamp',-2]],t1);
  tmCorner(s,G[2],t1); }
{ const t0=at('Lahirnya beda jam'),t1=at('Otak kita langsung');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','Beda jam? ❌',80),'stamp',-3]],t1);
  ANS(s,t0,t1,'👶👶👶','Kembar TIGA! ✅',at('Mereka adalah'),110); }
endScene(at('Otak kita langsung'),at('Berapa yang kamu tebak'),'🧠',[['BACA SOALNYA','y',120],['DENGAN TELITI','b',110]],'📖 Bisa dilatih sejak kecil',at('Membaca dengan teliti'));
ctaStd([['KAMU BENAR','y',130],['BERAPA DARI 3?','b',116]],'Berapa yang kamu tebak','Tulis skormu','Tulis skormu & bagikan ke temanmu 👇');
