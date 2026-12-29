# 旁白脚本。每句一行：(单词, 阶段, 插画场景名, 字幕, 配音文本)
#   单词   "root"=开场，"summary"=结尾回顾，其余必须是 episode.js 里 WORDS 的键
#   阶段   intro | pre(只出前缀) | root(再出词根) | card(公式卡) | phrase | phrase2 | deriv(派生词卡) | sum
#   场景   scenes.js 里 SCENES 的键；"ring"=内置的“单词围着词根转”；summary 段随便填
#   字幕   {花括号} 里的词会标成橙色
#   配音   None=照字幕念；字幕里的前缀/后缀念不准时在这里改写（如 "前缀 R E 表示往回"）
# VOICE = "zh-CN-YunxiNeural"   # 可选：XiaoxiaoNeural(女) / YunyangNeural(男·新闻) 等
# RATE = "+6%"                  # 可选：语速
S = [
 ("root","intro","SCENE_A","{xxx} 这个词根……", None),
 ("root","intro","SCENE_B","它来自拉丁语，意思是：{…}", None),
 ("root","intro","ring","记住这个“…”，下面八个单词一次搞定", None),

 # —— 每个单词一段：拆前缀 → 词根 → 得出词义 → 生活小场景 → 点题（可加短语/派生词）——
 # ("word1","pre","d_xxx","先看 {word1}，前缀 {xx} 表示……", None),
 # ("word1","root","d_xxx","{xxx} 是……", None),
 # ("word1","card","d_xxx","……，就是 {word1}，……", None),
 # ("word1","card","story1","（一个画得出来的具体生活场景）", None),
 # ("word1","card","story1","这就是 {word1}，……", None),

 # —— 结尾必须正好 4 句：总起、前一半单词、后一半单词、收尾 ——
 ("summary","sum","sum","回顾一下：{xxx} 等于……", None),
 ("summary","sum","sum","{word1}、{word2}、{word3}、{word4}", "word1, word2, word3, word4"),
 ("summary","sum","sum","{word5}、{word6}、{word7}、{word8}", "word5, word6, word7, word8"),
 ("summary","sum","sum","一个词根，八个单词，你记住了吗？", None),
]
