// Video 2 — Tanpa sadar ngomong bahasa Belanda
decorate({ghosts:['NL','Aa','?','abc']});
window.KEYWORDS=['belanda','sama'];
hook(at('Habis mandi'),{kick:'🇳🇱 Tanpa sadar…',lines:[['KAMU NGOMONG','b',112],['BAHASA','y',150],['BELANDA','y',150],['SETIAP HARI!','b',112]],emoji:'😳',pill:'Nggak percaya? Dengar ini 👂',pillAt:at('Nggak percaya')});
const W=[
 ['Habis mandi','Minuman dingin','🛁','HANDUK','handdoek','han-duk',''],
 ['Minuman dingin','Berangkat kerja','🧊','KULKAS','koelkast','kul-kas','lemari pendingin'],
 ['Berangkat kerja','Di jalan','🏢','KANTOR','kantoor','kan-tor',''],
 ['Di jalan','Listrik tiba-tiba','🚗','PERSNELING','versnelling','fer-sne-ling','percepatan'],
 ['Listrik tiba-tiba','Ke bank','⚡','KORSLETING','kortsluiting','kort-sloi-ting','hubungan pendek'],
 ['Ke bank','Di dapur','🏦','REKENING','rekening','re-ke-ning',''],
 ['Di dapur','Pagi-pagi minum','🥕','WORTEL','wortel','wor-tel',''],
 ['Pagi-pagi minum','Dapat sesuatu','☕','KOPI','koffie','ko-fi',''],
 ['Dapat sesuatu','Dan waktu lebaran','🎁','GRATIS','gratis','gra-tis','tanpa bayar'],
 ['Dan waktu lebaran','Ratusan tahun','👨‍👩‍👧','OM & TANTE','oom & tante','om & tan-te',''],
];
W.forEach(([a,b,emo,id,nl,say,arti],i)=>{
  const t0=at(a),t1=at(b);const s=scene(t0,t1);
  show(add(s,`<div class="kick"><span class="e">🇳🇱</span> Kata ke-${i+1} dari 10</div>`),t0,t1,'drop',{rot:-3});
  show(add(s,`<div class="big e" style="font-size:190px">${emo}</div>`),t0+.1,t1,'zoom',{bob:10,ph:i});
  show(add(s,`<div class="row" style="gap:18px"><span class="e" style="font-size:80px">🇮🇩</span>${TT([[id,'b',id.length>9?104:124]])}</div>`),t0+.25,t1,'pop',{sound:false});
  const tNl=Math.min(t1-.6,t0+(t1-t0)*.42);
  const c=add(s,`<div class="card" style="padding:40px 30px 18px"><div class="tag">Bahasa Belanda</div>
    <div class="q" style="font-size:76px"><span class="e">🇳🇱</span> <i>${esc(nl)}</i></div>
    <div class="sub">dibaca: <b style="color:var(--navy)">${esc(say)}</b>${arti?` · artinya <b style="color:var(--navy)">${esc(arti)}</b>`:''}</div></div>`);
  show(c,tNl,t1,'up');
});
show(add(scene(at('Sama persis'),at('Pagi-pagi minum')),`<div style="position:absolute;right:70px;top:40px" class="pill green">Sama persis! <span class="e">🤝</span></div>`),at('Sama persis'),at('Pagi-pagi minum'),'stamp',{rot:6});
{
  const t0=at('Ratusan tahun'),t1=at('Kata mana');const s=scene(t0,t1);
  show(add(s,`<div class="big e" style="font-size:170px">🌏</div>`),t0,t1,'zoom',{bob:10});
  show(add(s,TT([['JEJAKNYA','y',130],['MASIH KITA','b',110],['PAKAI!','b',120]])),t0+.2,t1,'pop',{sound:false});
  show(add(s,`<div class="pill yellow" style="font-size:48px;white-space:normal">Belajar bahasa asing bisa<br>dimulai dari kata yang<br>sudah kita kenal <span class="e">💡</span></div>`),at('Belajar bahasa asing'),t1,'stamp',{rot:-2});
}
cta(at('Kata mana'),{lines:[['KATA MANA','y',120],['PALING BIKIN','b',104],['KAGET?','b',130]],emoji:'🤯',
  comment:'Tahu kata Belanda lain? Tulis di komentar 👇',commentAt:at('Kalau kamu tahu'),sub:'siapa tahu jadi video berikutnya!',followAt:at('Follow Ruang Latihan')});
