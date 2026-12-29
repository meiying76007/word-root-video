# 旁白脚本：(单词, 阶段, 插画, 字幕({}高亮), 配音文本(缺省同字幕))
S = [
 ("root","intro","eye","{spect} 这个词根，四六级、考研里年年都能碰到", None),
 ("root","intro","binoc","它来自拉丁语，意思就一个字：{看}", None),
 ("root","intro","ring","记住这个“看”，下面八个单词一口气拿下", None),

 ("inspect","pre","d_in","先看 {inspect}，前缀 {in} 表示向内", None),
 ("inspect","root","d_in","{spect} 是看", None),
 ("inspect","card","d_in","往里面仔细看，就是 {inspect}，检查", None),
 ("inspect","card","suitcase","过海关的时候，工作人员打开你的箱子，一件一件往里看", None),
 ("inspect","card","suitcase","这就是 {inspect}，检查、查验", None),

 ("expect","pre","d_ex","{expect}，前缀 {ex} 表示向外", None),
 ("expect","root","d_ex","后面的 {spect} 省掉了一个 {s}，还是看", "后面的 spect 省掉了一个 S，还是看"),
 ("expect","card","d_ex","一直向外张望，就是 {expect}，期待、预料", None),
 ("expect","card","window","下单以后，你隔两分钟就往窗外看一眼，快递怎么还不来", None),
 ("expect","deriv","window","加上名词后缀，就变成 {expectation}，期望", None),

 ("respect","pre","d_re","{respect}，前缀 {re} 表示再、回", "respect，前缀 R E 表示再、回"),
 ("respect","card","d_re","回头再看一眼，就是 {respect}，尊敬、尊重", None),
 ("respect","card","hero","消防员刚救完火，从你身边走过，你忍不住回头又看了一眼", None),
 ("respect","phrase","hero","{show respect}，就是表达敬意", None),

 ("suspect","pre","d_sub","{suspect}，前缀 {sus} 是 {sub} 的变体，表示在下面", None),
 ("suspect","card","d_sub","从下往上偷偷打量，就是 {suspect}，怀疑", None),
 ("suspect","card","fishcat","盘子里的鱼不见了，你眯起眼睛，打量着正在舔嘴的猫", None),
 ("suspect","phrase","fishcat","它就是 {the prime suspect}，头号嫌疑人，这里是名词", None),
 ("suspect","deriv","fishcat","形容词是 {suspicious}，可疑的，{spic} 是 {spect} 的变体", None),

 ("prospect","pre","d_pro","{prospect}，前缀 {pro} 表示向前", None),
 ("prospect","card","d_pro","向前看到的景象，就是 {prospect}，前景、展望", None),
 ("prospect","card","summit","爬到山顶往前一望，远处的路和日出，全都在眼前", None),
 ("prospect","phrase","summit","找工作时常说的 {job prospects}，就是就业前景", None),

 ("perspective","pre","d_per","{perspective}，前缀 {per} 表示穿过、看透", None),
 ("perspective","card","d_per","把事情看透的那个角度，就是 {perspective}，视角、观点", None),
 ("perspective","card","sixnine","地上写着一个数字，你说是六，对面的人说是九", None),
 ("perspective","phrase","sixnine","站的位置不同，{perspective} 就不同", None),

 ("spectator","root","d_ator","{spectator}，这次 {spect} 在前面，后缀 {ator} 表示人", None),
 ("spectator","card","d_ator","在一旁看的人，就是 {spectator}，观众", None),
 ("spectator","card","stadium","球飞到左边，全场的脑袋跟着往左；球飞到右边，又齐刷刷往右", None),
 ("spectator","card","stadium","看台上的这些人，都是 {spectator}", None),

 ("retrospect","pre","d_retro","最后是 {retrospect}，前缀 {retro} 表示向后", None),
 ("retrospect","card","d_retro","向后看，就是 {retrospect}，回顾", None),
 ("retrospect","card","album","翻开旧相册，一页一页，全是这些年走过的路", None),
 ("retrospect","phrase","album","{in retrospect}，回想起来，常放在句子开头", None),

 ("summary","sum","sum","回顾一下：{spect} 等于看", None),
 ("summary","sum","sum","{inspect}、{expect}、{respect}、{suspect}", "inspect, expect, respect, suspect"),
 ("summary","sum","sum","{prospect}、{perspective}、{spectator}、{retrospect}", "prospect, perspective, spectator, retrospect"),
 ("summary","sum","sum","一个词根，八个单词，你记住了吗？", None),
]
