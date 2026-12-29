/* 本期插画：SCENES[场景名]={tone, draw({lt,st,k})}，返回一段 SVG 字符串。
   画布中心为 (0,0)，可用范围约 x∈[-260,260]、y∈[-190,160]，地面在 y=150。
   lt=进入该场景后的秒数；k=当前是该场景的第几句(从0)；st[i]=距第 i 句开始的秒数。
   tone：warm | blue | green | grey | night（背景光晕颜色）。
   工具函数 fig/cat/bubble/arrow/sparkle/PT/rc/ci/ln… 见 helpers.js 与 skill 的 references/scene-api.md。
   所有运动都必须由 lt 算出来（不要用 Math.random、Date、CSS 动画），否则逐帧渲染会闪。 */
const SCENES={
SCENE_A:{tone:'warm',draw({lt}){
  let o=ground(150,120);
  o+=fig(0,150,{c:OR,face:'grin',ra:120,rf:165+sin(lt*8)*18});   // 挥手的火柴人
  return o;}},
SCENE_B:{tone:'blue',draw({lt}){
  let o='';
  for(let i=0;i<3;i++){const p=(lt*0.6+i/3)%1;o+=arrow(-120+p*60,0,-40+p*60,0,OR,7,sin(p*PI));}
  return o;}},
};
