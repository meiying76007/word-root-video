/* 本期词根与单词卡内容 */
const ROOT={name:'port',mean:'运',re:/(port)/};
const WORDS = {
  import:{parts:[['im',0],['port',1]],ipa:'/ɪmˈpɔːt/',mean:'v. 进口；输入',pre:['im','向内'],root:['port','运'],eq:'进口'},
  export:{parts:[['ex',0],['port',1]],ipa:'/ɪkˈspɔːt/',mean:'v. 出口；输出',pre:['ex','向外'],root:['port','运'],eq:'出口'},
  transport:{parts:[['trans',0],['port',1]],ipa:'/trænˈspɔːt/',mean:'v./n. 运输',pre:['trans','从这到那'],root:['port','运'],eq:'运输',phrase:['public transport','公共交通']},
  portable:{parts:[['port',1],['able',0]],ipa:'/ˈpɔːtəbl/',mean:'adj. 便携的',pre:['port','运'],root:['able','能…的'],swap:true,eq:'便携的',phrase:['portable charger','充电宝']},
  porter:{parts:[['port',1],['er',0]],ipa:'/ˈpɔːtə/',mean:'n. 行李员；搬运工',pre:['port','运'],root:['er','…的人'],swap:true,eq:'行李员'},
  support:{parts:[['sup',0],['port',1]],ipa:'/səˈpɔːt/',mean:'v./n. 支持；支撑',pre:['sup','在下面'],root:['port','托、运'],eq:'支持',phrase:['support each other','互相支持']},
  report:{parts:[['re',0],['port',1]],ipa:'/rɪˈpɔːt/',mean:'v./n. 报告；报道',pre:['re','回'],root:['port','带'],eq:'报告',
    deriv:{parts:[['re',0],['port',1],['er',0]],mean:'n. 记者',note:'+ er → 做这件事的人'}},
  sport:{parts:[['s',0],['port',1]],ipa:'/spɔːt/',mean:'n. 运动',pre:['(di)s','离开'],root:['port','带'],eq:'运动'},
};
