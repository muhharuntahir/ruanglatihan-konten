// Video 8 — 3 teka-teki yang jawabannya di depan mata
decorate({ghosts:['?','!','??','Aa']});
window.KEYWORDS=['budi','ibunya'];
const G=DATA.gaps;
{ const t1=at('Teka-teki pertama');const s=hook(t1,{kick:'👀 3 teka-teki',lines:[['JAWABANNYA','y',140],['DI DEPAN','b',130],['MATA…','b',140]],emoji:'👀'});
  show(add(s,pillH('red','Tapi kita sering mikir kejauhan 😅',48)),at('tapi kebanyakan orang'),t1,'stamp',{rot:-2}); }
const C=(t,txt,tag,fs=54)=>[t,`<div class="card" style="padding:${tag?40:26}px 30px 20px">${tag?`<div class="tag">${E(tag)}</div>`:''}<div class="q" style="font-size:${fs}px">${E(txt)}</div></div>`,'up'];
function tm(s,g,color){const w=add(s,`<div></div>`);timer(w,g.t,Math.round(g.sec),color);show(w,g.t-.3,g.t+g.sec+.4,'pop',{sound:false});}
{
  const t0=at('Teka-teki pertama'),t1=at('April');const s=scene(t0,t1);
  header(s,1,'TEKA-TEKI 1',t0,t1);
  steps(s,[C(at('Ibunya Budi punya'),'👩 <i>Ibunya Budi</i> punya 4 anak')],t1);
  const r=add(s,`<div class="row" style="gap:16px"></div>`);
  steps(r,[[at('Anak pertama'),pillH('white','1. Januari',46),'pop',-3],[at('anak kedua'),pillH('white','2. Februari',46),'pop',2],[at('anak ketiga'),pillH('white','3. Maret',46),'pop',-2],[at('Siapa nama anak'),pillH('yellow','4. ???',46),'stamp',3]],t1);
  tm(s,G[0]);
}
{
  const t0=at('April'),t1=at('Teka-teki kedua');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','April? ❌',80),'stamp',-3],C(at('Dengar lagi'),'👂 Dengar lagi… <b>ibunya BUDI</b>'),[atAfter('Budi',at('Jadi anak keempatnya')),pillH('green','BUDI ✅',120),'zoom',2]],t1);
}
{
  const t0=at('Teka-teki kedua'),t1=at('Satu Februari');const s=scene(t0,t1);
  header(s,2,'TEKA-TEKI 2',t0,t1);
  show(add(s,`<div class="big e" style="font-size:160px">📅</div>`),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(at('Ada bulan'),'Ada bulan <i>31 hari</i>, ada yang <i>30 hari</i>'),[at('Berapa bulan yang'),pillH('yellow','Berapa bulan yang punya 28 hari?',50),'stamp',-2]],t1);
  tm(s,G[1],'var(--sky)');
}
{
  const t0=at('Satu Februari'),t1=at('Teka-teki ketiga');const s=scene(t0,t1);
  steps(s,[[t0,pillH('red','Cuma Februari? ❌',72),'stamp',-3],[at('Jawabannya dua belas'),pillH('green','12 bulan ✅',120),'zoom',2],C(at('Semua bulan punya'),'🗓️ Semua bulan punya <i>tanggal 28</i>')],t1);
}
{
  const t0=at('Teka-teki ketiga'),t1=at('Jawabannya sederhana');const s=scene(t0,t1);s.style.gap='24px';
  header(s,3,'PALING TERKENAL',t0,t1);
  steps(s,[C(at('Seorang ayah'),'🚗 Ayah & anak kecelakaan',null,48),C(at('Ayahnya dirawat'),'🏥 Ayah di RS A · anak di RS B',null,48),
    C(at('Dokter bedah'),'"Saya tidak bisa mengoperasinya. <b>Dia anak saya.</b>"','Dokter bedah:',48)],t1);
  const w=add(s,`<div style="position:absolute;right:30px;bottom:-40px"></div>`);const tr=timer(w,G[2].t,2,'var(--red)');tr.style.width=tr.style.height='200px';tr.querySelector('.n').style.fontSize='96px';show(w,G[2].t-.3,t1,'pop',{sound:false});
}
{
  const t0=at('Jawabannya sederhana'),t1=at('Kalau kamu sempat');const s=scene(t0,t1);
  show(add(s,`<div class="big e" style="font-size:220px">👩‍⚕️</div>`),t0,t1,'zoom',{bob:10});
  show(add(s,pillH('green','Dokternya = IBUNYA ✅',90)),at('dokternya adalah'),t1,'zoom',{sound:'correct',rot:-2});
}
{
  const t0=at('Kalau kamu sempat'),t1=at('Berapa yang kamu tebak');const s=scene(t0,t1);
  show(add(s,`<div class="big e" style="font-size:170px">🧠</div>`),t0,t1,'zoom',{bob:10});
  show(add(s,TT([['OTAK SERING','b',110],['TERJEBAK ASUMSI','y',110]])),at('Otak kita sering'),t1,'pop');
  show(add(s,pillH('yellow','📖 Ajarkan anak membaca soal pelan-pelan',42)),at('Ajarkan anak'),t1,'stamp',{rot:-2});
}
cta(at('Berapa yang kamu tebak'),{lines:[['KAMU BENAR','y',130],['BERAPA DARI 3?','b',116]],chips:['0/3','1/3','2/3','3/3'],
  comment:'Tulis skormu & bagikan ke temanmu 👇',commentAt:at('Tulis skormu'),followAt:at('Follow Ruang Latihan')});
