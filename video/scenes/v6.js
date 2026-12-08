// Video 6 — Tes fokus (efek Stroop)
decorate({ghosts:['Aa','?','!','🎨'.length?'abc':'']});
window.KEYWORDS=['warna','fokus'];
const G=DATA.gaps;
const CL={merah:'#EF3B4E',kuning:'#FFC93C',hijau:'#3DBE5B',biru:'#1F7AE0',ungu:'#8E5BE8'};
const cword=(txt,color,fs=110)=>`<span class="ttl"><span class="t" data-t="${txt}" style="font-size:${fs}px;color:${color};--sw:16px">${txt}</span></span>`;
hook(at('Aturannya'),{kick:'🎯 Tes fokus',lines:[['KEBANYAKAN','b',120],['ORANG GAGAL','y',140],['DI DETIK KE-5!','b',116]],emoji:'🧠',pill:'Dipakai psikolog untuk mengukur fokus'});
{
  const t0=at('Aturannya'),t1=at('Ini contohnya');const s=scene(t0,t1);
  show(add(s,`<div class="big e" style="font-size:160px">🎨</div>`),t0,t1,'zoom',{bob:8});
  show(add(s,TT([['ATURANNYA:','y',120]])),t0,t1,'pop',{sound:false});
  show(add(s,`<div class="card"><div class="q" style="font-size:62px">Sebutkan <i>WARNA</i> hurufnya,<br><b>bukan</b> tulisannya!</div></div>`),at('sebutkan warna'),t1,'up');
  show(add(s,pillH('yellow','Siap? 👀',70)),at('Siap'),t1,'stamp',{rot:-3});
}
{
  const t0=at('Ini contohnya'),t1=at('Sekarang giliranmu');const s=scene(t0,t1);
  show(add(s,`<div class="kick">Contoh</div>`),t0,t1,'drop',{rot:-3});
  show(add(s,`<div class="card" style="padding:50px 30px 30px">${cword('MERAH',CL.biru,200)}</div>`),at('Tulisannya'),t1,'pop');
  show(add(s,pillH('blue','Jawabannya: BIRU ✅',72)),at('Jawabannya'),t1,'zoom',{sound:'correct',rot:2});
}
function round(t0,t1,words,answersFrom,gap,cols){
  const s=scene(t0,t1);s.style.gap='22px';
  const g=add(s,`<div style="display:grid;grid-template-columns:repeat(${cols},1fr);gap:30px 26px;width:100%"></div>`);
  if(words.length%2) g.style.justifyItems='stretch';
  const ans=[];let tmin=answersFrom;
  words.forEach(([txt,col],i)=>{
    const c=add(g,`<div class="card" style="padding:18px 10px 26px;border-radius:30px">${cword(txt,CL[col],96)}<div class="tag" style="top:auto;bottom:-30px;background:${CL[col]};color:#fff;opacity:0">${col.toUpperCase()}</div></div>`);
    show(c,t0+.35+i*.12,t1,'pop',{sound:i?false:undefined});
    const ta=atAfter(col,tmin);tmin=ta+.05;ans.push([c.querySelector('.tag'),ta]);
  });
  anim(t=>ans.forEach(([el,ta])=>{el.style.opacity=t>=ta?1:0;el.style.transform=`translateX(-50%) rotate(-3deg) scale(${t>=ta?.6+.4*ease.back(clamp((t-ta)/.3)):1})`}));
  ans.forEach(([,ta])=>sfx(ta,'pop',.8));
  const tm=add(s,`<div></div>`);
  const tmr=timer(tm,gap.t,Math.round(gap.sec));tmr.style.width=tmr.style.height='200px';tmr.querySelector('.n').style.fontSize='96px';
  show(tm,gap.t-.3,gap.t+gap.sec+.5,'pop',{sound:false});
}
round(at('Sekarang giliranmu'),at('Hayo'),[['BIRU','kuning'],['MERAH','hijau'],['UNGU','merah'],['HIJAU','biru'],['KUNING','ungu']],at('Jawabannya',2),G[0],2);
{
  const t0=at('Hayo'),t1=at('Ini namanya');const s=scene(t0,t1);
  show(add(s,`<div class="big e" style="font-size:190px">🤭</div>`),t0,t1,'zoom',{bob:10});
  show(add(s,TT([['BERAPA KALI','y',130],['KECEPLOSAN?','b',130]])),t0+.15,t1,'pop',{sound:false});
}
{
  const t0=at('Ini namanya'),t1=at('Kabar baiknya');const s=scene(t0,t1);
  show(add(s,`<div class="kick">🧠 Ini namanya</div>`),t0,t1,'drop',{rot:-3});
  show(add(s,TT([['EFEK STROOP','y',140]])),t0+.1,t1,'pop',{sound:false});
  listCard(s,[{t:at('Otak kita terbiasa'),emoji:'📖',text:'Otak membaca secara otomatis'},{t:at('Saat warna dan'),emoji:'⚡',text:'Warna ≠ tulisan → otak kerja ekstra'},{t:at('Kemampuan menahan diri'),emoji:'🎯',text:'Menahan diri = kunci anak fokus'}],t1,{fs:46});
}
{
  const t0=at('Kabar baiknya'),t1=at('Ronde terakhir');const s=scene(t0,t1);
  show(add(s,TT([['BISA DILATIH!','y',130]])),t0,t1,'pop');
  listCard(s,[{t:at('seperti tes warna'),emoji:'🎨',text:'Tes warna seperti ini'},{t:at('permainan lampu merah'),emoji:'🚦',text:'Lampu merah, lampu hijau'},{t:at('Simon berkata'),emoji:'🗣️',text:'"Simon berkata"'}],t1,{tag:'Lewat permainan',fs:52});
  show(add(s,pillH('green','Lebih fokus, tidak terburu-buru ✅',48)),at('Anak yang terbiasa'),t1,'stamp',{rot:-2});
}
{
  const t0=at('Ronde terakhir');const s0=scene(t0,at('Mulai',2)+.6);
  show(add(s0,TT([['RONDE TERAKHIR','y',120],['LEBIH CEPAT!','r',130]])),t0,at('Mulai',2)+.6,'pop');
}
round(at('Mulai',2)+.6,at('Berapa yang kamu'),[['UNGU','hijau'],['MERAH','biru'],['KUNING','ungu'],['BIRU','merah'],['HIJAU','kuning'],['UNGU','biru'],['MERAH','hijau'],['HIJAU','merah']],at('Jawabannya',3),G[1],2);
cta(at('Berapa yang kamu'),{lines:[['SIAPA LEBIH','y',120],['FOKUS?','y',150],['KAMU ATAU ANAKMU?','b',84]],emoji:'🎯',
  comment:'Tulis skormu di komentar 👇',commentAt:at('Tulis di komentar'),followAt:at('Follow Ruang Latihan')});
