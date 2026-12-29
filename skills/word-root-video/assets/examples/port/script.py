# 旁白脚本：(单词, 阶段, 插画, 字幕({}高亮), 配音文本(缺省同字幕))
S = [
 ("root","intro","carry","{port} 这个词根，生活里到处都能见到", None),
 ("root","intro","belt","它来自拉丁语，意思是带着东西走，一个字：{运}", None),
 ("root","intro","ring","记住这个“运”，下面八个单词一次搞定", None),

 ("import","pre","d_im","先看 {import}，前缀 {im} 就是 {in}，表示向内", "先看 import，前缀 I M 就是 in，表示向内"),
 ("import","root","d_im","{port} 是运", None),
 ("import","card","d_im","往里面运，就是 {import}，进口", None),
 ("import","card","dock","货轮靠了岸，一箱一箱的水果从国外运了进来", None),
 ("import","card","dock","这就是 {import}，进口", None),

 ("export","pre","d_ex","反过来，{export}，前缀 {ex} 表示向外", None),
 ("export","card","d_ex","往外面运，就是 {export}，出口", None),
 ("export","card","plane","工厂做好的玩具装上飞机，飞往世界各地", None),

 ("transport","pre","d_trans","{transport}，前缀 {trans} 表示从这边到那边", None),
 ("transport","card","d_trans","从一个地方运到另一个地方，就是 {transport}，运输", None),
 ("transport","card","truck","一车蔬菜清晨从乡下出发，中午就到了城里的菜市场", None),
 ("transport","phrase","truck","{public transport}，就是公共交通", None),

 ("portable","root","d_able","{portable}，这次 {port} 在前面，后缀 {able} 表示能够", None),
 ("portable","card","d_able","能带着走的，就是 {portable}，便携的", None),
 ("portable","card","fan","夏天出门，手里举着一个小风扇，走到哪儿吹到哪儿", None),
 ("portable","phrase","fan","充电宝的英文，就是 {portable charger}", None),

 ("porter","root","d_er","{porter}，后缀 {er} 表示人", "porter，后缀 E R 表示人"),
 ("porter","card","d_er","专门搬东西的人，就是 {porter}，行李员、搬运工", None),
 ("porter","card","bellhop","到了酒店门口，他接过你的箱子，一路推到房间", None),

 ("support","pre","d_sup","{support}，前缀 {sup} 是 {sub} 的变体，表示在下面", None),
 ("support","card","d_sup","从下面托着，就是 {support}，支持、支撑", None),
 ("support","card","shoulders","风筝挂在了树上，朋友让你踩着他的肩膀去够", None),
 ("support","phrase","shoulders","{support each other}，就是互相支持", None),

 ("report","pre","d_re","{report}，前缀 {re} 表示回", "report，前缀 R E 表示回"),
 ("report","card","d_re","把消息带回来，就是 {report}，报告、报道", None),
 ("report","card","boss","调查做完了，你带着数据跑回办公室，讲给老板听", None),
 ("report","deriv","boss","加上 {er}，{reporter}，把消息带回来的人，记者", "加上 E R，reporter，把消息带回来的人，记者"),

 ("sport","pre","d_dis","最后一个你可能想不到：{sport}", None),
 ("sport","root","d_dis","它原本是 {disport}，前缀 {dis} 表示离开", None),
 ("sport","card","d_dis","把人从工作里带走，去放松一下，就成了 {sport}，运动", None),
 ("sport","card","play","合上电脑，出门踢一场球，这就是 {sport} 最早的意思", None),

 ("summary","sum","sum","回顾一下：{port} 等于运", None),
 ("summary","sum","sum","{import}、{export}、{transport}、{portable}", "import, export, transport, portable"),
 ("summary","sum","sum","{porter}、{support}、{report}、{sport}", "porter, support, report, sport"),
 ("summary","sum","sum","一个词根，八个单词，你记住了吗？", None),
]
