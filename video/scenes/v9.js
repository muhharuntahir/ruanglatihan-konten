// Video 9 — Password anak "123456"
decorate({ghosts:['***','#','?','@']});
window.KEYWORDS=['password','aman'];
{ const t1=at('Anak sekarang punya');const s=hook(t1,{kick:'🔓 Password anakmu?',lines:[['"123456"','y',170],['BISA DITEBAK','b',116],['< 1 DETIK!','r',140]],emoji:'😱'});
  show(add(s,pillH('red','Masih jadi password terpopuler di dunia 🌍',42)),at('Dan password itu'),t1,'stamp',{rot:-2}); }
const C=(t,txt,tag,fs=54)=>[t,`<div class="card" style="padding:${tag?40:26}px 30px 20px">${tag?`<div class="tag">${E(tag)}</div>`:''}<div class="q" style="font-size:${fs}px">${E(txt)}</div></div>`,'up'];
{
  const t0=at('Anak sekarang punya'),t1=at('Pertama, panjang');const s=scene(t0,t1);
  show(add(s,TT([['ANAK PUNYA AKUN','b',100],['DI MANA-MANA','y',120]])),t0,t1,'pop');
  const r=add(s,`<div class="row" style="gap:16px"></div>`);
  steps(r,[[at('game'),pillH('white','🎮 Game',54),'pop',-3],[at('sekolah online'),pillH('white','🏫 Sekolah online',54),'pop',2],[at('YouTube'),pillH('white','▶️ YouTube',54),'pop',-2]],t1);
  show(add(s,pillH('yellow','🔐 3 aturan password',64)),at('Jadi ini tiga'),t1,'stamp',{rot:2});
}
function item(no,label,emo,a,b,rows){const t0=at(a),t1=at(b);const s=scene(t0,t1);header(s,no,label,t0,t1);
  if(emo) show(add(s,`<div class="big e" style="font-size:150px">${emo}</div>`),t0+.15,t1,'zoom',{bob:8});steps(s,rows,t1);return s}
item(1,'PANJANG > RUMIT','📏','Pertama, panjang','Kedua, jangan',[[at('Password pendek seperti'),pillH('red','❌ Budi2015 → mudah ditebak',50),'stamp',-2],
  [at('Lebih kuat gabungan'),`<div class="card" style="padding:40px 20px 20px"><div class="tag">✅ Lebih kuat</div><div class="q" style="font-size:52px"><i>kucing pelangi sepatu terbang</i></div></div>`,'up'],
  [at('Panjang, tapi'),pillH('green','Panjang, tapi mudah diingat 🧠',50),'stamp',2]]);
{ const t0=at('Kedua, jangan'),t1=at('Ketiga, password');const s=scene(t0,t1);
  header(s,2,'JANGAN PAKAI DATA PRIBADI',t0,t1);
  const r=add(s,`<div class="row" style="gap:18px"></div>`);
  steps(r,[[at('Nama tanggal lahir'),pillH('red','🚫 Nama',54),'stamp',-3],[at('tanggal lahir'),pillH('red','🚫 Tanggal lahir',54),'stamp',2],[at('nama hewan'),pillH('red','🚫 Nama hewan peliharaan',54),'stamp',-2]],t1);
  show(add(s,pillH('white','📱 Semua bisa ditebak dari media sosial',46)),at('semuanya bisa ditebak'),t1,'up'); }
item(3,'SEPERTI SIKAT GIGI','🪥','Ketiga, password','Satu tambahan',[[at('Jangan dipinjamkan'),pillH('yellow','🙅 Jangan dipinjamkan ke siapa pun',46),'stamp',-2],
  C(at('termasuk teman'),'termasuk <b>teman paling akrab</b> 🤝',null,52)]);
{
  const t0=at('Satu tambahan'),t1=at('Mengenalkan teknologi');const s=scene(t0,t1);
  show(add(s,`<div class="kick">⭐ Bonus untuk Ayah Bunda</div>`),t0,t1,'drop',{rot:-3});
  show(add(s,`<div class="big e" style="font-size:160px">📲</div>`),t0+.1,t1,'zoom',{bob:8});
  show(add(s,TT([['VERIFIKASI','y',130],['2 LANGKAH','b',130]])),at('nyalakan verifikasi'),t1,'pop');
  show(add(s,pillH('green','Password bocor? Akun tetap aman 🛡️',48)),at('Walaupun password bocor'),t1,'stamp',{rot:-2});
}
{
  const t0=at('Mengenalkan teknologi'),t1=at('Password anakmu sudah');const s=scene(t0,t1);
  show(add(s,`<div class="big e" style="font-size:170px">🛡️</div>`),t0,t1,'zoom',{bob:8});
  show(add(s,TT([['BUKAN CUMA','b',110],['BISA MEMAKAI,','b',110],['TAPI AMAN!','y',140]])),t0+.15,t1,'pop',{sound:false});
}
cta(at('Password anakmu sudah'),{lines:[['PASSWORD ANAKMU','b',100],['SUDAH AMAN?','y',130]],chips:['✅ Sudah','❌ Belum'],emoji:'🔐',
  comment:'Jangan tulis password-nya, ya! 😂',sub:'cukup tulis "sudah" atau "belum"',commentAt:at('Jangan tulis'),followAt:at('follow Ruang Latihan')});
