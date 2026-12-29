/* 本期词根与单词卡内容 */
const ROOT={name:'vert',mean:'转',re:/(vert|vers)/};
const WORDS = {
  introvert:{parts:[['intro',0],['vert',1]],ipa:'/ˈɪntrəvɜːt/',mean:'n. 内向的人；i 人',pre:['intro','向内'],root:['vert','转'],eq:'内向的人'},
  extrovert:{parts:[['extro',0],['vert',1]],ipa:'/ˈekstrəvɜːt/',mean:'n. 外向的人；e 人',pre:['extro','向外'],root:['vert','转'],eq:'外向的人'},
  universe:{parts:[['uni',0],['vers',1],['e',0]],ipa:'/ˈjuːnɪvɜːs/',mean:'n. 宇宙；万物',pre:['uni','一'],root:['verse','转'],eq:'宇宙'},
  divert:{parts:[['di',0],['vert',1]],ipa:'/daɪˈvɜːt/',mean:'v. 转移；使转向',pre:['di','分开'],root:['vert','转'],eq:'转移',phrase:['divert traffic','车辆改道']},
  avert:{parts:[['a',0],['vert',1]],ipa:'/əˈvɜːt/',mean:'v. 避开；防止',pre:['a','离开'],root:['vert','转'],eq:'避开、防止',phrase:['avert your eyes','移开视线'],phrase2:['avert an accident','防止事故']},
  adverse:{parts:[['ad',0],['vers',1],['e',0]],ipa:'/ˈædvɜːs/',mean:'adj. 不利的；恶劣的',pre:['ad','朝向'],root:['verse','转'],eq:'不利的、恶劣的',phrase:['adverse wind','逆风'],
    deriv:{parts:[['ad',0],['vers',1],['ity',0]],mean:'n. 逆境',note:'去掉 e，+ ity → 名词'}},
  reverse:{parts:[['re',0],['vers',1],['e',0]],ipa:'/rɪˈvɜːs/',mean:'v. 颠倒；倒退；倒车',pre:['re','往回'],root:['verse','转'],eq:'颠倒、倒退',phrase:['reverse a video','倒放视频'],phrase2:['reverse the car','倒车'],
    deriv:{parts:[['re',0],['vers',1],['ible',0]],mean:'adj. 可反转的；正反两用的',note:'去掉 e，+ ible → 形容词'}},
  convert:{parts:[['con',0],['vert',1]],ipa:'/kənˈvɜːt/',mean:'v. 转变；转换',pre:['con','完全'],root:['vert','转'],eq:'转变、转换',phrase:['convert RMB to dollars','兑换'],phrase2:['convert a warehouse','改造']},
};
