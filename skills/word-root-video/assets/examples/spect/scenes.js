/* spect 一期的插画：SCENES[场景名]={tone, draw({lt,st,k})} */
/* ===== spect 一期的插画 ===== */
function eyeI(x,y,s,px,py,bl=1,col=NAVY){return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><g transform="scale(1 ${f1(Math.max(0.08,bl)*100)/100})"><path d="M-60 0 Q0 -50 60 0 Q0 50 -60 0Z" fill="#fff" ${ST}/>`+ci(px,py,21,col,SS(INK,3))+ci(px,py,9,INK)+ci(px-6,py-7,4,'#fff')+`</g></g>`;}
const blink=lt=>{const c=lt%3.1;return c>2.9?1-sin((c-2.9)/0.2*PI):1;};

const SCENES={
/* ---------- 开场 ---------- */
eye:{tone:'warm',draw({lt}){
  let o='';
  for(let i=0;i<7;i++){const a=rad(-150+i*20);o+=ln(cos(a)*128,sin(a)*100-6,cos(a)*158,sin(a)*126-6,SS(INK,5));}
  o+=eyeI(0,0,2.2,sin(lt*1.3)*22,cos(lt*0.9)*7,blink(lt),OR);
  o+=sparkle(170,-110,12+sin(lt*4)*3,YEL)+sparkle(-185,90,9+cos(lt*4)*3,YEL);
  return o;}},
binoc:{tone:'blue',draw({lt}){
  const sw=sin(lt*1.2),look=sw;let o=ground(150,150);
  o+=fig(-40,150,{c:OR,la:150,lf:200,ra:150,rf:200,look,hair:'cap',dir:sw>0?1:-1,face:'smile'});
  const bx=-40+look*12,by=-24;
  o+=rc(bx-24,by-10,20,22,5,NAVY,SS(INK,3))+rc(bx+4,by-10,20,22,5,NAVY,SS(INK,3))+rc(bx-6,by-4,12,8,2,NAVY,SS(INK,2.5));
  const d=sw>=0?1:-1,k=Math.abs(sw);
  o+=`<path d="M${f1(bx+d*26)} ${by} L${f1(bx+d*(60+150*k))} ${f1(by-70)} L${f1(bx+d*(60+150*k))} ${f1(by+50)}Z" fill="${YEL}" opacity="${f1(0.15+0.3*k)}"/>`;
  o+=`<path d="M150 80 l22 -50 l22 50Z M180 80 l26 -70 l26 70Z" fill="#63c283" ${SS(INK,3)}/>`+ci(-200,-90,16,YEL,SS(INK,3))+`<path d="M-250 60 q20 -22 40 0 q14 -14 30 0Z" fill="#fff" ${SS(INK,3)}/>`;
  return o;}},

/* ---------- 前缀示意 ---------- */
d_in:{tone:'blue',draw({lt}){
  const d='M-110 -30 Q20 -150 105 10';let o='';
  o+=`<path d="M40 30 L170 30 L160 130 L50 130Z" fill="#d2a46c" ${ST}/><path d="M40 30 L20 -4 M170 30 L192 -2" fill="none" ${ST}/>`;
  o+=track(d,lt,2.2)+eyeI(-170,-20,0.9,12,6,blink(lt));
  o+=`<text x="105" y="95" font-size="22" font-weight="800" font-family="${LAT}" fill="#fff" text-anchor="middle">in</text>`;
  return o;}},
d_ex:{tone:'warm',draw({lt}){
  let o=rc(-230,-80,170,170,12,'#fff',ST)+eyeI(-145,5,0.9,14,0,blink(lt));
  [[-28],[0],[28]].forEach(([ang],i)=>{const p=(lt*0.55+i/3)%1,a=rad(ang),r1=20+60*p,r2=r1+70;o+=arrow(-50+cos(a)*r1,5+sin(a)*r1,-50+cos(a)*r2,5+sin(a)*r2,OR,7,sin(p*PI));});
  o+=`<text x="150" y="16" font-size="40" font-weight="800" font-family="${LAT}" fill="${NAVY}" text-anchor="middle" opacity=".25">?</text>`;
  return o;}},
d_re:{tone:'blue',draw({lt}){
  const d='M-210 75 L90 75 A75 75 0 0 0 90 -75 L-190 -75';let o='';
  o+=`<path d="${d}" fill="none" ${SS('#c3c9d6',18)}/>`+ahead(-208,-75,180,OR,16);
  const p=(lt/2.8)%1,a=PT(d,p);o+=eyeI(a.x,a.y,0.5,p>0.5?-14:14,0,1,OR);
  o+=`<text x="-60" y="112" font-size="18" font-weight="700" font-family="${CJK}" fill="#7d8494" text-anchor="middle">去 →</text><text x="-60" y="-98" font-size="18" font-weight="700" font-family="${CJK}" fill="${OR}" text-anchor="middle">← 回</text>`;
  return o;}},
d_sub:{tone:'grey',draw({lt}){
  const d='M-120 95 Q-40 90 30 20 Q70 -30 120 -70';let o='';
  o+=rc(-240,8,300,12,4,'#c79a6b',SS(INK,3))+ln(-220,20,-220,150)+ln(40,20,40,150);
  o+=ci(150,-90,30,'#fff',ST)+`<text x="150" y="-76" font-size="38" font-weight="800" font-family="${LAT}" fill="${OR}" text-anchor="middle">?</text>`;
  o+=track(d,lt,2.2,OR,9)+eyeI(-165,100,0.8,14,-10,blink(lt));
  return o;}},
d_pro:{tone:'green',draw({lt}){
  let o=`<path d="M-80 150 L60 -60 L110 -60 L250 150Z" fill="#c9cfda"/>`+ln(85,-50,85,-20,SS('#fff',5))+ln(85,10,85,50,SS('#fff',6))+ln(85,85,85,140,SS('#fff',7));
  o+=ci(85,-95,26,YEL,SS(INK,3))+eyeI(-180,40,0.9,16,-6,blink(lt));
  for(let i=0;i<3;i++){const p=(lt*0.5+i/3)%1;o+=arrow(-110+p*90,30-p*40,-50+p*90,4-p*40,OR,7,sin(p*PI));}
  return o;}},
d_per:{tone:'warm',draw({lt}){
  const d='M-110 10 L200 10';let o='';
  o+=sparkle(225,10,20,YEL)+track(d,lt,2.2);
  o+=rc(20,-110,36,240,6,'#b9bdc9',`opacity=".55" `+SS(INK,3,'stroke-dasharray="6 8"'));
  o+=eyeI(-175,10,0.9,16,0,blink(lt));
  return o;}},
d_ator:{tone:'green',draw({lt}){
  let o=ground(150,90)+eyeI(-150,-10,0.9,14+sin(lt*2)*4,0,blink(lt),OR);
  o+=`<text x="-45" y="6" font-size="50" font-weight="500" font-family="${LAT}" fill="#b9bdc9" text-anchor="middle">+</text>`;
  o+=fig(80,150,{c:NAVY,look:-1,face:'smile',hair:'cap',dir:-1});
  o+=rc(150,-30,84,36,18,'#fff',SS(NAVY,2.5))+`<text x="192" y="-5" font-size="19" font-weight="800" font-family="${LAT}" fill="${NAVY}" text-anchor="middle">-ator</text>`;
  return o;}},
d_retro:{tone:'warm',draw({lt}){
  let o=eyeI(150,10,0.9,-16,0,blink(lt));
  for(let i=0;i<3;i++){const p=(lt*0.5+i/3)%1;o+=arrow(70-p*110,10,10-p*110,10,OR,7,sin(p*PI));}
  o+=ci(-170,10,48,'#fff',ST)+ln(-170,10,-170+sin(-lt*2.4)*30,10-cos(-lt*2.4)*30,SS(INK,4))+ln(-170,10,-170+sin(-lt*0.4)*20,10-cos(-lt*0.4)*20,SS(OR,5))+ci(-170,10,4,INK);
  o+=`<path d="M-228 -38 A70 70 0 0 1 -170 -62" fill="none" ${SS(OR,4)}/>`+ahead(-232,-34,120,OR,9);
  return o;}},

/* ---------- inspect ---------- */
suitcase:{tone:'blue',draw({lt}){
  let o=ground(152,250)+rc(-150,70,300,14,4,'#c79a6b',ST)+ln(-130,84,-130,150)+ln(130,84,130,150);
  o+=`<path d="M-70 0 L70 0 L84 -62 L-56 -62Z" fill="#f0a6b6" ${ST}/>`;
  const items=[['#fff','M-14 -10 h28 l8 8 l-8 6 v18 h-28 v-18 l-8 -6Z'],[SKY,'M-7 -18 h14 v8 q8 4 8 12 v18 h-30 v-18 q0 -8 8 -12Z'],[YEL,'M-16 4 a14 12 0 1 0 28 0 a14 12 0 1 0 -28 0 M8 -8 a8 8 0 1 0 16 0 a8 8 0 1 0 -16 0']];
  items.forEach(([c,d],i)=>{const p=ease((lt-0.8-i*1.5)/0.6),x=-60+i*62,y=20-p*(95+i*8)+sin(lt*2+i)*4;o+=`<g opacity="${f1(p)}" transform="translate(${x} ${f1(y)})"><path d="${d}" fill="${c}" ${SS(INK,3)}/></g>`;});
  o+=rc(-70,0,140,70,10,'#e77f96',ST)+ln(-70,22,70,22,SS(INK,3))+rc(-12,14,24,14,3,YEL,SS(INK,2.5));
  o+=fig(-215,150,{c:NAVY,hair:'cap',dir:1,look:1,face:'flat',ra:75,rf:105});
  const mx=-125+sin(lt*1.6)*45+50,my=-50+cos(lt*1.1)*14;
  o+=ln(-158,24,mx-14,my+16,SS('#a57444',5))+ci(mx,my,22,'#d6ebff',`fill-opacity=".6" `+SS(INK,4));
  o+=fig(215,150,{c:OR,hair:'bob',look:-1,face:'o',la:30,lf:-20});
  o+=`<path d="M246 -40 q8 10 0 16 q-8 -6 0 -16Z" fill="#7cc4f2"/>`;
  return o;}},

/* ---------- expect ---------- */
window:{tone:'warm',draw({lt,k,st}){
  const got=k>=1,arr=got?1:ease((lt-4.6)/1.6);let o=ground(152,240);
  o+=`<clipPath id="cw"><rect x="30" y="-160" width="210" height="190"/></clipPath>`+rc(30,-160,210,190,6,'#bfe0ff',ST);
  o+=`<g clip-path="url(#cw)">`+rc(30,-10,210,40,0,'#8a91a1')+`<path d="M40 -10 v-60 h40 v60 M95 -10 v-90 h45 v90" fill="#fff" ${SS(INK,3)}/>`+ci(205,-125,15,YEL);
  const vx=300-arr*190;
  o+=`<g transform="translate(${f1(vx)} 12)">`+rc(-34,-40,56,30,5,OR,SS(INK,3))+rc(22,-30,22,20,4,'#fff',SS(INK,3))+ci(-18,-8,8,INK)+ci(26,-8,8,INK)+`</g></g>`;
  o+=ln(135,-160,135,30,SS(INK,3))+ln(30,-65,240,-65,SS(INK,3))+rc(20,30,230,10,3,'#fff',SS(INK,3));
  o+=ci(-190,-110,30,'#fff',ST)+ln(-190,-110,-190+sin(lt*3)*20,-110-cos(lt*3)*20,SS(OR,4))+ln(-190,-110,-190+sin(lt*0.4)*13,-110-cos(lt*0.4)*13,SS(INK,4));
  if(!got){const peek=Math.max(0,sin(lt*2.2));
    o+=fig(-60+peek*22,150,{c:SKY,look:1,face:'o',lean:peek*9,ra:20+peek*120,rf:40+peek*150,hair:'bob'});
    o+=bubble(-110,-70,'怎么还不来…',{fill:'#fff',tail:1,op:ease((lt-1)/0.3)});
  }else{const p=ease(st[1]/0.4);
    o+=fig(-60,150,{c:SKY,look:0,face:'grin',hair:'bob',la:35,lf:100,ra:35,rf:100});
    o+=`<g transform="translate(-60 ${f1(30-p*8)})">`+rc(-30,-26,60,48,4,'#d2a46c',SS(INK,3.5))+ln(0,-26,0,22,SS(OR,5))+ln(-30,-4,30,-4,SS(OR,5))+`</g>`;
    o+=sparkle(-120,-40,12*p,YEL)+sparkle(0,-70,10*p,YEL)+sparkle(-10,60,8*p,YEL);}
  return o;}},

/* ---------- respect ---------- */
hero:{tone:'warm',draw({lt,k}){
  const fx=k>=1?215:Math.min(215,-270+lt*72),ox=-20,look=cl((fx-ox)/70,-1,1),passed=fx>ox+50,s=fx<215?sin(lt*7):0;
  let o=ground(152,250);
  o+=`<path d="M-270 150 v-120 h70 v120 M-250 0 v-18 M-220 0 v-18" fill="#e3e6ee" ${SS(INK,3)} opacity=".7"/>`;
  for(let i=0;i<3;i++){const p=(lt*0.4+i/3)%1;o+=ci(-236+sin(p*6+i)*10,-30-p*70,10+p*12,'#9aa0b4',`opacity="${f1((1-p)*0.5)}"`);}
  o+=fig(ox,150,{c:SKY,look,face:passed?'smile':'o',hair:'bob',ra:passed?150:12,rf:passed?215:12});
  o+=fig(fx,150,{c:'#e2574c',hair:'cap',hc:YEL,dir:1,look:1,face:'smile',ll:s*20,rl:-s*20,la:-s*22,ra:s*22});
  o+=ln(fx-10,-16,fx-4,-10,SS('#555b6e',3))+ln(fx+6,-30,fx+11,-25,SS('#555b6e',3));
  if(passed){const p=ease((fx-ox-50)/60);o+=sparkle(ox-40,-70,11*p,YEL)+sparkle(ox+46,-96,9*p,YEL)+`<path d="M${ox+18} -92 A60 60 0 0 1 ${ox+92} -70" fill="none" ${SS(OR,4,'stroke-dasharray="3 9"')} opacity="${f1(p)}"/>`;}
  return o;}},

/* ---------- suspect ---------- */
fishcat:{tone:'warm',draw({lt,k}){
  let o=ground(152,250)+rc(-100,52,170,11,4,'#c79a6b',ST)+ln(-88,63,-88,150)+ln(58,63,58,150);
  o+=`<ellipse cx="-15" cy="47" rx="56" ry="9" fill="#fff" ${SS(INK,3)}/>`+ln(-45,40,10,40,SS(INK,3));
  for(let i=0;i<4;i++)o+=ln(-32+i*11,33,-32+i*11,47,SS(INK,2.5));
  o+=`<path d="M10 40 l14 -9 v18Z M-45 40 l-12 -7 v14Z" fill="#fff" ${SS(INK,2.5)}/>`;
  if(k>=1){const p=ease((lt>0?1:0));o+=`<ellipse cx="170" cy="70" rx="86" ry="100" fill="${YEL}" opacity=".35"/>`;}
  o+=cat(170,150,1,lt,0);
  const tg=Math.max(0,sin(lt*5));o+=`<path d="M${194+9-5} 70 q5 ${f1(6+tg*8)} 10 0Z" fill="#f0a6b6" ${SS(INK,2)}/>`;
  o+=fig(-200,150,{c:NAVY,look:1,face:'flat',lean:6,ra:150,rf:-150,la:14});
  o+=ln(-203,-32,-189,-30,SS(INK,3))+ln(-181,-30,-169,-32,SS(INK,3));
  const q=0.5+0.5*sin(lt*3);o+=`<text x="-150" y="${f1(-70-q*6)}" font-size="34" font-weight="800" font-family="${LAT}" fill="${OR}">?</text>`;
  o+=ln(-165,-20,100,40,SS(OR,3,`stroke-dasharray="3 10" opacity="${f1(0.4+q*0.5)}"`));
  if(k>=1)o+=rc(118,-92,104,34,17,OR,SS(INK,3))+`<text x="170" y="-69" font-size="17" font-weight="800" font-family="${LAT}" fill="#fff" text-anchor="middle">SUSPECT</text>`;
  return o;}},

/* ---------- prospect ---------- */
summit:{tone:'blue',draw({lt,k}){
  const sun=ease(lt/5);let o='';
  o+=ci(170,40-sun*120,34,YEL,SS(INK,3));
  for(let i=0;i<8;i++){const a=i*PI/4+lt*0.3;o+=ln(170+cos(a)*44,40-sun*120+sin(a)*44,170+cos(a)*58,40-sun*120+sin(a)*58,SS(YEL,4,`opacity="${f1(sun)}"`));}
  o+=`<path d="M40 150 q60 -70 120 -40 q60 -40 130 40Z" fill="#b9d6b0" ${SS(INK,3)}/>`;
  o+=`<path d="M70 150 q30 -30 70 -34 q50 -6 40 -30 q-8 -18 30 -26" fill="none" ${SS('#fff',7)}/><path d="M70 150 q30 -30 70 -34 q50 -6 40 -30 q-8 -18 30 -26" fill="none" ${SS(OR,2.5,'stroke-dasharray="6 9"')}/>`;
  o+=`<path d="M-290 150 L-150 -30 L-60 60 L-10 150Z" fill="#8fa3c4" ${ST}/><path d="M-150 -30 l-26 34 l20 -8 l10 14 l14 -14 l12 4Z" fill="#fff" ${SS(INK,3)}/>`;
  o+=fig(-150,-30,{s:0.78,c:OR,look:1,face:'smile',hair:'cap',dir:1,ra:150,rf:232,la:20});
  o+=`<path d="M-250 -120 q22 -24 44 0 q16 -14 32 0Z" fill="#fff" ${SS(INK,3)} transform="translate(${f1(sin(lt*0.5)*14)} 0)"/>`;
  for(let i=0;i<3;i++){const p=(lt*0.5+i/3)%1;o+=arrow(-100+p*70,-135+p*14,-50+p*70,-125+p*14,OR,6,sin(p*PI));}
  if(k>=1){o+=`<g transform="translate(236 46)">`+rc(-20,-13,40,28,5,NAVY,SS(INK,3))+`<path d="M-8 -13 v-7 h16 v7" fill="none" ${SS(INK,3)}/>`+rc(-4,-3,8,7,2,YEL)+`</g>`+sparkle(262,20,9,YEL);}
  return o;}},

/* ---------- perspective ---------- */
sixnine:{tone:'green',draw({lt,k,st}){
  let o=`<ellipse cx="0" cy="112" rx="235" ry="46" fill="#fff" ${SS(INK,3)}/>`;
  o+=`<g transform="translate(0 112) scale(1 0.5) rotate(90)"><text y="52" font-size="150" font-weight="800" font-family="${LAT}" fill="${NAVY}" text-anchor="middle">6</text></g>`;
  const a=lt>1.2,b=lt>2.6;
  o+=fig(-215,150,{c:OR,look:1,face:a?'grin':'o',hair:'bob',ra:a?70:12,rf:a?110:12});
  o+=fig(215,150,{c:SKY,look:-1,face:b?'grin':'o',hair:'cap',dir:-1,la:b?70:12,lf:b?110:12});
  o+=bubble(-150,-90,'是 6！',{fill:'#fff',tail:-1,size:20,op:ease((lt-1.2)/0.25)});
  o+=bubble(150,-90,'是 9！',{fill:OR,tc:'#fff',tail:1,size:20,op:ease((lt-2.6)/0.25)});
  if(k>=1){const p=ease(st[1]/0.4);o+=`<g opacity="${f1(p)}">`+ln(-185,-10,-40,95,SS(OR,3,'stroke-dasharray="4 9"'))+ln(185,-10,40,95,SS(NAVY,3,'stroke-dasharray="4 9"'))
    +`<path d="M-70 -150 A120 60 0 0 1 70 -150" fill="none" ${SS(INK,3.5)}/>`+ahead(74,-146,50,INK,9)+ahead(-74,-146,130,INK,9)+`</g>`;}
  return o;}},

/* ---------- spectator ---------- */
stadium:{tone:'green',draw({lt}){
  const bx=sin(lt*1.25)*215,by=112-Math.abs(cos(lt*1.25))*46;let o='';
  const cols=[OR,SKY,NAVY,YEL,'#e2574c','#63c283','#f0a6b6'];
  for(let r=0;r<3;r++){const y=-110+r*62;o+=rc(-250,y+26,500,36,6,r%2?'#d9dee8':'#c9cfda',SS(INK,2.5));
    for(let i=0;i<7-(r%2);i++){const x=-210+i*70+(r%2)*35,dx=cl((bx-x)/140,-1,1)*5,hop=Math.max(0,sin(lt*6+i+r))*((Math.abs(bx)>190)?5:0);
      o+=rc(x-15,y+6-hop,30,34,9,cols[(i+r*3)%7],SS(INK,3))+ci(x,y-10-hop,17,'#fff',SS(INK,3))+ci(x-6+dx,y-12-hop,2.5,INK)+ci(x+6+dx,y-12-hop,2.5,INK)+`<path d="M${f1(x-5+dx)} ${f1(y-3-hop)} q5 5 10 0" fill="none" ${SS(INK,2.2)}/>`;}}
  o+=rc(-260,92,520,60,8,'#8fcf8a',SS(INK,3))+ln(0,92,0,152,SS('#fff',4))+`<ellipse cx="0" cy="122" rx="40" ry="20" fill="none" ${SS('#fff',4)}/>`;
  o+=`<ellipse cx="${f1(bx)}" cy="146" rx="12" ry="3.5" fill="#000" opacity=".18"/>`+ci(bx,by,12,'#fff',SS(INK,3))+`<path d="M${f1(bx-5)} ${f1(by-2)} l5 -4 l5 4 l-2 6 h-6Z" fill="${INK}"/>`;
  return o;}},

/* ---------- retrospect ---------- */
album:{tone:'warm',draw({lt,k,st}){
  let o=ground(152,250)+rc(-70,70,250,13,4,'#c79a6b',ST)+ln(-50,83,-50,150)+ln(160,83,160,150);
  o+=fig(-160,150,{c:NAVY,look:1,face:'smile',hair:'phones',ra:60,rf:100});
  const fl=(lt*0.55)%1;
  o+=`<path d="M-30 66 L55 54 L140 66 L140 30 L55 18 L-30 30Z" fill="#fff" ${ST}/>`+ln(55,18,55,54,SS(INK,3))+rc(-16,32,30,22,2,SKY,'transform="skewY(8)"')+rc(82,34,34,20,2,'#f0a6b6','transform="skewY(-8)"');
  o+=`<path d="M55 54 L${f1(55+85*cos(fl*PI))} ${f1(66-40*sin(fl*PI)-12*Math.abs(cos(fl*PI))+12)} L${f1(55+85*cos(fl*PI))} ${f1(30-40*sin(fl*PI)-12*Math.abs(cos(fl*PI))+12)} L55 18Z" fill="#fffaf0" ${SS(INK,3)}/>`;
  const ph=[['2015',SKY,'M-12 8 a12 12 0 0 1 24 0Z'],['2018',YEL,'M-14 -2 l14 -8 l14 8 l-14 8Z'],['2021','#63c283','M-12 10 l8 -16 l6 10 l4 -5 l6 11Z'],['2024','#f0a6b6','M0 10 q-18 -12 -8 -20 q6 -3 8 4 q2 -7 8 -4 q10 8 -8 20Z']];
  ph.forEach(([yr,c,d],i)=>{const p=ease((lt-0.5-i*0.9)/0.7),x=190-i*112,y=-80-p*30+sin(lt*1.6+i)*5-(i%2)*22;
    o+=`<g opacity="${f1(p)}" transform="translate(${x} ${f1(y)}) rotate(${(i%2?5:-5)})">`+rc(-34,-34,68,74,4,'#fff',SS(INK,3))+rc(-26,-26,52,42,2,c,'opacity=".45"')+`<path d="${d}" fill="${c}" ${SS(INK,2.5)} transform="translate(0 -6)"/><text y="32" font-size="14" font-weight="800" font-family="${LAT}" fill="${INK}" text-anchor="middle">${yr}</text></g>`;});
  for(let i=0;i<3;i++){const p=(lt*0.5+i/3)%1;o+=arrow(120-p*120-i*60,-170,70-p*120-i*60,-170,OR,5,sin(p*PI)*0.9);}
  if(k>=1)o+=bubble(-150,-78,'现在想想…',{fill:'#fff',tail:0,op:ease(st[1]/0.3)});
  return o;}},
};
