function studyLocalLibrary(catalog, shelves) {
  // 本机索引不联网，检索只比较显式词组、题名和用户输入。立场仍由读者选择。
  const {items=[], pairs={}, ids=[], publications={}} = catalog || {};
  const clean = s => String(s || '').normalize('NFKC').toLowerCase().replace(/[\s·，。、’‘“”()《》_：:—\-]/g,'');
  const byId = new Map(items.map(r => [r.key,r]));
  const byShelf = shelves.map((_,i) => items.filter(r => r.shelf === i));
  const sourceName = r => r.external ? '延伸原作 → '+r.title : [shelves[r.shelf][0],r.folder,r.title].filter(Boolean).join(' → ');
  const origin = r => !r.external && catalog?.imaBase && ids[r.shelf] ? catalog.imaBase+ids[r.shelf] : '';
  const publication = r => publications[r.source];
  const extraSource = r => publications[r.extraSource];
  const readings = {};
  for (const [key,[title,a,b,test]] of Object.entries(pairs)) {
    const sides = [a,b].map(([id,author,stance,apply,boundary])=>{
      const r = byId.get(id);
      return {material:r,author,stance,source:r.summary,apply,boundary:r.test,challenge:boundary};
    });
    readings[key] = {title,sides,objections:sides.map(s=>s.challenge),test};
  }
  const index = items.map(r => {
    const tags = [...new Set(r.keywords.split(' ').map(clean))];
    const title = clean(r.title);
    const topic = clean(r.topic);
    const annual = title.match(/((?:19|20)\d{2})年?(?:年报|年度报告)/);
    const aliases = annual ? tags.flatMap(t => [t+annual[1]+'年报',t+annual[1]+'年度报告']) : [];
    const detail = [title,topic,...tags,...aliases,r.summary,r.kind,publication(r)?.[0]].map(clean).join('|');
    return {r,tags,title,topic,detail,body:[sourceName(r),detail,r.counter,r.test,extraSource(r)?.[0]].map(clean).join('|')};
  });
  const frequencies = new Map();
  // 先辨认半年报，避免把其中的“年报”当作全年报告。
  const reportPeriod = s => /半年度报告|半年报|中期报告|中报/.test(s) ? 'half' :
    /年度报告|年报/.test(s) ? 'year' : '';
  for (const {tags} of index) for (const tag of tags) frequencies.set(tag,(frequencies.get(tag)||0)+1);
  function lookup(query) {
    const q = clean(query);
    if (q.length < 2) return [];
    const year = q.match(/(?:19|20)\d{2}/)?.[0];
    const period = year && reportPeriod(q);
    const named = q.match(/招商银行|招行|中国平安|平安银行|中国银行|农业银行|建设银行|工商银行|交通银行|邮储银行|腾讯|阿里巴巴|贵州茅台|茅台|五粮液|比亚迪|宁德时代|可口可乐|美国运通|富国银行|ibm|英伟达|福耀玻璃|中国移动|伊利股份|格力电器|中际旭创|三峡能源|国电南瑞|爱尔眼科|长江电力|金山办公|长城汽车|韵达股份|龙芯中科|隆基绿能|阳光电源|金风科技|通策医疗|南京银行|片仔癀|国投电力|隆基股份|徐工机械|恒立液压|联影医疗|洋河股份|温氏股份|长安汽车|长川科技|锡业股份|鹏辉能源|高德红外|顺络电子|雅化集团|长信科技|通富微电|鹏鼎控股|鼎龙股份|长春高新|钛能化学|钒钛股份|通威股份|长电科技|闻泰科技|金诚信|阿特斯|陕西煤业|金力永磁|金发科技|铜陵有色|锦浪科技|隧道股份|雅克科技|雅戈尔|顾家家居|首创环保|首旅酒店|驰宏锌锗|鱼跃医疗|鲁西化工|龙佰集团/g) || [];
    const hits = [];
    for (const {r,tags,title,topic,detail} of index) {
      const matches = tags.filter(t => t.length > 1 && q.includes(t));
      // 一个长词命中时不重复累计其子串。“平安保险”和“平安”只算一次。
      const distinct = matches.filter(t=>!matches.some(long=>long!==t && long.includes(t)));
      let score = distinct.reduce((n,t)=>n+Math.min(8,t.length)+(t.length>=4?3:0)+(title.includes(t)?3:0)+
        (topic.includes(t)?4:0)+(frequencies.get(t)<10?2:0),0);
      if (q===title) score+=100;
      else if (title.length > 3 && q.includes(title)) score+=18;
      else if (title.includes(q) || topic.includes(q)) score+=10;
      else if (q.length >= 3 && detail.includes(q)) score+=3;
      if (score && r.topic) score+=1;
      if (score && named.length) {
        if (named.some(t=>title.includes(t) || tags.includes(t))) score+=10;
        else score=0;
      }
      if (score && year) {
        const rightYear = q.includes(year+'财年') ? topic.includes(year+'财年') || title.includes(year+'财年') : title.includes(year);
        if (rightYear) {
          score+=16;
          if (period && reportPeriod(title)===period) score+=8;
        }
        else if (/(?:19|20)\d{2}/.test(title)) score*=0.25;
      }
      if (score && q.includes('定投') && title.includes('定投')) score+=8;
      if (score && q.includes('股东信') && r.kind==='股东信原文选读') score+=4;
      if (score && q.includes('股东信') && title.includes('股东信')) {
        if (/巴菲特|伯克希尔/.test(q) && /巴菲特|伯克希尔/.test(title)) score+=12;
        if (/芒格|韦斯科/.test(q) && /芒格|韦斯科/.test(title)) score+=12;
      }
      if (score && r.kind.startsWith('原文精读') && distinct.length && (!year || title.includes(year))) score+=3;
      if (score) hits.push({r,score,terms:distinct});
    }
    // 完整问题已指向一组对读时，让这组材料出现在相关出处中，仍优先保留精确题名和年份。
    const pair = readings[matchingTopic(q)];
    if (pair && !year && !named.length) {
      for (const {material} of pair.sides) {
        const match = hits.find(x=>x.r===material);
        if (match) match.score+=9;
        else hits.push({r:material,score:12,terms:[]});
      }
    }
    return hits.sort((a,b)=>b.score-a.score || a.r.key.localeCompare(b.r.key));
  }
  const themes = {
    thesis:'pa vanke', tencentAI:'ecosystem bear q1 bull work week nvda', buyback:'ibm letter',
    signals:'rules sharpe momentum score discipline position', funds:'chip template',
    dividends:'sanhu pingan bank', reflexivity:'reflex amex psych sentiment hk fog',
    circle:'value duan humble munger', rotation:'deposit state land', moat:'wine',
    defence:'barbell option hedge', quality:'gold accounts statements',
    weight:'fund', balance:'rebalance strategy', candy:'sees', loss:'tool',
    merger:'events deal', bonds:'bond cb', bias:'logic munger'
  };
  const topicFor = new Map(Object.entries(themes).flatMap(([k,names]) => names.split(' ').map(id=>[id,k])));
  const topics = [
    ['crowdFeedback',/群体智慧|集体智慧|听.*(更多人|别人|大家).*(准|判断|意见)|意见.*(接近|一致).*(准|正确)|多人.*(更准|更准确)/],
    ['volatilityCash',/波动.*(永久|本金|危险|就是风险|意味着风险|代表风险)|本金.*(波动|永久损失)|贝塔.*风险/],
    ['storeGrowth',/(开店|老店|新店|一家店|门店).*(多开|复制|扩张|回报|赚钱|越多)|扩店.*(回报|赚钱)|增量资本回报/],
    ['inflationPass',/提价.*(通胀|通货膨胀|抗通胀)|通胀.*(提价|涨价|定价权|喜诗糖果)|定价权.*通胀/],
    ['quoteGap',/报价.*(套利|赚.*差价|偏离)|同一.*(价格|报价).*套利|金银比.*(时间|同步|套利)/],
    ['valuationRange',/估值区间|内在价值.*(区间|范围|准确|精确|单点)|折现.*(区间|范围)|估值.*(一个范围|精确到)/],
    ['purchaseHouse',/换房.*(时机|差价|价差|首付|机会)|差价.*(换房|置换)|首付.*净资产/],
    ['riskChecklist',/尽职调查|尽调.*(收购|风险|并购|清单)|收购.*(尽调|清单|查账|预付)|预付款.*(占用|去向|设备款)/],
    ['toolLearning',/(ai|人工智能|大模型).*(独立判断|学得|学会|学习效果|帮我学|代做|学懂|学到)|学会.*(ai|人工智能)/],
    ['costOfTrading',/回测.*(实盘|成本|换手|扣费|过拟合)|实盘.*回测|频繁交易.*(成本|收益)|均线.*(过拟合|回测)/],
    ['quarterGap',/回款.*(旺季|错季|错开|早于利润)|盈利旺季|赚钱.*没收到钱|赚了钱.*没收到钱|隆平高科.*(季度|现金|利润)/],
    ['shopYield',/(资本回报率|投入资本回报|高roic|开店).*(价格|贵|值得|买入|收购价)|好店.*(价格|贵|值得)/],
    ['equalWeight',/等权.*(优化|配置|组合|模型)|优化.*(等权|平均分配|平均买)|组合优化/],
    ['payingUsers',/用户.*(黏性|粘性|留存|留下|活跃).*(赚钱|付费|利润|变现|收入)|免费用户.*(成本|赚钱)|月活.*(收入|付费|变现)/],
    ['aiSpending',/(算力|ai|资本开支).*(设备商|供应商|设备订单|中标)|设备商.*(算力|ai)/],
    ['marketHorizon',/(供给|短缺|缺货|供应).*(涨价|价格上涨).*(持续|多久|维持)|鱼市.*(涨价|供应|供给)/],
    ['repurchaseValue',/分红.*回购|回购.*(分红|派息|股息|股东价值|股东回报)|派息.*回购/],
    ['fundOverlap',/宽基.*(行业|主题).*(分散|重合|重叠|风险|etf)|行业etf.*(宽基|分散|重叠)|基金.*(持仓重叠|持仓重合)/],
    ['bondPeriod',/零息债|债券.*(提前用钱|提前卖出|提前出售)/],
    ['bufferChange',/(不良率|不良贷款率).*(没变|不变|持平|相同).*(缓冲|风险|拨备)|贷款拨备率.*(验算|复算|怎么算)/],
    ['grossBridge',/腾讯.*(毛利|营业成本)|广告毛利.*(收入|成本)/],
    ['shareVsSales',/(份额|渗透率).*(提高|增长|增加|上升|变高|上涨).*(销量|销售额|多卖|少卖)|销量.*(份额|渗透率).*(提高|增长|上升)/],
    ['quoteBias',/(黄金|金价|沪金).*(波动率|逃顶|择时|卖点|乖离)|波动率.*(黄金|金价)/],
    ['fiscalDemand',/补贴.*(消费|内需|需求|支出)|消费.*(补贴|补助)/],
    ['depositCash',/片仔癀.*(现金|存单|回款)|存单.*(现金|经营)|经营现金流.*(翻倍|暴增|大增)/],
    ['payTerms',/供应商.*(账期|付款)|账期.*(现金|缩短)|缩短.*账期|长安汽车.*(现金|付款)|现金流下降.*(竞争力|变差)/],
    ['grossChannel',/直销.*(翻倍|销量|每吨|吨价|增收)|茅台.*(每吨|吨价|直销增长|直销占比)|渠道扩张/],
    ['nplScale',/不良.*(余额|分母|规模|拨备)|拨备覆盖率|贷款.*(质量|不良率)/],
    ['quarterPace',/年化.*(一季|季度)|一季.*(乘四|推算|全年|年化)|季度.*(乘四|外推|年化)|洋河.*利润/],
    ['costPass',/增收不增利|收入.*(利润弹性|利润反降|利润下降)|增收.*减利|营收增长.*(利润|赚)/],
    ['timeOrder',/退休.*(顺序|提款|回报|现金)|收益顺序|涨跌顺序|提款.*(风险|顺序)|先跌后涨|fire.*(顺序|退休|提取)/],
    ['fxPremium',/溢价.*(汇率|净值上涨|净值涨|等不等|等待)|汇率.*溢价|qdii.*(回报|亏|汇率)|指数涨.*(亏|没赚)/],
    ['cycleCapacity',/产能过剩|扩产.*(周期|需求|供给|过剩)|周期股.*(估值|便宜|市盈率)|高峰利润/],
    ['netScale',/分工.*(市场|规模|成本)|市场范围|专业分工|过度专业化|供应链.*(集中|断供|专业)/],
    ['orderSignal',/订单.*(积压|爆满|兑现|重复|过剩|排.*满)|积压.*订单|在手订单/],
    ['leaderRisk',/龙头.*(永远|长期|一直|不变)|市值排名|第一名.*(长期|持有)/],
    ['fxProfit',/福耀.*(汇率|汇兑|汇差|利润)|汇兑(收益|损失|损益)/],
    ['milkStock',/伊利|奶粉.*库存|库存下降.*(需求|买|卖)|去库存.*(消费|回暖)/],
    ['channel',/茅台.*(直销|成本|毛利|渠道|库存)|五粮液.*(库存|销售|动销)|白酒.*(库存|动销|提价|品牌力)|直销.*毛利/],
    ['spreadVolume',/银行.*(净?息差|利差|放贷|贷款增长)|净息差|息差收窄|存款成本/],
    ['badAssets',/不良率.*(改善|下降|降低|处置)|批量转让|坏账.*(核销|清收)|核销.*不良/],
    ['powerCash',/(电力|水电|三峡能源|电站).*(分红|派息|现金|投资支出)/],
    ['greenCash',/(隆基|光伏|阳光电源).*(回款|现金|拐点|扭亏)|现金流转正.*(复苏|拐点|亏损)/],
    ['receipts',/应收.*(占比|回款|账期|变少|下降|周转)|回款.*应收|中际旭创.*回款/],
    ['cashSplit',/(比亚迪|格力).*(现金流|利润|现金)|经营现金流.*(利润|背离)|利润.*(经营现金|现金流.*(下|降|少|背离|反|可靠|更重要))|现金流.*利润.*(背离|打架|相反|分歧|跌|降|可靠|更重要|相信)|现金流.*(降|跌|减少).*利润/],
    ['timeReversal',/长期反转|过度反应|动量.*(反转|三年|持续多久)|输家.*(反超|赢家|翻身)/],
    ['priceTest',/市场(有|无)效|有效市场|法玛|席勒|过度波动|股价.*(剧烈波动|波动太大)/],
    ['winnerLuck',/超级投资者|猜硬币|长期跑赢.*(运气|能力)|连胜.*运气|同一(门派|流派)/],
    ['familiar',/卡尼曼|属性替代|(喜欢|熟悉|常用|爱用|好用|用得顺手).*(产品|股票|公司)|产品.*(好用|用得顺手|值得买)/],
    ['reinvestTest',/宁德时代.*(储能|动力|增速|增长)|再投资.*(增长|价值|成本)|达摩达兰|储能.*动力电池/],
    ['payoutMix',/美的.*(分红|回购|股息)|回购.*分红|分红.*回购|清仓式分红/],
    ['etfUse',/etf.*(交易|换手|频繁|溢价|净值|追涨|买卖)|博格|频繁.*etf/],
    ['bankStress',/富国银行|银行.*(坏账|不良|压力测试|信用风险|破净)/],
    ['shoe',/德克斯特|dexter|鞋业|工厂.*(优势|十年|竞争)/],
    ['cycleFirm',/cort|家具租赁|龙头.*(收入|下滑)|周期.*护城河/],
    ['insuranceMix',/承保|浮存金|保险公司.*(定价|利润|赚钱)/],
    ['growthValue',/费雪|费舍|成长股|增长.*(价值|毁|代价)|增量资本回报/],
    ['specialize',/分工|亚当斯密|国富论|生产效率|纺织|降本.*利润/],
    ['marketInfo',/哈耶克|价格信号|市场先生|暴跌.*(信息|消息)|跌价.*估值/],
    ['fundMix',/马[科柯]维茨|协方差|基金.*(分散|相关性)|多买几只基金|相关性.*(变|上升|提高)/],
    ['realGain',/购买力|净值创新高|通胀.*(跑赢|收益|目标)/],
    ['incentive',/激励偏差|激励机制|利益冲突|佣金|误判心理学|推荐人/]
  ];
  const titles = new Map(Object.entries(pairs).map(([key,[title]])=>[clean(title),key]));
  const matchingTopic = q => titles.get(q) || topics.find(([key,re])=>pairs[key] && re.test(q))?.[0];
  function suggest(query,hits) {
    const q = clean(query);
    if (!items.length || !q) return;
    // 先识别完整问题，避免单个公司名盖过真正讨论的主题。
    if (titles.has(q)) return titles.get(q);
    if (/朋友圈|群聊|工作联系人/.test(q)) return 'chat';
    if (/可转债|可转换债券|转股|债底/.test(q)) return 'bonds';
    const matched = matchingTopic(q);
    if (matched) return matched;
    if (pairs.regularInvest && /定投|定期定额|每月买|分批买入/.test(q)) return 'regularInvest';
    if (pairs.trend) {
      if (/动量|追涨|强者恒强|买强卖弱|趋势交易/.test(q)) return 'trend';
      if (/折旧|维持性资本|资本开支|重资产|轻资产|ebitda/.test(q)) return 'capex';
      if (/长期持有.*(认错|卖出|止损)|买入成本|成本价|逻辑破裂|何时认错|及时认错/.test(q)) return 'correct';
      if (/红利|股息|派息/.test(q) && /存款|债|替代|利息|收息/.test(q)) return 'redBond';
      if (/股债同跌|股债双杀|风险平价|股债.*(分散|对冲|搭配|风险|相关|组合)|60[\/／]40|股六债四/.test(q)) return 'stockBond';
      if (/留存收益|利润留存|分红.*再投|再投.*分红|分红.*扩张/.test(q)) return 'cashOrHold';
      if (/(收购|并购|合并).*(价值|规模|协同|做大|股东|划算)|换股收购/.test(q)) return 'scale';
      if (/烟蒂|好公司.*(贵|便宜|价格)|好生意.*(价格|便宜)|安全边际/.test(q)) return 'priceOrQuality';
      if (/风格漂移|策略失效|基金.*回撤|基金经理.*(相信|信任|失效)|明星基金/.test(q)) return 'fundSkill';
      if (/被动投资|低费率|十年赌约|指数.*(跑赢|主动|对冲基金)|主动.*(被动|指数)/.test(q)) return 'passive';
    }
    if (/并购|重组|品渥食品/.test(q)) return 'merger';
    if (/确认偏|确认性偏|社会认同|多篇文章|羊群效应|从众|同一.{0,3}来源|人云亦云/.test(q)) return 'bias';
    if (/科技仓位|仓位下降|基金经理|持仓比例|季报.{0,5}减/.test(q)) return 'weight';
    if (/回本|亏损?60%|跌了?六成/.test(q)) return 'loss';
    if (/回购|ibm/.test(q)) return 'buyback';
    if (/腾讯|微信|workbuddy|混元/.test(q) && /ai|投入|智能体|混元|大模型|workbuddy/.test(q)) return 'tencentAI';
    if (/越跌越|清仓|加仓|万科|抄底|价值陷阱|平安.*(便宜|低估)/.test(q)) return 'thesis';
    if (/股息|分红|派息/.test(q)) return 'dividends';
    if (/反身性|索罗斯/.test(q)) return 'reflexivity';
    if (/杠铃|对冲|期权|反脆弱/.test(q)) return 'defence';
    if (/夏普|过拟合|回测/.test(q)) return 'signals';
    if (/五粮液|白酒/.test(q)) return 'moat';
    if (/再平衡|股债平衡|调仓/.test(q)) return 'balance';
    if (/指数重合|持仓重合|重仓股重叠|分散风险|分散投资/.test(q)) return 'overlap';
    if (/半导体|行业基金|etf/.test(q)) return 'funds';
    if (/营收|现金流量表|盈利质量|自由现金流/.test(q)) return 'quality';
    if (/能力圈|懂产品|段永平/.test(q)) return 'circle';
    const main = hits[0]?.r.key;
    if (topicFor.get(main)==='tencentAI' && !/ai|投入|智能体|混元|大模型|workbuddy/.test(q)) return;
    return topicFor.get(main);
  }
  function shelfMatches(i,q) {
    const key = clean(q);
    return index.some(x => x.r.shelf === i && x.body.includes(key));
  }
  function shelfItems(i,q) {
    const key = clean(q);
    if (!key) return byShelf[i].slice();
    const found = index.filter(x=>x.r.shelf===i && x.body.includes(key));
    return found.sort((a,b)=>Number(b.title.includes(key))-Number(a.title.includes(key))).map(x=>x.r);
  }
  function related(r) {
    return lookup(r.reason).slice(0,6);
  }
  function notes(r) {
    const pub = publication(r);
    return [r.kind+' · '+sourceName(r),r.summary,r.counter && '换个角度 · '+r.counter,'本站追问 · '+r.test,
      ...[pub,extraSource(r)].filter(Boolean).map(p=>`[${p[0]}](${p[1]}) · ${p[2]}`)].filter(Boolean).join('\n\n');
  }
  return {items,readings,lookup,suggest,shelfMatches,shelfItems,related,notes,sourceName,origin,publication,extraSource};
}
