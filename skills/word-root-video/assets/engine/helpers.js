/* 通用绘图工具（引擎的一部分，一般不用改）。用法见 skill 的 references/scene-api.md */
const NS='http://www.w3.org/2000/svg';
const NAVY='#1f2a6b', OR='#e8742c', INK='#2a2a33', YEL='#ffd75e', SKY='#6fa8dc';
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=v=>{v=cl(v);return v*v*(3-2*v);};
const easeOut=v=>1-Math.pow(1-cl(v),3);
const rnd=i=>{const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v);};
const rad=d=>d*Math.PI/180, sin=Math.sin, cos=Math.cos, PI=Math.PI;
const f1=v=>(+v).toFixed(1);
const ST=`stroke="${INK}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"`;
const ln=(x1,y1,x2,y2,x='')=>`<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" ${x||ST}/>`;
const pl=(pts,x='')=>`<polyline points="${pts.map(p=>f1(p[0])+','+f1(p[1])).join(' ')}" fill="none" ${x||ST}/>`;
const ci=(x,y,r,fill,x2='')=>`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${fill}" ${x2}/>`;
const rc=(x,y,w,h,r,fill,x2='')=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${fill}" ${x2}/>`;
const SS=(c,w=4,x='')=>`stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}`;
const ground=(y=150,w=200)=>`<ellipse cx="0" cy="${y+4}" rx="${w}" ry="7" fill="#000" opacity=".07"/>`;

/* 路径取点 */
const _pc={};
function PT(d,p){let e=_pc[d];if(!e){e=document.createElementNS(NS,'path');e.setAttribute('d',d);document.getElementById('meas').appendChild(e);e._L=e.getTotalLength();_pc[d]=e;}
  const L=e._L,l=L*cl(p),a=e.getPointAtLength(l),b=e.getPointAtLength(Math.min(L,l+1.5)),c=e.getPointAtLength(Math.max(0,l-1.5));
  return {x:a.x,y:a.y,ang:Math.atan2(b.y-c.y,b.x-c.x)*180/PI};}
function ik(ax,ay,bx,by,l1,l2,dir){const dx=bx-ax,dy=by-ay,d=Math.min(Math.hypot(dx,dy),l1+l2-0.01),a=Math.atan2(dy,dx),c=Math.acos(cl((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));return [ax+cos(a+dir*c)*l1,ay+sin(a+dir*c)*l1];}
function ahead(x,y,ang,c,s=13){return `<path d="M0 0 L${-s*1.5} ${-s*0.8} L${-s*1.5} ${s*0.8}Z" fill="${c}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)})"/>`;}
function arrow(x1,y1,x2,y2,c,w=6,op=1){const a=Math.atan2(y2-y1,x2-x1);return `<g opacity="${f1(op*10)/10}">${ln(x1,y1,x2-cos(a)*10,y2-sin(a)*10,SS(c,w))}${ahead(x2,y2,a*180/PI,c,w*2.1)}</g>`;}
function sparkle(x,y,r,c,op=1){return `<path d="M0 ${-r} Q0 0 ${r} 0 Q0 0 0 ${r} Q0 0 ${-r} 0 Q0 0 0 ${-r}Z" fill="${c}" opacity="${f1(op*10)/10}" transform="translate(${f1(x)} ${f1(y)})"/>`;}
function bubble(x,y,txt,o={}){const fs=o.size||17,w=tw(txt,fs,700,CJK)+26,h=fs+20,fill=o.fill||'#fff',tc=o.tc||INK,d=o.tail||0;
  return `<g opacity="${f1((o.op??1)*10)/10}"><path d="M${f1(x+d*w*0.2-7)} ${y+h/2-2} L${f1(x+d*w*0.2+d*12)} ${y+h/2+13} L${f1(x+d*w*0.2+7)} ${y+h/2-2}Z" fill="${fill}" ${SS(INK,2.5)}/>`
    +rc(x-w/2,y-h/2,w,h,h/2,fill,SS(INK,2.5))+`<rect x="${f1(x+d*w*0.2-6)}" y="${y+h/2-5}" width="12" height="5" fill="${fill}"/>`
    +`<text x="${x}" y="${y+fs*0.36}" font-size="${fs}" font-weight="700" font-family="${CJK}" fill="${tc}" text-anchor="middle">${txt}</text></g>`;}

/* 火柴人：y 为脚底。arms: la/ra=上臂角(0 垂下，正值向外)，lf/rf=前臂角 */
function armPts(side,a,f,sh=-138){const sx=side*14,sy=sh+10,ex=sx+side*sin(rad(a))*30,ey=sy+cos(rad(a))*30;return [[sx,sy],[ex,ey],[ex+side*sin(rad(f))*30,ey+cos(rad(f))*30]];}
function fig(x,y,o={}){
  const s=o.s||1,c=o.c||OR,hip=-72,sh=-138,hy=-172,look=o.look||0;let g='';
  if(o.sit){const d=o.dir||1;g+=pl([[-6,hip+2],[-6+d*44,hip+2],[-6+d*44,hip+56]])+pl([[6,hip+2],[6+d*50,hip+2],[6+d*50,hip+56]]);}
  else{const ll=o.ll??-7,rl=o.rl??7;g+=ln(-7,hip,-7+sin(rad(ll))*72,hip+cos(rad(ll))*72)+ln(7,hip,7+sin(rad(rl))*72,hip+cos(rad(rl))*72);}
  g+=ln(0,sh,0,hy+22);
  g+=rc(-15,sh,30,hip-sh+8,9,c,ST);
  const la=o.la??12,ra=o.ra??12;
  g+=pl(armPts(-1,la,o.lf??la))+pl(armPts(1,ra,o.rf??ra));
  g+=ci(0,hy,24,'#fff',ST);
  if(o.hair==='bun')g+=ci(0,hy-29,10,o.hc||'#7a4b2b',SS(INK,3));
  if(o.hair==='cap'){const d=o.dir||1;g+=`<path d="M-24 ${hy-6} Q-24 ${hy-32} 0 ${hy-32} Q24 ${hy-32} 24 ${hy-6}Z" fill="${o.hc||NAVY}" ${SS(INK,3)}/>`+ln(d*22,hy-7,d*40,hy-5,SS(INK,4));}
  if(o.hair==='bob')g+=`<path d="M-25 ${hy+8} Q-30 ${hy-30} 0 ${hy-28} Q30 ${hy-30} 25 ${hy+8} Q20 ${hy-12} 0 ${hy-14} Q-20 ${hy-12} -25 ${hy+8}Z" fill="${o.hc||'#7a4b2b'}" ${SS(INK,3)}/>`;
  if(o.hair==='phones')g+=`<path d="M-25 ${hy} Q-25 ${hy-32} 0 ${hy-32} Q25 ${hy-32} 25 ${hy}" fill="none" ${SS(INK,4)}/>`+rc(-31,hy-9,10,20,5,OR,SS(INK,3))+rc(21,hy-9,10,20,5,OR,SS(INK,3));
  const ex=look*7,ey=hy-3,face=o.face||'smile';
  if(face==='smile'){g+=`<path d="M${-12+ex} ${ey} q4 -5 8 0 M${4+ex} ${ey} q4 -5 8 0" fill="none" ${SS(INK,3)}/><path d="M${-7+ex} ${hy+8} q7 8 14 0" fill="none" ${SS(INK,3)}/>`;}
  else{g+=ci(-8+ex,ey,2.8,INK)+ci(8+ex,ey,2.8,INK);
    if(face==='o')g+=ci(ex,hy+11,4.5,'none',SS(INK,3));
    if(face==='sad')g+=`<path d="M${-7+ex} ${hy+13} q7 -7 14 0" fill="none" ${SS(INK,3)}/>`;
    if(face==='flat')g+=ln(-6+ex,hy+11,6+ex,hy+11,SS(INK,3));
    if(face==='grin')g+=`<path d="M${-8+ex} ${hy+7} q8 11 16 0Z" fill="#fff" ${SS(INK,3)}/>`;}
  return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s}) rotate(${o.lean||0})">${g}</g>`;
}
function cat(x,y,f,lt,paw=0){
  const hx=x+f*24,hy=y-90,tw_=sin(lt*3)*10;let g='';
  g+=`<path d="M${f1(x-f*30)} ${y-12} Q${f1(x-f*78)} ${y-8} ${f1(x-f*74)} ${f1(y-58+tw_)}" fill="none" ${SS('#62667a',11)}/>`;
  g+=`<ellipse cx="${f1(x)}" cy="${y-38}" rx="40" ry="38" fill="#62667a" ${SS(INK,3.5)}/>`;
  if(paw>0)g+=ln(x+f*26,y-52,x+f*60,y-78-paw*22,SS('#62667a',11))+ln(x+f*26,y-52,x+f*60,y-78-paw*22,SS(INK,0));
  g+=`<path d="M${f1(hx-22)} ${hy-14} L${f1(hx-20)} ${hy-42} L${f1(hx-4)} ${hy-24}Z M${f1(hx+22)} ${hy-14} L${f1(hx+20)} ${hy-42} L${f1(hx+4)} ${hy-24}Z" fill="#62667a" ${SS(INK,3.5)}/>`;
  g+=ci(hx,hy,27,'#62667a',SS(INK,3.5));
  g+=ci(hx+f*9-9,hy-3,3.4,'#fff')+ci(hx+f*9+9,hy-3,3.4,'#fff')+`<path d="M${f1(hx+f*9-3)} ${hy+7} l3 3 l3 -3" fill="none" ${SS('#fff',2)}/>`;
  return g;
}
function carTop(x,y,rot,color,rev=0){return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)})">`+rc(-34,-19,68,38,11,color,SS(INK,3.5))+rc(4,-14,15,28,5,'#d6ebff',SS(INK,2.5))+rc(-24,-13,9,26,4,'#d6ebff',SS(INK,2.5))
  +(rev?rc(-36,-16,5,9,2,'#ff4a3d')+rc(-36,7,5,9,2,'#ff4a3d'):'')+`</g>`;}


/* 一条灰色轨道 + 末端箭头 + 沿轨道循环移动的标记。marker(x,y,ang) 可换成自己的小图（箱子、眼睛…），默认是圆点 */
function track(d,lt,per,col=OR,w=12,marker){const p=(lt/per)%1,a=PT(d,p),e=PT(d,1);
  return `<path d="${d}" fill="none" ${SS('#c3c9d6',w)}/>`+ahead(e.x+cos(rad(e.ang))*12,e.y+sin(rad(e.ang))*12,e.ang,col,14)+(marker?marker(a.x,a.y,a.ang):ci(a.x,a.y,12,col,SS(INK,3)));}

/* 通用场景：所有单词围着词根转（开场第三句常用）。场景名 ring */
const COMMON_SCENES={
ring:{tone:'warm',draw({lt}){
  const n=ORDER.length;let o=`<ellipse rx="232" ry="146" fill="none" ${SS(NAVY,2.5,'stroke-dasharray="3 10" opacity=".5"')}/>`;
  o+=ci(0,0,68,OR,ST)+`<text y="13" font-size="${ROOT.name.length>5?30:36}" font-weight="800" font-family="${LAT}" fill="#fff" text-anchor="middle">${ROOT.name}</text>`;
  ORDER.forEach((w,i)=>{const a=i*2*PI/n+lt*0.3-PI/2,k=ease((lt-0.25-i*0.12)/0.35),x=cos(a)*232,y=sin(a)*146,ww=tw(w,18)+24;
    o+=`<g opacity="${f1(k)}">`+rc(x-ww/2,y-18,ww,36,18,'#fff',SS(NAVY,2.5))+`<text x="${f1(x)}" y="${f1(y+7)}" font-size="18" font-weight="800" font-family="${LAT}" fill="${NAVY}" text-anchor="middle">${WORDS[w].parts.map(p=>`<tspan fill="${p[1]?OR:NAVY}">${p[0]}</tspan>`).join('')}</text></g>`;});
  return o;}},
};
