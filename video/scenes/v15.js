// generated: _common_tt.js + src/b15.js
const G=DATA.gaps;
const C=(t,txt,tag,fs=54)=>[t,`<div class="card" style="padding:${tag?40:26}px 30px 20px">${tag?`<div class="tag">${E(tag)}</div>`:''}<div class="q" style="font-size:${fs}px">${E(txt)}</div></div>`,'up'];
function tm(s,g,color){const w=add(s,`<div></div>`);timer(w,g.t,Math.round(g.sec),color);show(w,g.t-.3,g.t+g.sec+.4,'pop',{sound:false});}
function tmCorner(s,g,t1){const w=add(s,`<div style="position:absolute;right:30px;bottom:-40px"></div>`);const tr=timer(w,g.t,2,'var(--red)');tr.style.width=tr.style.height='200px';tr.querySelector('.n').style.fontSize='96px';show(w,g.t-.3,t1,'pop',{sound:false});}
const BIG=(e,fs=200)=>`<div class="big e" style="font-size:${fs}px">${e}</div>`;
const ANS=(s,t0,t1,emo,txt,at0,fs=110)=>{if(emo)show(add(s,BIG(emo,200)),at0-.2,t1,'zoom',{bob:10,sound:false});show(add(s,pillH('green',txt,fs)),at0,t1,'zoom',{sound:'correct',rot:-2});};
function endScene(t0,t1,emo,lines,pill,pillAt){const s=scene(t0,t1);show(add(s,BIG(emo,170)),t0,t1,'zoom',{bob:10});show(add(s,TT(lines)),t0+.3,t1,'pop');if(pill)show(add(s,pillH('yellow',pill,44)),pillAt,t1,'stamp',{rot:-2});}
function ctaStd(lines,startPhrase,commentPhrase,comment){cta(at(startPhrase),{lines,chips:['0/3','1/3','2/3','3/3'],comment,commentAt:at(commentPhrase),followAt:at('Follow Ruang Latihan')});}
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
