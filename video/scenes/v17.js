// generated: _common_tt.js + src/b17.js
const G=DATA.gaps;
const C=(t,txt,tag,fs=54)=>[t,`<div class="card" style="padding:${tag?40:26}px 30px 20px">${tag?`<div class="tag">${E(tag)}</div>`:''}<div class="q" style="font-size:${fs}px">${E(txt)}</div></div>`,'up'];
function tm(s,g,color){const w=add(s,`<div></div>`);timer(w,g.t,Math.round(g.sec),color);show(w,g.t-.3,g.t+g.sec+.4,'pop',{sound:false});}
function tmCorner(s,g,t1){const w=add(s,`<div style="position:absolute;right:30px;bottom:-40px"></div>`);const tr=timer(w,g.t,2,'var(--red)');tr.style.width=tr.style.height='200px';tr.querySelector('.n').style.fontSize='96px';show(w,g.t-.3,t1,'pop',{sound:false});}
const BIG=(e,fs=200)=>`<div class="big e" style="font-size:${fs}px">${e}</div>`;
const ANS=(s,t0,t1,emo,txt,at0,fs=110)=>{if(emo)show(add(s,BIG(emo,200)),at0-.2,t1,'zoom',{bob:10,sound:false});show(add(s,pillH('green',txt,fs)),at0,t1,'zoom',{sound:'correct',rot:-2});};
function endScene(t0,t1,emo,lines,pill,pillAt){const s=scene(t0,t1);show(add(s,BIG(emo,170)),t0,t1,'zoom',{bob:10});show(add(s,TT(lines)),t0+.3,t1,'pop');if(pill)show(add(s,pillH('yellow',pill,44)),pillAt,t1,'stamp',{rot:-2});}
function ctaStd(lines,startPhrase,commentPhrase,comment){cta(at(startPhrase),{lines,chips:['0/3','1/3','2/3','3/3'],comment,commentAt:at(commentPhrase),followAt:at('Follow Ruang Latihan')});}
// Video 17 — Pakai otak, bukan otot
decorate({ghosts:['?','!','??','Aa']});
window.KEYWORDS=['otak','ban','lubang','kilogram','kilo'];
{ const t1=at('Masalah pertama');const s=hook(t1,{kick:'🧠 3 masalah',lines:[['PAKAI OTAK,','y',140],['BUKAN OTOT!','b',140]],emoji:'💪'});
  show(add(s,pillH('red','Tenaga tidak membantu 😅',48)),at('Cuma bisa dengan otak'),t1,'stamp',{rot:-2}); }
{ const t0=at('Masalah pertama'),t1=at('Dipukul');const s=scene(t0,t1);
  header(s,1,'MASALAH 1',t0,t1);
  show(add(s,BIG('🚚',140)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Sebuah truk'),'Truk kelebihan tinggi <b>2 cm</b>',null,56),C(at('Truknya tersangkut'),'Tersangkut di terowongan! 😱',null,52),
    [at('Bagaimana cara'),pillH('yellow','Bagaimana cara mengeluarkannya?',48),'stamp',-2]],t1);
  tmCorner(s,G[0],t1); }
{ const t0=at('Dipukul'),t1=at('Masalah kedua');const s=scene(t0,t1);
  const r=add(s,`<div class="row"></div>`);
  steps(r,[[t0,pillH('red','Dipukul? ❌',64),'stamp',-3],[at('Didorong'),pillH('red','Didorong? ❌',64),'stamp',3]],t1);
  steps(s,[[at('kempiskan sedikit'),pillH('green','Kempiskan bannya! ✅',84),'zoom',-2],C(at('truknya jadi lebih'),'🛞 Truknya jadi <i>lebih pendek</i>')],t1); }
{ const t0=at('Masalah kedua'),t1=at('Satu meter kubik');const s=scene(t0,t1);
  header(s,2,'MASALAH 2',t0,t1);
  show(add(s,BIG('🕳️',150)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Ada lubang'),'Lubang <i>1 m × 1 m × 1 m</i>',null,60),[at('Berapa banyak tanah'),pillH('yellow','Berapa banyak tanah di dalamnya?',48),'stamp',-2]],t1);
  tm(s,G[1],'var(--sky)'); }
{ const t0=at('Satu meter kubik'),t1=at('Masalah ketiga');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','1 meter kubik? ❌',72),'stamp',-3],C(at('Namanya juga lubang'),'Namanya juga <b>lubang</b> 😄')],t1);
  ANS(s,t0,t1,null,'Tidak ada tanahnya! ✅',at('di dalamnya tidak'),80); }
{ const t0=at('Masalah ketiga'),t1=at('Satu setengah kilo');const s=scene(t0,t1);
  header(s,3,'MASALAH 3',t0,t1);
  show(add(s,BIG('🧱',150)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Satu batu bata'),'1 bata = <i>1 kg</i> + <i>½ bata</i>',null,64),[at('Berapa berat'),pillH('yellow','Berapa berat 1 batu bata?',54),'stamp',-2]],t1);
  tm(s,G[2],'var(--green)'); }
{ const t0=at('Satu setengah kilo'),t1=at('Orang yang cerdas');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','1,5 kg? ❌',84),'stamp',-3],C(at('Kalau setengah batu bata'),'½ bata = <b>1 kg</b>',null,64)],t1);
  ANS(s,t0,t1,'🧱','1 bata = 2 kg ✅',at('satu batu bata utuh'),100); }
endScene(at('Orang yang cerdas'),at('Berapa yang kamu jawab'),'🧠',[['TENANG DULU,','y',120],['BARU BERPIKIR','b',110]],'📈 Dilatih sedikit demi sedikit',at('Kemampuan ini'));
ctaStd([['KAMU BENAR','y',130],['BERAPA DARI 3?','b',116]],'Berapa yang kamu jawab','Tulis skormu','Tulis skormu & tantang temanmu 👇');
