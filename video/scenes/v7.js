// Video 7 — Kenapa anak cepat hafal lagu, tapi lupa pelajaran?
decorate({ghosts:['♪','?','♫','×']});
window.KEYWORDS=['irama','emosi','senang'];
hook(at('Ternyata lagu punya'),{kick:'🎵 Kenapa, ya?',lines:[['HAFAL LAGU','y',130],['SEKALI DENGAR…','b',104],['TAPI PERKALIAN','y',110],['TETAP LUPA?','b',124]],emoji:'🤔'});
{
  const t0=at('Ternyata lagu punya'),t1=at('Pertama, irama');const s=scene(t0,t1);
  show(add(s,`<div class="big e" style="font-size:190px">🎵</div>`),t0,t1,'zoom',{bob:10});
  show(add(s,TT([['LAGU PUNYA','b',120],['3 RAHASIA','y',160]])),t0+.15,t1,'pop',{sound:false});
  const r=add(s,`<div class="row"></div>`);
  ['🔒','🔒','🔒'].forEach((x,i)=>show(add(r,`<div class="num" style="background:${COLORS[i]}"><span class="e" style="font-size:64px">${x}</span></div>`),t0+.6+i*.2,t1,'pop'));
}
function item(no,label,emo,a,b,rows){
  const t0=at(a),t1=at(b);const s=scene(t0,t1);
  header(s,no,label,t0,t1);
  show(add(s,`<div class="big e" style="font-size:170px">${emo}</div>`),t0+.15,t1,'zoom',{bob:10,ph:no});
  steps(s,rows,t1);
}
const C=(t,txt,tag)=>[t,`<div class="card" style="padding:${tag?40:26}px 30px 20px">${tag?`<div class="tag">${E(tag)}</div>`:''}<div class="q" style="font-size:54px">${E(txt)}</div></div>`,'up'];
item(1,'IRAMA','🥁','Pertama, irama','Kedua, diulang',[C(at('Otak lebih mudah'),'Otak mudah menyimpan <i>pola</i> & <i>ritme</i>'),
  [at('Itu sebabnya'),pillH('yellow','🎈 "Balonku" masih hafal sampai sekarang!',46),'stamp',-2]]);
item(2,'DIULANG DENGAN SENANG','🔁','Kedua, diulang','Ketiga, emosi',[C(at('Anak memutar lagu'),'Lagu favorit diputar <i>puluhan kali</i> tanpa disuruh'),
  [at('Pengulangan yang menyenangkan'),pillH('green','😊 Senang → menempel',56),'stamp',-2],[at('karena dipaksa'),pillH('red','😣 Dipaksa → cepat lupa',56),'stamp',2]]);
item(3,'EMOSI','🥳','Ketiga, emosi','Jadi, kita bisa',[C(at('Lagu membuat anak'),'Senang, bergerak, bernyanyi 💃'),
  [at('Informasi yang datang'),pillH('green','Perasaan senang = lebih mudah diingat 🧠',44),'stamp',-2]]);
{
  const t0=at('Jadi, kita bisa'),t1=at('Ulang sedikit');const s=scene(t0,t1);
  show(add(s,TT([['TIRU CARANYA!','y',130]])),t0,t1,'pop');
  show(add(s,pillH('white','🎶 Ubah perkalian jadi nyanyian',50)),at('Ubah perkalian'),t1,'up');
  steps(s,[[at('tiga kali tiga'),pillH('blue','3 × 3 = 9 👏👏',96),'zoom',-3],[at('tiga kali empat'),pillH('yellow','3 × 4 = 12 👏👏',96),'zoom',3]],t1);
}
{
  const t0=at('Ulang sedikit'),t1=at('Itulah yang kami');const s=scene(t0,t1);
  show(add(s,TT([['TIPS BELAJAR','y',120],['ALA LAGU','b',120]])),t0,t1,'pop');
  listCard(s,[{t:t0,emoji:'🔁',text:'Ulang sedikit tapi sering'},{t:at('Dan buat belajar'),emoji:'🎮',text:'Belajar terasa seperti bermain'},{t:at('ada hadiah'),emoji:'🏆',text:'Ada tantangan, hadiah, rasa menang'},{t:at('minta anak mengajarkan'),emoji:'👩‍🏫',text:'Minta anak mengajarkan kembali'}],t1,{fs:46});
}
{
  const t0=at('Itulah yang kami'),t1=at('Lagu apa yang');const s=scene(t0,t1);
  show(add(s,`<img src="logo.png" style="width:300px">`),t0,t1,'zoom',{bob:8});
  show(add(s,TT([['RUANG LATIHAN','y',120]])),t0+.15,t1,'pop',{sound:false});
  show(add(s,pillH('blue','Latihan singkat tiap hari, seperti main game 🎮',44)),at('latihan singkat'),t1,'stamp',{rot:-2});
}
cta(at('Lagu apa yang'),{lines:[['LAGU APA','y',130],['PALING DIHAFAL','b',110],['ANAKMU?','b',130]],emoji:'🎶',
  comment:'Simpan video ini & coba triknya malam ini 🔖',commentAt:at('Simpan video ini'),followAt:at('Simpan video ini')+1.6});
