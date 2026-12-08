// Video 3 — 5 kebiasaan anak yang bikin kesal, padahal tanda cerdas
decorate({ghosts:['?','Aa','!','abc']});
window.KEYWORDS=['cerdas','kenapa','tantangan'];
hook(at('Pertama'),{kick:'💛 Untuk Ayah & Bunda',lines:[['SERING BIKIN','b',112],['KESAL…','b',120],['PADAHAL TANDA','y',116],['ANAK CERDAS!','y',130]],emoji:'🧠'});
const bubble=(txt,c='white')=>`<div class="pill ${c}" style="font-size:50px">${E(txt)}</div>`;
function item(no,label,emo,a,b,rows){
  const t0=at(a),t1=at(b);const s=scene(t0,t1);
  header(s,no,label,t0,t1);
  show(add(s,`<div class="big e" style="font-size:170px">${emo}</div>`),t0+.15,t1,'zoom',{bob:10,ph:no});
  rows.forEach(([ph,html,kind,rot])=>show(add(s,html),at(ph),t1,kind||'pop',{rot:rot||0}));
}
item(1,'BANYAK TANYA "KENAPA?"','🙋','Pertama','Kedua',[
 ['Kenapa langit biru',bubble('💬 Kenapa langit biru?'),'slideL',-2],
 ['Kenapa ikan',bubble('💬 Kenapa ikan nggak tenggelam?'),'slideR',2],
 ['Tapi pertanyaan',`<div class="pill green" style="font-size:50px">🔍 Otaknya mencari sebab-akibat</div>`,'stamp',-2],
 ['Daripada menjawab',`<div class="card" style="padding:40px 30px 18px"><div class="tag">Coba ganti</div><div class="q" style="font-size:50px"><span class="e">❌</span> <s style="color:var(--muted)">"Pokoknya begitu"</s><br><span class="e">✅</span> <i>"Menurut kamu kenapa?"</i></div></div>`,'up'],
]);
item(2,'SUKA MEMBONGKAR','🔧','Kedua','Ketiga',[
 ['Mainan baru',`<div class="card"><div class="q" style="font-size:54px"><span class="e">🧸</span> Mainan baru → 2 hari → <b>terbelah</b> <span class="e">😅</span></div></div>`,'up'],
 ['Anak seperti ini',`<div class="pill green" style="font-size:50px">🔍 Penasaran cara kerjanya</div>`,'stamp',-2],
 ['Beri dia',`<div class="pill yellow" style="font-size:46px;white-space:normal">💡 Beri barang bekas yang aman<br>untuk dibongkar</div>`,'pop',2],
]);
item(3,'MEMBANTAH… PAKAI ALASAN','🗣️','Ketiga','Keempat',[
 ['Kenapa aku harus',`<div class="card" style="padding:40px 30px 20px"><div class="tag">Anak:</div><div class="q" style="font-size:52px">"Kenapa aku harus tidur sekarang,<br><i>kan besok libur?</i>"</div></div>`,'up'],
 ['Artinya dia',`<div class="pill green" style="font-size:50px">🧠 Sedang belajar berargumen</div>`,'stamp',-2],
]);
item(4,'CEPAT BOSAN','🥱','Keempat','Kelima',[
 ['Bisa jadi',`<div class="pill red" style="font-size:54px">❌ Bukan malas</div>`,'stamp',-3],
 ['butuh tantangan',`<div class="pill green" style="font-size:54px">✅ Butuh tantangan lebih tinggi 🚀</div>`,'stamp',2],
]);
item(5,'BICARA SENDIRI SAAT MAIN','🧸','Kelima','Tentu',[
 ['Itu cara anak',`<div class="card"><div class="q" style="font-size:52px"><span class="e">💭</span> Cara anak <i>berpikir</i><br>& <i>menyusun rencana</i></div></div>`,'up'],
]);
{
  const t0=at('Tentu'),t1=at('Anakmu yang nomor');const s=scene(t0,t1);
  show(add(s,TT([['LAIN KALI','y',120],['KEBIASAAN INI MUNCUL…','b',80]])),t0,t1,'pop');
  listCard(s,[{t:at('tarik napas'),emoji:'😮‍💨',text:'Tarik napas dulu'},{t:at('Jawab pertanyaannya'),emoji:'💬',text:'Jawab pertanyaannya'},
    {t:at('beri tantangan'),emoji:'🎯',text:'Beri tantangan'},{t:at('ajak berdiskusi'),emoji:'🤝',text:'Ajak berdiskusi'}],t1,{tag:'Arahkan rasa penasarannya',fs:58});
}
cta(at('Anakmu yang nomor'),{lines:[['ANAKMU YANG','b',110],['NOMOR BERAPA?','y',124]],chips:['1','2','3','4','5'],
  comment:'Kirim ke pasanganmu 💙',sub:'biar sama-sama sabar',commentAt:at('Kirim video ini'),followAt:at('Follow Ruang Latihan')});
