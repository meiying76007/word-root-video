/* 本期词根与单词卡内容 */
const ROOT={name:'spect',mean:'看',re:/(spect|spic)/};
const WORDS = {
  inspect:{parts:[['in',0],['spect',1]],ipa:'/ɪnˈspekt/',mean:'v. 检查；查验',pre:['in','向内'],root:['spect','看'],eq:'检查'},
  expect:{parts:[['ex',0],['pect',1]],ipa:'/ɪkˈspekt/',mean:'v. 期待；预料',pre:['ex','向外'],root:['(s)pect','看'],eq:'期待、预料',
    deriv:{parts:[['ex',0],['pect',1],['ation',0]],mean:'n. 期望；预期',note:'+ ation → 名词'}},
  respect:{parts:[['re',0],['spect',1]],ipa:'/rɪˈspekt/',mean:'v./n. 尊敬；尊重',pre:['re','再、回'],root:['spect','看'],eq:'尊敬',phrase:['show respect','表达敬意']},
  suspect:{parts:[['su',0],['spect',1]],ipa:'/səˈspekt/',mean:'v. 怀疑　n. 嫌疑人',pre:['sus','在下面'],root:['spect','看'],eq:'怀疑',phrase:['the prime suspect','头号嫌疑人'],
    deriv:{parts:[['su',0],['spic',1],['ious',0]],mean:'adj. 可疑的；起疑心的',note:'spic 是 spect 的变体，+ ious → 形容词'}},
  prospect:{parts:[['pro',0],['spect',1]],ipa:'/ˈprɒspekt/',mean:'n. 前景；展望',pre:['pro','向前'],root:['spect','看'],eq:'前景、展望',phrase:['job prospects','就业前景']},
  perspective:{parts:[['per',0],['spect',1],['ive',0]],ipa:'/pəˈspektɪv/',mean:'n. 视角；观点',pre:['per','穿过'],root:['spect','看'],eq:'视角、观点',phrase:['from my perspective','在我看来']},
  spectator:{parts:[['spect',1],['ator',0]],ipa:'/spekˈteɪtə/',mean:'n. 观众',pre:['spect','看'],root:['ator','…的人'],swap:true,eq:'观众'},
  retrospect:{parts:[['retro',0],['spect',1]],ipa:'/ˈretrəspekt/',mean:'n./v. 回顾',pre:['retro','向后'],root:['spect','看'],eq:'回顾',phrase:['in retrospect','回想起来']},
};
