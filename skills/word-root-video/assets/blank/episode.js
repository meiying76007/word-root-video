/* 本期词根与单词卡内容。键的顺序 = 讲解顺序 = 结尾回顾的顺序（建议 6–10 个，偶数最整齐） */
const ROOT={name:'xxx',mean:'义',re:/(xxx|xxy)/};   // re：短语里要标橙的词根及其变体
const WORDS = {
  // parts: [片段, 1=词根(橙)/0=其他(深蓝)]；pre/root: [拼写, 中文含义]；eq: 公式卡与回顾页上的释义
  // 可选：phrase / phrase2: [英文短语, 中文]；deriv: {parts, mean, note}；swap:true 表示词根在前、后缀在后
  // word1:{parts:[['pre',0],['xxx',1]],ipa:'/…/',mean:'v. 释义；释义',pre:['pre','向内'],root:['xxx','义'],eq:'释义',
  //   phrase:['word1 something','中文'],deriv:{parts:[['pre',0],['xxx',1],['ion',0]],mean:'n. 释义',note:'+ ion → 名词'}},
};
