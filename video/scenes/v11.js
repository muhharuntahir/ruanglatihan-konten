// generated: _common_tt.js + src/b11.js
const G=DATA.gaps;
const C=(t,txt,tag,fs=54)=>[t,`<div class="card" style="padding:${tag?40:26}px 30px 20px">${tag?`<div class="tag">${E(tag)}</div>`:''}<div class="q" style="font-size:${fs}px">${E(txt)}</div></div>`,'up'];
function tm(s,g,color){const w=add(s,`<div></div>`);timer(w,g.t,Math.round(g.sec),color);show(w,g.t-.3,g.t+g.sec+.4,'pop',{sound:false});}
function tmCorner(s,g,t1){const w=add(s,`<div style="position:absolute;right:30px;bottom:-40px"></div>`);const tr=timer(w,g.t,2,'var(--red)');tr.style.width=tr.style.height='200px';tr.querySelector('.n').style.fontSize='96px';show(w,g.t-.3,t1,'pop',{sound:false});}
const BIG=(e,fs=200)=>`<div class="big e" style="font-size:${fs}px">${e}</div>`;
const ANS=(s,t0,t1,emo,txt,at0,fs=110)=>{if(emo)show(add(s,BIG(emo,200)),at0-.2,t1,'zoom',{bob:10,sound:false});show(add(s,pillH('green',txt,fs)),at0,t1,'zoom',{sound:'correct',rot:-2});};
function endScene(t0,t1,emo,lines,pill,pillAt){const s=scene(t0,t1);show(add(s,BIG(emo,170)),t0,t1,'zoom',{bob:10});show(add(s,TT(lines)),t0+.3,t1,'pop');if(pill)show(add(s,pillH('yellow',pill,44)),pillAt,t1,'stamp',{rot:-2});}
function ctaStd(lines,startPhrase,commentPhrase,comment){cta(at(startPhrase),{lines,chips:['0/3','1/3','2/3','3/3'],comment,commentAt:at(commentPhrase),followAt:at('Follow Ruang Latihan')});}
// Video 11 — Jawabannya di depan mata, part 2
decorate({ghosts:['?','!','??','Aa']});
window.KEYWORDS=['ahmad','domba','selamat','dimakamkan','kecuali'];
{ const t1=at('Teka-teki pertama');const s=hook(t1,{kick:'👀 PART 2',lines:[['JAWABANNYA','y',140],['DI DEPAN','b',130],['MATA…','b',140]],emoji:'👀'});
  show(add(s,pillH('red','Katanya terlalu gampang? 😏',48)),at('Kemarin banyak'),t1,'stamp',{rot:-2}); }
{ const t0=at('Teka-teki pertama'),t1=at('Sepuluh');const s=scene(t0,t1);
  header(s,1,'TEKA-TEKI 1',t0,t1);
  steps(s,[C(at('Pak Ahmad punya'),'👨 Pak Ahmad punya <i>5 anak perempuan</i>'),C(at('Setiap anak perempuan'),'Setiap anak perempuan punya <i>1 saudara laki-laki</i>',null,50),
    [at('Berapa jumlah anak'),pillH('yellow','Berapa jumlah anak Pak Ahmad?',50),'stamp',-2]],t1);
  tm(s,G[0]); }
{ const t0=at('Sepuluh'),t1=at('Teka-teki kedua');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','10? ❌',90),'stamp',-3],C(at('Saudara laki-lakinya'),'👦 Saudara laki-lakinya cuma <b>SATU</b>, untuk semuanya'),
    [at('Jadi jawabannya'),BIG('👧👧👧👧👧👦',110),'pop',0]],t1);
  ANS(s,t0,t1,null,'6 anak ✅',atAfter('enam',at('Jadi jawabannya'))); }
{ const t0=at('Teka-teki kedua'),t1=at('Delapan');const s=scene(t0,t1);
  header(s,2,'TEKA-TEKI 2',t0,t1);
  show(add(s,BIG('🐑',160)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Seorang peternak'),'Peternak punya <i>17 domba</i>'),C(at('Semua mati kecuali'),'Semua mati <b>kecuali 9</b>'),
    [at('Berapa domba'),pillH('yellow','Berapa domba yang tersisa?',52),'stamp',-2]],t1);
  tm(s,G[1],'var(--sky)'); }
{ const t0=at('Delapan'),t1=at('Teka-teki ketiga');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','8? ❌',90),'stamp',-3],C(at('Dengar lagi'),'👂 Semua mati, <b>kecuali 9</b>')],t1);
  ANS(s,t0,t1,'🐑','Sisa 9 domba ✅',at('Jadi yang tersisa')); }
{ const t0=at('Teka-teki ketiga'),t1=at('Di Indonesia');const s=scene(t0,t1);s.style.gap='26px';
  header(s,3,'PALING MENJEBAK',t0,t1);
  show(add(s,BIG('✈️',150)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Sebuah pesawat'),'Pesawat jatuh di perbatasan <i>Indonesia–Malaysia</i>',null,50),
    [at('Di mana korban'),pillH('yellow','Di mana korban SELAMAT dimakamkan?',46),'stamp',-2]],t1);
  tmCorner(s,G[2],t1); }
{ const t0=at('Di Indonesia'),t1=at('Otak kita suka');const s=scene(t0,t1);
  const r=add(s,`<div class="row"></div>`);
  steps(r,[[t0,pillH('red','Indonesia? ❌',64),'stamp',-3],[at('Di Malaysia'),pillH('red','Malaysia? ❌',64),'stamp',3]],t1);
  steps(s,[C(at('Tunggu dulu'),'Korban yang <b>SELAMAT</b>…')],t1);
  ANS(s,t0,t1,null,'Tidak dimakamkan! ✅',at('ya tidak dimakamkan'),84); }
endScene(at('Otak kita suka'),at('Berapa yang kamu tebak'),'🧠',[['JAWABANNYA','y',120],['ADA DI SOALNYA','b',100]],'📖 Baca dulu, baru hitung',at('padahal jawabannya'));
ctaStd([['KAMU BENAR','y',130],['BERAPA DARI 3?','b',116]],'Berapa yang kamu tebak','Tulis skormu','Tulis skormu & bagikan ke temanmu 👇');
