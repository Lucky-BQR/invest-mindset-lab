function studyLocalLibrary(catalog, shelves) {
  // 本机索引不联网，检索只比较显式词组、题名和用户输入。立场仍由读者选择。
  const {items=[], pairs={}, ids=[], publications={}} = catalog || {};
  const clean = s => String(s || '').normalize('NFKC').toLowerCase().replace(/[\s·，。、’‘“”()《》_：:—\-]/g,'');
  const byId = new Map(items.map(r => [r.key,r]));
  const byShelf = shelves.map((_,i) => items.filter(r => r.shelf === i));
  const sourceName = r => [shelves[r.shelf][0],r.folder,r.title].filter(Boolean).join(' → ');
  const origin = r => catalog?.imaBase && ids[r.shelf] ? catalog.imaBase+ids[r.shelf] : '';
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
    return {r,tags,title,topic,detail,body:[sourceName(r),detail,r.test,extraSource(r)?.[0]].map(clean).join('|')};
  });
  const frequencies = new Map();
  for (const {tags} of index) for (const tag of tags) frequencies.set(tag,(frequencies.get(tag)||0)+1);
  function lookup(query) {
    const q = clean(query);
    if (q.length < 2) return [];
    const year = q.match(/(?:19|20)\d{2}/)?.[0];
    const named = q.match(/招商银行|招行|中国平安|平安银行|中国银行|农业银行|建设银行|工商银行|交通银行|邮储银行|腾讯|阿里巴巴|贵州茅台|茅台|五粮液|比亚迪|宁德时代|可口可乐|美国运通|富国银行|ibm|英伟达/g) || [];
    const hits = [];
    for (const {r,tags,title,topic,detail} of index) {
      const matches = tags.filter(t => t.length > 1 && q.includes(t));
      // 一个长词命中时不重复累计其子串。“平安保险”和“平安”只算一次。
      const distinct = matches.filter(t=>!matches.some(long=>long!==t && long.includes(t)));
      let score = distinct.reduce((n,t)=>n+Math.min(8,t.length)+(title.includes(t)?3:0)+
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
        const rightYear = q.includes(year+'财年') ? topic.includes(year+'财年') : title.includes(year);
        if (rightYear) score+=16;
        else if (/(?:19|20)\d{2}/.test(title)) score*=0.25;
      }
      if (score && q.includes('定投') && title.includes('定投')) score+=8;
      if (score && q.includes('股东信') && r.kind==='股东信原文选读') score+=4;
      if (score) hits.push({r,score,terms:distinct});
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
  function suggest(query,hits) {
    const q = clean(query);
    if (!items.length || !q) return;
    // 先识别完整问题，避免单个公司名盖过真正讨论的主题。
    if (/朋友圈|群聊|工作联系人/.test(q)) return 'chat';
    if (/可转债|可转换债券|转股|债底/.test(q)) return 'bonds';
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
    return [r.kind+' · '+sourceName(r),r.summary,'本站追问 · '+r.test,
      ...[pub,extraSource(r)].filter(Boolean).map(p=>`[${p[0]}](${p[1]}) · ${p[2]}`)].filter(Boolean).join('\n\n');
  }
  return {items,readings,lookup,suggest,shelfMatches,shelfItems,related,notes,sourceName,origin,publication,extraSource};
}
