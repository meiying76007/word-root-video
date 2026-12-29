# 旁白脚本：sec=所属单词, stage=左侧信息阶段, scene=右侧插画, text=字幕({}内高亮), say=配音文本(缺省同字幕)
S = [
 ("root","intro","top","{vert} 这个词根，在四六级里出镜率特别高", None),
 ("root","intro","pinwheel","它来自拉丁语，意思只有一个字：{转}", None),
 ("root","intro","ring","抓住这个“转”，下面八个单词一次搞定", None),

 ("introvert","pre","d_intro","先看 {introvert}，前缀 {intro} 表示向内", None),
 ("introvert","root","d_intro","{vert} 是转", None),
 ("introvert","card","d_intro","注意力总往里转的人，就是 {introvert}，内向的人", None),
 ("introvert","card","sofa","周末朋友约他去聚会，他回了一句“下次吧”", None),
 ("introvert","card","sofa","然后窝在沙发上，安安静静看了一天书", None),
 ("introvert","card","sofa","这就是 {introvert}，也就是 {i} 人", "这就是 introvert，也就是 i 人"),

 ("extrovert","pre","d_extro","再看 {extrovert}，前缀 {extro} 表示向外", None),
 ("extrovert","card","d_extro","注意力总往外转的人，就是 {extrovert}，外向的人", None),
 ("extrovert","card","lift","电梯里才三十秒，她已经和邻居聊到了周末一起爬山", None),
 ("extrovert","card","lift","这就是 {extrovert}，也就是 {e} 人", None),

 ("universe","pre","d_uni","{universe}，前缀 {uni} 是“一”", None),
 ("universe","root","d_uni","{verse} 是 {vert} 的变体，同样表示转", None),
 ("universe","card","orbit","万事万物转成一个整体，就是 {universe}，宇宙", None),
 ("universe","card","orbit","月亮绕着地球转，地球绕着太阳转，全都在同一个大圈里", None),

 ("divert","pre","d_di","{divert}，前缀 {di} 表示分开", "divert，前缀 D I 表示分开"),
 ("divert","card","d_di","从原来的方向转开，就是 {divert}，转移、使转向", None),
 ("divert","card","cat","小猫正盯着桌上的鱼，你晃了晃逗猫棒，它立刻扭头扑了过来", None),
 ("divert","card","cat","这就是 {divert}，转移注意力", None),
 ("divert","phrase","road","前方施工，车辆被 {divert} 到旁边的小路，也是这个词", None),

 ("avert","pre","d_a","{avert}，前缀 {a} 表示离开", None),
 ("avert","card","d_a","把东西转开，就是 {avert}，避开、防止", None),
 ("avert","card","tv","恐怖片演到最吓人的地方，你赶紧把眼睛转开", None),
 ("avert","phrase","tv","这就是 {avert your eyes}，移开视线", None),
 ("avert","phrase2","brake","及时踩下刹车，{avert} 一场事故，就是防止", None),

 ("adverse","pre","d_ad","{adverse}，前缀 {ad} 表示朝向", "adverse，前缀 A D 表示朝向"),
 ("adverse","card","d_ad","转过来冲着你、跟你对着干，就是 {adverse}，不利的、恶劣的", None),
 ("adverse","card","bike","骑车去上班，偏偏一路顶头风，怎么蹬都骑不快", None),
 ("adverse","phrase","bike","这就是 {adverse wind}，逆风", None),
 ("adverse","deriv","hill","去掉 {e}，加上 {ity}，变成名词 {adversity}，逆境", "去掉 e，加上 I T Y，变成名词 adversity，逆境"),

 ("reverse","pre","d_re","{reverse}，前缀 {re} 表示往回", "reverse，前缀 R E 表示往回"),
 ("reverse","card","d_re","往回转，就是 {reverse}，颠倒、倒退", None),
 ("reverse","phrase","rewind","把视频 {reverse} 一下，洒出去的水又回到了杯子里", None),
 ("reverse","phrase2","park","倒车入库，也叫 {reverse the car}", None),
 ("reverse","deriv","hat","去掉 {e}，加上 {ible}，变成形容词 {reversible}", "去掉 e，加上 I B L E，变成形容词 reversible"),
 ("reverse","deriv","hat","可以反过来的，比如正反两面都能戴的帽子", None),

 ("convert","pre","d_con","最后是 {convert}，前缀 {con} 表示完全、彻底", None),
 ("convert","card","d_con","彻底转个样，就是 {convert}，转变、转换", None),
 ("convert","phrase","money","把人民币 {convert} 成美元，是兑换", None),
 ("convert","phrase2","cafe","把旧仓库 {convert} 成一家咖啡馆，是改造", None),

 ("summary","sum","sum","回顾一下：{vert} 等于转", None),
 ("summary","sum","sum","{introvert}、{extrovert}、{universe}、{divert}", "introvert, extrovert, universe, divert"),
 ("summary","sum","sum","{avert}、{adverse}、{reverse}、{convert}", "avert, adverse, reverse, convert"),
 ("summary","sum","sum","一个词根，八个单词，你记住了吗？", None),
]
