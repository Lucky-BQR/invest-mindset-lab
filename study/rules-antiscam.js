// ==================== 零基础交易规则手册 + 散户 10 大反收割避雷馆 (v27.0) ====================
function createRulesAntiscamLab() {
  const h = typeof escapeHtml === 'function'
    ? escapeHtml
    : s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const KEY = 'zhixing_invest_antiscam_v1';

  function loadScamStore() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  }
  function saveScamStore(obj) {
    try { localStorage.setItem(KEY, JSON.stringify(obj)); } catch {}
  }

  let scamStore = loadScamStore();
  let activePitId = 'pit_01';
  let pitFilter = '';

  // ---------------- 一、零基础交易规则 & 省钱避坑状态 ----------------
  const feeState = { yearlyTrade: 30, highRate: 0.25, lowRate: 0.01, perOrder: 1500 };
  const divState = { amount: 10000, hold: 'short' }; // short (<=1月 20%) | mid (1月-1年 10%) | long (>1年 0%)

  const MARKET_TABLE = [
    ['市场 / 通道', '开户门槛与币种', '交易机制与涨跌幅', '分红红利税核心规则', '新手最易踩的制度坑'],
    ['A股（主板/ETF）', '0 门槛 · 人民币（券商线上开户）', 'T+1（今日买明日卖）；主板 ±10%，创业/科创 ±20%，宽基 ETF ±10%/20%', '持股 ≤1 个月 20%；1 个月–1 年 10%；超 1 年 0% 免税（ETF 分红免税）', '① 默认千分之三高佣金不谈费率；② 单笔买 1000 元被收 5 元最低佣金（0.5% 隐形暴利）'],
    ['港股通（沪深港通）', '需证券账户连续 20 交易日日均 ≥ 50 万人民币', 'T+0（当日可回转）；无涨跌幅限制；按“每手”整数股买', 'H 股固定扣 20% 红利税；红筹股叠加企业预提最高 28%（持有多久都不免！）', '无涨跌幅且单日可暴跌 40%+；老千股合股供股极凶险，只碰头部高信用蓝筹'],
    ['美股（合规直投/QDII）', '普通人最省心路径：买境内合规 QDII 宽基 ETF（标普500/纳指100）', '美股本体 T+0 无涨跌幅；QDII 场内交易同 A股 T+0（部分跨境 ETF）', '非美税务居民买美股现金股息扣 10% 预提税（资本利得免税）', '场内买 QDII ETF 时盲目追高 5%–20% 高溢价，一旦额度放开一天跌回净值']
  ];

  const ORDER_RULES = [
    ['01 · 永远用“限价单”，新手禁用“市价单”', '限价单是你亲自填好最高买价（如 10.05 元），超一分钱不成交；市价单等于说“不管多少钱立刻帮我扫货”，遇到流动性差的冷门股或 ETF，一笔市价单可能瞬间把你买在涨停板上白亏 8%！'],
    ['02 · 集合竞价 9:15–9:25 的真假障眼法', '每天开盘前 9:15–9:20 挂单可以随时撤单，主力最爱在这 5 分钟挂假涨停吸引散户跟风，然后在 9:19:50 一秒撤单！真正不能撤单的真撮合是 9:20–9:25，普通人尽量等 9:30 正式开盘稳定后再从容下单。'],
    ['03 · 股票最少买 100 股（1 手），卖出可卖零股', 'A股买入必须是 100 股的整数倍（如茅台 1500 元/股买一手就要 15 万；但宽基 ETF 一份只要 1–4 元，买一手只要 100–400 元！）；分红送股产生的不足 100 股零股，卖出时可一次性全部挂出。'],
    ['04 · 别在“股权登记日”前一天冲进去抢分红', '很多人以为分红前一天买入就能白赚 5% 股息，结果第二天除权股价直接减去 5%，你若忍痛一个月内卖出，还要倒贴 20% 红利税——一分没赚反亏 1% 本金！'],
    ['05 · 券商开户前先找客户经理调低佣金', '直接自己在 App 盲开，默认股票佣金常高达万 2.5–千 3！开户前先联系正规头部大券商客户经理确认股票/ETF 万 1 左右低佣（问清是否含规费过户费，以及场内 ETF 最低收费标准）。'],
    ['06 · 国债逆回购：月底/节前闲钱“捡钱神器”', '证券账户里闲置的现金，每逢月末、季末、年底或长假前倒数第 2 个交易日，常出现年化 4%–8% 的无风险国债逆回购机会！牢记操作方向点「卖出」（把钱借给市场收利息），绝不要点错成“买入”！']
  ];

  function renderFeeCalcHtml() {
    const tradeWan = Math.max(1, Number(feeState.yearlyTrade) || 30);
    const highR = Math.max(0.01, Number(feeState.highRate) || 0.25);
    const lowR = Math.max(0.005, Number(feeState.lowRate) || 0.01);
    const orderYuan = Math.max(100, Number(feeState.perOrder) || 1500);

    const highFee1y = tradeWan * 10000 * (highR / 100);
    const lowFee1y = tradeWan * 10000 * (lowR / 100);
    const save10y = Math.max(0, (highFee1y - lowFee1y) * 10);

    const min5RealRate = (Math.max(5, orderYuan * (lowR / 100)) / orderYuan) * 100;
    const min5Warn = orderYuan < 5000
      ? `⚠️ 注意“最低 5 元佣金陷阱”：若你的券商股票有 5 元最低收费门槛，单笔只买 ${orderYuan} 元时，哪怕名义费率万一，实付 5 元折合真实费率高达 ${min5RealRate.toFixed(2)}%（翻了 ${Math.round(min5RealRate / lowR)} 倍）！小额分批定投建议攒够 1 万元以上再下单，或改买场内低门槛 ETF / 场外 A 类联接基金！`
      : `✅ 单笔 ${orderYuan} 元较合理，配合万一低佣有效摊薄固定成本。`;

    return `
      <div class="info-grid cols-3" style="margin-top:12px;">
        <div class="info-card">
          <div class="info-kicker">未谈判默认高佣（${highR}%）</div>
          <h4 style="color:#f87171;">年交 ${highFee1y.toFixed(0)} 元</h4>
          <p class="study-text">10 年累计光佣金就白给券商 ${(highFee1y * 10).toFixed(0)} 元（还没算印花税和滑点）。</p>
        </div>
        <div class="info-card tone-primary">
          <div class="info-kicker">谈判后低佣（${lowR}%）</div>
          <h4 style="color:#34d399;">年交 ${lowFee1y.toFixed(0)} 元</h4>
          <p class="study-text">10 年仅交 ${(lowFee1y * 10).toFixed(0)} 元，立省真金白银 <strong>${save10y.toFixed(0)} 元</strong>！</p>
        </div>
        <div class="info-card tone-gold">
          <div class="info-kicker">单笔 ${orderYuan} 元隐形门槛检视</div>
          <h4>真实费率 ${min5RealRate.toFixed(2)}%</h4>
          <p class="study-text">按单笔最低 5 元测算（低门槛 ETF 或免五通道可大幅降低）。</p>
        </div>
      </div>
      <div class="highlight-box ${orderYuan < 5000 ? 'warning' : ''}" style="margin-top:10px;">${h(min5Warn)}</div>
    `;
  }

  function renderDivCalcHtml() {
    const amt = Math.max(100, Number(divState.amount) || 10000);
    const rate = divState.hold === 'short' ? 0.20 : (divState.hold === 'mid' ? 0.10 : 0);
    const tax = amt * rate;
    const net = amt - tax;
    const label = divState.hold === 'short'
      ? '🔴 持股 ≤ 1 个月（卖掉时补扣 20% 最高档红利税！）'
      : divState.hold === 'mid'
        ? '🟡 持股 1 个月 ~ 1 年（卖掉时补扣 10% 红利税）'
        : '🟢 持股 > 1 年（0% 完全免税！A股奖励长期价值持有者）';

    return `
      <div class="highlight-box ${rate > 0 ? 'warning' : ''}" style="margin-top:12px;">
        <strong>${label}</strong><br/>
        收到现金分红 <strong>${amt.toFixed(0)} 元</strong> → 卖出时补扣红利税 <strong style="color:${rate > 0 ? '#f87171' : '#34d399'};">${tax.toFixed(0)} 元</strong> → 真实净落袋 <strong>${net.toFixed(0)} 元</strong>！<br/>
        <span style="color:var(--text-muted);font-size:13px;">💡 大白话理解除权：母鸡原本值 100 元（含肚子里 5 元鸡蛋），生出 5 元鸡蛋分给你后，母鸡本身标价变成 95 元（总值仍是 95+5=100）。分红的真正价值在于：① 证明公司真赚到了可分配现金（造假公司分不出真钱）；② 只要好母鸡明年继续生蛋，你把 5 元拿去买更多母鸡，长期就能滚出惊人复利！</span>
      </div>
    `;
  }

  function renderRules(headerFn, sectionFn, wrapFn, btnFn, primaryFn) {
    const holdBtns = [
      ['short', '🔴 持股 ≤ 1 个月（税 20%）'],
      ['mid', '🟡 持股 1 个月–1 年（税 10%）'],
      ['long', '🟢 持股 > 1 年（免税 0%）']
    ].map(([k, lb]) => `<button type="button" class="${divState.hold === k ? 'kg-link-chip study-current' : 'kg-link-chip'}" data-study="rul-hold/${k}">${h(lb)}</button>`).join('');

    const rulesCards = `<div class="info-grid cols-2">${ORDER_RULES.map(([t, d]) => `
      <div class="info-card">
        <div class="info-kicker">实盘基础铁律</div>
        <h4>${h(t)}</h4>
        <p class="study-text">${h(d)}</p>
      </div>
    `).join('')}</div>`;

    const th = MARKET_TABLE[0].map(c => `<th>${h(c)}</th>`).join('');
    const tr = MARKET_TABLE.slice(1).map(row => `<tr>${row.map((c, i) => i === 0 ? `<td><strong>${h(c)}</strong></td>` : `<td>${h(c)}</td>`).join('')}</tr>`).join('');

    return headerFn(
      'rules',
      '📘 零基础交易规则 & 省钱避坑手册',
      '哪怕你现在还不急着开户交易，把这套大白话规则提前刻在脑子里，将来真正迈出实盘第一步时，绝不会因为默认高佣金、最低 5 元门槛、抢分红交 20% 税、错点市价单而白交冤枉学费！',
      '从学理念到未来下场的最后一公里 · 费率 + 除权红利税 + 下单规则 + 三地市场速查'
    ) +
    sectionFn(
      '01 · 场内证券账户 vs 场外基金平台 & 佣金省钱算盘',
      '场内像菜市场批发价（万一低佣、实时买 ETF/股票/逆回购），场外像超市自动配送（定投方便、长期必选 A 类份额）',
      `<div class="elder-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(160px,1fr));">
        <label class="sc-field"><span>预计年买卖总成交额（万元）</span><input type="number" step="5" min="1" id="rul-trade" value="${feeState.yearlyTrade}" /></label>
        <label class="sc-field"><span>盲开默认佣金率（%，如 0.25）</span><input type="number" step="0.01" min="0.01" id="rul-high" value="${feeState.highRate}" /></label>
        <label class="sc-field"><span>谈判后低佣率（%，如 0.01）</span><input type="number" step="0.005" min="0.005" id="rul-low" value="${feeState.lowRate}" /></label>
        <label class="sc-field"><span>你习惯单笔买入金额（元）</span><input type="number" step="500" min="100" id="rul-order" value="${feeState.perOrder}" /></label>
      </div>
      <div id="rul-fee-res">${renderFeeCalcHtml()}</div>`
    ) +
    sectionFn(
      '02 · 一秒看懂「分红除权除息」与 A 股红利税三档阶梯',
      '别被“抢分红白赚股息”骗了！输入分红金额并切换持股时长，亲眼看懂税差',
      `<div class="kg-links-wrap" style="margin-bottom:10px;">${holdBtns}</div>
      <div class="elder-form-grid" style="grid-template-columns:minmax(0,260px);">
        <label class="sc-field"><span>预计收到股票分红总额（元）</span><input type="number" step="500" min="100" id="rul-divamt" value="${divState.amount}" /></label>
      </div>
      <div id="rul-div-res">${renderDivCalcHtml()}</div>`
    ) +
    sectionFn(
      '03 · 下单防误操作 6 条必背铁律 & A/港/美三地交易规则速查',
      '把这 6 条和下面这张对照表看透，你对基础交易规则的理解就超过 80% 老股民（手机端表格可左右轻滑）',
      rulesCards +
      `<h3 style="margin:18px 0 10px;font-size:15px;color:var(--primary);">🌍 A 股 / 港股通 / 美股核心制度与税费速查表</h3>
      <div class="dossier-table-wrap"><table class="library-table ind-duel-table"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>` +
      wrapFn(
        primaryFn('antiscam', '🚫 下一步：进入散户 10 大归零血泪坑反收割馆 →') +
        btnFn('etflab', '📊 回到 ETF 资产配置台') +
        btnFn('guide', '🗺️ 返回使用指南')
      )
    );
  }

  // ---------------- 二、散户 10 大归零血泪坑 · 反收割避雷馆 ----------------
  const PITS = [
    {
      id: 'pit_01', num: '01', cat: '杠杆与衍生品',
      title: '两融融资与场外配资加杠杆',
      hook: '“借 2 倍资金放大收益，涨 20% 就能赚 60%，牛市早日财务自由！”',
      math: '自有本金 30 万 + 配资借 60 万 = 90 万满仓。只要股市遇到一次正常回调 -25%（市值剩 67.5 万），扣掉 60 万借款和利息后你本金直接蒸发 -75% 触发强平清零——就算下个月大盘涨翻倍，你也永远出局了！',
      shield: '绝对红线：段永平与巴菲特共同第一条铁律——永远不借钱炒股、永不开两融、永不碰配资与期权裸卖！',
      quiz: {
        q: '你看中一只极其确定的优质龙头，估值已很便宜，朋友劝你“开两融加 1 倍杠杆翻倍更快”。买方铁律是？',
        opts: [
          ['坚决拒绝！哪怕再好的公司也可能遭遇黑天鹅腰斩 -40%，不加杠杆能活到黎明，加杠杆会被黎明前的波动直接强平出局', true, '排雷成功！没有杠杆，波动只是纸面数字；加上杠杆，波动就变成了永久归零的断头台。'],
          ['好公司不会大跌，加 1 倍杠杆稳赚不赔', false, '致命幻觉！茅台、腾讯、英伟达、苹果历史上全都有过 -45% 到 -66% 的暴跌，加杠杆无一幸免！'],
          ['跌 10% 我立刻止损不就行了？', false, '错！极端暴跌常伴随一字跌停或跳空低开，你根本卖不出去，而且频频割肉同样会把本金磨光。']
        ]
      }
    },
    {
      id: 'pit_02', num: '02', cat: '基金与理财坑',
      title: '盲目追高场内高溢价 QDII / LOF 基金',
      hook: '“纳指/标普/黄金 ETF 天天涨停，赶紧场内现价抢进去！”',
      math: '基金真实净值（IOPV）明明只有 1.00 元，因为外汇额度受限被游资炒到 1.18 元（溢价 +18%）！你花 118 万买进价值 100 万的资产，一旦基金放开申购或市场冷静，就算美股根本没跌，两天两个跌停就能直接把你 18 万溢价抹平！',
      shield: '下单铁律：买任何场内 ETF/LOF 前，必看行情软件里的「IOPV 实时估值」与「溢价率」——溢价超 2%–3% 坚决不买！',
      quiz: {
        q: '某跨境纳指场内 ETF 实时净值 1.50 元，当前市价被炒到 1.74 元（溢价高达 +16%）。你非常看好纳指，此时正确做法是？',
        opts: [
          ['市价冲进去，怕错过明天继续大涨', false, '经典冤大头！等于花 116 块钱去买一张面值 100 块钱的钞票。'],
          ['坚决不买高溢价盘！改看同指数低溢价（<1%）的其他 ETF 或场外限额慢慢定投，绝不替游资接溢价盘', true, '排雷成功！省下这白送的 16% 溢价，等于凭空多赚两年股息！'],
          ['溢价高说明人气旺，以后溢价会涨到 50%', false, '错！ETF 天生存在套利机制，高溢价终究必然回归 0%，击鼓传花最后接棒必遭重创。']
        ]
      }
    },
    {
      id: 'pit_03', num: '03', cat: '杠杆与衍生品',
      title: '可转债“强赎倒计时”忘记转股或卖出',
      hook: '“可转债下有保底上不封顶，买了放着不管总不会亏吧？”',
      math: '你在 165 元买了一只热门可转债后忘了看公告，触发强赎条款且过了最后交易日！上市公司直接按 100.5 元强行赎回——短短一夜之间，165 万直接变成 100.5 万，血亏 -39% 且永久无法挽回！',
      shield: '排雷铁律：持有超过 130 元的可转债，必须每周检查“强赎计数与赎回登记日”，或者干脆只在 115 元以下低溢价区买双低转债。',
      quiz: {
        q: '你持有一只现价 170 元的可转债，收到券商短信提示“已触发强制赎回，三天后为最后交易日，强赎价 100.6 元”。你应该？',
        opts: [
          ['不管它，到期自然会按 170 元退钱给我', false, '惨案发生！错过截止日后系统强制按 100.6 元清退，你瞬间白丢 69.4 元/张（-41% 暴亏）！'],
          ['立刻在最后交易日收盘前直接按市价（约 170 元）卖出或操作转股，绝不拖到被强赎！', true, '排雷成功！每年都有成千上万散户因不看强赎短信白白亏掉 30%–50%！'],
          ['趁跌了一点赶紧补仓摊低成本', false, '大错特错！临近强赎的高价转债补仓如果不转股，只会把亏损放大！']
        ]
      }
    },
    {
      id: 'pit_04', num: '04', cat: '基金与理财坑',
      title: '追买“去年冠军明星主动基金”接山顶盘',
      hook: '“这只明星基金去年狂赚 +110% 拿了全国第一，今年闭眼重仓梭哈！”',
      math: '公募年度冠军往往是因为把 80% 仓位极度押注在去年最暴涨的单一赛道（如 2020 白酒医药、2021 新能源）。当你 2021 年初在排行榜首页冲进去时，正好买在该赛道 60 倍 PE 历史大顶，接下来三年连跌 -55%！',
      shield: '买基铁律：冠军基魔咒在 A 股灵验率高达 80%+！与其赌明星基金经理押赛道，不如用低费率宽基 ETF + 股债再平衡稳稳跑赢大多数主动基。',
      quiz: {
        q: '打开理财 App，首页弹窗力推“近 1 年暴涨 +95% 的全市场第一明星新能源主题基金”。理性投资者会怎么看？',
        opts: [
          ['太厉害了，把家里存款一次性买进去跟大佬吃肉', false, '精准踩坑！理财平台永远在某赛道最疯狂高估、最好卖的时候把去年的冠军推上首页。'],
          ['高度警惕！单一赛道暴涨后往往估值透支、筹码拥挤，坚决不追高去年的冠军基，回归低费率宽基与三笔钱配置', true, '排雷成功！巴菲特也曾多次公开建议普通人远离高费率热门主动基，拥抱低成本宽基指数。'],
          ['先买一半试试水，反正基金经理比我专业', false, '错！基金经理赚的是你的管理费，即使基金腰斩他照拿 1.2% 年费，没人能替你承担高点接盘的亏损。']
        ]
      }
    },
    {
      id: 'pit_05', num: '05', cat: '基金与理财坑',
      title: '高息民间理财 / 非标定融 / 荐股群“杀猪盘”',
      hook: '“保本保息年化 10%！” / “跟着私募老师免费群布局翻倍内幕股！”',
      math: '当前国债无风险利率仅 ~2%，正规银行大额存单仅 ~1.8%。凡是敢向陌生散户承诺“保本且年化 > 6%–10%”的理财，99% 是借新还旧的庞氏骗局；凡是陌生微信群“老师带队精准涨停、引导下载境外/小众 App 转账”的，100% 是准备收割你全副身家的杀猪盘！',
      shield: '防骗铁律：你图他 10% 利息，他图你 100% 本金！一切投资只通过国内持牌正规券商/银行/公募官方 App 操作，凡涉私人账户转账、非官方 App 安装一律直接拉黑报警！',
      quiz: {
        q: '你在网上结识一位“前公募大佬”，拉你进 VIP 免费群每天推的股居然真连续涨了三天，第四天助理发来一个内部通道 App 安装包让你转 10 万抢“机构涨停板”。正确反应是？',
        opts: [
          ['前三天都准了，先转 5 万赚一笔立刻撤退', false, '100% 血本无归！前面只是拿公开小盘股诱饵或伪造数据骗取信任，钱一进野鸡 App 立刻无法提现！'],
          ['100% 电信杀猪盘！真正能稳定年化 30% 的大佬绝不会缺你这 10 万块，立刻退群拉黑，绝不下载不明 App 或向个人转账！', true, '排雷成功！守住“绝不转出正规持牌金融机构”底线，就能免疫 99.9% 的金融诈骗！'],
          ['先转 1000 块测试能不能提现再转大的', false, '经典圈套！骗子前期会故意放行你提现 1000 块养猪，等你转进 20 万后直接封号跑路！']
        ]
      }
    },
    {
      id: 'pit_06', num: '06', cat: '交易心魔坑',
      title: '炒作 ST 股、微盘妖股与退市整理期“搏傻”',
      hook: '“股价跌到 1.2 元太便宜了！涨 1 毛就是 8%，万一重整乌鸡变凤凰呢？”',
      math: '很多新手把“股价绝对值低（1 块钱）”当成“估值便宜”！实际上 2024 退市新规极其严格：连续 20 个交易日低于 1 元面值退市、财务造假退市、连续亏损营收不达标退市——一旦锁死一字跌停退市，10 万本金瞬间归零剩几千块！',
      shield: '排雷铁律：把「永不碰 ST / *ST、永不买股价低于 2 元濒临退市微盘股、永不参与退市整理期搏傻」直接写进你的不为清单！',
      quiz: {
        q: '某 *ST 公司连亏三年净资产为负，股价从 15 元暴跌到 1.08 元，股吧里都在喊“跌无可跌，买 1 块钱股票翻倍容易”。买方视角怎么看？',
        opts: [
          ['股价绝对值低不等于便宜！面临 1 元面值退市与财务退市双重绝杀，再跌到 0.1 元依然还要再亏 -90%，坚决拉黑不碰！', true, '排雷成功！价格便宜和估值便宜是两码事，烂公司的 1 元股比茅台的 1500 元股贵一万倍！'],
          ['跌了 93% 风险全释放了，买 2 万当彩票赌重组', false, '错！面值退市倒计时一旦启动，天天一字跌停封死根本卖不出去，彩票中奖率远低于归零概率。'],
          ['大股东肯定会想办法保壳，跟着抄底稳赢', false, '过时老黄历！注册制与退市新规下，每年几十家公司直接强制清退，保壳神话早已彻底终结。']
        ]
      }
    },
    {
      id: 'pit_07', num: '07', cat: '基金与理财坑',
      title: '满仓单押单一高波动行业窄基',
      hook: '“白酒/医药/新能源/半导体是未来十年黄金赛道，全仓干进去躺赢！”',
      math: '2021 年初满仓医药或中概互联或新能源窄基的投资者，即使买的都是行业里最顶级的龙头组合，也经历了惨烈的 -55% 到 -70% 最大回撤，套牢长达 3–5 年！单一行业永远有政策、产能过剩和技术迭代黑天鹅。',
      shield: '配置铁律：普通人权益仓位 70%+ 必须放在宽基（沪深300/红利/标普500等）做底座；单一行业窄基绝不超过总资产的 15%–20%！',
      quiz: {
        q: '你极度看好人工智能 AI 未来十年趋势，打算把 50 万全部存款满仓买进一只纯 AI 芯片行业窄基 ETF。最核心的风险隐患是？',
        opts: [
          ['赛道对了就稳赚，完全没风险', false, '错！2000 年互联网确实改变了世界，但当年高点满仓纳斯达克暴跌 -78%，足足套了 15 年才解套！'],
          ['哪怕行业长期向好，单一窄基也极易因阶段性产能过剩或杀估值腰斩 -60%，且把全部身家压单赛道极易心态崩盘割在底部！', true, '排雷成功！宽基打底 + 行业窄基轻仓做卫星，才是能让你拿得住的真智慧。'],
          ['只要天天盯盘，跌 5% 就跑路不就行了', false, '错！高波动窄基经常三天震荡 ±10%，高频止损只会把你来回打脸洗出局。']
        ]
      }
    },
    {
      id: 'pit_08', num: '08', cat: '交易心魔坑',
      title: '迷恋高频“做 T”、每天盯盘追热点',
      hook: '“我每天高抛低吸赚 1 个点，一年 250 个交易日就能翻 10 倍！”',
      math: '实证统计：A股散户交易频率最高的那 20% 人群，年化收益比交易最少人群平均低 6%–10%！每次做 T 都要交双向佣金+卖出印花税+买卖点差，最致命的是——你靠小聪明赚了 10 次 1% 蝇头小利，只要 1 次卖飞后股价一路大涨 +40%，整年利润瞬间踏空，反手追高又被套！',
      shield: '纪律铁律：好股票和宽基是“坐”出来的，不是“炒”出来的！把看盘频率从每小时一次降到每周/每月看一眼，你的收益率会立刻跑赢 80% 散户。',
      quiz: {
        q: '你长期看好的低估优质股今天上午突然涨了 +4%，你心里痒痒想“先卖掉等下午跌 2% 再接回来做个 T 降低成本”。买方导师怎么评价？',
        opts: [
          ['极其危险的坏习惯！短期涨跌纯属随机噪音，十次做 T 往往换来高手续费和一次彻底卖飞牛股主升浪的终身遗憾，立刻管住手！', true, '排雷成功！段永平说：“真正懂投资的人，不会为了省几毛钱波动去冒丢掉筹码的风险。”'],
          ['做 T 是高手必备技能，必须天天练', false, '错！那是券商最希望你相信的故事，因为你每做一次 T，券商就稳赚一笔手续费！'],
          ['把一半仓位用来做 T，一半留着', false, '结果往往是涨了卖飞一半拍断大腿、跌了补进一半双倍深套，徒增焦虑。']
        ]
      }
    },
    {
      id: 'pit_09', num: '09', cat: '交易心魔坑',
      title: '拿“半年到一年内必用的刚需钱”进场抄底',
      hook: '“反正明年才付买房首付/结婚彩礼，先放股市赚 15% 再取出来！”',
      math: '股市的“低估”不等于“明天就涨”！可能你买进时已经很便宜，结果市场情绪继续冰封一年再跌 -25%。到了明年必须交首付那天，就算你明知道它很快要反转翻倍，也不得不流着泪割在最低点！',
      shield: '资金铁律：永远先跑一遍「📊 ETF 配置台」的三笔钱防火墙——3 年内任何要花的钱，一分钱也不许进股票和偏股基金！',
      quiz: {
        q: '小李手里有 30 万准备 8 个月后付房款首付，现在看到沪深300 处于历史低估区，想全放进去博一把 20% 收益。你该怎么劝他？',
        opts: [
          ['绝对禁止！8 个月的短期资金根本扛不住股市正常的阶段性波动，万一交房前跌了 20%，买房计划直接泡汤，必须老实放货币基金或短期国债！', true, '排雷成功！好投资不仅需要好标的、好价格，更需要“匹配久期的真闲钱”！'],
          ['既然已经低估了，8 个月肯定能涨回来，放一半进去没事', false, '错！A股和美股历史上处于低估区继续阴跌 1–2 年的情况比比皆是，绝不能拿刚需生活去赌短期择时！'],
          ['设置 -5% 止损线就可以了', false, '股市正常两周波动就能打穿 -5%，白白亏掉 1.5 万首付款后还会错过真正行情。']
        ]
      }
    },
    {
      id: 'pit_10', num: '10', cat: '交易心魔坑',
      title: '迷信“神奇技术指标 / 内幕小道消息 / 代客理财”',
      hook: '“这套金叉共振指标胜率 92%！” / “我表哥在上市公司说下周要重组！”',
      math: '① 所有公开 K 线指标（MACD/KDJ/布林带）都是历史成交价的滞后算术变形，如果靠金叉就能稳赚，全世界的超级计算机早就把股市买空了；② 传到普通散户耳朵里的所谓“内幕消息”，99% 已经是第 5 手出货接盘局（真的内幕交易还是刑事犯罪！）。',
      shield: '认知铁律：戒掉“寻找捷径和圣杯”的幻想！真正靠谱的只有三样公开透明的东西：好生意护城河、干净真财报、安全边际与闲钱配置。',
      quiz: {
        q: '某直播间卖 9,800 元“主力筹码金叉战法指标”，晒出过去十次回测截图每次都精准买在起爆点。它最可能的真相是？',
        opts: [
          ['真的掌握了财富密码，花 9,800 元买来立刻回本', false, '想想最简单的逻辑：如果这套指标真能稳赚，他自己拿 10 万滚雪球早就成首富了，何必熬夜在直播间辛苦卖你 9,800 元？'],
          ['典型的“事后拟合 + 幸存者偏差”割韭菜！只挑成功的 10 张图展示、藏起亏钱的 90 张图，靠卖课赚稳妥的智商税', true, '排雷成功！记住芒格名言：如果一个推销员卖给你的发财秘籍这么神，为什么他自己不用？'],
          ['指标本身没错，只是看个人悟性', false, '经典的卖课话术甩锅陷阱——赚了算老师神准，亏了怪你悟性不够没严格执行！']
        ]
      }
    }
  ];

  function renderAntiscam(headerFn, sectionFn, wrapFn, btnFn, primaryFn, targetId) {
    if (targetId && PITS.some(p => p.id === targetId)) {
      activePitId = targetId;
      pitFilter = '';
    }
    const passedCount = PITS.filter(p => scamStore[p.id] === 'ok').length;
    const pct = Math.round((passedCount / PITS.length) * 100);
    const cur = PITS.find(p => p.id === activePitId) || PITS[0];
    if (cur.id !== activePitId) activePitId = cur.id;

    const idx = PITS.findIndex(p => p.id === cur.id);
    const prevPit = PITS[(idx - 1 + PITS.length) % PITS.length];
    const nextPit = PITS[(idx + 1) % PITS.length];

    const groups = ['杠杆与衍生品', '基金与理财坑', '交易心魔坑'];
    const selectOpts = groups.map(grp => {
      const items = PITS.filter(p => p.cat === grp).map(p => {
        const ok = scamStore[p.id] === 'ok';
        return `<option value="${p.id}" ${p.id === cur.id ? 'selected' : ''}>${ok ? '✅ ' : '○ '}坑 #${p.num} · ${h(p.title)}</option>`;
      }).join('');
      return `<optgroup label="── ${h(grp)} ──">${items}</optgroup>`;
    }).join('');

    const quickDots = PITS.map(p => {
      const ok = scamStore[p.id] === 'ok';
      const isCur = p.id === cur.id;
      const cls = ['deck-dot', isCur ? 'is-active' : '', ok ? 'is-done' : ''].filter(Boolean).join(' ');
      return `<button type="button" class="${cls}" data-study="scam-pick/${p.id}" title="#${p.num} ${h(p.title)}">${ok ? '✓' : p.num}</button>`;
    }).join('');

    const deckHtml = `
      <div class="deck-switcher">
        <div class="deck-bar">
          <button type="button" class="deck-step-btn" data-study="scam-pick/${prevPit.id}">← 上一坑</button>
          <div class="deck-select-wrap">
            <select class="deck-select" data-study-jump="scam-pick" aria-label="选择要拆解的血泪坑">${selectOpts}</select>
          </div>
          <button type="button" class="deck-step-btn" data-study="scam-pick/${nextPit.id}">下一坑 →</button>
        </div>
        <div class="deck-dots-row" aria-label="10大坑快速跳转">${quickDots}</div>
      </div>`;

    const userPick = scamStore['pick_' + cur.id];
    const optHtml = cur.quiz.opts.map((o, oi) => {
      const picked = userPick === oi;
      const cls = picked
        ? (o[1] ? 'choice-btn selected rep-opt-ok' : 'choice-btn selected rep-opt-bad')
        : 'choice-btn';
      return `<button type="button" class="${cls}" data-study="scam-quiz/${cur.id}/${oi}">
        <strong>${String.fromCharCode(65 + oi)}.</strong> ${h(o[0])}
      </button>`;
    }).join('');

    const feedback = userPick !== undefined && cur.quiz.opts[userPick]
      ? `<div class="highlight-box ${cur.quiz.opts[userPick][1] ? '' : 'warning'}" style="margin-top:10px;">
          <strong>${cur.quiz.opts[userPick][1] ? '✅ 成功避雷：' : '❌ 掉坑警告：'}</strong>${h(cur.quiz.opts[userPick][2])}
        </div>`
      : '';

    return headerFn(
      'antiscam',
      '🚫 散户 10 大归零血泪坑 · 反收割避雷馆',
      '在投资世界里，先学会“绝不踩死穴”，你就已经跑赢了一大半人！这里专门拆解普通人在真实市场里最容易倾家荡产的 10 个制度与人性大坑，每坑配真实亏钱算账与 1 道情景反杀测试，全部排完雷再下场！',
      `反收割免疫度：已排雷 ${passedCount} / ${PITS.length} 大血泪坑（${pct}%）`
    ) +
    sectionFn(
      '01 · 挑选并逐个排掉 10 大散户血泪坑',
      `当前解剖：坑 #${cur.num} · ${cur.title}（${cur.cat}）`,
      `<div class="guide-progress-box">
        <div class="guide-progress-head">
          <strong>反收割免疫进度：${passedCount} / ${PITS.length} 个（${pct}%）</strong>
          <span style="font-size:12.5px;color:var(--text-light);">${passedCount === 10 ? '🛡️ 满级免疫！你已封死普通人所有归零死穴' : '答对每坑反杀题即永久点亮免疫徽章'}</span>
        </div>
        <div class="guide-bar-track"><div class="guide-bar-fill" style="width:${pct}%"></div></div>
      </div>
      ${deckHtml}`
    ) +
    sectionFn(
      `02 · 坑 #${cur.num} 真实收割拆解：${cur.title}`,
      `🎣 常见诱饵话术：${cur.hook}`,
      `<div class="info-grid cols-2">
        <div class="info-card tone-gold">
          <div class="info-kicker">💥 残酷亏钱算账（为什么会惨败）</div>
          <h4>揭穿背后的数学绞肉机</h4>
          <p class="study-text">${h(cur.math)}</p>
        </div>
        <div class="info-card tone-primary">
          <div class="info-kicker">🛡️ 买方保命封条（写进不为清单）</div>
          <h4>一条铁律彻底免疫此坑</h4>
          <p class="study-text">${h(cur.shield)}</p>
        </div>
      </div>`
    ) +
    sectionFn(
      `03 · 坑 #${cur.num} 情景反杀测验`,
      cur.quiz.q,
      `<div class="choice-list">${optHtml}</div>${feedback}
      <div style="margin-top:14px;">${wrapFn(
        primaryFn(`scam-pick/${nextPit.id}`, `⚡ 排下一个血泪坑（#${nextPit.num} ${nextPit.title.slice(0, 8)}…）→`) +
        btnFn('rules', '📘 查看零基础交易规则手册') +
        btnFn('blowups', '💣 看 16 宗上市公司造假暴雷') +
        btnFn('charter', '📜 写进我的《个人投资宪法》')
      )}</div>`
    );
  }

  function handleClick(action, id, sub, rerender) {
    if (action === 'rul-hold') {
      if (id === 'short' || id === 'mid' || id === 'long') {
        divState.hold = id;
        rerender();
      }
      return true;
    }
    if (action === 'scam-cat') {
      pitFilter = id || '';
      rerender();
      return true;
    }
    if (action === 'scam-pick') {
      if (PITS.some(p => p.id === id)) {
        activePitId = id;
        pitFilter = '';
        rerender();
      }
      return true;
    }
    if (action === 'scam-quiz') {
      const pit = PITS.find(p => p.id === id);
      const oi = Number(sub);
      if (pit && pit.quiz.opts[oi]) {
        scamStore['pick_' + pit.id] = oi;
        if (pit.quiz.opts[oi][1]) {
          scamStore[pit.id] = 'ok';
          const cnt = PITS.filter(p => scamStore[p.id] === 'ok').length;
          if (typeof showToast === 'function') showToast(`🛡️ 排雷成功！反收割免疫度 ${cnt}/${PITS.length}`);
        } else if (typeof showToast === 'function') {
          showToast('⚠️ 差点掉坑里！看看下方解析再重新排雷');
        }
        saveScamStore(scamStore);
        rerender();
      }
      return true;
    }
    return false;
  }

  function handleInput(el) {
    if (el.id === 'rul-trade' || el.id === 'rul-high' || el.id === 'rul-low' || el.id === 'rul-order') {
      const v = Number(el.value);
      if (el.id === 'rul-trade') feeState.yearlyTrade = isNaN(v) ? 30 : v;
      if (el.id === 'rul-high') feeState.highRate = isNaN(v) ? 0.25 : v;
      if (el.id === 'rul-low') feeState.lowRate = isNaN(v) ? 0.01 : v;
      if (el.id === 'rul-order') feeState.perOrder = isNaN(v) ? 1500 : v;
      const box = document.getElementById('rul-fee-res');
      if (box) box.innerHTML = renderFeeCalcHtml();
      return true;
    }
    if (el.id === 'rul-divamt') {
      const v = Number(el.value);
      divState.amount = isNaN(v) ? 10000 : v;
      const box = document.getElementById('rul-div-res');
      if (box) box.innerHTML = renderDivCalcHtml();
      return true;
    }
    return false;
  }

  function getSearchItems() {
    return {
      rules: [
        { id: 'rules', title: '📘 零基础交易规则 & 省钱避坑手册', group: '交易规则', text: '开户 佣金 万一免五 最低5元 场内 场外 ETF 分红 除权除息 红利税 20% 10% 限价单 市价单 集合竞价 国债逆回购 港股通 美股 T+1 T+0' }
      ],
      antiscam: PITS.map(p => ({
        id: p.id,
        title: `🚫 血泪坑 #${p.num} · ${p.title}`,
        group: '反收割',
        text: `${p.cat} ${p.hook} ${p.math} ${p.shield}`
      }))
    };
  }

  return {
    renderRules,
    renderAntiscam,
    handleClick,
    handleInput,
    getSearchItems,
    pitCount: PITS.length
  };
}
