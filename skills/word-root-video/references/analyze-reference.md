# 拆解参考视频（用户给了链接、要求“照着做”时）

目的是弄清对方的**形式**：时长、画幅、讲解结构、每个单词讲几句、画面分区、转场和节奏。不下载视频文件。

## TikTok / 抖音网页

1. 用内置浏览器打开链接，关掉登录弹窗（点右上角关闭即可，不需要登录）。
2. 读页面自带的数据拿到标题、时长、分辨率和自动字幕：

```js
const j=JSON.parse(document.getElementById('__UNIVERSAL_DATA_FOR_REHYDRATION__').textContent);
const i=j.__DEFAULT_SCOPE__['webapp.video-detail'].itemInfo.itemStruct;
const s=i.video.subtitleInfos?.[0];
({desc:i.desc, dur:i.video.duration, w:i.video.width, h:i.video.height,
  sub: s ? await (await fetch(s.Url)).text() : null})
```

自动字幕是语音识别的，英文词和同音字常有错，只用来看结构和节奏。

3. 把全片抽帧拼成缩略图，直接在页面上盖一层画布再截图：

```js
window.mk=async(times,cols,w)=>{const v=[...document.querySelectorAll('video')].sort((a,b)=>b.duration-a.duration)[0];
 v.muted=true;v.pause();const h=w*v.videoHeight/v.videoWidth;document.getElementById('__cs')?.remove();
 const c=document.createElement('canvas');c.id='__cs';c.width=cols*w;c.height=Math.ceil(times.length/cols)*h;
 c.style.cssText='position:fixed;left:0;top:0;width:100vw;z-index:2147483647;background:#000';document.body.appendChild(c);
 const g=c.getContext('2d');let n=0;for(const t of times){await new Promise(r=>{const d=()=>{v.removeEventListener('seeked',d);r()};
 v.addEventListener('seeked',d);v.currentTime=t;setTimeout(d,2500)});await new Promise(r=>setTimeout(r,60));
 const x=(n%cols)*w,y=Math.floor(n/cols)*h;g.drawImage(v,x,y,w,h);g.fillStyle='#d00';g.font='bold 22px sans-serif';g.fillText(t+'s',x+6,y+22);n++}return n};
await mk(Array.from({length:20},(_,i)=>1+i*2),4,480)   // 之后截图；再换一批时间继续
```

每批 20 帧左右，覆盖全片；再用 2×2 的大图看几帧细节（字体、卡片样式、配色）。

## 记录什么

- 时长、画幅、有无配音/字幕/音乐；
- 单词列表和顺序，每个单词大约几秒、几句；
- 画面分区（标题、拆解区、插画区、字幕各在哪）；
- 每个单词内信息出现的顺序；
- 和本 skill 现有版式不同的地方——差别大时告诉用户，并说明是沿用现有版式还是需要改引擎。

## 界限

版式、节奏、讲解结构、词源事实可以沿用。旁白措辞、举的例子、插画要重新创作；不要逐句照抄字幕，不要临摹对方的具体画面。交付时向用户说明这一点。
