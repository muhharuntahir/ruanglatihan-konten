// Video 5 — Merek terkenal yang sering salah diucapkan
decorate({ghosts:['Aa','?','!','abc']});
window.KEYWORDS=['bukan','padahal'];
hook(at('Pertama, Nike'),{kick:'😅 Coba cek, kamu salah berapa?',lines:[['SELAMA INI','b',116],['KITA SALAH','y',150],['UCAP MEREK INI!','b',104]],emoji:'🫢'});
function brand(i,a,b,name,emo,rows,kick){
  const t0=at(a),t1=at(b);const s=scene(t0,t1);
  show(add(s,`<div class="kick">${E(kick||`Merek ke-${i} dari 7`)}</div>`),t0,t1,'drop',{rot:-3});
  show(add(s,`<div class="row"><span class="e" style="font-size:150px">${emo}</span>${TT([[name,'y',name.length>6?130:160]])}</div>`),t0+.1,t1,'zoom');
  rows.forEach(([t,html,k,rot])=>show(add(s,html),t,t1,k||'stamp',{rot:rot||0,sound:k==='up'?undefined:(html.includes('green')?'correct':html.includes('red')?'wrong':undefined)}));
}
const R=(t,txt)=>[t,pillH('red','❌ '+txt,70),'stamp',-3];
const OK=(t,txt)=>[t,pillH('green','✅ '+txt,96),'zoom',2];
const F=(t,txt)=>[t,`<div class="card" style="padding:26px 30px 18px"><div class="q" style="font-size:50px">${E(txt)}</div></div>`,'up'];
brand(1,'Pertama, Nike','Kedua, Porsche','NIKE','👟',[R(at('Banyak yang bilang'),'"naik"'),OK(at('Padahal pemiliknya'),'nai-ki'),F(at('Nama ini diambil'),'🏛️ Dari <i>Nike</i>, dewi kemenangan Yunani')]);
brand(2,'Kedua, Porsche','Ketiga, Hyundai','PORSCHE','🏎️',[R(at('Bukan pors'),'"pors"'),OK(at('tapi por-she'),'por-she'),F(at('Huruf e di'),'Huruf <i>e</i> di belakangnya ikut dibaca')]);
brand(3,'Ketiga, Hyundai','Keempat, Hermès','HYUNDAI','🚙',[R(at('Dalam bahasa Korea'),'"hyun-dai"'),OK(at('dibacanya hyon-de'),'hyon-de'),F(at('artinya modern'),'🇰🇷 Artinya: <i>"modern"</i>')]);
brand(4,'Keempat, Hermès','Kelima, Xiaomi','HERMÈS','👜',[F(at('merek tas mewah'),'🇫🇷 Merek tas mewah dari Prancis · huruf <b>H</b> tidak dibaca'),R(at('Jadi bukan'),'"her-mes"'),OK(at('tapi er-mes'),'er-mes')]);
brand(5,'Kelima, Xiaomi','Keenam, IKEA','XIAOMI','📱',[F(at('Huruf x dalam'),'🇨🇳 Huruf <b>X</b> dibaca seperti <i>"sy"</i>'),R(at('Jadi bukan',2),'"ksiao-mi"'),OK(at('tapi syao-mi'),'syao-mi')]);
{ const t=at('artinya beras kecil');const s=scene(t,at('Keenam, IKEA'));show(add(s,`<div style="position:absolute;right:40px;top:300px" class="pill yellow">🍚 = "beras kecil"</div>`),t,at('Keenam, IKEA'),'pop',{rot:6}); }
brand(6,'Keenam, IKEA','Bonus','IKEA','🛋️',[R(at('Orang Amerika'),'"ai-ki-a" 🇺🇸'),OK(at('Padahal di Swedia'),'i-ke-a 🇸🇪'),F(at('Nama IKEA sendiri'),'Singkatan nama pendiri + nama desanya')]);
brand(7,'Bonus','Bahasa itu menarik','BVLGARI','💍',[F(at('Huruf v di sini'),'🏛️ <b>V</b> = huruf <i>U</i> gaya Romawi kuno'),OK(at('Jadi dibacanya'),'bul-ga-ri')],'⭐ BONUS!');
{
  const t0=at('Bahasa itu menarik'),t1=at('Kamu salah berapa dari');const s=scene(t0,t1);
  show(add(s,TT([['SATU NAMA,','y',130],['BANYAK CERITA','b',110]])),t0,t1,'pop');
  const r=add(s,`<div class="row"></div>`);
  steps(r,[[at('dari Yunani'),pillH('white','🏛️ Yunani'),'pop',-3],[at('Korea',2),pillH('white','🇰🇷 Korea'),'pop',3],[at('sampai Romawi'),pillH('white','⚔️ Romawi'),'pop',-2]],t1);
}
cta(at('Kamu salah berapa dari'),{lines:[['KAMU SALAH','y',130],['BERAPA DARI 7?','b',116]],chips:['0','1–3','4–6','7'],emoji:'🤭',
  comment:'Tag temanmu yang masih bilang "naik" 😂',commentAt:at('Dan tag temanmu'),followAt:at('Follow Ruang Latihan')});
