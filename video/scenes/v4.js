// Video 4 — Kali 11 dalam 2 detik
decorate({ghosts:['×','11','+','=']});
window.KEYWORDS=['tengah','pola'];
{
  const t1=at('Ambil angka');const s=hook(t1,{kick:'⏱️ Jawab dalam 2 DETIK!',lines:[['23 × 11','y',200],['= ?','b',170]],emoji:'🤔'});
  show(add(s,`<div class="pill yellow">Kebanyakan orang butuh kertas <span class="e">📝</span></div>`),at('Kebanyakan orang'),t1,'stamp',{rot:2});
}
const tile=(txt,bg)=>`<div class="num" style="width:170px;height:190px;font-size:130px;background:${bg}">${txt}</div>`;
// the trick widget
function trick(s,A,B,T,t1){
  const [d1,d2]=String(A).split('');const sum=+d1+ +d2;
  const eq=add(s,`<div class="card" style="padding:28px 20px 18px"><div class="q" style="font-family:'Lilita One';font-size:120px;font-weight:400">${A} × 11</div></div>`);
  show(eq,T.eq,t1,'pop');
  const row=add(s,`<div class="row" style="flex-wrap:nowrap;gap:22px"></div>`);
  const a=add(row,tile(d1,'var(--blue)')),m=add(row,tile('?','var(--orange)')),b=add(row,tile(d2,'var(--blue)'));
  show(a,T.split,t1,'slideL');show(b,T.split,t1,'slideR',{sound:false});show(m,T.mid,t1,'drop');
  const sm=add(s,`<div class="pill yellow" style="font-size:66px">${d1} + ${d2} = ${sum}</div>`);show(sm,T.sum,t1,'pop',{rot:-2});
  const res=add(s,`<div class="pill green" style="font-size:110px;padding:18px 60px 8px">= ${A*11} <span class="e">✅</span></div>`);
  show(res,T.res,t1,'zoom',{sound:'correct',rot:2});
  anim(t=>{m.textContent=t>=T.mid?String(sum%10):'?';
    if(T.carry){a.textContent=t>=T.carry?String(+d1+1):d1;a.style.background=t>=T.carry?'var(--green)':'var(--blue)'}});
  if(T.carry){const c=abs(row,`<div class="pill red" style="font-size:54px;padding:6px 20px 0">+1</div>`,20,-70);show(c,T.carryNote,T.carry+.8,'pop',{sound:'boing'})}
}
{
  const t0=at('Ambil angka'),t1=at('Sekarang coba sendiri');const s=scene(t0,t1);
  header(s,null,'CARANYA:',t0,t1);
  trick(s,23,0,{eq:t0,split:at('Pisahkan'),sum:at('Jumlahkan'),mid:at('Taruh lima'),res:at('Dua ratus lima puluh tiga')},t1);
  show(add(s,`<div class="pill white" style="font-size:44px;position:absolute;bottom:0"><span class="e">🧮</span> Cek pakai kalkulator: benar!</div>`),at('Coba cek'),t1,'up');
}
{
  const t0=at('Sekarang coba sendiri'),t1=at('Satu lagi');const s=scene(t0,t1);
  header(s,2,'COBA SENDIRI',t0,t1);
  trick(s,45,0,{eq:at('Empat puluh lima'),split:at('Empat',2)-.1,sum:at('empat tambah lima'),mid:at('sembilan',1)+.2,res:at('Empat ratus sembilan')},t1);
}
{
  const t0=at('Satu lagi'),t1=at('Tapi bagaimana');const s=scene(t0,t1);
  header(s,3,'SATU LAGI',t0,t1);
  trick(s,36,0,{eq:at('Tiga puluh enam'),split:at('Tiga',2)-.1,sum:at('tiga tambah enam'),mid:at('sembilan',2)+.2,res:at('Tiga ratus sembilan')},t1);
}
{
  const t0=at('Tapi bagaimana'),t1=at('Trik seperti ini');const s=scene(t0,t1);
  header(s,4,'LEBIH DARI 9?',t0,t1,'var(--red)');
  trick(s,78,0,{eq:at('Misalnya tujuh'),split:at('Tujuh tambah'),sum:at('Tujuh tambah'),mid:at('Tulis lima'),carryNote:at('lalu angka satunya'),carry:at('Tujuh jadi'),res:at('Hasilnya')},t1);
}
{
  const t0=at('Trik seperti ini'),t1=at('Sekarang giliranmu');const s=scene(t0,t1);
  show(add(s,`<div class="big e" style="font-size:170px">🎩</div>`),t0,t1,'zoom',{bob:10});
  show(add(s,TT([['BUKAN','b',120],['SEKADAR SULAP!','y',110]])),t0+.15,t1,'pop',{sound:false});
  listCard(s,[{t:at('Anak belajar melihat'),emoji:'🧩',text:'Anak belajar melihat pola'},{t:at('dan matematika terasa'),emoji:'🎮',text:'Matematika terasa seperti permainan'}],t1,{fs:50});
}
cta(at('Sekarang giliranmu'),{lines:[['62 × 11','y',190],['= ?','b',150]],emoji:'⏱️',
  comment:'Tulis jawabanmu di komentar 👇',sub:'yang tercepat & benar kami sematkan 📌',commentAt:at('Tulis jawabanmu'),followAt:at('Follow Ruang Latihan')});
