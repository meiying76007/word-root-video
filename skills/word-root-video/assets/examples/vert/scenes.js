/* vert 一期的插画：SCENES[场景名]={tone, draw({lt,st,k})} */
const SCENES={
/* ---------- 开场 ---------- */
top:{tone:'warm',draw({lt}){
  const wob=sin(lt*2.4)*7;let o=ground(120,120);
  o+=`<g transform="translate(0 118) rotate(${f1(wob)})"><path d="M0 0 L-70 -95 Q0 -130 70 -95Z" fill="${OR}" ${ST}/><ellipse cx="0" cy="-97" rx="70" ry="17" fill="#f6a35f" ${ST}/>`;
  for(let i=0;i<4;i++){const a=lt*9+i*PI/2,xx=cos(a)*50;if(sin(a)>0)o+=`<ellipse cx="${f1(xx)}" cy="${f1(-95+sin(a)*10)}" rx="${f1(9*sin(a))}" ry="4" fill="${NAVY}"/>`;}
  o+=ln(0,-112,0,-150)+ci(0,-152,8,YEL,ST)+`</g>`;
  for(let i=0;i<3;i++){const p=(lt*0.9+i/3)%1;o+=`<path d="M${f1(-110-p*30)} ${40-i*45} q${-20} 20 ${0} 40" fill="none" ${SS(NAVY,4)} opacity="${f1(sin(p*PI))}"/><path d="M${f1(110+p*30)} ${60-i*45} q20 -20 0 -40" fill="none" ${SS(NAVY,4)} opacity="${f1(sin(p*PI))}"/>`;}
  return o;}},
pinwheel:{tone:'blue',draw({lt}){
  let o=ground(150,150)+fig(-70,150,{c:OR,ra:55,rf:115,look:1,face:'grin'});
  o+=ln(4,40,4,-150,SS('#a57444',6));
  const cols=[OR,NAVY,YEL,SKY];
  o+=`<g transform="translate(4 -80) rotate(${f1(lt*150)})">`;
  for(let i=0;i<4;i++)o+=`<path d="M0 0 L0 -92 Q58 -74 48 -48Z" fill="${cols[i]}" ${ST} transform="rotate(${i*90})"/>`;
  o+=ci(0,0,9,'#fff',ST)+`</g>`;
  for(let i=0;i<3;i++){const p=(lt*0.5+i/3)%1;o+=ln(120+p*90,-150+i*40,160+p*90,-150+i*40,SS('#9bb7d6',3,`opacity="${f1(sin(p*PI))}"`));}
  o+=`<path d="M120 -10 A125 125 0 0 1 60 60" fill="none" ${SS(OR,5,'stroke-dasharray="2 12"')}/>`;
  return o;}},

/* ---------- 前缀示意 ---------- */
d_intro:{tone:'blue',draw({lt}){
  let o=ground(150,110)+fig(0,150,{c:NAVY,hair:'phones',face:'smile'});
  [[180,0],[0,0],[-90,-40]].forEach(([ang,dy],i)=>{const p=(lt*0.6+i/3)%1,r1=225-50*p,r2=r1-62,a=rad(ang);
    o+=arrow(cos(a)*r1,45+dy+sin(a)*r1*0.8,cos(a)*r2,45+dy+sin(a)*r2*0.8,OR,7,sin(p*PI));});
  o+=`<circle cx="0" cy="45" r="${f1(92+sin(lt*3)*3)}" fill="none" ${SS(OR,3,'stroke-dasharray="4 10" opacity=".6"')}/>`;
  return o;}},
d_extro:{tone:'warm',draw({lt}){
  let o=ground(150,110)+fig(0,150,{c:OR,hair:'bun',face:'grin',la:75,lf:120,ra:75,rf:120});
  [[180,0],[0,0],[-90,-50]].forEach(([ang,dy],i)=>{const p=(lt*0.6+i/3)%1,r1=95+50*p,r2=r1+62,a=rad(ang);
    o+=arrow(cos(a)*r1,35+dy+sin(a)*r1*0.8,cos(a)*r2,35+dy+sin(a)*r2*0.8,OR,7,sin(p*PI));});
  return o;}},
d_uni:{tone:'blue',draw({lt}){
  const p=ease((lt-0.5)/1.6),cols=[OR,NAVY,YEL,SKY,'#3aa76d'];let o='';
  o+=`<circle r="120" fill="none" ${SS(NAVY,3,`stroke-dasharray="4 10" opacity="${f1(p*0.6)}"`)}/>`;
  for(let i=0;i<10;i++){const a=i*PI/5+lt*0.7,sx=(rnd(i)-0.5)*460,sy=(rnd(i+20)-0.5)*300,x=sx+(cos(a)*120-sx)*p,y=sy+(sin(a)*120-sy)*p;
    o+=ci(x,y,13+rnd(i+40)*7,cols[i%5],SS(INK,3.5));}
  o+=`<g opacity="${f1(p)}">`+ci(0,0,50,'#fff',SS(NAVY,4))+`<text y="24" font-size="68" font-weight="800" font-family="${LAT}" fill="${OR}" text-anchor="middle">1</text></g>`;
  return o;}},
d_di:{tone:'green',draw({lt}){
  const up='M-240 30 L-50 30 Q30 30 80 -30 L200 -120',dn='M-240 30 L-50 30 Q30 30 80 90 L200 170';let o='';
  o+=`<path d="${up}" fill="none" ${SS('#c3c9d6',20)}/><path d="${dn}" fill="none" ${SS('#c3c9d6',20)}/>`;
  const p=(lt/2.6)%1,a=PT(up,p),b=PT(dn,p);
  o+=ahead(212,-129,-37,NAVY,13)+ahead(212,179,37,OR,13);
  o+=ci(a.x,a.y-(p<0.4?9:0),15,NAVY,SS(INK,3.5))+ci(b.x,b.y+(p<0.4?9:0),15,OR,SS(INK,3.5));
  return o;}},
d_a:{tone:'warm',draw({lt}){
  const d='M-240 70 L-90 70 Q-20 70 0 0 Q20 -80 110 -120 L215 -160';let o='';
  o+=ln(-90,70,120,70,SS('#c9c2b2',5,'stroke-dasharray="3 14"'));
  o+=`<path d="${d}" fill="none" ${SS('#e2c9a6',14)}/>`+ahead(226,-164,-21,OR,14);
  o+=ci(140,70,28,'#e2574c',SS(INK,3.5))+`<text x="140" y="83" font-size="36" font-weight="800" font-family="${LAT}" fill="#fff" text-anchor="middle">!</text>`;
  const p=(lt/2.4)%1,a=PT(d,p);o+=ci(a.x,a.y,16,OR,SS(INK,3.5));
  return o;}},
d_ad:{tone:'grey',draw({lt,k}){
  let o=ground(150,90)+fig(130,150,{c:SKY,face:k?'sad':'o',look:-1});
  const ds=['M-250 -120 Q-130 -130 -60 -60 Q-10 0 60 20','M-250 30 L60 40','M-240 160 Q-100 150 -30 110 Q20 80 60 60'];
  ds.forEach((d,i)=>{if(i&&!k)return;const p=(lt/2.2+i*0.3)%1,a=PT(d,p),e=PT(d,1);
    o+=`<path d="${d}" fill="none" ${SS('#c3c9d6',9)}/>`+ahead(e.x+10,e.y+(i===0?4:i===2?-3:1),e.ang,OR,14)+ci(a.x,a.y,12,OR,SS(INK,3));});
  return o;}},
d_re:{tone:'blue',draw({lt}){
  const d='M-210 75 L90 75 A75 75 0 0 0 90 -75 L-190 -75';let o='';
  o+=`<path d="${d}" fill="none" ${SS('#c3c9d6',18)}/>`+ahead(-208,-75,180,OR,16);
  const p=(lt/2.8)%1,a=PT(d,p);o+=ci(a.x,a.y,17,OR,SS(INK,3.5));
  o+=`<text x="-60" y="112" font-size="18" font-weight="700" font-family="${CJK}" fill="#7d8494" text-anchor="middle">去 →</text><text x="-60" y="-98" font-size="18" font-weight="700" font-family="${CJK}" fill="${OR}" text-anchor="middle">← 回</text>`;
  return o;}},
d_con:{tone:'warm',draw({lt}){
  const p=ease((sin(lt*1.5-PI/2)+1)/2*1.4-0.2);let o='';
  o+=`<g transform="rotate(${f1(lt*70)})"><path d="M0 -125 A125 125 0 1 1 -108 -62" fill="none" ${SS(NAVY,6)}/>${ahead(-108,-62,-60,NAVY,13)}</g>`;
  o+=rc(-70,-70,140,140,f1(70*p),'#aab0bf',SS(INK,4))+rc(-70,-70,140,140,f1(70*p),OR,`opacity="${f1(p)}" `+SS(INK,4));
  o+=sparkle(105,-95,12*p,YEL,p)+sparkle(-110,90,9*p,YEL,p);
  return o;}},

/* ---------- introvert ---------- */
sofa:{tone:'warm',draw({lt,st,k}){
  let o='';const day=cl((st[1]??-1)/4.2);
  o+=rc(-250,-175,120,105,8,'#bfe0ff',ST)+rc(-250,-175,120,105,8,'#232b5c',`opacity="${f1(day)}"`)+rc(-250,-175,120,105,8,'none',ST);
  o+=ci(-225+70*day,-110-60*sin(day*PI*0.9)-10,15,YEL,`opacity="${f1(1-ease((day-0.6)/0.3))}"`);
  o+=`<g opacity="${f1(ease((day-0.7)/0.3))}">`+ci(-165,-135,14,'#fff6c9')+ci(-158,-139,12,'#232b5c')+sparkle(-225,-150,5,'#fff')+sparkle(-200,-100,4,'#fff')+`</g>`;
  o+=ln(-190,-175,-190,-70,SS(INK,3))+ln(-250,-122,-130,-122,SS(INK,3));
  o+=ground(152,230)+rc(-140,-5,270,120,26,'#8fb0d8',ST)+rc(-158,62,306,56,18,'#a9c4e6',ST)+rc(-170,30,44,92,18,'#8fb0d8',ST)+rc(126,30,44,92,18,'#8fb0d8',ST)+ln(-130,120,-130,148)+ln(130,120,130,148);
  if(k===0){
    o+=fig(-10,134,{sit:true,c:NAVY,hair:'phones',ra:40,rf:120,la:20,lf:40,look:1,face:st[0]>2.5?'flat':'o'});
    o+=rc(42,-6,17,30,4,'#333a55',SS(INK,2.5));
    o+=bubble(150,-120,'周末来聚会呀！',{fill:'#eef1f6',tail:-1,op:ease((st[0]-0.7)/0.3)});
    o+=bubble(120,-66,'下次吧～',{fill:OR,tc:'#fff',tail:-1,op:ease((st[0]-2.7)/0.3)});
  }else{
    o+=fig(-10,134,{sit:true,c:NAVY,hair:'phones',ra:35,rf:105,la:35,lf:105,look:0.6,face:'smile'});
    const fl=sin(lt*1.5)*3;
    o+=`<path d="M22 6 L48 14 L74 6 L74 34 L48 42 L22 34Z" fill="#fff" ${SS(INK,3.5)}/>`+ln(48,14,48,42,SS(INK,3))+ln(28,16+fl*0.2,42,20,SS('#b9bdc9',2))+ln(54,20,68,16,SS('#b9bdc9',2))+ln(54,28,68,24,SS('#b9bdc9',2));
    o+=rc(-215,96,50,8,3,'#c79a6b',SS(INK,3))+ln(-190,104,-190,148)+`<path d="M-204 78 h22 v14 q-11 8 -22 0Z" fill="#fff" ${SS(INK,3)}/>`;
    for(let i=0;i<2;i++){const p=(lt*0.5+i*0.5)%1;o+=`<path d="M${-198+i*10} ${f1(72-p*22)} q5 -6 0 -12" fill="none" ${SS('#9aa0b4',2.5)} opacity="${f1(sin(p*PI))}"/>`;}
  }
  return o;}},

/* ---------- extrovert ---------- */
lift:{tone:'warm',draw({lt}){
  let o=rc(-165,-150,330,300,10,'#eef1f6',ST)+ln(0,-150,0,150,SS('#c3c9d6',3))+rc(-48,-196,96,36,8,NAVY,ST);
  const fl=3+Math.floor(lt/1.5);
  o+=`<path d="M-28 -172 l8 -12 l8 12Z" fill="${YEL}"/><text x="12" y="-169" font-size="24" font-weight="800" font-family="${LAT}" fill="${YEL}" text-anchor="middle">${fl}F</text>`;
  o+=rc(140,-30,14,40,4,'#fff',SS(INK,2.5))+ci(147,-18,3,OR)+ci(147,-4,3,'#9aa0b4');
  o+=fig(-70,146,{c:OR,hair:'bun',face:'grin',look:1,ra:120,rf:165+sin(lt*9)*18});
  o+=fig(72,146,{c:SKY,hair:'cap',dir:-1,look:-1,face:lt>2.4?'smile':'o',la:lt>5.6?120:12,lf:lt>5.6?170:12});
  const her=lt<2.9?['你也住这栋呀？',0.7]:['周末一起爬山？',3.6],him=lt<5?['对呀！',2.3]:['好啊！',5.6];
  o+=bubble(-62,-102,her[0],{tail:0,fill:'#fff',op:ease((lt-her[1])/0.25)*(lt>2.9&&lt<3.6?0:1)});
  o+=bubble(92,-74,him[0],{tail:0,fill:OR,tc:'#fff',op:ease((lt-him[1])/0.25)*(lt>5&&lt<5.6?0:1)});
  return o;}},

/* ---------- universe ---------- */
orbit:{tone:'night',draw({lt,k,st}){
  let o='';
  for(let i=0;i<34;i++){const x=(rnd(i)-0.5)*520,y=(rnd(i+50)-0.5)*360;if((x*x)/(270*270)+(y*y)/(195*195)>1)continue;o+=ci(x,y,1.2+rnd(i+90)*1.6,'#fff',`opacity="${f1(0.35+0.5*Math.abs(sin(lt*1.5+i)))}"`);}
  [[85,54],[150,96],[232,150]].forEach(([a,b])=>{o+=`<ellipse rx="${a}" ry="${b}" fill="none" ${SS('#fff',1.6,'stroke-dasharray="3 8" opacity=".45"')}/>`;});
  o+=ci(0,0,48,'#ffcf4a','opacity=".22"')+ci(0,0,30,'#ffcf4a');
  const a1=lt*1.3+1,a2=lt*0.55+3.6,a3=lt*0.28+2;
  o+=ci(cos(a1)*85,sin(a1)*54,6,'#ff9a5c')+ci(cos(a3)*232,sin(a3)*150,10,'#c9a0ff')+`<ellipse cx="${f1(cos(a3)*232)}" cy="${f1(sin(a3)*150)}" rx="17" ry="4" fill="none" ${SS('#e6d4ff',2)}/>`;
  const ex=cos(a2)*150,ey=sin(a2)*96,am=lt*3.2;
  o+=`<circle cx="${f1(ex)}" cy="${f1(ey)}" r="27" fill="none" ${SS('#fff',1.4,'stroke-dasharray="2 6" opacity=".5"')}/>`;
  o+=ci(ex,ey,13,'#4a9be8')+ci(ex-4,ey-3,5,'#63c283')+ci(ex+5,ey+5,3.5,'#63c283')+ci(ex+cos(am)*27,ey+sin(am)*27,5,'#dfe3ea');
  if(k>=1){const op=ease(st[1]/0.4);const lab=(x,y,t)=>`<text x="${f1(x)}" y="${f1(y)}" font-size="15" font-weight="700" font-family="${CJK}" fill="#fff" text-anchor="middle" opacity="${f1(op)}">${t}</text>`;
    o+=lab(0,-40,'太阳')+lab(ex,ey+34,'地球')+lab(ex+cos(am)*27+22,ey+sin(am)*27-8,'月亮');}
  return o;}},

/* ---------- divert ---------- */
cat:{tone:'warm',draw({lt}){
  const tA=2.9,tB=4.5;let o=ground(152,250);
  o+=rc(-262,42,128,11,4,'#c79a6b',ST)+ln(-250,53,-250,150)+ln(-146,53,-146,150);
  o+=`<ellipse cx="-198" cy="38" rx="42" ry="8" fill="#fff" ${SS(INK,3)}/><ellipse cx="-203" cy="27" rx="24" ry="9" fill="#8fb0d8" ${SS(INK,3)}/><path d="M-181 27 l15 -9 v18Z" fill="#8fb0d8" ${SS(INK,3)}/>`+ci(-216,25,2,INK);
  const f=-1+2*ease((lt-tB)/0.3),jump=ease((lt-tB-0.25)/0.5),cx=-55+65*jump,hop=sin(cl((lt-tB-0.25)/0.5)*PI)*34;
  const shake=lt>tA?1:0.25,wv=sin(lt*(lt>tA?13:3))*shake;
  const hx=113,hy=26,tx=hx-78,ty=hy-50+wv*10,fx=tx+wv*14,fy=ty+62+Math.abs(wv)*-8;
  o+=fig(190,150,{c:OR,hair:'bob',look:-1,face:'grin',la:70,lf:100});
  o+=ln(hx,hy,tx,ty,SS('#a57444',4))+ln(tx,ty,fx,fy,SS('#9aa0b4',2));
  o+=`<path d="M${f1(fx)} ${f1(fy)} q-12 14 0 30 q12 -16 0 -30Z" fill="#e2574c" ${SS(INK,2.5)}/>`;
  o+=`<g transform="translate(0 ${f1(-hop)})">${cat(cx,150,f,lt,jump>0.95?0.5+0.5*sin(lt*10):0)}</g>`;
  if(lt<tB){const p=(lt*0.8)%1;o+=ln(-95,58,-150,40,SS(OR,3,`stroke-dasharray="3 9" opacity="${f1(0.4+0.5*sin(p*PI))}"`));}
  if(lt>tB&&lt<tB+0.9)o+=`<text x="${f1(cx)}" y="-10" font-size="40" font-weight="800" font-family="${LAT}" fill="${OR}" text-anchor="middle">!</text>`;
  return o;}},
road:{tone:'green',draw({lt}){
  const d='M-300 85 L-70 85 Q0 85 45 30 L195 -155';let o='';
  o+=`<path d="M-70 85 Q0 85 45 30 L195 -155" fill="none" stroke="#8a91a1" stroke-width="66" stroke-linecap="butt"/>`+rc(-290,52,580,66,0,'#8a91a1');
  o+=ln(-280,85,-90,85,SS('#fff',4,'stroke-dasharray="18 18"'))+ln(160,85,280,85,SS('#fff',4,'stroke-dasharray="18 18"'));
  o+=`<path d="M-60 85 Q0 85 45 30 L195 -155" fill="none" ${SS(YEL,4,'stroke-dasharray="14 14"')}/>`;
  o+=rc(112,48,20,74,3,'#fff',SS(INK,3));for(let i=0;i<3;i++)o+=`<path d="M112 ${56+i*24} l20 10 v10 l-20 -10Z" fill="${OR}"/>`;
  for(const cy of[62,108])o+=`<path d="M150 ${cy+10} l8 -22 l8 22Z" fill="${OR}" ${SS(INK,2.5)}/>`;
  o+=ln(-120,50,-120,-22,SS(INK,4))+rc(-144,-66,48,46,6,'#2f7de1',SS(INK,3))+`<path d="M-132 -30 v-12 q0 -8 10 -8 h4 M-124 -57 l8 7 l-8 7" fill="none" ${SS('#fff',4)}/>`;
  [[0,YEL],[0.5,SKY]].forEach(([off,c])=>{const p=(lt/3.8+off)%1,a=PT(d,p);o+=`<g opacity="${f1(cl(Math.min(p,1-p)*12))}">${carTop(a.x,a.y,a.ang,c)}</g>`;});
  return o;}},

/* ---------- avert ---------- */
tv:{tone:'grey',draw({lt}){
  const tT=2.4,turned=lt>tT,gs=1+0.35*ease(lt/2.3)+sin(lt*7)*0.03;let o=ground(152,240);
  o+=rc(-262,-80,190,132,10,'#20264a',ST)+ln(-200,52,-215,150)+ln(-134,52,-119,150)+rc(-235,52,136,10,3,'#8a91a1',SS(INK,3));
  o+=`<g transform="translate(-167 -8) scale(${f1(gs*10)/10})"><path d="M-22 26 L-22 -4 A22 22 0 0 1 22 -4 L22 26 L11 17 L0 26 L-11 17Z" fill="#f4f6ff"/>`+ci(-8,-4,4,INK)+ci(8,-4,4,INK)+`<ellipse cx="0" cy="9" rx="5" ry="7" fill="${INK}"/></g>`;
  for(let i=0;i<3;i++){const p=(lt*1.2+i/3)%1;o+=`<path d="M${-60+p*30} ${-60+i*40} l12 -8 l-4 12 l12 -8" fill="none" ${SS(YEL,3)} opacity="${f1(sin(p*PI)*0.9)}"/>`;}
  o+=rc(40,62,190,62,20,'#d8a7a0',ST)+rc(196,20,40,104,18,'#c98f88',ST)+ln(60,124,60,148)+ln(210,124,210,148);
  if(!turned)o+=fig(110,134,{sit:true,dir:-1,c:SKY,hair:'bob',look:-1,face:'o',la:25,lf:60,ra:20,rf:30});
  else{o+=fig(110,134,{sit:true,dir:-1,c:SKY,hair:'bob',look:1,face:'flat',la:150,lf:215,ra:160,rf:-130,lean:5});
    o+=`<path d="M150 -72 q10 -4 12 8 M158 -52 q10 0 9 10" fill="none" ${SS(SKY,3)}/>`;
    o+=`<path d="M60 -70 A60 60 0 0 1 170 -80" fill="none" ${SS(OR,4,'stroke-dasharray="3 9"')}/>`+ahead(172,-76,60,OR,9);}
  return o;}},
brake:{tone:'green',draw({lt}){
  const stopT=2.0,xc=-330+285*easeOut(lt/stopT),pitch=3.5*sin(cl((lt-0.7)/1.4)*PI);let o='';
  o+=rc(-300,88,600,64,0,'#8a91a1');for(let i=0;i<5;i++)o+=rc(88+i*28,92,15,56,0,'#fff','opacity=".9"');
  if(lt>0.6)for(const y of[112,128]){o+=ln(Math.max(-300,xc-150),y+18,xc-48,y+18,SS('#4d5261',4,`opacity="${f1(0.7*ease((lt-0.6)/0.6))}"`));}
  o+=`<g transform="translate(${f1(xc)} 132) rotate(${f1(pitch)} 42 0)">`+`<path d="M-42 -44 L-26 -76 L30 -76 L50 -44Z" fill="${OR}" ${ST}/><path d="M-30 -46 L-20 -68 L0 -68 L0 -46Z M8 -46 L8 -68 L26 -68 L38 -46Z" fill="#d6ebff" ${SS(INK,3)}/>`
    +rc(-74,-46,148,36,13,OR,ST)+ci(20,-56,7,'#fff',SS(INK,2.5))+rc(-76,-40,7,13,3,lt<stopT+0.5?'#ff3b30':'#b24a42')+rc(68,-38,8,11,3,YEL)
    +ci(-42,-8,16,INK)+ci(-42,-8,6,'#c3c9d6')+ci(42,-8,16,INK)+ci(42,-8,6,'#c3c9d6')+`</g>`;
  for(let i=0;i<3;i++){const dx=118+i*34+lt*9,s=i===0?1:0.72,by=132+sin(lt*9+i)*2;
    o+=`<g transform="translate(${f1(dx)} ${f1(by)}) scale(${s})"><ellipse cx="0" cy="-14" rx="17" ry="13" fill="${YEL}" ${SS(INK,3)}/>`+ci(13,-32,10,YEL,SS(INK,3))+`<path d="M21 -33 l11 3 l-11 4Z" fill="${OR}" ${SS(INK,2.5)}/>`+ci(15,-34,1.8,INK)+ln(-3,-2,-3,6,SS(OR,3))+ln(5,-2,5,6,SS(OR,3))+`</g>`;}
  if(lt>stopT+0.2)o+=bubble(xc+10,22,'好险！',{tail:0,fill:'#fff',op:ease((lt-stopT-0.2)/0.25)});
  else if(lt>0.7)o+=`<text x="${f1(xc+20)}" y="36" font-size="44" font-weight="800" font-family="${LAT}" fill="#e2574c" text-anchor="middle">!</text>`;
  return o;}},

/* ---------- adverse ---------- */
bike:{tone:'blue',draw({lt}){
  let o=ground(146,230);const bx=sin(lt*1.7)*5,w=lt*2.6;
  for(let i=0;i<9;i++){const x=300-((lt*300+i*141)%640),y=-165+i*36,L=50+rnd(i)*50;o+=ln(x,y,x+L,y,SS('#8fb0d8',3.5,`opacity="${f1(cl((x+300)/120)*cl((300-x)/120)*0.9)}"`));}
  for(let i=0;i<4;i++){const p=((lt*0.55+i*0.27)%1),x=280-p*580,y=-120+i*62+sin(p*9+i)*22;o+=`<path d="M0 0 q9 -10 18 0 q-9 10 -18 0Z" fill="${i%2?OR:'#d9a441'}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(p*500)})"/>`;}
  o+=`<g transform="translate(${f1(bx)} 0)">`;
  for(const wx of[-72,72]){o+=ci(wx,108,36,'none',SS(INK,5));for(let i=0;i<4;i++){const a=lt*1.6+i*PI/4;o+=ln(wx-cos(a)*34,108-sin(a)*34,wx+cos(a)*34,108+sin(a)*34,SS('#9aa0b4',1.6));}}
  o+=pl([[-72,108],[-14,108],[42,44],[-30,44],[-72,108]],SS(NAVY,5))+ln(-14,108,-36,28,SS(NAVY,5))+ln(42,44,72,108,SS(NAVY,5))+pl([[42,44],[50,20],[66,20]],SS(INK,5))+ln(-48,28,-22,28,SS(INK,7));
  const hip=[-34,22],p1=[-14+cos(w)*16,108+sin(w)*16],p2=[-14-cos(w)*16,108-sin(w)*16],sh=[6,-40];
  const k2=ik(hip[0],hip[1],p2[0],p2[1],52,52,-1),k1=ik(hip[0],hip[1],p1[0],p1[1],52,52,-1);
  o+=pl([hip,k2,p2],SS('#555b6e',4))+ln(p1[0],p1[1],p2[0],p2[1],SS(INK,4));
  o+=ln(hip[0],hip[1]-4,sh[0],sh[1],SS(INK,34))+ln(hip[0],hip[1]-4,sh[0],sh[1],SS(OR,27));
  o+=pl([hip,k1,p1])+ln(p1[0]-7,p1[1],p1[0]+7,p1[1],SS(INK,5));
  const el=ik(sh[0],sh[1]+6,62,20,36,36,1);o+=pl([[sh[0],sh[1]+6],el,[62,20]]);
  o+=`<path d="M10 -46 q-34 ${f1(-8+sin(lt*8)*6)} -62 ${f1(4+sin(lt*8+1)*9)} l2 12 q30 ${f1(-10+sin(lt*8)*6)} 58 -2Z" fill="#e2574c" ${SS(INK,3)}/>`;
  o+=ci(26,-66,23,'#fff',ST)+ci(30,-69,2.8,INK)+ci(42,-67,2.8,INK)+ln(30,-56,41,-55,SS(INK,3))+ln(26,-76,34,-73,SS(INK,2.5))+ln(46,-73,39,-72,SS(INK,2.5));
  const sp=(lt*1.4)%1;o+=`<path d="M0 0 q-6 9 0 13 q6 -4 0 -13Z" fill="#7cc4f2" transform="translate(${f1(-2-sp*18)} ${f1(-78+sp*8)})" opacity="${f1(1-sp)}"/>`;
  return o+`</g>`;}},
hill:{tone:'grey',draw({lt}){
  let o='';
  o+=`<path d="M-290 150 L170 -70 L290 -70 L290 150Z" fill="#c4d1b6" ${ST}/>`;
  o+=ln(238,-70,238,-150,SS(INK,4))+`<path d="M238 -150 q22 ${f1(-6+sin(lt*5)*5)} 44 ${f1(6+sin(lt*5+1)*5)} l0 28 q-22 ${f1(-10+sin(lt*5)*5)} -44 0Z" fill="${OR}" ${SS(INK,3)}/>`+sparkle(260,-128,7,'#fff');
  o+=`<g opacity=".95"><ellipse cx="-120" cy="-150" rx="80" ry="26" fill="#8a91a1"/><ellipse cx="-60" cy="-162" rx="60" ry="26" fill="#8a91a1"/><ellipse cx="-180" cy="-158" rx="46" ry="20" fill="#8a91a1"/></g>`;
  for(let i=0;i<26;i++){const x=((i*83-lt*170)%600+600)%600-300,y=((i*47+lt*340)%330)-140;o+=ln(x,y,x-9,y+20,SS('#7fa8d6',2.6,'opacity=".8"'));}
  const p=0.16+0.5*cl(lt/8.5),x=-290+460*p,y=150-220*p,s=sin(lt*5);
  o+=fig(x,y,{c:OR,lean:14,ll:s*22,rl:-s*22,la:-s*28,ra:s*28,look:1,face:'flat',hair:'cap',dir:1});
  o+=`<path d="M${f1(x-70)} ${f1(y-150)} A 180 180 0 0 1 ${f1(x+40)} ${f1(y-210)}" fill="none" ${SS(OR,4,'stroke-dasharray="3 9" opacity="0"')}/>`;
  return o;}},

/* ---------- reverse ---------- */
rewind:{tone:'warm',draw({lt}){
  const c=lt%6.6,rev=c>=3.0&&c<4.9,p=c<3.0?ease((c-0.5)/1.5):1-ease((c-3.0)/1.9);let o='';
  o+=rc(-245,-160,490,310,16,'#fffaf0',ST)+rc(-210,92,420,11,3,'#c79a6b',SS(INK,3));
  o+=`<ellipse cx="88" cy="91" rx="${f1(100*p)}" ry="${f1(8*p)}" fill="#7cc4f2"/>`;
  for(let i=0;i<5;i++){const q=cl(p*1.4-i*0.08);o+=ci(10+q*(30+i*22),40+q*(46-i*2)*q,5.5,'#7cc4f2',`opacity="${f1(p>0.05&&p<0.97?sin(q*PI)*0.9:0)}"`);}
  const h=58*(1-p);
  o+=`<g transform="translate(-10 92) rotate(${f1(86*p)}) translate(-22 0)"><path d="M${f1(-22-h*0.1)} ${f1(-h)} L${f1(22+h*0.1)} ${f1(-h)} L22 0 L-22 0Z" fill="#7cc4f2"/><path d="M-30 -84 L30 -84 L22 0 L-22 0Z" fill="#fff" fill-opacity=".35" ${ST}/></g>`;
  const bx=118,by=-126;
  o+=rc(bx-2,by-20,112,40,20,rev?OR:(c<3?'#dfe3ea':'#63c283'),SS(INK,3));
  if(rev)o+=`<path d="M${bx+24} ${by-9} v18 l-13 -9Z M${bx+40} ${by-9} v18 l-13 -9Z" fill="#fff"/><text x="${bx+48}" y="${by+6}" font-size="16" font-weight="800" font-family="${LAT}" fill="#fff">倒放</text>`;
  else if(c<3)o+=`<path d="M${bx+16} ${by-9} v18 l14 -9Z" fill="${INK}"/><text x="${bx+40}" y="${by+6}" font-size="16" font-weight="800" font-family="${CJK}" fill="${INK}">播放</text>`;
  else o+=`<path d="M${bx+14} ${by} l8 8 l14 -16" fill="none" ${SS('#fff',4)}/><text x="${bx+44}" y="${by+6}" font-size="16" font-weight="800" font-family="${CJK}" fill="#fff">复原</text>`;
  const kx=c<3?cl(c/3):rev?1-(c-3)/1.9:0;
  o+=rc(-205,124,410,7,3.5,'#dfe3ea')+rc(-205,124,410*kx,7,3.5,OR)+ci(-205+410*kx,127.5,9,'#fff',SS(OR,4));
  return o;}},
park:{tone:'grey',draw({lt}){
  const d='M235 95 L70 95 Q0 95 0 30 L0 -98',c=lt%7,p=ease((c-0.5)/3.6);let o='';
  o+=rc(-250,-175,500,330,14,'#8a91a1')+rc(-250,-175,500,150,14,'#9aa1b0');
  for(const x of[-150,-50,50,150])o+=ln(x,-170,x,-30,SS('#fff',5));
  o+=`<text x="0" y="-150" font-size="20" font-weight="800" font-family="${LAT}" fill="#fff" text-anchor="middle" opacity=".8">P</text>`;
  o+=carTop(-100,-100,-90,SKY)+carTop(100,-102,-90,'#f0a6b6');
  o+=`<path d="${d}" fill="none" ${SS('#fff',3,'stroke-dasharray="4 11" opacity=".75"')}/>`;
  const a=PT(d,p);o+=carTop(a.x,a.y,a.ang+180,YEL,c<4.6);
  o+=ci(195,-5,24,'#fff',SS(INK,3.5))+`<text x="195" y="6" font-size="30" font-weight="800" font-family="${LAT}" fill="${OR}" text-anchor="middle">R</text>`;
  if(p>0.99)o+=sparkle(40,-150,10,YEL)+sparkle(-42,-60,8,YEL);
  return o;}},
hat:{tone:'warm',draw({lt}){
  const P=2.4,c=lt%P,fp=ease((c-1.3)/0.8),side=Math.floor(lt/P)%2,sx=cos(PI*fp),first=side?NAVY:OR,col=sx>=0?first:(side?OR:NAVY),lift=-40*sin(PI*fp),up=sin(PI*fp);
  let o=ground(150,110)+fig(0,150,{c:SKY,face:'grin',la:20+125*up,lf:40+160*up,ra:20+125*up,rf:40+160*up});
  o+=`<g transform="translate(0 ${f1(-44+lift)}) scale(${f1(Math.max(0.06,Math.abs(sx))*100)/100} 1)"><path d="M-27 0 Q-27 -36 0 -36 Q27 -36 27 0Z" fill="${col}" ${ST}/><path d="M-42 4 Q0 14 42 4 L30 -3 L-30 -3Z" fill="${col}" ${ST}/>`
    +(col===NAVY?ci(-10,-18,3.5,YEL)+ci(8,-24,3.5,YEL)+ci(12,-10,3.5,YEL)+ci(-2,-8,3.5,YEL):rc(-26,-12,52,7,0,'#fff','opacity=".85"'))+`</g>`;
  o+=`<g opacity="${f1(up)}"><path d="M-62 ${f1(-70+lift)} A64 30 0 0 1 62 ${f1(-70+lift)}" fill="none" ${SS(NAVY,4,'stroke-dasharray="3 9"')}/>${ahead(64,-66+lift,70,NAVY,9)}</g>`;
  o+=rc(120,20,110,44,22,'#fff',SS(INK,3))+ci(146,42,11,first,SS(INK,2.5))+`<path d="M166 42 h22 m-7 -6 l7 6 l-7 6" fill="none" ${SS(INK,3)}/>`+ci(208,42,11,side?OR:NAVY,SS(INK,2.5));
  o+=sparkle(-95,-70,9*up,YEL,up)+sparkle(96,-110,11*up,YEL,up);
  return o;}},

/* ---------- convert ---------- */
money:{tone:'green',draw({lt}){
  const P=2.8,c=lt%P,fp=ease((c-1.3)/0.9),side=Math.floor(lt/P)%2,sx=cos(PI*fp),rmb=(sx>=0)===(side===0);
  const col=rmb?'#e2574c':'#3aa76d',sym=rmb?'¥':'$',ax=Math.max(0.05,Math.abs(sx)),hop=-26*sin(PI*fp);
  let o=ground(150,230)+fig(-175,150,{c:NAVY,face:'grin',look:1,ra:70,rf:110,hair:'cap',dir:1});
  o+=`<g transform="translate(55 ${f1(-20+hop)}) scale(${f1(ax*100)/100} 1)">`+ci(0,0,86,col,ST)+ci(0,0,70,'none',SS('#fff',3,'stroke-dasharray="5 9" opacity=".8"'))
    +`<text y="30" font-size="88" font-weight="800" font-family="${LAT}" fill="#fff" text-anchor="middle">${sym}</text></g>`;
  o+=rc(-48,96,206,46,23,'#fff',SS(INK,3))+`<text x="-6" y="126" font-size="21" font-weight="800" font-family="${LAT}" fill="#e2574c" text-anchor="middle">CNY</text><text x="116" y="126" font-size="21" font-weight="800" font-family="${LAT}" fill="#3aa76d" text-anchor="middle">USD</text>`
    +`<path d="M36 114 h36 m-8 -7 l8 7 M72 124 h-36 m8 7 l-8 -7" fill="none" ${SS(INK,3)}/>`;
  const up=sin(PI*fp);o+=sparkle(160,-100,12*up,YEL,up)+sparkle(-50,-90,9*up,YEL,up);
  return o;}},
cafe:{tone:'warm',draw({lt}){
  const k=ease((lt-1.5)/1.8);let o=ground(150,250);
  // 仓库
  o+=`<g opacity="${f1(1-k)}">`+rc(-170,-50,340,200,0,'#c5cad4',ST)+`<path d="M-195 -50 L0 -125 L195 -50Z" fill="#8a91a1" ${ST}/>`+rc(-75,20,150,130,0,'#9aa1b0',ST);
  for(let i=1;i<6;i++)o+=ln(-75,20+i*21,75,20+i*21,SS(INK,2.5));
  o+=rc(-46,-36,92,36,4,'#fff',SS(INK,3))+`<text x="0" y="-10" font-size="21" font-weight="700" font-family="${CJK}" fill="${INK}" text-anchor="middle">旧仓库</text>`
    +rc(184,96,50,54,3,'#d2a46c',SS(INK,3))+rc(196,46,42,50,3,'#d2a46c',SS(INK,3))+ln(184,123,234,123,SS(INK,2.5))+`</g>`;
  // 咖啡馆
  o+=`<g opacity="${f1(k)}">`+rc(-170,-50,340,200,0,'#fff3d9',ST)+`<path d="M-195 -50 L0 -125 L195 -50Z" fill="#b6583a" ${ST}/>`;
  for(let i=0;i<8;i++)o+=`<path d="M${-160+i*40} -22 h40 v26 q-20 16 -40 0Z" fill="${i%2?'#fff':OR}" ${SS(INK,3)}/>`;
  o+=rc(-130,48,66,102,6,'#7a4b2b',ST)+ci(-76,100,4,YEL)+rc(-30,44,160,74,6,'#cfe9ff',ST)+ln(50,44,50,118,SS(INK,3))
    +ci(0,-80,27,'#fff',SS(INK,3.5))+`<path d="M-12 -86 h20 v10 q-10 12 -20 0Z M8 -84 q9 0 4 9" fill="${OR}" ${SS(INK,2.5)}/>`
    +`<text x="50" y="92" font-size="25" font-weight="800" font-family="${LAT}" fill="${NAVY}" text-anchor="middle">CAFÉ</text>`;
  for(let i=0;i<2;i++){const p=(lt*0.5+i*0.5)%1;o+=`<path d="M${-6+i*9} ${f1(-112-p*22)} q6 -7 0 -14" fill="none" ${SS('#9aa0b4',3)} opacity="${f1(sin(p*PI))}"/>`;}
  o+=ci(214,104,24,'#fff',ST)+ln(214,128,214,150)+rc(-246,124,30,26,4,'#c79a6b',SS(INK,3))+`<path d="M-231 124 q-22 -18 -14 -44 q16 14 14 44 q-2 -30 14 -44 q8 26 -14 44Z" fill="#63c283" ${SS(INK,3)}/></g>`;
  const up=sin(cl(k)*PI);
  o+=sparkle(-205,-90,14*up,YEL,up)+sparkle(210,-40,12*up,YEL,up)+sparkle(60,-150,10*up,YEL,up);
  return o;}},
};
