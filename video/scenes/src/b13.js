// Video 13 — Teka-teki buat dijawab bareng anak
decorate({ghosts:['?','!','??','Aa']});
window.KEYWORDS=['handuk','botol','sisir','anak'];
{ const t1=at('Teka-teki pertama');const s=hook(t1,{kick:'🧒 3 teka-teki',lines:[['COBA TANYA','y',140],['ANAKMU!','b',150]],emoji:'🧒'});
  show(add(s,pillH('red','Anak sering lebih cepat jawab 😄',46)),at('Biasanya anak-anak'),t1,'stamp',{rot:-2}); }
function q(no,t0,t1,emo,txt,g){const s=scene(t0,t1);header(s,no,'TEKA-TEKI '+no,t0,t1);show(add(s,BIG(emo,150)),t0+.15,t1,'zoom',{bob:8});
  steps(s,[C(t0+.6,txt,null,58)],t1);tm(s,g,['var(--orange)','var(--sky)','var(--green)'][no-1]);}
function a(t0,t1,emo,txt){const s=scene(t0,t1);ANS(s,t0,t1,emo,txt,t0+.1,130);}
q(1,at('Teka-teki pertama'),at('Jawabannya',1),'💧','Semakin dipakai mengeringkan, malah <b>semakin basah</b>?',G[0]);
a(at('Jawabannya',1),at('Teka-teki kedua'),'🛁','HANDUK ✅');
q(2,at('Teka-teki kedua'),at('Jawabannya',2),'🤔','Punya <i>leher</i>, tapi <b>tidak punya kepala</b>?',G[1]);
a(at('Jawabannya',2),at('Teka-teki ketiga'),'🍾','BOTOL ✅');
q(3,at('Teka-teki ketiga'),at('Jawabannya',3),'😬','Punya <i>banyak gigi</i>, tapi <b>tidak bisa menggigit</b>?',G[2]);
a(at('Jawabannya',3),at('Teka-teki seperti ini'),'💇','SISIR ✅');
endScene(at('Teka-teki seperti ini'),at('Anakmu bisa jawab'),'🧠',[['BUKAN HAFALAN,','y',110],['TAPI BERPIKIR','b',110]],'🌙 Main 5 menit sebelum tidur',at('Main lima menit'));
cta(at('Anakmu bisa jawab'),{lines:[['ANAKMU BISA','y',130],['JAWAB BERAPA?','b',116]],chips:['0/3','1/3','2/3','3/3'],
  comment:'Tulis di komentar & bagikan ke sesama orang tua 👇',commentAt:at('Tulis di komentar'),followAt:at('Follow Ruang Latihan')});
