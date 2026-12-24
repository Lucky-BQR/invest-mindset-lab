function createStudy() {
  const cases = studyCases();
  const trails = studyWorld();
  const thinkers = studyThinkers();
  const {refs, shelves} = studySources();
  const privateCopy = location.protocol === 'file:' && window.IMA_LOCAL;
  const local = studyLocalLibrary(privateCopy || window.STUDY_MATERIALS, shelves);
  const coreReadings = studyReadings();
  const coreSet = new Set(Object.keys(coreReadings));
  const readings = {...coreReadings, ...local.readings};
  const labs = studyLabs();
  const dojo = typeof createInvestDojo === 'function' ? createInvestDojo() : null;
  const sandbox = typeof createInvestSandbox === 'function' ? createInvestSandbox() : null;
  const companion = typeof createInvestCompanion === 'function' ? createInvestCompanion({
    dojo,
    sandbox,
    coreReadings,
    investTerms: getAllWikiTerms().filter(t => t.domainId === 'invest'),
    openDraft: (reason, falsify) => {
      data.drafts['write/free'] = { ...(data.drafts['write/free'] || {}), reason, falsify };
      save();
      showToast('已把单股全科体检报告带入猜想，可补充后保存留档');
      open('write/free');
    }
  }) : null;
  const playbook = typeof createPlaybookTheater === 'function' ? createPlaybookTheater() : null;
  const mastersDossiers = typeof createMastersDossiers === 'function' ? createMastersDossiers({
    onImportToStockCheck: payload => {
      if (companion?.loadStock) {
        companion.loadStock(payload);
        showToast(`🏥 已导入「${payload.name}」14 项年报参数并生成五维雷达！`);
        open('stockcheck');
      }
    }
  }) : null;
  const elderLog = typeof createElderLog === 'function' ? createElderLog() : null;
  const guidePlaybook = typeof createGuidePlaybook === 'function' ? createGuidePlaybook() : null;
  const macroAlloc = typeof createMacroAllocLab === 'function' ? createMacroAllocLab() : null;
  const valuationTrade = typeof createValuationTradeLab === 'function' ? createValuationTradeLab() : null;
  const rulesAntiscam = typeof createRulesAntiscamLab === 'function' ? createRulesAntiscamLab() : null;
  const reportMasters = typeof createReportMastersLab === 'function' ? createReportMastersLab({
    onImportToStockCheck: payload => {
      if (companion?.loadStock) {
        companion.loadStock(payload);
        showToast(`🏥 已把年报样本「${payload.name}」导入单股体检台并生成五维雷达！`);
        open('stockcheck');
      }
    }
  }) : null;
  const allocation = allocationExercise();
  const terms = new Map(getAllWikiTerms().map(t => [t.id,t]));
  const lessons = new Map(LESSONS.map(l => [l.id,l]));
  const tabs = {guide:'🗺️ 使用指南', rules:'📘 交易规则', antiscam:'🚫 10大反收割', valuation:'⚖️ 估值与买卖', etflab:'📊 ETF配置台', macrolab:'🌊 宏观利率', reportlab:'🔍 年报逐行拆', masters:'🏛️ 8大宗师馆', daily:'⚡ 每日5分钟', blindbox:'⏳ 去名盲盒', industries:'🧭 行业图鉴', roundtable:'🪑 宗师圆桌', dossiers:'🧬 十年病例', elderlog:'📓 情绪日志', stockcheck:'🏥 单股体检', backtest:'📈 回测沙盘', blowups:'💣 暴雷博物馆', tools:'📐 11 大量化工具', quiz:'🎯 模拟考场', charter:'📜 投资宪法', roadmap:'🧭 进阶路线图', checklist:'📋 买前清单', cases:'投资实战', debates:'百组对读', thinkers:'思想与流派', journal:'我的猜想', library:'资料索引', world:'世界探索'};
  const TAB_BENTO_META = {
    guide:      { icon: '🗺️', name: '使用指南', sub: '30天通关路线图' },
    daily:      { icon: '⚡', name: '每日5分钟', sub: '1测1雷微训练' },
    rules:      { icon: '📘', name: '交易规则', sub: '佣金·红利税手册' },
    antiscam:   { icon: '🚫', name: '10大反收割', sub: '散户归零避雷馆' },
    roadmap:    { icon: '🧭', name: '进阶路线图', sub: '200课四阶总图' },
    reportlab:  { icon: '🔍', name: '年报逐行拆', sub: '真假财报7步对账' },
    industries: { icon: '🧭', name: '行业图鉴', sub: '12大商业模式' },
    dossiers:   { icon: '🧬', name: '十年病例', sub: '15家巨头周期史' },
    stockcheck: { icon: '🏥', name: '单股体检', sub: '14项五维雷达' },
    blowups:    { icon: '💣', name: '暴雷博物馆', sub: '16宗法医解剖' },
    etflab:     { icon: '📊', name: 'ETF配置台', sub: '三笔钱与抗跌仓' },
    valuation:  { icon: '⚖️', name: '估值与买卖', sub: '五物种温度计' },
    macrolab:   { icon: '🌊', name: '宏观利率', sub: '时钟与利率重力' },
    backtest:   { icon: '📈', name: '回测沙盘', sub: '5大牛熊压测' },
    tools:      { icon: '📐', name: '11大量化工具', sub: 'FCF·凯利·费率差' },
    blindbox:   { icon: '⏳', name: '去名盲盒', sub: '15家隐名决策' },
    cases:      { icon: '⚔️', name: '投资实战', sub: '63组情景推演' },
    debates:    { icon: '⚖️', name: '百组对读', sub: '154组正反交锋' },
    masters:    { icon: '🏛️', name: '8大宗师馆', sub: '封神战与翻车录' },
    roundtable: { icon: '🪑', name: '宗师圆桌', sub: '12大心魔直答' },
    quiz:       { icon: '🎯', name: '模拟考场', sub: '四维能力测评' },
    thinkers:   { icon: '🧠', name: '思想与流派', sub: '跨流派适用边界' },
    checklist:  { icon: '📋', name: '买前清单', sub: '十道防错硬闸门' },
    elderlog:   { icon: '📓', name: '情绪日志', sub: '左右页A-E评分' },
    charter:    { icon: '📜', name: '投资宪法', sub: '能力圈与熔断线' },
    journal:    { icon: '✍️', name: '我的猜想', sub: '独立判断与复盘' },
    library:    { icon: '🗂️', name: '资料索引', sub: '26专题材料库' },
    world:      { icon: '🌐', name: '世界探索', sub: '跨学科问题链' }
  };
  const STUDY_NAV_GROUPS = [
    { id: 'start', num: '01', label: '起步与防坑', keys: ['guide', 'daily', 'rules', 'antiscam', 'roadmap'] },
    { id: 'business', num: '02', label: '年报与排雷', keys: ['reportlab', 'industries', 'dossiers', 'stockcheck', 'blowups'] },
    { id: 'valuation', num: '03', label: '估值与配仓', keys: ['etflab', 'valuation', 'macrolab', 'backtest', 'tools'] },
    { id: 'arena', num: '04', label: '剧场与宗师', keys: ['blindbox', 'cases', 'debates', 'masters', 'roundtable', 'quiz', 'thinkers'] },
    { id: 'guard', num: '05', label: '护栏与档案', keys: ['checklist', 'elderlog', 'charter', 'journal', 'library', 'world'] }
  ];
  let openDropdownId = null;
  function findNavGroupId(secKey) {
    const found = STUDY_NAV_GROUPS.find(g => g.keys.includes(secKey));
    return found ? found.id : 'start';
  }
  function renderStageNavInner(sectionKey) {
    const homeGroupId = findNavGroupId(sectionKey);
    const curMeta = TAB_BENTO_META[sectionKey] || { icon: '✦', name: tabs[sectionKey] || '' };
    const triggers = STUDY_NAV_GROUPS.map(g => {
      const isOpen = openDropdownId === g.id;
      const isHome = g.id === homeGroupId;
      const cls = ['slim-nav-group', isOpen ? 'is-open' : '', isHome ? 'is-current-group' : ''].filter(Boolean).join(' ');
      const menuItems = g.keys.map(k => {
        const m = TAB_BENTO_META[k] || { icon: '✦', name: tabs[k], sub: '' };
        return `<button type="button" class="slim-pop-item ${k === sectionKey ? 'is-current' : ''}" data-study="${k}">
          <span class="spi-ic">${m.icon}</span>
          <span class="spi-tx"><strong>${escapeHtml(m.name)}</strong><small>${escapeHtml(m.sub)}</small></span>
        </button>`;
      }).join('');
      return `
        <div class="${cls}">
          <button type="button" class="slim-nav-trigger" data-study="navdrop/${g.id}" aria-expanded="${isOpen}">
            <span class="snt-num">${g.num}</span>
            <span>${escapeHtml(g.label)}</span>
            <span class="snt-caret">▾</span>
          </button>
          ${isOpen ? `<div class="slim-nav-popover" role="menu">${menuItems}</div>` : ''}
        </div>
      `;
    }).join('');

    return `
      <div class="slim-nav-bar">
        <div class="slim-nav-groups">${triggers}</div>
        <div class="slim-nav-now" title="当前所在模块">${curMeta.icon} ${escapeHtml(curMeta.name)}</div>
      </div>
    `;
  }
  const mount = document.getElementById('study-mount');
  const h = escapeHtml;
  const getCase = id => cases.find(c => c.id === id);
  const getTrail = id => trails.find(w => w.id === id);
  const linkedTrails = id => trails.filter(w => w.cases.includes(id));
  const linkedCases = key => cases.filter(c => c.views.some(([k]) => k === key));
  const key = 'zhixing_study_v1';
  const data = {drafts:{}, records:[], seen:[], checklist:{target:'',checks:{}}};
  const CHECKLIST_ITEMS = [
    { id:'c1', gate:'一、能力圈与护城河硬线', title:'能力圈硬线自测', desc:'我能用三句大白话写清它为何赚钱、怎么赚钱，以及 5 年后大致的盈利区间；估不出来直接放弃。' },
    { id:'c2', gate:'一、能力圈与护城河硬线', title:'十年真护城河（商誉 ≠ 护城河）', desc:'能说清十年后它靠什么仍比对手更便宜或更被偏爱，不依赖单一明星高管或账面商誉。' },
    { id:'c3', gate:'一、能力圈与护城河硬线', title:'排除结构性颠覆与模式恶化', desc:'核查未遭遇低成本进口替代、零售自有品牌侵蚀、或客户采购模式集约化逆转。' },
    { id:'c4', gate:'二、财务真伪与并购排雷', title:'利润含金量与净现比核验', desc:'经营现金流与净利润匹配（近年净现比总体 ≥ 0.8），无“连续净利正而现金流负”或应收失控。' },
    { id:'c5', gate:'二、财务真伪与并购排雷', title:'排除存贷双高与隐性雷区', desc:'核对货币资金利息率与有息负债匹配度，无离奇存贷双高、关联掏空或拒绝穿透的异常项。' },
    { id:'c6', gate:'二、财务真伪与并购排雷', title:'商誉与资本开支（CapEx）健康', desc:'商誉占净资产比例可控，无高溢价画饼跨界并购（增值率 >300%/补偿 <47%）或失控低效烧钱。' },
    { id:'c7', gate:'三、估值赔率与真实要价', title:'按“真实要价 EV = 市值 + 净负债”核算', desc:'没有被高负债企业的表面低 PE 迷惑，且已交叉核对 PB、股息率与股债性价比（ERP/DRP）。' },
    { id:'c8', gate:'三、估值赔率与真实要价', title:'留足安全边际且远离极端拥挤', desc:'买价留有厚实安全垫（如低于三年合理估值 50% 或估值分位占优），不在成交拥挤度 ≥95% 时追高。' },
    { id:'c9', gate:'四、仓位纪律与反人性护栏', title:'100% 闲钱无杠杆 + 波动率仓位上限', desc:'绝不用融资/嵌套杠杆，单一品种仓位 ≤（可忍受组合回撤 ÷ 历史最大回撤），亏钱也能安稳入睡。' },
    { id:'c10', gate:'四、仓位纪律与反人性护栏', title:'事前写清阵型角色与认错退出条件', desc:'明确它是门将/后卫/中场还是前锋，并提前写下“什么基本面变化（而非短期涨跌）会让我果断卖出”。' }
  ];
  let storageWarning = '';
  let unreadable = false;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const saved = JSON.parse(raw);
      if (!saved?.drafts || !Array.isArray(saved.records) || !Array.isArray(saved.seen)) throw Error();
      Object.assign(data, saved);
    }
  } catch {
    unreadable = true;
    storageWarning = '无法读取原记录。本次内容暂存在当前页面，请在离开前导出笔记。';
  }
  function save() {
    try {
      if (!unreadable) {
        localStorage.setItem(key, JSON.stringify(data));
        storageWarning = '';
      }
    } catch {
      storageWarning = '浏览器无法保存。请在离开前到笔记档案导出记录。';
    }
    const hint = document.getElementById('study-storage');
    if (hint) hint.textContent = storageWarning;
    if (typeof window.syncInternalizationUI === 'function') window.syncInternalizationUI();
  }
  let route;
  let stack = [];
  let courseReturn = null;
  const filters = {cases:'',world:'',library:'',debates:'',debateGroup:''};
  const pages = {cases:1,world:1,debates:1};
  let activeToolIdx = 0;
  let hubStageId = 'start';
  const HUB_STAGE_DESCS = {
    start: '先建立买方底层规则与安全防火墙，避开普通人最容易踩的 10 个倾家荡产死穴。',
    business: '穿透财报数字看商业本质：逐行拆解真假年报、对照 12 行业图鉴与 16 宗历史暴雷全案。',
    valuation: '分清商业物种选对估值温度计，理解利率重力，并在历史极端股灾中压测你的资产配置。',
    arena: '隐去公司名字回到十年前迷雾实战，与 8 大投资宗师及 154 组正反思想正面交锋。',
    guard: '真金白银扣扳机前的五道纪律护栏：十条检查清单、情绪日志、个人投资宪法与思考留档。'
  };
  function hubView() {
    const curGrp = STUDY_NAV_GROUPS.find(g => g.id === hubStageId) || STUDY_NAV_GROUPS[0];
    const segTabs = STUDY_NAV_GROUPS.map(g => `
      <button type="button" class="rep-seg-btn ${g.id === curGrp.id ? 'is-active' : ''}" data-study="hubstage/${g.id}">
        ${g.num} · ${h(g.label)} (${g.keys.length})
      </button>
    `).join('');

    const cardsHtml = curGrp.keys.map(k => {
      const m = TAB_BENTO_META[k] || { icon: '✦', name: tabs[k], sub: '' };
      return `
        <button type="button" class="hub-tool-card" data-study="${k}">
          <span class="htc-orb" aria-hidden="true">${m.icon}</span>
          <span class="htc-body">
            <strong>${h(m.name)}</strong>
            <small>${h(m.sub)}</small>
          </span>
          <span class="htc-go">进入 →</span>
        </button>
      `;
    }).join('');

    return `<div class="lesson-header">
      ${button('back', stack.length ? '← 返回上一页' : '← 返回认知殿堂', 'back-link')}
      <div class="eyebrow">BUY-SIDE ARENA · 五阶递进 · 共 28 项买方实战工具与剧场</div>
      <h1 class="lesson-title">⚔️ 买方实战大厅</h1>
      <p class="lesson-lead">从防坑筑底、拆解真年报、测算估值配仓，到去名盲盒试炼与买前防错清单——按五个买方进阶阶段清晰归类，点选阶段即刻进入对应工作台。</p>
    </div>
    <div class="rep-sample-seg hub-five-tabs" role="tablist" aria-label="实战大厅五阶切换">${segTabs}</div>
    <section class="step-block">
      <div class="step-label">STAGE ${curGrp.num} · ${h(curGrp.label)}（本阶共 ${curGrp.keys.length} 项工作台）</div>
      <h2>${h(HUB_STAGE_DESCS[curGrp.id] || '')}</h2>
      <div class="hub-cards-grid">${cardsHtml}</div>
    </section>`;
  }
  function buildPageNums(cur, total) {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const res = [1];
    const s = Math.max(2, cur - 1);
    const e = Math.min(total - 1, cur + 1);
    if (s > 2) res.push('…');
    for (let p = s; p <= e; p++) res.push(p);
    if (e < total - 1) res.push('…');
    res.push(total);
    return res;
  }
  function renderStudyPager(pKey, totalItems, pageSize = 8) {
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    if (totalPages <= 1) return '';
    const cur = Math.min(Math.max(1, pages[pKey] || 1), totalPages);
    pages[pKey] = cur;
    const nums = buildPageNums(cur, totalPages).map(p =>
      p === '…'
        ? `<span class="wpager-ellipsis">…</span>`
        : `<button type="button" class="wpager-num ${p === cur ? 'active' : ''}" data-study="spage/${pKey}/${p}">${p}</button>`
    ).join('');
    return `
      <div class="wiki-pager-bar">
        <div class="wpager-info">共 <strong>${totalItems}</strong> 项 · 第 <strong>${cur} / ${totalPages}</strong> 页</div>
        <div class="wpager-controls">
          <button type="button" class="wpager-btn" ${cur <= 1 ? 'disabled' : ''} data-study="spage/${pKey}/${cur - 1}">← 上一页</button>
          <div class="wpager-nums">${nums}</div>
          <button type="button" class="wpager-btn" ${cur >= totalPages ? 'disabled' : ''} data-study="spage/${pKey}/${cur + 1}">下一页 →</button>
        </div>
      </div>`;
  }
  const debateSession = {};
  const currentDraft = () => data.drafts[route] || {};
  const record = id => data.records.find(r => r.id === id);
  const mostRecent = id => data.records.find(r => r.scenario === id);
  const stamp = ms => new Date(ms).toLocaleString('zh-CN',{hour12:false});
  const updated = r => r.reviews[0]?.time || r.time;
  const historyList = () => [...data.records].sort((a,b) => updated(b) - updated(a));
  const button = (dest, label, cls='kg-link-chip') => `<button type="button" class="${cls}" data-study="${dest}">${h(label)}</button>`;
  const primary = (dest,label) => button(dest,label,'btn btn-primary');
  const wrap = html => `<div class="kg-links-wrap">${html}</div>`;
  const text = value => `<p class="study-text">${h(value)}</p>`;
  const section = (kicker,title,body) => `<section class="step-block"><div class="step-label">${h(kicker)}</div><h2>${h(title)}</h2>${body}</section>`;
  const card = (kicker,title,body,links='',tone='') => `<div class="info-card ${tone}">
    <div class="info-kicker">${h(kicker)}</div><h4>${h(title)}</h4>${body}
    ${links ? wrap(links) : ''}</div>`;
  const grid = items => `<div class="info-grid cols-2">${items.join('')}</div>`;
  const termButton = id => button('term/'+id, terms.get(id).name);
  const lessonButton = n => button('lesson/lesson'+n, lessons.get('lesson'+n).title);
  const caseButton = c => button('case/'+c.id, c.title);
  const trailButton = w => button('trail/'+w.id, w.title);
  const askAI = button('copy','复制 AI 深挖指令');
  const refLinks = ids => wrap(ids.map(id => {
    const [name,url] = refs[id];
    return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="kg-link-chip">${h(name)} ↗</a>`;
  }).join(''));
  function materialSource(r) {
    const sources = [local.publication(r),local.extraSource(r)].filter(Boolean);
    const link = (name,url) => `<a class="kg-link-chip" target="_blank" rel="noopener noreferrer" href="${h(url)}">${h(name)} ↗</a>`;
    const original = local.origin(r);
    return `<div class="study-hint">${h(local.sourceName(r))}</div>` +
      sources.map(pub=>text((pub===local.publication(r) ? '公开材料核对 · ' : '延伸阅读 · ')+pub[2])).join('') +
      ((original || sources.length) ? wrap((original ? link('打开 ima 原库',original) : '') + sources.map(pub=>link(pub[0],pub[1])).join('')) : '');
  }
  function materialView(r) {
    return `<details class="study-stop">
      <summary>${h(r.topic ? r.topic+' ｜ '+r.title : r.title)}</summary>
      <div class="info-kicker">${h(r.kind)}${r.kind.includes('自动摘要') ? ' · 未核对全文' : ''}</div>
      ${text(r.summary)}${r.counter ? text('换个角度 · '+r.counter) : ''}${text('本站追问 · '+r.test)}${materialSource(r)}
    </details>`;
  }
  function relatedView(r) {
    const list = local.related(r);
    if (!list.length) return '';
    return `<details><summary>${privateCopy ? '本机资料' : '资料索引'} · 查看 ${list.length} 条相关材料与出处</summary>
      ${list.map(({r:item})=>materialView(item)).join('')}</details>`;
  }
  const shelfCard = i => {
    const [title,find,prompt] = shelves[i];
    const items = local.shelfItems(i,route === 'library' ? filters.library : '');
    const shelfCases = cases.filter(c => c.shelves.includes(i));
    const renderCaseRow = c => `<button type="button" class="ui-dir-link-row" data-study="case/${c.id}"><span>⚔️ ${h(c.title)}</span><em>→</em></button>`;
    const casesHtml = shelfCases.length
      ? `<div class="ui-shelf-cases">
          <div class="ui-dir-list">${shelfCases.slice(0, 2).map(renderCaseRow).join('')}</div>
          ${shelfCases.length > 2 ? `<details class="ui-more-drawer"><summary>展开其余 ${shelfCases.length - 2} 个关联实战推演</summary><div class="ui-dir-list">${shelfCases.slice(2).map(renderCaseRow).join('')}</div></details>` : ''}
        </div>`
      : '';
    return `<div class="info-card">
      <div class="info-kicker">${h(privateCopy ? (i < 24 ? '订阅知识库' : '共享知识库') : '学习专题')}</div>
      <h4>${h(title)}</h4>
      ${text(find) + text(prompt)}
      ${items.slice(0,3).map(materialView).join('')}
      ${items.length>3 ? `<details><summary>再看 ${items.length-3} 条材料</summary>${items.slice(3).map(materialView).join('')}</details>` : ''}
      ${casesHtml}
    </div>`;
  };
  const shelfNote = (privateCopy ? '部分题名经过改写，可在 ima 中用关键词查找。' : '材料按主题整理，部分题名经过改写。') +
    '“原文片段”仅据可见段落整理。自动摘要中的数据与观点未经逐项核实。练习与反例由本站编写。';
  function header(sectionKey,title,lead,kicker) {
    return `<div class="lesson-header">
      ${button('back',stack.length ? '← 返回上一页' : '← 返回认知路线图','back-link')}
      <div class="eyebrow">${h(kicker || '知行 · 学习与实践')}</div>
      <h1 class="lesson-title">${h(title)}</h1>
      <p class="lesson-lead">${h(lead)}</p>
      <nav aria-label="学习路径" class="study-stage-nav" data-cur-sec="${h(sectionKey)}">${renderStageNavInner(sectionKey)}</nav>
      <div id="study-storage" role="alert">${h(storageWarning)}</div>
    </div>`;
  }
  function pickHome() {
    const pending = Object.keys(data.drafts).find(k => k.startsWith('case/'));
    const c = getCase(pending?.split('/')[1]) || cases.find(c => !mostRecent(c.id)) || cases[0];
    const w = trails.find(w => !data.seen.includes(w.id)) || trails[0];
    const pickEl = document.getElementById('practice-pick');
    const start = document.getElementById('practice-start');
    if (pickEl && start) {
      pickEl.textContent = c.title;
      start.dataset.study = 'case/'+c.id;
      start.textContent = pending ? '继续练习 →' : mostRecent(c.id) ? '回顾练习 →' : '开始练习 →';
    }
    const wPickEl = document.getElementById('world-pick');
    const wStart = document.getElementById('world-start');
    if (wPickEl && wStart) {
      wPickEl.textContent = w.title;
      wStart.dataset.study = 'trail/'+w.id;
    }
    const debateCount = Object.keys(readings).length;
    document.querySelectorAll('[data-kpi="study"]').forEach(el => {
      el.textContent = `${cases.length} 案例 · ${debateCount} 对读`;
    });
    const archiveCount = typeof mentorArchives !== 'undefined' ? mentorArchives.length : 6;
    document.querySelectorAll('[data-kpi="materials"]').forEach(el => {
      el.textContent = `${local.items.length} 材料 · ${archiveCount} 复盘`;
    });
    if (typeof window.syncInternalizationUI === 'function') window.syncInternalizationUI();
  }
  function renderDebatesHits() {
    const allKeys = Object.keys(readings);
    const q = filters.debates.trim().toLowerCase();
    const grp = filters.debateGroup;
    const filtered = allKeys.filter(k => {
      if (grp === 'core' && !coreSet.has(k)) return false;
      if (grp === 'special' && coreSet.has(k)) return false;
      if (!q) return true;
      const p = readings[k];
      return [p.title, p.test, ...p.sides.flatMap(s => [s.author, s.stance, s.source, s.apply])].join(' ').toLowerCase().includes(q);
    });
    if (!filtered.length) return text('没有找到匹配的对读题目，换个关键词试试（如“分红”“回撤”“银行”“AI”）。');
    const pageSize = 8;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (pages.debates > totalPages) pages.debates = totalPages;
    const cur = Math.max(1, pages.debates || 1);
    const pager = renderStudyPager('debates', filtered.length, pageSize);
    const slice = filtered.slice((cur - 1) * pageSize, cur * pageSize);
    return pager + grid(slice.map(k => {
      const p = readings[k];
      const tag = coreSet.has(k) ? '核心经典对读' : '专题研读对读';
      const seen = debateSession[k]?.revealed ? ' · 本次已交锋' : '';
      return card(tag + seen, p.title,
        text(`正方 · ${p.sides[0].author}：${p.sides[0].stance}\n反方 · ${p.sides[1].author}：${p.sides[1].stance}`),
        button('debate/' + k, '进入正反交锋 →'));
    })) + pager;
  }
  function debatesCatalog() {
    const allKeys = Object.keys(readings);
    const grp = filters.debateGroup;
    const chips = [
      ['', `全部 (${allKeys.length})`],
      ['core', `核心经典 (${coreSet.size})`],
      ['special', `专题研读 (${allKeys.length - coreSet.size})`]
    ];
    return header('debates', '百组双向对读大厅', '同一道难题，永远先读与你直觉相近的一方，再看最有力的反对意见，最后由你自己拿证据裁决。', `共 ${allKeys.length} 组正反思想交锋`) +
      section('思辨竞技场', '挑一道难题，或随机抽一张思辨盲盒',
        `<div class="ui-toolbar-row" style="margin-bottom:14px;">
          <div class="ui-seg-bar" role="tablist" aria-label="对读题库筛选">
            ${chips.map(([val, label]) => `<button type="button" class="ui-seg-item ${val === grp ? 'is-active' : ''}" data-study="dgroup/${val}">${h(label)}</button>`).join('')}
          </div>
          <button type="button" class="ui-text-action" data-study="debate-random">⚡ 随机抽一组今日盲盒 →</button>
        </div>
        <input id="debate-search" class="kg-search" type="search" value="${h(filters.debates)}" placeholder="🔍 搜索对读题目、作者或关键词（如：分红、回购、估值、周期、AI、银行、回撤）..." aria-label="搜索双向对读">
        <div id="debate-hits" aria-live="polite">${renderDebatesHits()}</div>`);
  }
  function debateDetail(key) {
    const pair = readings[key];
    if (!pair) return debatesCatalog();
    const st = debateSession[key] || { first: null, revealed: false };
    const picked = st.first != null ? pair.sides[st.first] : null;
    const isCore = coreSet.has(key);
    const help = isCore
      ? '先选出更贴近你直觉的立场，读完支持方的依据后，再展开另一方的有力质疑。'
      : '推演与反问由本站编写。材料类型标在各段开头，有公开出处时可点击核对。';
    let body = '';
    if (!picked) {
      body = section('01 · 先亮出你的直觉起点', '哪一句话更接近你此刻的想法？',
        text(help) +
        `<div class="scenario-options cols-2">${pair.sides.map((side, i) =>
          button(`dalign/${key}/${i}`, `${side.stance}`, 'choice-btn')).join('')}</div>` +
        wrap(button('debates', '← 返回百组对读大厅') + button('debate-random', '⚡ 换一组盲盒')));
    } else {
      body = section('01 · 不谋而合（你选择的起点）', pair.title,
        reasoning(picked, false) +
        wrap((st.revealed ? button('dscroll', '回看反对意见 ↓') : primary(`doppose/${key}`, '再看最有力的反对意见 ↓')) +
          button(`dreset/${key}`, '重选起点') + button('debate-random', '⚡ 换一组盲盒')));
      if (st.revealed) {
        body += `<div id="study-opposition" tabindex="-1">` +
          section('02 · 最有力的反对意见', '另一方会直接挑战哪一步前提？',
            text(pair.objections[st.first]) +
            reasoning(pair.sides[1 - st.first], true) +
            `<div class="highlight-box"><strong>什么证据能区分这两种解释？</strong>${text(pair.test)}</div>` +
            wrap(primary(`write-debate/${key}`, '记入我的猜想并留档 →') + askAI + button('debate-random', '⚡ 下一组思辨盲盒') + button('debates', '返回全部对读'))) +
          `</div>`;
      }
    }
    return header('debates', pair.title, '先听相近思路，再迎正面质询，把观点打磨成经得起反证的真判断。', isCore ? '核心经典 · 双向对读' : '专题研读 · 双向对读') + body;
  }
  const ROADMAP_TRACKS = [
    {
      id:'foundation', icon:'🌱', tag:'STAGE 01 · 新手必修筑基', title:'理念筑基与反人性防线',
      desc:'先建好底层世界观、能力圈、安全边际与“不为清单”，彻底戒掉追热点与加杠杆冲动。',
      lessons:[1,2,3,4,5,6,7,118], cases:['loss','fomo','cash_wait'], tool:'checklist', toolLabel:'📋 买入前十条检查清单'
    },
    {
      id:'company', icon:'🔬', tag:'STAGE 02 · 选股与排雷进阶', title:'财报排雷与单公司商业解剖',
      desc:'打通三表勾稽、老唐三年估值、存贷双高、真实要价 EV、并购七维红线与福耀/腾讯/海康实战拆解。',
      lessons:[13,16,61,103,105,111,112,117], cases:['cash_debt','ev_debt','heavy_moat','ma_goodwill'], tool:'tools', toolLabel:'📐 三年估值与商誉排雷工具'
    },
    {
      id:'allocation', icon:'📊', tag:'STAGE 03 · 稳健资产配置', title:'宽基指数、红利固收与全天候配置',
      desc:'掌握斯文森配置、基金四层框架与估值分位陷阱、回撤标度律、ERP/DRP、可转债双低与债券久期防御。',
      lessons:[55,56,106,107,108,116,119,120], cases:['active_vs_lazy','pe_percentile','index_disguise','cb_redemption'], tool:'plan', toolLabel:'💼 资产配置抗跌情景推演'
    },
    {
      id:'mastery', icon:'⚔️', tag:'STAGE 04 · 危机手术、高阶排雷与 200 课满级终章', title:'买方全栈尽调、会计排雷与穿越牛熊总控',
      desc:'站上买方纯投资 40 卷 200 课殿堂满级终局：暴雷排雷、30 分钟年报 SOP、突发跌停五问手术、会计迁徙率与 EPV 半衰期、30 年费率红利税及 200 课全栈闭环。',
      lessons:[139,145,159,163,172,181,194,200], cases:['cash_pool_fraud','limit_down_sop','ar_mig_trick','fund_ac_fee'], tool:'backtest', toolLabel:'📈 启动模拟仓位回测沙盘'
    }
  ];
  function roadmapView() {
    const cardsHtml = ROADMAP_TRACKS.map(tr => {
      const doneCnt = tr.lessons.filter(n => Boolean(appState.completed['lesson' + n])).length;
      const pct = Math.round((doneCnt / tr.lessons.length) * 100);
      const nextNum = tr.lessons.find(n => !appState.completed['lesson' + n]) || tr.lessons[0];
      const nextLesson = lessons.get('lesson' + nextNum);
      return `<div class="step-block" style="margin-bottom:20px;">
        <div class="step-label">${h(tr.tag)} · 已修习 ${doneCnt} / ${tr.lessons.length} 课（${pct}%）</div>
        <h2>${tr.icon} ${h(tr.title)}</h2>
        ${text(tr.desc)}
        <div class="volume-bar-track" style="margin: 12px 0 16px;"><div class="volume-bar-fill" style="width:${pct}%;"></div></div>
        <div class="info-kicker" style="margin-bottom:8px;">本阶段 8 堂核心大课</div>
        ${wrap(tr.lessons.map(n => {
          const l = lessons.get('lesson' + n);
          const isDone = Boolean(appState.completed['lesson' + n]);
          return button('lesson/lesson' + n, `${isDone ? '✓ ' : ''}第${l.num}课 · ${l.title.replace(/^第.+?课：/, '').slice(0, 14)}`, isDone ? 'kg-link-chip study-current' : 'kg-link-chip');
        }).join(''))}
        <div class="info-kicker" style="margin:12px 0 8px;">配套实战案例与武器</div>
        ${wrap(tr.cases.map(cid => caseButton(getCase(cid))).join('') + button(tr.tool, tr.toolLabel))}
        ${wrap(primary('lesson/lesson' + nextNum, doneCnt === tr.lessons.length ? `回顾本阶段 · 第${nextLesson.num}课 →` : `继续本阶段下一课 · 第${nextLesson.num}课 →`))}
      </div>`;
    }).join('');
    return header('roadmap', '四阶段纯投资进阶路线图', `面对 ${LESSONS.length} 堂大课、${cases.length} 组实战案例、${Object.keys(readings).length} 组对读、11 大量化工具、${sandbox ? sandbox.blowupCount : 16} 宗暴雷档案与 5 大牛熊回测沙盘不知从哪下手？按四阶段稳步通关。`, `${LESSONS.length} 课体系化通关导航 · 实时同步打卡进度`) + cardsHtml;
  }
  function toolFoot(lessonNums, caseId, extraDest, extraLabel) {
    const lRefs = lessonNums
      .map(n => `<button type="button" class="ui-inline-ref" data-study="lesson/lesson${n}">第 ${n} 课</button>`)
      .join('<span class="ui-dot">·</span>');
    const cObj = caseId ? getCase(caseId) : null;
    const cRef = cObj ? `<button type="button" class="ui-text-action" data-study="case/${cObj.id}">⚔️ 情景演练 →</button>` : '';
    const xRef = extraDest ? `${cRef ? '<span class="ui-dot">·</span>' : ''}<button type="button" class="ui-text-action" data-study="${extraDest}">${h(extraLabel)}</button>` : '';
    return `<div class="ui-footnote-bar">
      <div class="ufb-left"><span class="ufb-label">📖 原理课程：</span>${lRefs}</div>
      <div class="ufb-right">${cRef}${xRef}</div>
    </div>`;
  }
  const QUANT_TOOLS_DECK = [
    { num: '01', kicker: '01 · 三年自由现金流估值锚', title: '三大前提 + 50% 安全垫买点 + 50 倍上限卖点', lab: 'tang3yr', lessons: [103], cid: 'cash_debt', xDest: 'checklist', xLbl: '买前检查清单 →' },
    { num: '02', kicker: '02 · 波动率回撤标度律与仓位上限', title: '回撤约束本质是波动率约束（挖坑 σ² vs 填坑 μ）', lab: 'volmdd', lessons: [106, 107], cid: 'vol_mdd' },
    { num: '03', kicker: '03 · 真实要价（EV）与股息 10 年回本', title: '穿透净负债幻觉，算清长期股东真实回报', lab: 'evdiv', lessons: [104, 105], cid: 'ev_debt' },
    { num: '04', kicker: '04 · 股债性价比（ERP / DRP）与拥挤度温度计', title: '跨资产赔率标尺 × 拒绝在 ≥95% 拥挤度追高', lab: 'erpcheck', lessons: [116, 149], cid: 'bubble_top_exit' },
    { num: '05', kicker: '05 · 财报含金量与并购商誉七维排雷体检器', title: '一键触发高溢价画饼、残缺对赌与现金流背离红旗', lab: 'maaudit', lessons: [117, 140], cid: 'ma_goodwill', xDest: 'blowups', xLbl: '暴雷博物馆 →' },
    { num: '06', kicker: '06 · 可转债双低 / 强赎杀伤 & 长债久期利率冲击', title: '量化测算强赎溢价归零跌幅与超长债利率反弹回撤', lab: 'bondcb', lessons: [119, 120], cid: 'cb_redemption' },
    { num: '07', kicker: '07 · 跨境净回购（扣 SBC 稀释）& 港股通税后股息', title: '穿透名义回购水分，精确核对 20%/28% 红利税与汇率综合回报', lab: 'sbcrep', lessons: [127, 128], cid: 'hk_scam_tax' },
    { num: '08', kicker: '08 · 凯利公式、半凯利单票上限 & 连亏残余本金测算器', title: '用半凯利把净值方差狂砍 75%，提前测算连错 5–8 次的账户生存底线', lab: 'kelly', lessons: [145, 148], cid: 'kelly_overbet', xDest: 'backtest', xLbl: '回测沙盘 →' },
    { num: '09', kicker: '09 · 基金 A/C 份额临界 & 30 年费率黑洞 + A 股红利税测算器', title: '算清 174 万 vs 95 万费率黑洞、1 折 A/C 10 倍临界差与 20%/10%/0% 红利税三档', lab: 'fundtax', lessons: [194, 195], cid: 'fund_ac_fee' },
    { num: '10', kicker: '10 · 财报“坏账/隐藏利润”侦探 & EPV 护城河半衰期模拟器', title: '一键还原迁徙率少提坏账、倒推茅台母子隐藏营收，并模拟 ROIC 半衰期衰减曲线与 EPV 地板价', lab: 'epvmoat', lessons: [181, 182, 188, 189], cid: 'epv_half_life' },
    { num: '11', kicker: '11 · 网格破网压力测试 & 50ETF 备兑开仓（Covered Call）收益沙盘', title: '测出单边暴跌何时打光子弹破网，并实时绘制 50ETF 备兑开仓 vs 纯持股到期盈亏曲线', lab: 'gridcc', lessons: [192, 193], cid: 'grid_dot_myth' }
  ];
  function toolsWorkbench() {
    const curIdx = Math.min(Math.max(0, activeToolIdx), QUANT_TOOLS_DECK.length - 1);
    const cur = QUANT_TOOLS_DECK[curIdx];
    const prevIdx = (curIdx - 1 + QUANT_TOOLS_DECK.length) % QUANT_TOOLS_DECK.length;
    const nextIdx = (curIdx + 1) % QUANT_TOOLS_DECK.length;
    const opts = QUANT_TOOLS_DECK.map((t, i) =>
      `<option value="${i}" ${i === curIdx ? 'selected' : ''}>${h(t.kicker)}</option>`
    ).join('');
    const dots = QUANT_TOOLS_DECK.map((t, i) =>
      `<button type="button" class="deck-dot ${i === curIdx ? 'is-active' : ''}" data-study="tool-pick/${i}" title="${h(t.kicker)}">${t.num}</button>`
    ).join('');
    const switcher = `
      <div class="step-block" style="padding:16px 20px; margin-bottom:16px;">
        <div class="deck-switcher" style="margin-top:0;">
          <div class="deck-bar">
            <button type="button" class="deck-step-btn" data-study="tool-pick/${prevIdx}">← 上一工具</button>
            <div class="deck-select-wrap">
              <select class="deck-select" data-study-jump="tool-pick" aria-label="选择量化与排雷工具">${opts}</select>
            </div>
            <button type="button" class="deck-step-btn" data-study="tool-pick/${nextIdx}">下一工具 →</button>
          </div>
          <div class="deck-dots-row" aria-label="11大量化工具快速切换">${dots}</div>
        </div>
      </div>`;
    return header('tools', '投资量化与排雷工具台', '把三年自由现金流估值、波动率回撤标度律、真实要价（EV）与股息十年回本、股债性价比 ERP/DRP、并购商誉排雷、可转债/久期、跨境 SBC 净回购、凯利半凯利、基金 A/C 30 年费率黑洞、坏账/EPV 护城河半衰期与网格/50ETF 备兑沙盘做成 11 大交互神器——先算清再动手！', `11 大纯投资量化工具 · 当前第 ${cur.num} / 11 项`) +
      switcher +
      section(cur.kicker, cur.title, labs.render(cur.lab) + toolFoot(cur.lessons, cur.cid, cur.xDest, cur.xLbl));
  }
  function checklistView() {
    const cl = data.checklist || (data.checklist = {target:'',checks:{}});
    if (!cl.checks) cl.checks = {};
    const checkedCount = CHECKLIST_ITEMS.filter(it => Boolean(cl.checks[it.id])).length;
    const total = CHECKLIST_ITEMS.length;
    const pct = Math.round((checkedCount / total) * 100);
    const verdict = checkedCount >= 9
      ? '🟢 绿灯放行：已通过十维防错检验，可按既定仓位纪律与买点分批执行。'
      : checkedCount >= 6
        ? '🟡 黄灯存疑：尚有关键盲点或风险红线未查清，建议继续深研或仅作观察，切忌重仓。'
        : '🔴 红灯拦停：尚未满足基本安全边际与排雷底线，按纪律严禁现在扣扳机！';
    const gates = [...new Set(CHECKLIST_ITEMS.map(it => it.gate))];
    const bodyHtml = gates.map(gate => {
      const items = CHECKLIST_ITEMS.filter(it => it.gate === gate);
      return `<div class="study-checklist-gate">
        <div class="info-kicker" style="margin-bottom:10px;">${h(gate)}</div>
        <div class="study-checklist-list">${items.map(it => {
          const on = Boolean(cl.checks[it.id]);
          return `<label class="study-check-item ${on ? 'is-checked' : ''}">
            <input type="checkbox" data-check="${it.id}" ${on ? 'checked' : ''} />
            <div>
              <strong>${h(it.title)}</strong>
              <p>${h(it.desc)}</p>
            </div>
          </label>`;
        }).join('')}</div>
      </div>`;
    }).join('');
    return header('checklist', '买入前十条防错检查清单', '情绪平静时提前定好纪律，绝不在暴涨暴跌时临场拍脑袋。每次真金白银下单前，先给标的过一遍这十道防错闸门。', `买入防错拦截率 · 当前通过 ${checkedCount} / ${total}`) +
      section('防错体检面板', '输入研究标的，逐项诚实核验',
        `<label for="checklist-target" class="study-label">本次体检标的 / 基金名称（选填）</label>
        <input id="checklist-target" class="kg-search" type="text" value="${h(cl.target || '')}" placeholder="例如：福耀玻璃 / 腾讯控股 / 沪深300+红利低波..." />
        <div class="highlight-box" id="checklist-score-box" aria-live="polite">
          <strong>当前体检得分：${checkedCount} / ${total} 项（${pct}%）</strong>
          <p class="study-text" style="margin-top:6px;">${verdict}</p>
        </div>
        ${bodyHtml}
        <div class="ui-action-bar">
          ${primary('checklist-save', '生成体检档案，记入我的猜想 →')}
          <div class="ui-quiet-links">
            <button type="button" class="ui-text-action" data-study="copy">复制 AI 深挖指令</button>
            <span class="ui-dot">·</span>
            <button type="button" class="ui-text-action" data-study="tools">打开量化工具台</button>
            <span class="ui-dot">·</span>
            <button type="button" class="ui-text-action" data-study="checklist-reset">清空重测</button>
          </div>
        </div>`);
  }
  function catalog(isWorld) {
    const items = isWorld ? trails : cases;
    const tab = isWorld ? 'world' : 'cases';
    const count = items.filter(x => isWorld ? data.seen.includes(x.id) : mostRecent(x.id)).length;
    const tags = ['', ...new Set(items.map(x => x.group))];
    const lead = isWorld ? '选一个感兴趣的问题，顺着三个概念看它们如何关联。读到好奇的地方再展开词条，或把解释带到一个投资案例中试试。'
      : '先记录你的判断和理由，再看证据、反例与两种不同的思路。练习使用教学情景，历史案例另附原文。';
    const filtered = items.filter(x => !filters[tab] || x.group === filters[tab]);
    const pageSize = 8;
    const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
    if (pages[tab] > totalPages) pages[tab] = totalPages;
    const cur = Math.max(1, pages[tab] || 1);
    const pager = renderStudyPager(tab, filtered.length, pageSize);
    const slice = filtered.slice((cur - 1) * pageSize, cur * pageSize);
    return header(tab, tabs[tab], lead, `${isWorld ? '已探索' : '已判断'} ${count} / ${items.length}`) +
      `<div class="ui-toolbar-row" style="margin-bottom:16px;">
        <div class="ui-seg-bar" role="tablist">${tags.map(tag => `<button type="button" class="ui-seg-item ${tag === filters[tab] ? 'is-active' : ''}" data-study="filter/${tag}">${h(tag || '全部')}</button>`).join('')}</div>
        ${isWorld ? '' : `<button type="button" class="ui-text-action" data-study="plan">🧮 资产配置方案推演 →</button>`}
      </div>` +
      pager +
      grid(slice.map(x => {
        if (isWorld) {
          const subjects = x.steps.map(([id]) => terms.get(id).domainName.split(/[（·/]/)[0]).join(' → ');
          return card(x.group + (data.seen.includes(x.id) ? ' · 已探索' : ''), x.title, text(subjects), button('trail/'+x.id,'沿问题探索 →'));
        }
        const draft = data.drafts['case/'+x.id];
        const latest = mostRecent(x.id);
        const label = draft ? '继续练习' : latest ? '回顾判断' : '开始练习';
        return card(x.group+(x.lab ? ' · 交互实验' : '')+(latest ? ' · 已判断' : ''),x.title,text(x.ask),
          button('case/'+x.id,label+' →')+(latest ? button('retry/'+x.id,'再练一次') : ''));
      })) +
      pager;
  }
  function trail(w) {
    const seen = data.seen.includes(w.id);
    return header('world',w.title,w.lead,w.group+' · 世界探索') +
      section('01 · 三个概念','顺着问题走一遍',w.steps.map(([id,title,why],i) => {
        const t = terms.get(id);
        return `<div class="study-stop"><div class="info-kicker">${i+1} / 3 · ${h(t.domainName)}</div>
          <h3>${h(title)}</h3>${text(why)}${wrap(termButton(id))}</div>`;
      }).join('')) +
      section('02 · 换一个情境','用自己的话试一遍',text(w.test) +
        wrap(primary('seen/'+w.id,seen ? '✓ 已探索，点击撤销' : '标记为已探索') + button('write/trail/'+w.id,'记下我的猜想') + askAI) +
        (w.refs ? refLinks(w.refs) : '')) +
      section('03 · 可选练习','换到投资里会怎样？',text(w.bridge) + wrap(w.cases.map(id => caseButton(getCase(id))).join(''))) +
      wrap(button('world','← 全部问题') + button('trail/'+trails[(trails.indexOf(w)+1)%trails.length].id,'探索下一个问题 →'));
  }
  function thinkerIndex() {
    return header('thinkers',tabs.thinkers,'同一个判断，试着换一套前提再想一次。这里概括各流派的分析方法，案例追问是本站的延伸练习。') +
      grid(Object.entries(thinkers).map(([id,t]) => card(t.school,t.name,text(t.idea), button('think/'+id,'看边界与案例 →'))));
  }
  function thinker(id) {
    const t = thinkers[id];
    return header('thinkers',t.name,t.idea,t.school) +
      section('01 · 适用边界','哪些地方容易看漏？',text(t.limit) + refLinks(t.refs) +
        wrap(lessonButton(t.lesson) + button('write/think/'+id,'记下我的猜想') + askAI)) +
      section('02 · 对照思路','同一个问题，从另一面看',linkedCases(id).map(c => {
        const other = c.views.find(([k]) => k !== id)[0];
        return `<div class="study-stop"><h3>${h(c.title)}</h3>${wrap(button('case/'+c.id,'先做判断 →') + button('think/'+other,'另一种思路 · '+thinkers[other].name))}</div>`;
      }).join(''));
  }
  function library() {
    const info = local.items.length ? `${privateCopy ? '本机' : '本站'}收录 ${local.items.length} 条材料，含 ${local.items.filter(r=>r.external).length} 篇延伸原作。搜索“原文精读”可查看案例、反例与出处。${shelfNote}` : shelfNote;
    return header('library',tabs.library,'2 个共享库 · 24 个订阅库。'+info) +
      section(privateCopy ? 'IMA · 资料线索' : '资料线索','按材料寻找对应的练习',
        `<input id="study-search" class="kg-search" type="search" placeholder="搜书名、公司、案例或主题" aria-label="搜索资料线索">
        <div id="study-hits" aria-live="polite"></div>`) +
      section('原文与数据','公开资料',refLinks(Object.keys(refs)));
  }
  function search() {
    const q = filters.library.trim().toLowerCase();
    const matches = shelves.map((_,i)=>i).reverse().filter(i => [...shelves[i],privateCopy ? (i < 24 ? '订阅' : '共享') : '学习专题',
      ...cases.filter(c => c.shelves.includes(i)).map(c => c.group+c.title)].join(' ').toLowerCase().includes(q) || local.shelfMatches(i,q));
    if (q) matches.sort((a,b)=>Number(local.shelfMatches(b,q))-Number(local.shelfMatches(a,q)));
    document.getElementById('study-hits').innerHTML = matches.length ? grid(matches.map(shelfCard)) : text('没找到相关线索，试试更短的词，如“指数”或“平安”。');
  }

  function topic(path) {
    const [type,id] = path.split('/');
    switch (type) {
      case 'case': return getCase(id).title;
      case 'trail': return getTrail(id).title;
      case 'term': return terms.get(id).name;
      case 'think': return thinkers[id].name;
      case 'lesson': return lessons.get(id).title;
      case 'record': return '复盘 · '+record(id).title;
      case 'plan': return '资产配置 · 我的情景推演';
      default: return '自由猜想';
    }
  }
  const textarea = (id,label,placeholder,value='') => `<label for="${id}" class="study-label">${h(label)}</label>
    <textarea id="${id}" data-field="${id}" class="note-area" placeholder="${h(placeholder)}">${h(value)}</textarea>`;
  function plan(id) {
    const previous = record(id);
    const draft = {...previous?.params,...currentDraft()};
    return header('cases','资产配置 · 推演我的方案','用假设数字检验自己的配置。先定用钱时间、必要开支和可承受损失，再改动一个条件观察结果。示例比例仅用于演练。','资产配置实验室') +
      section('01 · 约束与情景','如果明天股债一起跌，钱够用吗？',
        (previous ? text('上次判断 · '+previous.reason) : '') +
        textarea('reason','这笔钱什么时候用？为什么这样分配？','如两年后要支付一笔学费。先写下你的理由。',draft.reason) +
        allocation.form(draft) +
        text('现金收益按零计算。假定价格先变化、随后支付，债券和股票可按情景价变现。暂不计税费、通胀、汇率及新增收入。') +
        textarea('falsify','什么情况会让你调整方案？（选填）','如果用钱时间提前，我会……',draft.falsify) +
        wrap(primary('commit','保存这次推演') + button('cases','返回投资实战'))) +
      section('02 · 换一个假设','调仓能解决哪些问题？',
        wrap(['balance','overlap','currency'].map(id => caseButton(getCase(id))).join('')) + refLinks(['balance']));
  }
  function scenario(c) {
    const d = currentDraft();
    return header('cases',c.title,c.lead,`${c.group} · ${c.id === 'candy' ? '历史案例' : '模拟情景'}`) +
      section('01 · 独立判断',c.ask,`<div class="scenario-options">${c.choices.map(([title],i) =>
        `<button data-study="choose/${i}" class="choice-btn ${d.choice === i ? 'selected' : ''}" aria-pressed="${d.choice === i}">${h(title)}</button>`).join('')}</div>` +
        textarea('reason','你的依据是什么？','写下关键依据，或说说为什么现在还不能确定。',d.reason) +
        textarea('falsify','什么证据会让你改变想法？（选填）','如果出现……，我会重新判断。',d.falsify) +
        wrap(primary('commit','记录判断，开始对读 →') + button('cases','返回案例')) +
        `<p class="section-sub study-hint">草稿自动保存在本机。提交后可追加复盘，重练时保留原判断。</p>`);
  }
  const verdicts = ['保留原判断','修正一部分','改变判断','暂时存疑'];
  function readingFor(r) {
    if (r.reading && Object.hasOwn(readings,r.reading.key)) return r.reading;
    const subject = r.path === 'trail/water' ? 'water' : r.path === 'trail/learning' ? 'learning' : r.compare;
    const key = r.scenario || subject || 'method';
    // 只为明确表达了倾向的选项预选。数字答案不推断价值立场。
    const closest = {
      weight:[0,1,1], balance:[0,null,null], lease:[null,0,null],
      candy:[null,0,1], chat:[null,null,1], exit:[null,null,1]
    };
    return {key,first:closest[r.scenario]?.[r.choice] ?? null};
  }
  function reasoning(side,opposed) {
    const steps = [
      [side.material ? side.material.kind+' · 材料要点' : '原作依据',side.source],
      ['沿着这个思路推演',side.apply],
      ['这一步的边界',side.boundary]
    ];
    return `<div class="info-card study-argument ${opposed ? 'tone-gold' : 'tone-primary'}">
      <div class="info-kicker">${h(side.author)}</div><h4>${h(side.stance)}</h4>
      ${steps.map(([label,body],i) => `<p><strong>${i+1} · ${label}</strong>${h(body)}</p>`).join('')}
      ${side.material ? materialSource(side.material) : refLinks([side.ref])}</div>`;
  }
  function dialogue(r) {
    const {key,first,revealed,skip} = readingFor(r);
    const pair = readings[key];
    const picked = pair.sides[first];
    const selector = `<label class="study-label" for="study-subject">对读问题</label>
      <select class="kg-search" id="study-subject">
      ${Object.entries(readings).map(([k,v]) => `<option value="${k}" ${k === key ? 'selected' : ''}>${h(v.title)}</option>`).join('')}</select>`;
    const directions = `<div class="scenario-options cols-2">${pair.sides.map((side,i) =>
      button('align/'+i,side.stance,'choice-btn')).join('')}</div>`;
    const help = local.readings[key] ? (privateCopy ? '根据本机资料整理。推演与反问由本站编写，文中观点请沿下方路径回查。' : '推演与反问由本站编写。材料类型标在各段开头，有公开出处时可点击核对。') :
      key === 'method' ? '这组比较的是推理方法，不代表两位作者讨论过你的具体问题。' :
      '原作依据是对文献的概述。下面的情境推演由本站编写，作者未必讨论过这个具体案例。';
    const controls = wrap((picked ? button('reselect','重新选立场或问题') : '') +
      (!revealed && !skip ? button('skip-reading',r.scenario ? '直接核对题目与复盘' : '直接写复盘') : ''));
    if (!picked) {
      return section('02 · 选定起点','哪句话更接近你的理由？', selector + directions +
        text('选好后先读相近的思路。若两句都不贴切，可以换个问题，或选择“自由猜想”对照推理方法。') +
        relatedView(r) + controls);
    }
    const firstPanel = section('02 · 不谋而合',pair.title,text(help) + reasoning(picked,false) +
      wrap(revealed ? button('opposition','回看反对意见 ↓') : primary('opposition','再看最有力的反对意见 ↓')) + controls +
      (revealed ? '' : relatedView(r)));
    if (!revealed) return firstPanel;
    return firstPanel + `<div id="study-opposition" tabindex="-1">` +
      section('03 · 反对意见','另一方会质疑哪一步？',text(pair.objections[first]) + reasoning(pair.sides[1-first],true) +
        `<div class="highlight-box"><strong>什么证据能区分两种解释？</strong>${text(pair.test)}</div>` +
        relatedView(r) + wrap((r.scenario ? button('evidence','先核对案例与证据 ↓') : '') + primary('review','写下我的判断 ↓'))) + '</div>';
  }
  function showReading(r,next,destination) {
    r.reading = next;
    save();
    document.getElementById('study-dialogue').innerHTML = dialogue(r);
    document.getElementById('study-followup').hidden = !next.revealed && !next.skip;
    const target = document.getElementById(destination);
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start'});
  }
  function reviewView(v) {
    const read = v.reading;
    const sides = read && readings[read.key]?.sides;
    return (sides ? text('对读 · '+sides[read.first].author+' → '+sides[1-read.first].author) : '') +
      (v.verdict ? `<strong>${h(v.verdict)}</strong>` : '') + text(v.note) + (v.lab ? text(v.lab) : '');
  }
  function readingNotes(read) {
    if (!read || read.first == null) return '';
    const pair = readings[read.key];
    if (!pair) return '这组对读需要本机资料文件。';
    const order = read.revealed ? [read.first,1-read.first] : [read.first];
    return [`#### 对读 · ${pair.title}`,...order.map((i,n) => {
      const s = pair.sides[i];
      if (s.material) return [`**${n ? '反对意见' : '相近思路'} · ${s.author}**`,s.stance,
        n && pair.objections[read.first],local.notes(s.material),'本站推演 · '+s.apply].filter(Boolean).join('\n\n');
      const [title,url] = refs[s.ref];
      return [`**${n ? '反对意见' : '相近思路'} · ${s.author}**`,...(n ? [pair.objections[read.first]] : []),s.stance,
        `原作依据 · ${s.source} [${title}](${url})`,'本站推演 · '+s.apply,'适用边界 · '+s.boundary].join('\n\n');
    }), read.revealed && '区分两方的证据 · '+pair.test].filter(Boolean).join('\n\n');
  }
  function evidence(c,r) {
    return section('核对证据 · 案例分析',c.ask,text(c.choices[r.choice][1]) + text(c.evidence) +
      `<div class="highlight-box"><strong>换一个前提</strong>${text(c.counter)}</div>` +
        labs.render(c.lab,currentDraft().values || r.reviews[0]?.values) +
        (c.group === '资产配置' ? wrap(button('plan','用自己的假设推演配置 →')) : '') +
        text(c.practice) + refLinks(c.refs));
  }
  function extensions(c) {
    return section('继续追问','回到更大的问题',wrap(linkedTrails(c.id).map(trailButton).join('')) +
      `<details><summary>更多思路 · 试试这两种追问</summary>${grid(c.views.map(([id,question]) =>
        card(thinkers[id].school,thinkers[id].name,text(question),button('think/'+id,'看适用边界 →'))))}</details>` +
      wrap(c.terms.map(termButton).join('')) + wrap(c.lessons.map(lessonButton).join('')) +
      `<details><summary>${privateCopy ? '在 ima 中查找相关材料' : '查看相关专题'} · ${c.shelves.length} 条</summary>${text(shelfNote)}${grid(c.shelves.map(shelfCard))}</details>`);
  }
  // 只在本地匹配公开案例标签，猜想内容不会发给外部服务。
  function suggestCase() {
    const select = document.getElementById('compare');
    if (!select) return;
    const keywords = {
      learning:['例题','主动回忆','重读','复习','背书','读书','学会','记忆'],
      water:['公共资源','公地','共享资源','取水','水井','公用'],
      weight:['仓位','持仓','减持','基金经理','季报'],
      balance:['再平衡','调仓','股债','资产配置'],
      currency:['汇率','外汇','美元','换汇','人民币'],
      overlap:['指数','分散','重仓','成分股','集中度'],
      lease:['咖啡','租金','房东','租约','议价'],
      chat:['微信','朋友圈','群聊','社交','腾讯','弱连接','网络效应'],
      candy:['喜诗','品牌','提价','定价权','资本回报'],
      exit:['清仓','续贷','万科','中国平安','回款','止损'],
      loss:['回撤','回本','亏损','解套'],
      dividend:['分红','股息','回购','留存利润','派息'],
      pe_trap:['市盈率','周期股','低估值','PE','高景气','暴利'],
      queue:['排队','网红','茶饮','加盟','新消费','同店'],
      ai_capex:['算力','AI','硬件','资本开支','光模块','芯片'],
      fomo:['卖飞','踏空','追高','晒收益','牛顿','南海'],
      cash_wait:['现金','空仓','满仓','等待','短债','击球区'],
      cash_debt:['存贷双高','货币资金','康得新','永煤','造假','利息收入'],
      ev_debt:['净负债','企业价值','真实要价','EV','万科','平安','负债'],
      pe_percentile:['估值分位','百分位','银行','PB','科创','温度计'],
      vol_mdd:['波动率','标度律','夏普','最大回撤','杠杆','成熟'],
      active_vs_lazy:['主动基金','躺平','博格','三基金','费率','捐赠基金'],
      equity_threshold:['负资产','首付','房价','阈值','非线性','均值'],
      heavy_moat:['福耀','重资产','制造业','汽车玻璃','单价','ASP'],
      capex_turn:['腾讯','资本开支','AI','净现比','回购','自由现金流'],
      amex_crisis:['运通','色拉油','德克斯特','卡夫','丑闻','黑天鹅'],
      commodity_anchor:['稀土','电解铝','大宗','铜铝','远月','升水','资源'],
      index_disguise:['宽基','科创','红利','ERP','DRP','因子','动量','编制'],
      ma_goodwill:['并购','商誉','对赌','增值率','补偿覆盖率','跨界'],
      cb_redemption:['可转债','强赎','双低','溢价率','久期','债底'],
      bank_deposit:['招行','招商银行','活期','净息差','拨备','AUM','不良'],
      ev_vs_hydro:['比亚迪','长江电力','水电','折旧','研发资本化','应付账款'],
      gold_regime:['黄金','DDRI','央行购金','实际利率','套息','日元','滞胀'],
      cta_whipsaw:['CTA','趋势跟踪','危机','有效波动','震荡','期货'],
      left_vs_right:['左侧','右侧','金字塔','止损','反身性','花旗','卖飞'],
      hk_scam_tax:['港股','老千股','供股','红利税','港股通','红筹','28%'],
      sbc_buyback:['SBC','股权激励','净回购','稀释','注销','拼多多'],
      liquor_cycle:['茅台','白酒','批价','社会库存','洋河','经销商'],
      pharma_device:['医药','创新药','专利悬崖','集采','医疗器械','迈瑞','恒瑞','SOTP'],
      sell_put_trap:['期权','卖Put','Put','杠铃','风险平价','ATP','Gamma'],
      turnover_bias:['换手','过度自信','处置效应','52周','网银','投资宪法']
    };
    const input = document.getElementById('reason').value;
    const hits = local.lookup(input);
    const suggested = local.suggest(input,hits) || Object.entries(keywords).find(([,words]) => words.some(w => input.includes(w)))?.[0];
    const defaultOption = [...select.options].find(o => o.defaultSelected);
    if (currentDraft().compare === undefined) select.value = suggested || defaultOption?.value || '';
    const status = hits.length ? `本机找到 ${hits.length} 条相关材料，优先匹配《${hits[0].r.title}》。`
      : local.items.length && input.trim().length > 1 ? '本机暂未找到直接相关的材料。' : '';
    document.getElementById('study-match').textContent = status +
      (select.value && input.trim() ? '对读问题可以更换。' : !hits.length && input.trim() && local.items.length ? '保存后会列为待深入研究。' : '');
  }
  function write(path) {
    const d = currentDraft();
    const [kind,id] = path.split('/');
    const related = kind === 'trail' ? getTrail(id).cases.map(getCase) :
      kind === 'think' ? linkedCases(id) : kind === 'term' ? cases.filter(c => c.terms.includes(id)) :
      kind === 'lesson' ? cases.filter(c => c.lessons.includes(Number(id.slice(6)))) : [];
    const existingNote = kind === 'lesson' ? appState.notes[id] : kind === 'term' ? wikiNotes[id] : '';
    const subject = d.compare ?? (kind === 'trail' && ['water','learning'].includes(id) ? id : related[0]?.id);
    return header('journal','写下我的猜想','先留住自己的解释。接着读一位与你思路相近的人，再看最有力的异议。最后由你来判断。',topic(path)) +
      section('我的观察',topic(path),
        (existingNote ? `<details><summary>展开已有笔记</summary>${text(existingNote)}${button('pull','把笔记追加到猜想')}</details>` : '') +
        textarea('reason','你注意到了什么？你猜原因是什么？','例如，工作联系人越多，朋友圈会不会越安静？',d.reason) +
        textarea('falsify','什么观察会削弱这个解释？（选填）','换一个群体、时期、地区或衡量指标再想想。',d.falsify) +
        `<label class="study-label" for="compare">想对读哪个问题？</label>
        <select id="compare" class="kg-search" data-field="compare"><option value="">自由猜想 · 对照推理方法</option>
          ${[...new Set(['learning','water',...related.map(c=>c.id),...cases.map(c=>c.id),...Object.keys(coreReadings).filter(k=>k!=='method'),...Object.keys(local.readings)])].map(id => `<option value="${id}" ${subject === id ? 'selected' : ''}>${h(readings[id].title)}</option>`).join('')}
        </select><div class="study-label" id="study-match" aria-live="polite"></div>` + wrap(primary('commit','保存猜想，继续对读 →')));
  }
  function comparison(r) {
    const [type,key] = r.path.split('/');
    const c = getCase(readingFor(r).key);
    let links = '';
    if (type === 'trail') links = getTrail(key).steps.map(([id]) => termButton(id)).join('');
    if (type === 'term') links = pathsForTerm(key).map(trailButton).join('');
    if (type === 'think') links = linkedCases(key).map(caseButton).join('');
    return section('继续追问','去哪里检验这条猜想？',
      (c ? wrap(caseButton(c)) : '') +
      wrap((type !== 'free' && type !== 'plan' ? button(r.path,'回到原问题 · '+topic(r.path)) : '')+links+button('thinkers','思想与流派')+button('world','世界探索')));
  }
  function detail(r) {
    const c = getCase(r.scenario);
    const d = currentDraft();
    const last = r.reviews[0];
    const read = readingFor(r);
    const visible = read.revealed || read.skip || (!r.reading && (last || d.reviewNote || d.values));
    return header('journal',r.title,c ? c.lead : '保留最初的解释，每次复盘都能回头对照。',`${c ? '独立判断' : r.plan ? '配置推演' : '我的猜想'} · ${stamp(r.time)}`) +
      section('01 · 当时的我',c ? r.answer : r.plan ? '配置依据与推演结果' : '我的猜想',text(r.reason) +
        (r.plan ? text(r.plan) + wrap(primary('plan/'+r.id,'沿用参数，再推演一次 →')) : '') +
        (r.falsify ? text('改变想法的条件 · '+r.falsify) : '') +
        wrap((last ? button('review','回看我的判断 ↓') : '') + askAI + (c ? button('retry/'+c.id,'再练一次') : ''))) +
      `<div id="study-dialogue" tabindex="-1">${dialogue(r)}</div>
        <div id="study-followup" tabindex="-1" ${visible ? '' : 'hidden'}>` +
      (c ? evidence(c,r) : '') +
      `<div id="study-review">` + section('我的判断 · 复盘','现在，你怎么想？',
        (last ? `<div class="highlight-box"><strong>最近一次 · ${stamp(last.time)}</strong>${reviewView(last)}</div>` : '') +
        `<div class="kg-links-wrap" role="group" aria-label="我现在的判断">${verdicts.map((v,i) =>
          `<button type="button" data-study="verdict/${i}" aria-pressed="${d.verdict === v}" class="kg-link-chip ${d.verdict === v ? 'study-current' : ''}">${v}</button>`).join('')}</div>` +
        textarea('reviewNote','用自己的话写下理由','哪一步最有说服力？哪条反证改变了你的想法？还需要什么证据？',d.reviewNote) +
        wrap(primary('append','保存我的判断') + askAI + button('journal','全部记录')) +
        (c?.lab ? `<p class="section-sub study-hint">本次实验参数和结果会随复盘一并保存。</p>` : '') +
        r.reviews.slice(1).map(v => `<details><summary>${stamp(v.time)} · 历史复盘</summary>${reviewView(v)}</details>`).join('')) +
      '</div>' + (c ? extensions(c) : comparison(r)) + '</div>';
  }
  function pending(r) {
    return !r.scenario && !r.plan && !r.researched && readingFor(r).key === 'method' &&
      local.items.length && !local.lookup(r.reason).length;
  }
  function recordsList(items) {
    return items.map(r => `<div class="study-stop">
      <div class="info-kicker">${stamp(updated(r))} · ${r.scenario ? '投资判断' : r.plan ? '配置推演' : '自由猜想'} · ${r.reviews.length} 次复盘</div>
      <h3>${h(r.title)}</h3>${text((r.reviews[0]?.note || r.reason).slice(0,105))}
      ${wrap(button('record/'+r.id,'对照原判断 →') + (pending(r) ? button('resolved/'+r.id,'标记已研究') :
        r.researched ? button('resolved/'+r.id,'重新列为待研究') : ''))}</div>`).join('');
  }
  function journal(compact=false) {
    const drafts = Object.keys(data.drafts).filter(p => {
      return Object.values(data.drafts[p]).some(v => v !== '');
    });
    const recent = historyList();
    const todo = recent.filter(pending);
    const actions = primary('write/free','写下我的猜想') + (compact ? button('journal','全部记录 →') : button('cases','做一次投资判断'));
    return (compact ? '' : header('journal','我的猜想','把生活中的发现和投资判断记在一起。原判断保留，复盘按时间追加。可从笔记档案导出 Markdown。')) +
      section('认知成长史',`猜想与投资判断 · ${recent.length} 条`,wrap(actions) +
        (!compact && todo.length ? `<details id="study-pending"><summary>待深入研究 · ${todo.length} 条</summary>${recordsList(todo)}</details>` : '') +
        (drafts.length ? wrap(drafts.map(p => button(p,'继续草稿 · '+topic(p.replace('write/','')))).join('')) : '') +
        (recent.length ? recordsList(compact ? recent.slice(0,2) : recent) : text('从一次练习、一个词条或日常观察开始。记录仅保存在当前浏览器。')));
  }
  function submit() {
    const d = currentDraft();
    const [type,id] = route.split('/');
    const c = type === 'case' ? getCase(id) : null;
    if (c && !c.choices[d.choice]) return showToast('请先选择一个判断');
    if (!d.reason?.trim()) {
      document.getElementById('reason').focus();
      return showToast('请先写下一点自己的想法');
    }
    const path = c || type === 'plan' ? route : route.slice('write/'.length);
    const r = {
      id:Date.now().toString(36), time:Date.now(), path,
      title:topic(path), reason:d.reason.trim(), falsify:d.falsify?.trim(), reviews:[]
    };
    if (c) {
      Object.assign(r,{scenario:c.id, choice:d.choice, answer:c.choices[d.choice][0]});
      r.reading = readingFor(r);
    }
    else if (type === 'plan') {
      const result = allocation.update();
      if (result.error) return showToast(result.error);
      r.params = allocation.values();
      r.plan = result.input+'\n'+result.output;
      r.compare = 'balance';
    } else {
      const selected = document.getElementById('compare').value || 'method';
      r.compare = getCase(selected)?.id || '';
      r.reading = {key:selected,first:null};
    }
    data.records.unshift(r);
    delete data.drafts[route];
    save();
    open('record/'+r.id, true);
    showToast(storageWarning || '已记录，先看相近的思路');
  }
  function appendReview(r) {
    const d = currentDraft();
    if (!d.reviewNote?.trim()) {
      document.getElementById('reviewNote').focus();
      return showToast('请先写下这次复盘的想法');
    }
    const review = {time:Date.now(),note:d.reviewNote.trim()};
    if (d.verdict) review.verdict = d.verdict;
    const reading = readingFor(r);
    if (reading.revealed) review.reading = {...reading};
    const lab = getCase(r.scenario)?.lab;
    if (lab) {
      review.values = Array.from(mount.querySelectorAll('[data-lab] input'), input => Number(input.value));
      review.lab = labs.describe(lab,review.values);
    }
    r.reviews.unshift(review);
    delete data.drafts[route];
    save();
    render();
    scrollReview();
    showToast(storageWarning || '已追加复盘，保留了原判断');
  }
  function markdown() {
    const timeline = historyList().map(r => [
      `### ${r.title} · ${stamp(r.time)}`, r.answer, r.reason, r.plan, r.falsify && '改变想法的条件 · '+r.falsify,
      r.compare && '对读案例 · '+getCase(r.compare).title,
      pending(r) && '待深入研究 · 本机尚无直接匹配的材料',
      r.reading?.revealed && local.related(r).map(({r:item})=>'相关材料 · '+local.sourceName(item)+'（'+item.kind+'）').join('\n'),
      !r.reviews.some(v => v.reading && v.reading.key === r.reading?.key && v.reading.first === r.reading?.first) && readingNotes(r.reading),
      ...r.reviews.slice().reverse().map(v => [readingNotes(v.reading), `#### 我的判断 · ${stamp(v.time)}`,v.verdict,v.note,v.lab].filter(Boolean).join('\n\n'))
    ].filter(Boolean).join('\n\n'));
    const drafts = Object.entries(data.drafts).filter(([,d]) => Object.values(d).some(v => v !== '')).map(([p,d]) => {
      const name = p.replace('write/','');
      const [kind,id] = name.split('/');
      return [`### 草稿 · ${topic(name)}`, getCase(id)?.choices[d.choice]?.[0],d.reason,d.falsify,d.reviewNote,
        d.verdict, readings[d.compare] && '对读问题 · '+readings[d.compare].title,
        kind === 'plan' && allocation.describeDraft({...record(id)?.params,...d}),
        d.values && labs.describe(getCase(record(id).scenario).lab,d.values)].filter(Boolean).join('\n\n');
    });
    const wiki = [...terms.values()].filter(t => wikiNotes[t.id]?.trim()).map(t => `### ${t.name}\n${wikiNotes[t.id]}`);
    return ['## 三、我的猜想与投资判断',...timeline,...drafts,'## 四、词条笔记',...wiki].join('\n\n');
  }
  function pathsForTerm(id) {
    const direct = trails.filter(w => w.steps.some(([t]) => t === id));
    if (direct.length) return direct;
    return trails.filter(w => w.steps.some(([t]) => terms.get(t).domainId === terms.get(id).domainId)).slice(0,2);
  }
  function termLinks(id) {
    const paths = pathsForTerm(id);
    const related = cases.filter(c => c.terms.includes(id));
    const items = [
      ...paths.map(w => `<button type="button" class="ui-inline-ref" data-study="trail/${w.id}">🌐 ${h(w.title)}</button>`),
      ...related.map(c => `<button type="button" class="ui-inline-ref" data-study="case/${c.id}">⚔️ ${h(c.title)}</button>`)
    ];
    if (!items.length) return '';
    return `<div class="wqd-row"><span class="wip-label">探索与演练：</span>${items.join('<span class="ui-dot">·</span>')}</div>`;
  }
  function onView(name,target) {
    if (name === 'home') pickHome();
    if (name === 'notes') document.getElementById('study-log').innerHTML = journal(true);
    if (!name.startsWith('lesson') || !target) {
      if (name !== 'study') window.__wikiReturnContext = null;
      return;
    }
    target.querySelectorAll('.study-extra').forEach(el => el.remove());
    if (window.__wikiReturnContext?.termId) {
      const retTerm = terms.get(window.__wikiReturnContext.termId);
      const retTitle = retTerm ? retTerm.name.split('（')[0] : '刚才的词条';
      target.querySelector('.lesson-header')?.insertAdjacentHTML('afterbegin',
        `<div class="study-extra"><button type="button" class="back-link" onclick="window.WikiFinanceBridge?.returnToWikiTerm()">← 返回词条「${h(retTitle)}」</button></div>`);
    } else if (courseReturn?.name === name) {
      target.querySelector('.lesson-header')?.insertAdjacentHTML('afterbegin',
        `<div class="study-extra">${button('return','← 继续刚才的学习','back-link')}</div>`);
    }
    const casesHere = cases.filter(c => c.lessons.includes(Number(name.slice(6))));
    const note = document.getElementById('note-'+name);
    const stepBlock = note?.closest('.step-block');
    const wikiSectionHtml = window.WikiFinanceBridge?.renderLessonSection(name) || '';
    if (stepBlock && wikiSectionHtml) {
      stepBlock.insertAdjacentHTML('beforebegin', wikiSectionHtml);
    }
    const caseRows = casesHere.map(c =>
      `<button type="button" class="ui-dir-link-row" data-study="case/${c.id}"><span>⚔️ 实战推演：${h(c.title)}</span><em>开始判断 →</em></button>`
    ).join('');
    stepBlock?.insertAdjacentHTML('beforeend',
      `<div class="study-extra lesson-practice-footer">
        ${caseRows ? `<div class="ui-dir-list">${caseRows}</div>` : ''}
        <div class="lpf-quiet-row">
          <button type="button" class="ui-text-action" data-study="write/lesson/${name}">✍️ 将本课思考提炼为一条长期跟踪的“投资猜想” →</button>
        </div>
      </div>`);
  }
  function render() {
    const [type,id] = route.split('/');
    switch(type) {
      case 'hub': mount.innerHTML = hubView(); break;
      case 'cases': case 'world': mount.innerHTML = catalog(type === 'world'); break;
      case 'roadmap': mount.innerHTML = roadmapView(); break;
      case 'debates': mount.innerHTML = debatesCatalog(); break;
      case 'debate': mount.innerHTML = debateDetail(id); break;
      case 'tools': mount.innerHTML = toolsWorkbench(); break;
      case 'checklist': mount.innerHTML = checklistView(); break;
      case 'quiz': mount.innerHTML = dojo ? dojo.renderQuiz(header, section, wrap, button, primary) : ''; break;
      case 'charter': mount.innerHTML = dojo ? dojo.renderCharter(header, section, wrap, button, primary) : ''; break;
      case 'backtest': mount.innerHTML = sandbox ? sandbox.renderBacktest(header, section, wrap, button) : ''; break;
      case 'blowups': mount.innerHTML = sandbox ? sandbox.renderBlowups(header, section, wrap, button) : ''; break;
      case 'daily': mount.innerHTML = companion ? companion.renderDaily(header, section, wrap, button, primary) : ''; break;
      case 'stockcheck': mount.innerHTML = companion ? companion.renderStockCheck(header, section, wrap, button, primary) : ''; break;
      case 'industries': mount.innerHTML = playbook ? playbook.renderIndustries(header, section, wrap, button) : ''; break;
      case 'blindbox': mount.innerHTML = playbook ? playbook.renderBlindbox(header, section, wrap, button, primary) : ''; break;
      case 'roundtable': mount.innerHTML = mastersDossiers ? mastersDossiers.renderRoundtable(header, section, wrap, button) : ''; break;
      case 'dossiers': mount.innerHTML = mastersDossiers ? mastersDossiers.renderDossiers(header, section, wrap, button, primary) : ''; break;
      case 'elderlog': mount.innerHTML = elderLog ? elderLog.renderElderLog(header, section, wrap, button, primary) : ''; break;
      case 'guide': mount.innerHTML = guidePlaybook ? guidePlaybook.renderGuide(header, section, wrap, button, primary) : ''; break;
      case 'valuation': mount.innerHTML = valuationTrade ? valuationTrade.renderValuationTrade(header, section, wrap, button, primary) : ''; break;
      case 'rules': mount.innerHTML = rulesAntiscam ? rulesAntiscam.renderRules(header, section, wrap, button, primary) : ''; break;
      case 'antiscam': {
        const target = id;
        if (id) route = 'antiscam';
        mount.innerHTML = rulesAntiscam ? rulesAntiscam.renderAntiscam(header, section, wrap, button, primary, target) : '';
        break;
      }
      case 'etflab': mount.innerHTML = macroAlloc ? macroAlloc.renderEtfLab(header, section, wrap, button, primary) : ''; break;
      case 'macrolab': mount.innerHTML = macroAlloc ? macroAlloc.renderMacroLab(header, section, wrap, button, primary) : ''; break;
      case 'reportlab': mount.innerHTML = reportMasters ? reportMasters.renderReportLab(header, section, wrap, button, primary) : ''; break;
      case 'masters': {
        const target = id;
        if (id) route = 'masters';
        mount.innerHTML = reportMasters ? reportMasters.renderMasters(header, section, wrap, button, primary, target) : '';
        break;
      }
      case 'plan':
        mount.innerHTML = plan(id);
        allocation.update();
        break;
      case 'trail': mount.innerHTML = trail(getTrail(id)); break;
      case 'case': mount.innerHTML = scenario(getCase(id)); break;
      case 'thinkers': mount.innerHTML = thinkerIndex(); break;
      case 'think': mount.innerHTML = thinker(id); break;
      case 'library':
        mount.innerHTML = library();
        document.getElementById('study-search').value = filters.library;
        search();
        break;
      case 'journal': mount.innerHTML = journal(); break;
      case 'record': mount.innerHTML = detail(record(id)); break;
      case 'write':
        mount.innerHTML = write(route.slice('write/'.length));
        suggestCase();
        break;
    }
  }
  function open(dest,replace=false,top=0) {
    if (wikiState.openTermId) closeWikiModal();
    // 普通入口回到最近的判断。显式重练时新建一份草稿，历史判断不覆盖。
    if (dest.startsWith('case/') && !data.drafts[dest]) {
      const latest = mostRecent(dest.split('/')[1]);
      if (latest) dest = 'record/'+latest.id;
    }
    if (!replace && currentViewName !== 'study') {
      stack = [{view:currentViewName,top:window.scrollY}];
    } else if (!replace && dest !== route) {
      stack.push({route, top:window.scrollY});
    }
    openDropdownId = null;
    route = dest;
    render();
    if (currentViewName !== 'study') switchView('study');
    window.scrollTo({top,behavior:'instant'});
    updateReadProgressBar();
  }
  function back() {
    const prev = stack.pop();
    if (prev?.route) return open(prev.route,true,prev.top);
    switchView(prev?.view || 'home');
    window.scrollTo({top:prev?.top || 0,behavior:'instant'});
  }
  function scrollReview() {
    document.getElementById('study-review').scrollIntoView({block:'start'});
  }
  function makePrompt() {
    const [page,id] = route.split('/');
    const r = page === 'record' ? record(id) : null;
    const w = page === 'trail' ? getTrail(id) : null;
    const t = page === 'think' ? thinkers[id] : null;
    const read = r ? readingFor(r) : (page === 'debate' ? { key: id, first: debateSession[id]?.first ?? null } : null);
    const pair = read && readings[read.key];
    const c = getCase(r?.scenario || read?.key);
    return [
      '请用简体中文做我的学习伙伴，按次序对读，最后由我判断。先复述我的猜想，区分现象与推论。若我的立场不清楚，先只问一个澄清问题，等我回答。',
      w && [w.title,w.lead,...w.steps.map(([id,,why]) => terms.get(id).name+' · '+why),w.test].join('\n'),
      t && [t.name,t.idea,t.limit].join('\n'),
      page === 'debate' && pair && ['双向对读议题：' + pair.title, '正方：' + pair.sides[0].stance, '反方：' + pair.sides[1].stance, '区分证据：' + pair.test].join('\n'),
      page === 'checklist' && (() => {
        const cl = data.checklist || {target:'',checks:{}};
        const passed = CHECKLIST_ITEMS.filter(it => cl.checks?.[it.id]).map(it => '✅ ' + it.title);
        const missing = CHECKLIST_ITEMS.filter(it => !cl.checks?.[it.id]).map(it => '⬜ ' + it.title);
        return [`买入前十条检查清单体检：${cl.target || '待评估标的'}（已通过 ${passed.length}/${CHECKLIST_ITEMS.length}）`,
          passed.length ? '已通过：\n' + passed.join('\n') : '',
          missing.length ? '尚未通过/待核查盲点：\n' + missing.join('\n') : ''].filter(Boolean).join('\n\n');
      })(),
      r && [r.title,r.answer,r.reason,r.plan,r.falsify && '我愿意改变判断的条件为 '+r.falsify,r.reviews[0]?.note].filter(Boolean).join('\n'),
      pair?.sides[read.first] && '我选的相近思路为“'+pair.sides[read.first].stance+'”。',
      c && [c.title,c.lead].join('\n'),
      '第一步，只呈现一位和我不谋而合的思想家，说明相近之处。等我说继续后，第二步再提出最有说服力的反对意见，直接挑战支持方最关键的前提。',
      '两方都请按原作依据、前提、推理过程、结论、适用边界展开。附作品、章节或可核验链接，明确区分原意与对我这个例子的推演。找不到可靠材料就直说，避免为了凑两派让人替错误计算背书。',
      '最后只指出能区分两种解释的观察，问我现在如何判断以及为什么，然后停下。不要替我裁决。'
    ].filter(Boolean).join('\n\n');
  }
  async function copyPrompt() {
    const prompt = makePrompt();
    try {
      await navigator.clipboard.writeText(prompt);
      showToast('已复制到剪贴板，请自行粘贴给 AI');
    } catch {
      let fallback = document.getElementById('study-prompt');
      if (!fallback) {
        mount.insertAdjacentHTML('beforeend','<textarea class="note-area" aria-label="可手动复制的深挖指令" id="study-prompt" readonly></textarea>');
        fallback = document.getElementById('study-prompt');
      }
      fallback.value = prompt;
      fallback.focus();
      fallback.select();
      showToast('浏览器未允许自动复制，请手动复制选中的文字');
    }
  }
  function edit(change) {
    data.drafts[route] = {...currentDraft(),...change};
    save();
  }
  mount.addEventListener('input',e => {
    const el = e.target;
    if (dojo?.handleInput(el)) return;
    if (sandbox?.handleInput(el)) return;
    if (companion?.handleInput(el)) return;
    if (playbook?.handleInput(el, render)) return;
    if (elderLog?.handleInput(el)) return;
    if (macroAlloc?.handleInput(el)) return;
    if (valuationTrade?.handleInput(el)) return;
    if (rulesAntiscam?.handleInput(el)) return;
    if (el.id === 'study-subject') {
      showReading(record(route.split('/')[1]),{key:el.value,first:null},'study-dialogue');
    } else if (el.id === 'study-search') {
      filters.library = el.value;
      search();
    } else if (el.id === 'debate-search') {
      filters.debates = el.value;
      pages.debates = 1;
      const hitsEl = document.getElementById('debate-hits');
      if (hitsEl) hitsEl.innerHTML = renderDebatesHits();
    } else if (el.id === 'checklist-target') {
      data.checklist = data.checklist || {target:'',checks:{}};
      data.checklist.target = el.value;
      save();
    } else if (el.dataset.check) {
      data.checklist = data.checklist || {target:'',checks:{}};
      data.checklist.checks = data.checklist.checks || {};
      data.checklist.checks[el.dataset.check] = el.checked;
      save();
      el.closest('.study-check-item')?.classList.toggle('is-checked', el.checked);
      const cnt = CHECKLIST_ITEMS.filter(it => Boolean(data.checklist.checks[it.id])).length;
      const pct = Math.round((cnt / CHECKLIST_ITEMS.length) * 100);
      const verdict = cnt >= 9
        ? '🟢 绿灯放行：已通过十维防错检验，可按既定仓位纪律与买点分批执行。'
        : cnt >= 6
          ? '🟡 黄灯存疑：尚有关键盲点或风险红线未查清，建议继续深研或仅作观察，切忌重仓。'
          : '🔴 红灯拦停：尚未满足基本安全边际与排雷底线，按纪律严禁现在扣扳机！';
      const box = document.getElementById('checklist-score-box');
      if (box) box.innerHTML = `<strong>当前体检得分：${cnt} / ${CHECKLIST_ITEMS.length} 项（${pct}%）</strong><p class="study-text" style="margin-top:6px;">${verdict}</p>`;
      const eyebrow = mount.querySelector('.lesson-header .eyebrow');
      if (eyebrow) eyebrow.textContent = `买入防错拦截率 · 当前通过 ${cnt} / ${CHECKLIST_ITEMS.length}`;
    } else if (el.dataset.field) {
      edit({[el.dataset.field]:el.value});
      if (el.id.startsWith('plan-')) allocation.update();
      if (el.id === 'reason') suggestCase();
      if (el.id === 'compare') suggestCase();
    } else if (el.closest('[data-lab]')) {
      const vals = labs.update(el);
      if (route !== 'tools') edit({values:vals});
    }
  });
  mount.addEventListener('change', e => {
    const sel = e.target.closest('select[data-study-jump]');
    if (!sel) return;
    const act = sel.dataset.studyJump;
    const val = sel.value;
    if (act === 'tool-pick') {
      activeToolIdx = Number(val) || 0;
      render();
      return;
    }
    if (dojo?.handleClick(act, val, '', render)) return;
    if (sandbox?.handleClick(act, val, '', render)) return;
    if (companion?.handleClick(act, val, '', render)) return;
    if (playbook?.handleClick(act, val, '', render)) return;
    if (mastersDossiers?.handleClick(act, val, '', render)) return;
    if (elderLog?.handleClick(act, val, '', render)) return;
    if (guidePlaybook?.handleClick(act, val, '', render)) return;
    if (macroAlloc?.handleClick(act, val, '', render)) return;
    if (valuationTrade?.handleClick(act, val, '', render)) return;
    if (rulesAntiscam?.handleClick(act, val, '', render)) return;
    if (reportMasters?.handleClick(act, val, '', render)) return;
  });
  document.addEventListener('click',e => {
    const btn = e.target.closest('[data-study]');
    if (!btn) {
      if (openDropdownId) {
        openDropdownId = null;
        const navEl = mount.querySelector('.study-stage-nav');
        if (navEl) navEl.innerHTML = renderStageNavInner(navEl.dataset.curSec || 'guide');
      }
      return;
    }
    const dest = btn.dataset.study;
    const parts = dest.split('/');
    const action = parts[0];
    const id = parts[1];
    const sub = parts.slice(2).join('/');
    if (dojo?.handleClick(action, id, sub, render)) return;
    if (sandbox?.handleClick(action, id, sub, render)) return;
    if (companion?.handleClick(action, id, sub, render)) return;
    if (playbook?.handleClick(action, id, sub, render)) return;
    if (mastersDossiers?.handleClick(action, id, sub, render)) return;
    if (elderLog?.handleClick(action, id, sub, render)) return;
    if (guidePlaybook?.handleClick(action, id, sub, render)) return;
    if (macroAlloc?.handleClick(action, id, sub, render)) return;
    if (valuationTrade?.handleClick(action, id, sub, render)) return;
    if (rulesAntiscam?.handleClick(action, id, sub, render)) return;
    if (reportMasters?.handleClick(action, id, sub, render)) return;
    const activeRecord = route?.startsWith('record/') && record(route.split('/')[1]);
    switch(action) {
      case 'navdrop': {
        openDropdownId = openDropdownId === id ? null : (id || null);
        const navEl = mount.querySelector('.study-stage-nav');
        if (navEl) navEl.innerHTML = renderStageNavInner(navEl.dataset.curSec || 'guide');
        return;
      }
      case 'hubstage':
        hubStageId = id || 'start';
        return render();
      case 'tool-pick':
        activeToolIdx = Number(id) || 0;
        return render();
      case 'spage':
        if (id) pages[id] = Number(sub) || 1;
        render();
        mount.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      case 'dgroup':
        filters.debateGroup = id || '';
        pages.debates = 1;
        return render();
      case 'debate-random': {
        const keys = Object.keys(readings);
        const curKey = route?.startsWith('debate/') ? route.split('/')[1] : '';
        const pool = keys.filter(k => k !== curKey);
        const pick = pool[Math.floor(Math.random() * pool.length)] || keys[0];
        return open('debate/' + pick);
      }
      case 'dalign':
        debateSession[id] = { first: Number(sub), revealed: false };
        render();
        return;
      case 'dreset':
        debateSession[id] = { first: null, revealed: false };
        render();
        return;
      case 'doppose':
        debateSession[id] = { ...(debateSession[id] || { first: 0 }), revealed: true };
        render();
        document.getElementById('study-opposition')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
        return;
      case 'dscroll':
        document.getElementById('study-opposition')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
        return;
      case 'write-debate':
        data.drafts['write/free'] = { ...(data.drafts['write/free'] || {}), compare: id };
        save();
        return open('write/free');
      case 'checklist-reset':
        data.checklist = { target: '', checks: {} };
        save();
        render();
        return showToast('已清空检查清单，可重新体检新标的');
      case 'checklist-save': {
        const cl = data.checklist || { target: '', checks: {} };
        const passed = CHECKLIST_ITEMS.filter(it => Boolean(cl.checks?.[it.id]));
        const missing = CHECKLIST_ITEMS.filter(it => !cl.checks?.[it.id]);
        const summary = [
          `【买入前十条防错体检】标的：${cl.target?.trim() || '未命名标的'}（通过 ${passed.length} / ${CHECKLIST_ITEMS.length} 项）`,
          passed.length ? `已核验通过：${passed.map(i => i.title).join('、')}` : '已核验通过：无',
          missing.length ? `尚未通过/待深查项：${missing.map(i => i.title).join('、')}` : '全部十道防错闸门已通过！'
        ].join('\n');
        data.drafts['write/free'] = {
          ...(data.drafts['write/free'] || {}),
          reason: summary,
          falsify: missing.length ? `在核清「${missing[0].title}」之前不贸然加仓。` : '若核心护城河受损或净现比持续恶化即果断退出。'
        };
        save();
        showToast('已把体检摘要带入猜想，可补充理由并保存留档');
        return open('write/free');
      }
      case 'resolved': {
        const item = record(id);
        item.researched = !item.researched;
        save();
        if (currentViewName === 'notes') onView('notes');
        else {
          const wasOpen = document.getElementById('study-pending')?.open;
          render();
          const list = document.getElementById('study-pending');
          if (list && wasOpen) list.open = true;
        }
        return showToast(storageWarning || (item.researched ? '已移出待研究列表，原记录保留' : '已放回待研究列表'));
      }
      case 'back': return back();
      case 'return': return open(courseReturn.route,true,courseReturn.top);
      case 'term': return openWikiTerm(id);
      case 'lesson':
        courseReturn = {name:id,route,top:window.scrollY};
        return switchView(id);
      case 'copy': return copyPrompt();
      case 'align':
      case 'reselect':
      case 'opposition':
      case 'skip-reading': {
        const read = readingFor(activeRecord);
        if (action === 'align') return showReading(activeRecord,{key:read.key,first:Number(id)},'study-dialogue');
        if (action === 'reselect') return showReading(activeRecord,{key:read.key,first:null},'study-dialogue');
        if (action === 'skip-reading') return showReading(activeRecord,{...read,skip:true},'study-followup');
        return showReading(activeRecord,{...read,revealed:true,skip:false},'study-opposition');
      }
      case 'evidence':
        return document.getElementById('study-followup').scrollIntoView({block:'start'});
      case 'review':
        document.getElementById('study-followup').hidden = false;
        return scrollReview();
      case 'verdict': {
        const verdict = verdicts[Number(id)];
        const selected = currentDraft().verdict !== verdict;
        edit({verdict:selected ? verdict : ''});
        mount.querySelectorAll('[data-study^="verdict/"]').forEach(b => {
          b.classList.toggle('study-current',selected && b === btn);
          b.setAttribute('aria-pressed',String(selected && b === btn));
        });
        return;
      }
      case 'filter':
        filters[route] = id;
        pages[route] = 1;
        return render();
      case 'seen': {
        const seen = data.seen.includes(id);
        data.seen = seen ? data.seen.filter(k => k !== id) : [...data.seen,id];
        save();
        btn.textContent = seen ? '标记为已探索' : '✓ 已探索，点击撤销';
        showToast(storageWarning || (seen ? '已撤销探索标记' : `已探索 ${data.seen.length} / ${trails.length} 个问题`));
        return;
      }
      case 'pull': {
        const [,kind,key] = route.split('/');
        const note = kind === 'term' ? wikiNotes[key] : appState.notes[key];
        const box = document.getElementById('reason');
        box.value = [box.value,note].filter(Boolean).join('\n');
        edit({reason:box.value});
        suggestCase();
        box.focus();
        return;
      }
      case 'choose':
        edit({choice:Number(id)});
        mount.querySelectorAll('.choice-btn').forEach(b => {
          b.classList.toggle('selected',b === btn);
          b.setAttribute('aria-pressed',String(b === btn));
        });
        return;
      case 'retry':
        data.drafts['case/'+id] ??= {};
        save();
        return open('case/'+id);
      case 'commit': return submit();
      case 'append': return appendReview(record(route.split('/')[1]));
      default: open(dest);
    }
  });
  document.addEventListener('keydown',e => {
    if (e.key === 'Escape' && !wikiState.initialized && wikiState.openTermId) closeWikiModal();
  });
  function getStats() {
    return {
      cases: cases.length,
      trails: trails.length,
      debates: Object.keys(readings).length,
      materials: local.items.length,
      shelves: shelves.length,
      records: data.records.length
    };
  }
  function getSearchPool() {
    const pb = playbook ? playbook.getSearchItems() : { industries: [], blindboxes: [] };
    const md = mastersDossiers ? mastersDossiers.getSearchItems() : { roundtable: [], dossiers: [] };
    const rm = reportMasters ? reportMasters.getSearchItems() : { reportlab: [], masters: [] };
    const ra = rulesAntiscam ? rulesAntiscam.getSearchItems() : { rules: [], antiscam: [] };
    return {
      industries: pb.industries,
      blindboxes: pb.blindboxes,
      roundtable: md.roundtable,
      dossiers: md.dossiers,
      masters: rm.masters,
      antiscam: ra.antiscam,
      blowups: sandbox ? sandbox.getSearchItems() : [],
      cases: cases.map(c => ({ id: c.id, title: c.title, group: c.group, text: `${c.lead} ${c.ask} ${c.evidence || ''}` })),
      trails: trails.map(w => ({ id: w.id, title: w.title, group: w.group, text: w.lead + ' ' + w.bridge })),
      debates: Object.entries(readings).map(([k, p]) => ({
        id: k,
        title: p.title,
        text: p.sides.map(s => s.author + ' ' + s.stance).join(' · ')
      })),
      materials: local.items.map(r => ({
        key: r.key,
        title: r.topic ? `${r.topic} ｜ ${r.title}` : r.title,
        rawTitle: r.title,
        kind: r.kind,
        shelf: shelves[r.shelf]?.[0] || '',
        text: `${r.keywords || ''} ${r.summary || ''}`
      }))
    };
  }
  function openLibrarySearch(query) {
    filters.library = query || '';
    open('library');
  }
  pickHome();
  return {onView,termLinks,markdown,open,openLibrarySearch,getStats,getSearchPool};
}

// 网页和公开下载的副本均可使用公开材料。仅本机打开时尝试读取私人副本。
if (location.protocol === 'file:') {
  const script = document.createElement('script');
  script.src = 'study/ima.local.js';
  script.onload = script.onerror = () => { window.Study = createStudy(); };
  document.head.appendChild(script);
} else {
  window.Study = createStudy();
}
