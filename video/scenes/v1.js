// Video 1 — 3 soal yang bikin kebanyakan orang salah
decorate({ghosts:['?','123','Rp','!']});
window.KEYWORDS=['salah','benar','bukan','tetap'];
const G=DATA.gaps;
// ---- HOOK
{
  const t1=at('Soal pertama');
  const s=scene(0,t1);
  show(add(s,`<div class="kick"><span class="e">🎓</span> Kampus top dunia</div>`),-1,t1,'fade',{sound:false});
  show(add(s,TT([['LEBIH DARI','y',120],['SEPARUH','y',156],['SALAH JAWAB','b',116],['SOAL INI!','b',116]])),-1,t1,'fade',{sound:false});
  show(add(s,`<div class="big e" style="font-size:190px">😳</div>`),-1,t1,'fade',{sound:false,bob:10});
  show(add(s,`<div class="pill red" style="transform:rotate(-2deg)"><span class="e">⏱️</span> Jawab dalam 3 detik!</div>`),at('Coba jawab'),t1,'stamp',{rot:-2});
}
// helper: question scene
function soal(no,label,emoji,t0,t1){
  const s=scene(t0,t1,'','');
  show(add(s,`<div class="row"><div class="num" style="background:${['var(--blue)','var(--orange)','var(--red)'][no-1]}">${no}</div>${TT([[label,'y',110]])}</div>`),t0,t1,'slideL');
  return s;
}
// ---- SOAL 1
{
  const t0=at('Soal pertama'),tA=at('Kalau kamu jawab'),t1=at('Soal kedua');
  const s=soal(1,'SOAL PERTAMA','🏸',t0,tA);
  const c=add(s,`<div class="card" style="margin-top:40px"><div class="tag">Raket + kok</div>
    <div class="q"><span class="e">🏸</span> + <span class="e">🪶</span> = <i>Rp11.000</i></div></div>`);
  show(c,at('Harga raket'),tA,'pop');
  const c2=add(s,`<div class="card"><div class="q" style="font-size:50px">Raket <b>Rp10.000 lebih mahal</b><br>daripada kok</div></div>`);
  show(c2,at('Raketnya sepuluh'),tA,'up');
  const q=add(s,`<div class="row" style="margin-top:10px"><div class="pill yellow">Harga kok = ?</div></div>`);
  show(q,at('Berapa harga koknya'),tA,'pop');
  const tm=add(q,`<div></div>`);
  timer(tm,at('Satu',1),3);show(tm,at('Satu',1)-.2,tA,'pop',{sound:false});
  // answer
  const a=scene(tA,t1);
  show(add(a,`<div class="pill red" style="font-size:64px">Rp1.000 <span class="e">❌</span></div>`),tA,t1,'stamp',{sound:'wrong',rot:-3});
  show(add(a,`<div class="kick" style="font-size:36px">Jawaban kebanyakan orang</div>`),tA+.2,t1,'pop',{sound:false});
  show(add(a,`<div class="pill green" style="font-size:96px;padding:20px 50px 8px">Rp500 <span class="e">✅</span></div>`),at('lima ratus rupiah'),t1,'zoom',{sound:'correct',rot:2});
  const eq=add(a,`<div class="card"><div class="q" style="font-size:48px"><span class="e">🪶</span> Kok <i>Rp500</i><br><span class="e">🏸</span> Raket <i>Rp10.500</i></div>
     <div class="q" style="font-size:54px;margin-top:10px;border-top:4px dashed #C9D3E6;padding-top:10px">Total <b style="color:var(--green)">Rp11.000</b> <span class="e">👌</span></div></div>`);
  show(eq,at('Kok lima ratus'),t1,'up');
}
// ---- SOAL 2
{
  const t0=at('Soal kedua'),tA=at('Bukan seratus menit'),t1=at('Soal ketiga');
  const s=soal(2,'SOAL KEDUA','⚙️',t0,tA);
  const row=(m,toy,min,cls='')=>`<div class="card" style="padding:22px 20px 16px"><div class="q" style="font-size:52px">${m} <span class="e">⚙️</span> mesin → ${toy} <span class="e">🧸</span> mainan</div><div class="sub" style="font-size:44px;color:var(--navy)"><span class="e">⏱️</span> ${min}</div></div>`;
  show(add(s,row(5,5,'<i style="font-style:normal;color:var(--blue-d)">5 menit</i>')),at('Lima mesin'),tA,'pop');
  show(add(s,row(100,100,'<b style="color:var(--red)">? menit</b>')),at('Berapa lama'),tA,'pop');
  const tm=add(s,`<div></div>`);timer(tm,G[0].t-.1,2,'var(--sky)');show(tm,G[0].t-.4,tA,'pop',{sound:false});
  const a=scene(tA,t1);
  show(add(a,`<div class="pill red" style="font-size:64px">100 menit <span class="e">❌</span></div>`),tA,t1,'stamp',{sound:'wrong',rot:-3});
  show(add(a,`<div class="pill green" style="font-size:96px;padding:20px 50px 8px">5 menit <span class="e">✅</span></div>`),at('tetap lima menit'),t1,'zoom',{sound:'correct',rot:2});
  show(add(a,`<div class="card"><div class="tag">Kuncinya</div><div class="q" style="font-size:50px">1 mesin <span class="e">⚙️</span> = 1 mainan <span class="e">🧸</span><br>dalam <i>5 menit</i></div><div class="sub">100 mesin bekerja <b style="color:var(--navy)">bersamaan</b></div></div>`),at('Karena satu mesin'),t1,'up');
}
// ---- SOAL 3
{
  const t0=at('Soal ketiga'),tA=at('Bukan hari ke'),t1=at('Otak kita suka');
  const s=soal(3,'SOAL KETIGA','🌿',t0,tA);
  show(add(s,`<div class="pill red" style="font-size:40px"><span class="e">⚠️</span> Paling menjebak!</div>`),at('paling menjebak'),tA,'stamp',{rot:-3});
  const pond=add(s,`<div class="card" style="padding:26px"><div class="tag">Kolam <span class="e">🌊</span></div>
     <div style="height:180px;border:5px solid var(--navy);border-radius:24px;background:#9ED8FF;overflow:hidden;position:relative">
       <div class="fill" style="position:absolute;left:0;top:0;bottom:0;width:0;background:repeating-linear-gradient(45deg,#3DBE5B 0 26px,#34A853 26px 52px);border-right:5px solid var(--navy)"></div>
       <div class="lbl" style="position:absolute;inset:0;display:grid;place-items:center;font-family:'Lilita One';font-size:64px;color:#fff;-webkit-text-stroke:3px var(--navy)"></div></div>
     <div class="sub" style="color:var(--navy);font-size:42px;margin-top:12px">Eceng gondok <b style="color:var(--green)">×2</b> setiap hari <span class="e">🌿</span></div></div>`);
  show(pond,at('Di sebuah kolam'),tA,'pop');
  const fill=pond.querySelector('.fill'),lbl=pond.querySelector('.lbl');
  const tg=at('eceng gondok tumbuh'),tF=at('Dalam empat puluh'),tQ=at('Kapan kolam');
  anim(t=>{ if(t<tF){const k=Math.floor(clamp((t-tg)/(tF-tg))*5);fill.style.width=[2,4,8,16,32][k]+'%';lbl.textContent=''}
    else if(t<tQ){fill.style.width='100%';lbl.textContent='Hari ke-48: PENUH'}
    else {fill.style.width='50%';lbl.textContent='Setengah = hari ke-?'} });
  const tm=add(s,`<div></div>`);timer(tm,G[1].t-.1,2,'var(--green)');show(tm,G[1].t-.4,tA,'pop',{sound:false});
  const a=scene(tA,t1);
  show(add(a,`<div class="pill red" style="font-size:64px">Hari ke-24 <span class="e">❌</span></div>`),tA,t1,'stamp',{sound:'wrong',rot:-3});
  show(add(a,`<div class="pill green" style="font-size:96px;padding:20px 50px 8px">Hari ke-47 <span class="e">✅</span></div>`),at('tapi hari ke empat'),t1,'zoom',{sound:'correct',rot:2});
  const ex=add(a,`<div class="card"><div class="row" style="gap:18px;font-weight:800;font-size:44px">
     <div>Hari 47<div style="width:200px;height:90px;border:5px solid var(--navy);border-radius:16px;background:linear-gradient(90deg,#3DBE5B 50%,#9ED8FF 50%)"></div></div>
     <div style="font-family:'Lilita One';font-size:70px">→ ×2 →</div>
     <div>Hari 48<div style="width:200px;height:90px;border:5px solid var(--navy);border-radius:16px;background:#3DBE5B"></div></div></div></div>`);
  show(ex,at('Karena besoknya'),t1,'up');
}
// ---- LESSON
{
  const t0=at('Otak kita suka'),t1=at('Kamu benar berapa');
  const s=scene(t0,t1);
  show(add(s,`<div class="big e" style="font-size:180px">🧠</div>`),t0,t1,'zoom',{bob:12});
  show(add(s,TT([['OTAK SUKA','b',110],['JAWAB CEPAT','b',110]])),t0,t1,'pop');
  show(add(s,`<div class="pill yellow" style="font-size:52px"><span class="e">✋</span> Berhenti sebentar,<br>lalu berpikir</div>`),at('Padahal yang'),t1,'stamp',{rot:-2});
}
// ---- CTA
{
  const t0=at('Kamu benar berapa'),t1=DUR+1;
  const s=scene(t0,t1);
  show(add(s,TT([['KAMU BENAR','y',120],['BERAPA?','y',150]])),t0,t1,'pop');
  const r=add(s,`<div class="row"></div>`);
  ['0/3','1/3','2/3','3/3'].forEach((x,i)=>show(add(r,`<div class="pill ${['red','yellow','blue','green'][i]}" style="font-size:54px">${x}</div>`),t0+.4+i*.18,t1,'pop',{rot:[-4,3,-2,4][i]}));
  show(add(s,`<div class="card" style="padding:22px"><div class="q" style="font-size:48px">Tulis skormu di komentar <span class="e">👇</span><br><span style="font-size:40px;color:var(--muted)">lalu tantang pasangan atau anakmu!</span></div></div>`),at('Tulis skormu'),t1,'up');
  show(add(s,`<div class="pill blue" style="font-size:50px;display:flex;align-items:center;gap:14px"><img src="logo.png" style="width:56px;height:56px;background:#fff;border-radius:14px;padding:4px"> Follow Ruang Latihan</div>`),at('Follow Ruang Latihan'),t1,'stamp',{sound:'sparkle',rot:-2});
}
