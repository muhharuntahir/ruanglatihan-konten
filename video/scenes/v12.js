// generated: _common_tt.js + src/b12.js
const G=DATA.gaps;
const C=(t,txt,tag,fs=54)=>[t,`<div class="card" style="padding:${tag?40:26}px 30px 20px">${tag?`<div class="tag">${E(tag)}</div>`:''}<div class="q" style="font-size:${fs}px">${E(txt)}</div></div>`,'up'];
function tm(s,g,color){const w=add(s,`<div></div>`);timer(w,g.t,Math.round(g.sec),color);show(w,g.t-.3,g.t+g.sec+.4,'pop',{sound:false});}
function tmCorner(s,g,t1){const w=add(s,`<div style="position:absolute;right:30px;bottom:-40px"></div>`);const tr=timer(w,g.t,2,'var(--red)');tr.style.width=tr.style.height='200px';tr.querySelector('.n').style.fontSize='96px';show(w,g.t-.3,t1,'pop',{sound:false});}
const BIG=(e,fs=200)=>`<div class="big e" style="font-size:${fs}px">${e}</div>`;
const ANS=(s,t0,t1,emo,txt,at0,fs=110)=>{if(emo)show(add(s,BIG(emo,200)),at0-.2,t1,'zoom',{bob:10,sound:false});show(add(s,pillH('green',txt,fs)),at0,t1,'zoom',{sound:'correct',rot:-2});};
function endScene(t0,t1,emo,lines,pill,pillAt){const s=scene(t0,t1);show(add(s,BIG(emo,170)),t0,t1,'zoom',{bob:10});show(add(s,TT(lines)),t0+.3,t1,'pop');if(pill)show(add(s,pillH('yellow',pill,44)),pillAt,t1,'stamp',{rot:-2});}
function ctaStd(lines,startPhrase,commentPhrase,comment){cta(at(startPhrase),{lines,chips:['0/3','1/3','2/3','3/3'],comment,commentAt:at(commentPhrase),followAt:at('Follow Ruang Latihan')});}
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
