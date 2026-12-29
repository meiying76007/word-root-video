/* port 一期的插画：SCENES[场景名]={tone, draw({lt,st,k})}。全片母题：一只被运来运去的箱子 */
function box(x,y,s=1,c='#d2a46c',rot=0){return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})">`+rc(-24,-40,48,40,4,c,ST)+ln(0,-40,0,-22,SS(INK,3))+ln(-24,-22,24,-22,SS(INK,2.5,'opacity=".5"'))+`</g>`;}
const boxAt=(x,y)=>box(x,y+18,0.7);   // 让 track() 上移动的是小箱子
function suitcase(x,y,c,s=1){return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">`+`<path d="M-10 -56 v-10 h20 v10" fill="none" ${ST}/>`+rc(-26,-56,52,56,8,c,ST)+ln(-26,-36,26,-36,SS(INK,2.5))+`</g>`;}

const SCENES={
/* ---------- 开场 ---------- */
carry:{tone:'warm',draw({lt}){
  const s=sin(lt*6),x=-120+((lt*46)%240);
  let o=ground(150,230)+fig(x,150,{c:OR,face:'grin',look:1,ll:s*20,rl:-s*20,la:40,lf:100,ra:40,rf:100,hair:'cap',dir:1});
  o+=box(x+34,40+Math.abs(s)*-3,1.25);
  for(let i=0;i<3;i++){const p=(lt*0.7+i/3)%1;o+=ln(x-60-p*40,-20+i*46,x-100-p*40,-20+i*46,SS('#c9a877',3.5,`opacity="${f1(sin(p*PI))}"`));}
  return o;}},
belt:{tone:'blue',draw({lt}){
  let o=rc(-250,60,500,26,13,'#8a91a1',ST);
  for(let i=0;i<9;i++){const x=-240+((i*60+lt*70)%480);o+=ci(x,73,6,'#fff',SS(INK,2.5));}
  o+=ln(-200,86,-200,150)+ln(200,86,200,150);
  const cols=['#d2a46c',OR,SKY,YEL];
  for(let i=0;i<4;i++){const x=-250+((i*125+lt*70)%500);o+=`<g opacity="${f1(cl((x+250)/40)*cl((250-x)/40))}">${box(x,60,1.1,cols[i])}</g>`;}
  for(let i=0;i<3;i++){const p=(lt*0.6+i/3)%1;o+=arrow(-90+p*80,-70,-20+p*80,-70,OR,7,sin(p*PI));}
  return o;}},

/* ---------- 前缀示意 ---------- */
d_im:{tone:'blue',draw({lt}){
  let o=rc(20,-90,210,200,14,'#fff',ST)+`<text x="125" y="-55" font-size="20" font-weight="700" font-family="${CJK}" fill="#7d8494" text-anchor="middle">国内</text>`;
  o+=track('M-230 40 L110 40',lt,2.4,OR,12,boxAt);
  return o;}},
d_ex:{tone:'warm',draw({lt}){
  let o=rc(-230,-90,210,200,14,'#fff',ST)+`<text x="-125" y="-55" font-size="20" font-weight="700" font-family="${CJK}" fill="#7d8494" text-anchor="middle">国内</text>`;
  o+=track('M-130 40 L220 40',lt,2.4,OR,12,boxAt);
  return o;}},
d_trans:{tone:'green',draw({lt}){
  let o=track('M-190 60 Q0 -120 190 60',lt,2.6,OR,10,boxAt);
  [[-190,'A',NAVY],[190,'B',OR]].forEach(([x,t,c])=>{o+=`<path d="M${x} 78 q-26 -34 -26 -52 a26 26 0 0 1 52 0 q0 18 -26 52Z" fill="${c}" ${ST}/>`+`<text x="${x}" y="36" font-size="24" font-weight="800" font-family="${LAT}" fill="#fff" text-anchor="middle">${t}</text>`;});
  return o;}},
d_able:{tone:'warm',draw({lt}){
  const b=sin(lt*3)*8;let o=ground(150,90);
  o+=`<path d="M-22 ${-48+b} q22 -34 44 0" fill="none" ${SS(INK,6)}/>`+box(0,20+b,2.2);
  o+=ci(110,-70,26,'#63c283',ST)+`<path d="M98 -70 l9 9 l16 -18" fill="none" ${SS('#fff',5)}/>`;
  for(let i=0;i<2;i++){const p=(lt*0.7+i/2)%1;o+=arrow(-150+p*40,-30+i*60,-110+p*40,-30+i*60,OR,6,sin(p*PI));}
  return o;}},
d_er:{tone:'green',draw({lt}){
  let o=ground(150,150)+box(-120,30,1.5)+`<text x="-35" y="14" font-size="50" font-weight="500" font-family="${LAT}" fill="#b9bdc9" text-anchor="middle">+</text>`;
  o+=fig(80,150,{c:NAVY,face:'smile',hair:'cap',dir:-1,look:-1,la:70,lf:110+sin(lt*4)*10});
  o+=rc(150,-30,70,36,18,'#fff',SS(NAVY,2.5))+`<text x="185" y="-5" font-size="19" font-weight="800" font-family="${LAT}" fill="${NAVY}" text-anchor="middle">-er</text>`;
  return o;}},
d_sup:{tone:'blue',draw({lt}){
  const b=Math.abs(sin(lt*2.2))*14;let o='';
  o+=box(0,-30-b,2);
  for(const x of[-50,0,50]){const p=(lt*0.9+x/150+1)%1;o+=arrow(x,120-p*30,x,60-p*30,OR,7,sin(p*PI));}
  o+=`<path d="M-90 ${-24-b} h180" fill="none" ${SS(NAVY,6)}/>`;
  return o;}},
d_re:{tone:'blue',draw({lt}){
  const d='M-210 75 L90 75 A75 75 0 0 0 90 -75 L-190 -75';let o=track(d,lt,2.8,OR,16,boxAt);
  o+=`<text x="-60" y="116" font-size="18" font-weight="700" font-family="${CJK}" fill="#7d8494" text-anchor="middle">去 →</text><text x="-60" y="-102" font-size="18" font-weight="700" font-family="${CJK}" fill="${OR}" text-anchor="middle">← 带回来</text>`;
  return o;}},
d_dis:{tone:'warm',draw({lt}){
  let o=ground(150,230)+rc(-240,40,150,12,4,'#c79a6b',ST)+ln(-225,52,-225,150)+ln(-105,52,-105,150);
  o+=rc(-210,-20,70,48,5,'#333a55',ST)+ln(-175,28,-175,40)+`<text x="-175" y="10" font-size="15" font-weight="700" font-family="${CJK}" fill="#fff" text-anchor="middle">工作</text>`;
  for(let i=0;i<3;i++){const p=(lt*0.55+i/3)%1;o+=arrow(-70+p*150,0-p*30,0+p*150,-14-p*30,OR,7,sin(p*PI));}
  o+=ci(190,-70,22,YEL,SS(INK,3))+`<path d="M130 150 q40 -60 80 0Z" fill="#63c283" ${SS(INK,3)}/>`;
  return o;}},

/* ---------- import ---------- */
dock:{tone:'blue',draw({lt}){
  const arr=easeOut(lt/3),sx=330-arr*190,bob=sin(lt*2)*3;let o='';
  o+=`<path d="M-80 120 q30 -10 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 v40 h-360Z" fill="#7cc4f2" opacity=".8"/>`;
  o+=`<g transform="translate(${f1(sx)} ${f1(104+bob)})"><path d="M-110 -30 h220 l-26 44 h-170Z" fill="${NAVY}" ${ST}/>`+rc(40,-70,44,40,4,'#fff',ST)+rc(52,-90,14,20,2,OR,SS(INK,3));
  const got=Math.floor(cl((lt-3.2)/1.6,0,3));
  [[-80,'#e2574c'],[-36,YEL],[8,'#63c283']].forEach(([x,c],i)=>{if(i>=3-got)return;o+=rc(x,-60,40,30,2,c,ST)+ln(x+13,-60,x+13,-30,SS(INK,2))+ln(x+27,-60,x+27,-30,SS(INK,2));});
  o+=`</g>`;
  o+=rc(-270,96,200,60,0,'#b9bdc9',ST)+ln(-110,96,-110,-140,SS(INK,7))+ln(-200,-140,40,-140,SS(INK,7))+ln(-110,-140,-170,-90,SS(INK,4));
  const c=Math.max(0,lt-3.2)%1.6,p=c/1.6,cx=p<0.5?-10-(p*2)*150:-160,cy=p<0.5?-110+sin(p*2*PI)*0:(-110+(p-0.5)*2*170);
  if(lt>3.2&&got<3){o+=ln(cx,-140,cx,cy-30,SS(INK,3))+rc(cx-20,cy-30,40,30,2,['#63c283',YEL,'#e2574c'][got],ST);}
  for(let i=0;i<got;i++)o+=rc(-250+i*46,66,40,30,2,['#63c283',YEL,'#e2574c'][i],ST);
  o+=fig(-230,96,{s:0.5,c:OR,face:'grin',look:1,ra:120,rf:165+sin(lt*8)*16,hair:'cap',dir:1});
  return o;}},

/* ---------- export ---------- */
plane:{tone:'warm',draw({lt}){
  const p=ease((lt-1.8)/3.2),px=-60+p*250,py=96-p*p*230,rot=-p*22;let o=ground(152,250);
  o+=rc(-270,30,130,120,0,'#c5cad4',ST)+`<path d="M-270 30 l32 -26 v26 l32 -26 v26 l32 -26 v26Z" fill="#8a91a1" ${ST}/>`+rc(-236,90,36,60,0,'#7a4b2b',ST)+rc(-186,70,30,24,2,'#d6ebff',SS(INK,3));
  o+=ln(-130,148,270,148,SS('#8a91a1',6));
  const load=cl(lt/1.8);
  for(let i=0;i<3;i++){const q=cl(load*3-i),x=-120+q*70;if(q<1)o+=box(x,146,0.75,[OR,SKY,YEL][i]);}
  o+=`<g transform="translate(${f1(px)} ${f1(py)}) rotate(${f1(rot)})"><path d="M-90 0 q0 -26 30 -26 h90 q50 4 60 26 q-10 18 -60 20 h-90 q-30 0 -30 -20Z" fill="#fff" ${ST}/><path d="M-84 -18 l-20 -44 h24 l26 38Z" fill="${OR}" ${ST}/><path d="M-10 8 l-40 46 h28 l52 -44Z" fill="${OR}" ${ST}/>`;
  for(let i=0;i<4;i++)o+=ci(-30+i*24,-8,5,'#d6ebff',SS(INK,2.5));
  o+=`</g>`;
  o+=ci(215,-110,44,'#7cc4f2',ST)+`<path d="M190 -130 q14 -12 28 -2 q-4 14 -18 12Z M214 -98 q16 -8 26 6 q-10 12 -24 4Z" fill="#63c283" ${SS(INK,2.5)}/>`;
  if(p>0.1)for(let i=0;i<3;i++)o+=ci(px-110-i*26,py+12+i*4,6-i*1.5,'#c3c9d6',`opacity="${f1(0.7-i*0.2)}"`);
  return o;}},

/* ---------- transport ---------- */
truck:{tone:'green',draw({lt,k}){
  const p=k>=1?1:ease(lt/5),x=-190+p*215,sun=p;let o='';
  o+=ci(-200+sun*200,-150+Math.abs(sun-1)*50,22,YEL,SS(INK,3));
  o+=`<path d="M-270 120 q40 -70 80 -20 q30 -40 60 20Z" fill="#b9d6b0" ${SS(INK,3)}/>`+`<path d="M-250 120 v-30 l20 -18 l20 18 v30Z" fill="#fff" ${SS(INK,3)}/>`;
  o+=rc(170,20,40,100,0,'#c5cad4',ST)+rc(215,-20,46,140,0,'#d9dee8',ST)+rc(120,60,90,60,4,'#fff',ST);
  for(let i=0;i<4;i++)o+=`<path d="M${120+i*22.5} 60 h22.5 v14 q-11 9 -22.5 0Z" fill="${i%2?'#fff':OR}" ${SS(INK,2.5)}/>`;
  o+=rc(-280,120,560,36,0,'#8a91a1')+ln(-270,138,270,138,SS('#fff',4,'stroke-dasharray="18 18"'));
  const b=sin(lt*14)*(p<1?1.2:0);
  o+=`<g transform="translate(${f1(x)} ${f1(126+b)})">`+rc(-70,-62,96,54,4,'#fff',ST)+`<path d="M26 -44 h30 l18 20 v16 h-48Z" fill="${OR}" ${ST}/>`+rc(34,-38,20,14,2,'#d6ebff',SS(INK,2.5));
  [[-52,'#63c283'],[-30,'#e2574c'],[-8,'#63c283']].forEach(([cx,c])=>{o+=ci(cx,-70,11,c,SS(INK,2.5));});
  o+=ci(-44,-4,13,INK)+ci(-44,-4,5,'#c3c9d6')+ci(44,-4,13,INK)+ci(44,-4,5,'#c3c9d6')+`</g>`;
  if(k>=1){o+=`<g transform="translate(-120 126)">`+rc(-70,-66,140,58,10,SKY,ST)+rc(-58,-56,26,22,3,'#d6ebff',SS(INK,2.5))+rc(-24,-56,26,22,3,'#d6ebff',SS(INK,2.5))+rc(10,-56,26,22,3,'#d6ebff',SS(INK,2.5))+ci(-40,-4,12,INK)+ci(40,-4,12,INK)+`</g>`;}
  return o;}},

/* ---------- portable ---------- */
fan:{tone:'warm',draw({lt,k,st}){
  const s=sin(lt*6);let o=ground(150,200);
  o+=ci(-190,-120,30,YEL,SS(INK,3));for(let i=0;i<8;i++){const a=i*PI/4+lt*0.4;o+=ln(-190+cos(a)*40,-120+sin(a)*40,-190+cos(a)*54,-120+sin(a)*54,SS(YEL,4));}
  o+=fig(-20,150,{c:SKY,face:'smile',look:1,ll:s*18,rl:-s*18,la:-s*20,ra:60,rf:150,hair:'bob'});
  const h=armPts(1,60,150),hx=-20+h[2][0],hy=150+h[2][1];
  o+=rc(hx-5,hy-6,10,34,4,NAVY,SS(INK,3))+ci(hx,hy-28,24,'#fff',`fill-opacity=".6" `+SS(INK,3.5));
  for(let i=0;i<3;i++)o+=`<path d="M0 0 q14 -8 20 4 q-12 6 -20 -4Z" fill="${OR}" ${SS(INK,2)} transform="translate(${f1(hx)} ${f1(hy-28)}) rotate(${f1(lt*900+i*120)})"/>`;
  for(let i=0;i<3;i++){const p=(lt*1.4+i/3)%1;o+=`<path d="M${f1(hx-30-p*30)} ${f1(hy-44+i*14)} q-8 -5 -16 0" fill="none" ${SS('#8fb0d8',3)} opacity="${f1(sin(p*PI))}"/>`;}
  if(k>=1){const p=ease(st[1]/0.4);o+=`<g opacity="${f1(p)}" transform="translate(150 ${f1(20-p*10)})">`+rc(-30,-50,60,100,10,'#fff',ST)+rc(-20,20,40,14,3,'#63c283')+`<path d="M4 -34 l-16 26 h12 l-6 22 l18 -28 h-12Z" fill="${YEL}" ${SS(INK,2.5)}/>`+`</g>`+sparkle(196,-50,10*p,YEL);}
  return o;}},

/* ---------- porter ---------- */
bellhop:{tone:'warm',draw({lt}){
  const go=ease((lt-1.6)/3.4),x=-150+go*200,s=go>0&&go<1?sin(lt*7):0;let o=ground(152,250);
  o+=rc(120,-150,150,300,0,'#fff3d9',ST)+rc(160,-10,70,160,6,'#7a4b2b',ST)+ci(174,74,4,YEL)+rc(140,-110,110,40,6,NAVY,ST)+`<text x="195" y="-82" font-size="22" font-weight="800" font-family="${LAT}" fill="${YEL}" text-anchor="middle">HOTEL</text>`;
  o+=fig(-240+go*120,150,{c:OR,face:'smile',look:1,hair:'bob',ll:s*14,rl:-s*14,ra:lt<1.6?70:12,rf:lt<1.6?100:12});
  o+=fig(x,150,{c:'#e2574c',hair:'cap',hc:'#e2574c',dir:1,look:1,face:'grin',ll:s*18,rl:-s*18,ra:60,rf:95,la:10});
  const cx=x+86;
  o+=`<path d="M${f1(cx-34)} 130 h76 M${f1(cx-34)} 130 v-150 q0 -16 16 -16 h44 q16 0 16 16 v150" fill="none" ${SS(YEL,5)}/>`+ci(cx-22,140,9,INK)+ci(cx+30,140,9,INK);
  o+=suitcase(cx-10,128,SKY,0.9)+suitcase(cx+18,128,'#f0a6b6',0.7)+suitcase(cx+2,78,'#63c283',0.6);
  return o;}},

/* ---------- support ---------- */
shoulders:{tone:'green',draw({lt,k,st}){
  const up=ease((lt-1)/1.2),reach=ease((lt-2.6)/0.8);let o=ground(152,230);
  o+=ln(150,150,150,-40,SS('#a57444',14))+ci(150,-90,70,'#63c283',ST)+ci(100,-60,44,'#63c283',ST)+ci(200,-56,46,'#63c283',ST);
  const got=k>=1,kx=got?70:120,ky=got?-150:-130+sin(lt*3)*3;
  o+=`<path d="M${kx} ${ky} l-24 -30 l-20 30 l20 36Z" fill="${OR}" ${ST} transform="translate(-20 0)"/>`+`<path d="M${kx-44} ${ky+36} q-10 20 4 34" fill="none" ${SS(INK,2.5)}/>`;
  o+=fig(40,150,{c:NAVY,face:'flat',look:0,la:150*up+12*(1-up),lf:200*up+12*(1-up),ra:150*up+12*(1-up),rf:200*up+12*(1-up),hair:'cap',dir:1});
  const ty=150-up*174;
  o+=fig(40+(1-up)*-110,ty,{s:0.86,c:OR,face:got?'grin':'o',look:1,hair:'bob',ra:60+reach*100,rf:60+reach*150,la:20});
  for(const x of[14,66]){const p=(lt*0.9+x/100)%1;o+=arrow(x-56*(x<40?1:-1),100-p*26,x-56*(x<40?1:-1),50-p*26,OR,6,sin(p*PI)*up);}
  if(got){const p=ease(st[1]/0.4);o+=sparkle(-50,-120,12*p,YEL)+sparkle(-90,-20,9*p,YEL)+`<path d="M-120 -80 q-18 -14 -8 -24 q7 -4 8 5 q1 -9 8 -5 q10 10 -8 24Z" fill="#e2574c" ${SS(INK,2.5)} opacity="${f1(p)}"/>`;}
  return o;}},

/* ---------- report ---------- */
boss:{tone:'blue',draw({lt,k,st}){
  const run=ease(lt/2.4),x=-260+run*170,s=run<1?sin(lt*10):0,tell=run>=1;let o=ground(152,250);
  o+=rc(40,60,190,12,4,'#c79a6b',ST)+ln(60,72,60,150)+ln(210,72,210,150);
  o+=fig(150,150,{c:NAVY,face:tell?'smile':'flat',look:-1,hair:'cap',dir:-1,la:tell?40:12,lf:tell?110:12});
  o+=rc(60,24,34,36,3,'#fff',SS(INK,3))+ln(66,34,88,34,SS('#b9bdc9',2))+ln(66,42,88,42,SS('#b9bdc9',2));
  if(k<1){
    o+=fig(x,150,{c:OR,face:tell?'grin':'o',look:1,hair:'bob',ll:s*24,rl:-s*24,la:-s*24,ra:70,rf:120,lean:run<1?8:0});
    const h=armPts(1,70,120),hx=x+h[2][0],hy=150+h[2][1];
    o+=rc(hx-4,hy-44,40,50,3,'#fff',SS(INK,3))+pl([[hx+2,hy-6],[hx+12,hy-20],[hx+20,hy-14],[hx+32,hy-34]],SS(OR,3));
    if(tell){for(let i=0;i<3;i++){const p=(lt*0.8+i/3)%1;o+=`<path d="M${f1(x+40+p*26)} ${-52+i*14} q8 5 0 10" fill="none" ${SS(OR,3)} opacity="${f1(sin(p*PI))}"/>`;}
      o+=rc(-250,-150,150,96,6,'#fff',ST);[30,52,40,70].forEach((h2,i)=>{o+=rc(-234+i*32,-62-h2*ease((lt-2.6-i*0.2)/0.5),20,h2*ease((lt-2.6-i*0.2)/0.5),2,i===3?OR:SKY);});}
    else for(let i=0;i<3;i++)o+=ln(x-50-i*14,20+i*40,x-90-i*14,20+i*40,SS('#8fb0d8',3.5));
  }else{const p=ease(st[1]/0.4);
    o+=fig(-90,150,{c:OR,face:'grin',look:-1,hair:'bob',la:60,lf:150,ra:14});
    const h=armPts(-1,60,150),hx=-90+h[2][0],hy=150+h[2][1];
    o+=ln(hx,hy,hx,hy-22,SS(INK,5))+ci(hx,hy-32,12,'#555b6e',ST);
    o+=`<g opacity="${f1(p)}">`+rc(-262,-130,74,34,6,'#e2574c',SS(INK,3))+ci(-246,-113,5,'#fff')+`<text x="-216" y="-106" font-size="18" font-weight="800" font-family="${LAT}" fill="#fff" text-anchor="middle">LIVE</text>`+rc(-270,-60,70,50,6,'#333a55',ST)+ci(-235,-35,14,'#d6ebff',SS(INK,3))+ln(-250,-10,-262,150)+ln(-220,-10,-208,150)+`</g>`;}
  return o;}},

/* ---------- sport ---------- */
play:{tone:'green',draw({lt}){
  const out=lt>1.8,go=ease((lt-1.8)/1.4);let o=ground(152,250);
  o+=rc(-260,50,140,12,4,'#c79a6b',ST)+ln(-245,62,-245,150)+ln(-135,62,-135,150);
  const lid=out?ease((lt-1.2)/0.5):ease((lt-1.2)/0.5);
  o+=rc(-225,40,70,10,3,'#555b6e',ST)+`<path d="M-225 40 l${f1(-8+lid*8)} ${f1(-46+lid*42)} h70 l8 ${f1(46-lid*42)}Z" fill="#333a55" ${ST}/>`;
  o+=rc(40,90,230,62,10,'#8fcf8a',SS(INK,3))+`<path d="M232 90 v-70 h34 v70" fill="none" ${SS('#fff',5)}/>`;
  const x=-110+go*200,s=go<1?sin(lt*9):0,kick=go>=1?Math.max(0,sin((lt-3.2)*3.2)):0;
  o+=fig(x,150,{c:OR,face:go>0.2?'grin':'flat',look:1,hair:'bob',ll:s*22,rl:-s*22+kick*-50,la:-s*22,ra:s*22});
  const bp=go>=1?((lt-3.2)*0.51)%1:0,bx=x+40+bp*110,by=140-sin(bp*PI)*70;
  o+=`<ellipse cx="${f1(bx)}" cy="150" rx="11" ry="3" fill="#000" opacity=".15"/>`+ci(bx,by,12,'#fff',SS(INK,3))+`<path d="M${f1(bx-5)} ${f1(by-2)} l5 -4 l5 4 l-2 6 h-6Z" fill="${INK}"/>`;
  if(go>0&&go<1)for(let i=0;i<3;i++)o+=ln(x-46-i*12,30+i*36,x-80-i*12,30+i*36,SS('#8fb0d8',3.5));
  return o;}},
};
