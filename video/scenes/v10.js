// Video 10 — Tes ingatan: 10 benda dalam 10 detik
decorate({ghosts:['10','?','!','Aa']});
window.KEYWORDS=['cerita','ingat'];
const G=DATA.gaps;
const ITEMS=[['👟','sepatu'],['🍌','pisang'],['🐘','gajah'],['☂️','payung'],['📖','buku'],['🚀','roket'],['🍎','apel'],['🐱','kucing'],['🎸','gitar'],['🌙','bulan']];
hook(at('Mulai'),{kick:'🧠 Tes ingatan',lines:[['HAFALKAN','y',140],['10 BENDA','b',150],['DALAM 10 DETIK!','y',104]],emoji:'⏱️'});
{
  const t0=at('Mulai'),t1=at('Waktu habis');const s=scene(t0,t1);s.style.gap='22px';
  const g=add(s,`<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px 22px;width:100%"></div>`);
  ITEMS.forEach(([e,n],i)=>show(add(g,`<div class="card" style="padding:12px 20px 8px;display:flex;align-items:center;gap:20px;text-align:left"><span class="e" style="font-size:90px">${e}</span><span style="font-family:'Lilita One';font-size:62px">${n.toUpperCase()}</span></div>`),t0+i*.08,t1,'pop',{sound:i?false:undefined}));
  const w=add(s,`<div></div>`);const tr=timer(w,G[0].t,10);tr.style.width=tr.style.height='190px';tr.querySelector('.n').style.fontSize='90px';show(w,t0,t1,'pop',{sound:false});
}
{
  const t0=at('Waktu habis'),t1=at('Sekarang saya ajarkan');const s=scene(t0,t1);
  show(add(s,`<div class="big e" style="font-size:190px">⏰</div>`),t0,t1,'zoom',{bob:10});
  show(add(s,TT([['WAKTU HABIS!','r',140]])),t0,t1,'stamp');
  steps(s,[[at('Coba sebutkan'),pillH('white','🤫 Sebutkan dalam hati',56),'up'],[at('Kebanyakan orang'),pillH('yellow','Kebanyakan orang ingat 5–7 benda',50),'stamp',-2]],t1);
}
{
  const t0=at('Sekarang saya ajarkan'),t1=at('Bayangkan');const s=scene(t0,t1);
  show(add(s,`<div class="kick">🏆 Trik juara lomba mengingat</div>`),t0,t1,'drop',{rot:-3});
  show(add(s,TT([['UBAH JADI','b',130],['CERITA LUCU!','y',140]])),at('ubah daftar'),t1,'pop');
  show(add(s,`<div class="big e" style="font-size:170px">🤪</div>`),at('ubah daftar')+.2,t1,'zoom',{bob:10});
}
{
  const t0=at('Bayangkan'),t1=at('Sekarang tutup mata');const s=scene(t0,t1);
  const P=['sepatu raksasa','menginjak pisang','seekor gajah','membuka payung','atas buku','jadi roket','membawa apel','ditangkap kucing','bermain gitar','di bulan'].map(p=>at(p));
  const stageBig=add(s,`<div style="position:relative;width:100%;height:330px"></div>`);
  ITEMS.forEach(([e],i)=>{const el=abs(stageBig,`<div class="e" style="font-size:260px;width:100%;text-align:center">${e}</div>`,0,20);el.style.width='100%';show(el,P[i],P[i+1]??t1,'zoom',{bob:8,sound:'pop'})});
  const ch=add(s,`<div class="card" style="padding:24px 16px;display:flex;flex-wrap:wrap;justify-content:center;gap:10px 8px"><div class="tag">Ceritanya</div></div>`);
  show(ch,P[0],t1,'up',{sound:false});
  ITEMS.forEach(([e],i)=>show(add(ch,`<span style="display:inline-flex;align-items:center;gap:8px"><span class="e" style="font-size:82px">${e}</span>${i<9?'<span style="font-family:Lilita One;font-size:44px;color:var(--muted)">→</span>':''}</span>`),P[i]+.2,t1,'pop',{sound:false}));
}
{
  const t0=at('Sekarang tutup mata'),t1=at('Otak kita jauh');const s=scene(t0,t1);s.style.gap='22px';
  show(add(s,`<div class="kick">😌 Tutup mata, putar ulang ceritanya</div>`),t0,t1,'drop',{rot:-3});
  const g=add(s,`<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:14px;width:100%"></div>`);
  let tm=at('sebutkan bendanya');
  ITEMS.forEach(([e,n])=>{const t=atAfter(n,tm);tm=t+.05;show(add(g,`<div class="card" style="padding:14px 4px 8px;border-radius:26px"><span class="e" style="font-size:84px">${e}</span><div style="font-weight:800;font-size:30px">✅ ${n}</div></div>`),t,t1,'pop')});
  show(add(s,pillH('green','10 / 10 🎉',110)),atAfter('sepuluh',tm),t1,'zoom',{sound:'sparkle',rot:-2});
}
{
  const t0=at('Otak kita jauh'),t1=at('Tadi kamu ingat');const s=scene(t0,t1);
  show(add(s,TT([['OTAK SUKA','b',120],['GAMBAR & CERITA','y',110]])),t0,t1,'pop');
  listCard(s,[{t:at('menghafal kosakata'),emoji:'📚',text:'Menghafal kosakata'},{t:at('urutan peristiwa'),emoji:'🗓️',text:'Urutan peristiwa'},{t:at('daftar belanja'),emoji:'🛒',text:'Daftar belanja'}],t1,{tag:'Bisa dipakai anak untuk',fs:54});
}
cta(at('Tadi kamu ingat'),{lines:[['SEBELUM → SESUDAH','y',100],['JADI BERAPA?','b',130]],emoji:'🧠',
  comment:'Tulis "sebelum" & "sesudah" di komentar 👇',commentAt:at('Tulis sebelum'),followAt:at('Follow Ruang Latihan')});
