// ==================== 资产配置 & ETF 实操特训台 + 宏观周期与利率重力仪表盘 (v25.0) ====================
function createMacroAllocLab() {
  const h = typeof escapeHtml === 'function'
    ? escapeHtml
    : s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  // ---------------- 一、资产配置 & ETF 实操状态 ----------------
  const threeState = { total: 50, monthlyExp: 1.0, need3y: 10 };
  const allocState = { preset: 'balance', eq: 50, bond: 35, gold: 10, cash: 5 };

  const ALLOC_PRESETS = {
    permanent: {
      name: '🏛️ 哈利·布朗永久组合',
      tag: '极度抗跌 · 四季躺平',
      eq: 25, bond: 25, gold: 25, cash: 25,
      desc: '用 4 种完全互补的资产硬扛繁荣（股）、衰退（长债）、通胀（黄金）与紧缩（现金），历史最大回撤通常控制在 -12% 以内，极度适合风险厌恶者做家庭压舱石。'
    },
    allweather: {
      name: '🌦️ 达利欧全天候简化版',
      tag: '风险平价 · 债金护航',
      eq: 30, bond: 50, gold: 15, cash: 5,
      desc: '核心精髓不是“资金平均”，而是“风险贡献均衡”——因为股票波动率约为国债的 3–4 倍，所以用高比例中长债与黄金平衡股市剧烈震荡，穿越牛熊曲线极平稳。'
    },
    balance: {
      name: '🛡️ 股债红利经典平衡',
      tag: '攻守兼备 · 新手首选',
      eq: 50, bond: 35, gold: 10, cash: 5,
      desc: '50% 宽基与红利低波吃长期复利，35% 国债纯债提供稳定票息与跌市弹药，10% 黄金对冲极端滞胀与汇率风险，5% 活钱备用。每年固定再平衡一次即可跑赢绝大多数散户。'
    },
    coreSat: {
      name: '🚀 全球宽基核心 + 红利',
      tag: '长期进攻 · 30岁以下闲钱',
      eq: 65, bond: 15, gold: 10, cash: 10,
      desc: '适合有稳定高现金流工资、且 5–10 年绝不动用这笔钱的成长期投资者：权益端内部再拆成沪深300/红利低波 + 标普500/纳指跨市场分散，绝不单押单一国家或行业。'
    }
  };

  const ETF_RULES = [
    ['01 · 死盯综合费率（管理+托管）', '主流宽基 ETF 综合费率已卷到 0.20%/年（管理 0.15% + 托管 0.05%）。凡是宽基指数基金综合费率还收 0.6%–1.0% 的，直接淘汰——30 年复利会被手续费吃掉几十万！'],
    ['02 · 优先选规模 ≥ 50 亿且成交活跃', '场内 ETF 规模太小（如 < 2 亿）不仅盘口买卖点差大、冲击成本高，还有触发清盘的风险。买宽基认准同指数里规模前三、日均成交额过亿的头部产品。'],
    ['03 · 跨境 QDII 严防“场内高溢价”杀猪盘', '买标普500、纳指100、日经等场内 QDII ETF 时，务必先看“IOPV 实时参考净值”与市价的溢价率！溢价超过 2%–3% 坚决不追，一旦外汇额度放开，溢价一天能给你抹平跌停。'],
    ['04 · 场外买联接基金：长期买 A，短持买 C', '场外（无证券账户）买 ETF 联接基金时，A 类收极低一次性申购费（一折约 0.08%–0.12%）、0 销售服务费，持有超过 1 年必选 A；C 类每天扣 0.2%–0.4%/年销售服务费，只适合几个月短持。'],
    ['05 · 宽基打底 70%+，行业窄基绝不重仓', '沪深300、中证A500、红利低波、标普500 会自动“淘汰垃圾股、纳入新龙头”，永不退市；而医疗、新能源、半导体等窄基周期极猛，普通人窄基合计别超过权益仓位的 20%。'],
    ['06 · 定投不是无脑买，估值低位加倍、过热停投', '建立简单温度计：在指数 PE/PB 历史分位 < 30% 时按月定投甚至加倍扣款；分位冲到 > 80% 全民狂热时停止新投入，按再平衡纪律分批落袋换成国债或红利。']
  ];

  const ETF_TABLE = [
    ['大类角色', '代表跟踪指数（非代码推荐）', '核心定位与收益来源', '参考年费率', '历史极端波动与避坑提醒'],
    ['A股宽基核心', '沪深300 / 中证A500', '中国头部上市企业整体盈利复利', '~0.20%', '熊市最大回撤可达 -40%；切忌在牛市高分位一把梭哈'],
    ['现金流防御', '中证红利 / 红利低波', '高股息分红 + 低估值稳健防守', '~0.20%', '牛市暴涨期跑输成长股易心痒；需盯紧股息率与国债利差'],
    ['全球权益分散', '标普500 / 纳指100（QDII）', '全球科技与消费龙头跨币种对冲', '0.50–0.80%', '严防场内高溢价（>2% 不追）及美元汇率与美债利率冲击'],
    ['避险压舱石', '中证5–10年国债 / 30年国债', '票息收益 + 股灾时的跷跷板缓冲', '~0.20%', '30 年超长债久期极长、利率反弹也会回撤 -10% 以上，别当无风险货基'],
    ['抗滞胀对冲', '国内现货黄金（AU9999）', '对冲法币超发、地缘危机与滞胀', '0.20–0.60%', '黄金本身不产生现金流利息，适合 5%–15% 仓位做保险而非满仓赌涨跌'],
    ['弹药与活钱', '货币基金 / 短融债券', '随取随用 + 暴跌时的抄底子弹', '~0.20%', '只追求流动性与本金安全，绝不为了多 1% 收益去买高息野鸡理财']
  ];

  function renderThreeBucketsHtml() {
    const total = Math.max(0, Number(threeState.total) || 0);
    const mExp = Math.max(0.1, Number(threeState.monthlyExp) || 0.5);
    const need3y = Math.max(0, Number(threeState.need3y) || 0);

    const emergency = Math.min(total, +(mExp * 9).toFixed(1)); // 9 个月家庭刚性开销
    const remAfterEm = Math.max(0, +(total - emergency).toFixed(1));
    const stable3y = Math.min(remAfterEm, +need3y.toFixed(1));
    const freeEquity = Math.max(0, +(total - emergency - stable3y).toFixed(1));

    const sum = Math.max(total, 0.01);
    const pEm = Math.round((emergency / sum) * 100);
    const pSt = Math.round((stable3y / sum) * 100);
    const pEq = Math.max(0, 100 - pEm - pSt);

    const wEm = (emergency / sum) * 520;
    const wSt = (stable3y / sum) * 520;
    const wEq = Math.max(0, 520 - wEm - wSt);

    const alertHtml = freeEquity <= 0
      ? `<div class="highlight-box warning" style="margin-top:12px;"><strong>🛑 防火墙拦停提示：</strong>按你当前的开销与 3 年内刚性支出，你目前<strong>还没有多余的“3 年+ 纯闲钱”</strong>可以投入高波动股市！现阶段最聪明、回报率最高的投资，是先专心提高主业收入、用货币基金/短债攒满应急与稳健池，同时继续免费刷课练内功。</div>`
      : `<div class="highlight-box" style="margin-top:12px;"><strong>✅ 你的安全闲钱上限：${freeEquity.toFixed(1)} 万元（占总资产 ${pEq}%）</strong>。记住铁律：下面第二步资产配置模型，请只拿这 <strong>${freeEquity.toFixed(1)} 万元</strong> 来规划，前两笔钱（合计 ${(emergency + stable3y).toFixed(1)} 万元）锁死在货基/国债/定存里，哪怕明天股市腰斩，你一家人的正常生活也纹丝不动！</div>`;

    return `
      <div class="info-grid cols-3" style="margin-top:12px;">
        <div class="info-card">
          <div class="info-kicker">第 1 笔钱 · 活命应急池</div>
          <h4 style="color:#60a5fa;">${emergency.toFixed(1)} 万元（${pEm}%）</h4>
          <p class="study-text">按 9 个月家庭开销留足。放货币基金或银行活期理财，应对失业/急病等突发意外。</p>
        </div>
        <div class="info-card">
          <div class="info-kicker">第 2 笔钱 · 3 年确定池</div>
          <h4 style="color:#d4af37;">${stable3y.toFixed(1)} 万元（${pSt}%）</h4>
          <p class="study-text">匹配未来 3 年买房/结婚/教育等刚性花销。放定期存款、国债或中短纯债，本金绝不冒大险。</p>
        </div>
        <div class="info-card tone-primary">
          <div class="info-kicker">第 3 笔钱 · 长期复利闲钱</div>
          <h4 style="color:#34d399;">${freeEquity.toFixed(1)} 万元（${pEq}%）</h4>
          <p class="study-text">3–5 年绝对用不到的真闲钱！只有这笔钱才配进股市与宽基 ETF 承受波动、换取长期高回报。</p>
        </div>
      </div>
      <div class="svg-lab-card" style="margin-top:12px;">
        <svg viewBox="0 0 560 72" width="100%" role="img" aria-label="家庭三笔钱防火墙比例图">
          <rect x="20" y="16" width="520" height="24" rx="8" fill="#121a16" stroke="#25362d" />
          <rect x="20" y="16" width="${wEm.toFixed(1)}" height="24" rx="6" fill="#3b82f6" />
          <rect x="${(20 + wEm).toFixed(1)}" y="16" width="${wSt.toFixed(1)}" height="24" fill="#d4af37" />
          <rect x="${(20 + wEm + wSt).toFixed(1)}" y="16" width="${wEq.toFixed(1)}" height="24" rx="6" fill="#10b981" />
          <text x="20" y="58" fill="#93c5fd" font-size="11.5">■ 应急 ${pEm}%</text>
          <text x="150" y="58" fill="#fde68a" font-size="11.5">■ 3年稳健 ${pSt}%</text>
          <text x="310" y="58" fill="#6ee7b7" font-size="11.5">■ 3年+闲钱复利 ${pEq}%</text>
        </svg>
      </div>
      ${alertHtml}
    `;
  }

  function renderAllocResultHtml() {
    const rawSum = allocState.eq + allocState.bond + allocState.gold + allocState.cash;
    const norm = rawSum > 0 ? rawSum : 100;
    const eqP = (allocState.eq / norm) * 100;
    const bondP = (allocState.bond / norm) * 100;
    const goldP = (allocState.gold / norm) * 100;
    const cashP = Math.max(0, 100 - eqP - bondP - cashPZeroFix(eqP, bondP, goldP));

    function cashPZeroFix(a, b, c) { return +(a + b + c).toFixed(4) > 100 ? (a + b + c - 100) : 0; }
    const p1 = +eqP.toFixed(1);
    const p2 = +bondP.toFixed(1);
    const p3 = +goldP.toFixed(1);
    const p4 = Math.max(0, +(100 - p1 - p2 - p3).toFixed(1));

    // 基于第 3 笔钱（若为 0 则用 20 万模拟演练）
    const total = Math.max(0, Number(threeState.total) || 0);
    const em = Math.min(total, (Math.max(0.1, Number(threeState.monthlyExp) || 0.5)) * 9);
    const st = Math.min(Math.max(0, total - em), Math.max(0, Number(threeState.need3y) || 0));
    const freePool = Math.max(0, total - em - st);
    const baseMoney = freePool > 0 ? freePool : 20;
    const baseNote = freePool > 0 ? `按你上方算出的 ${baseMoney.toFixed(1)} 万真闲钱实测` : '当前闲钱为 0，暂按 20 万元模拟演练';

    // 极端股灾情景：权益 -40%，国债 +8%，黄金 +12%，现金 +2%
    const crashPct = (p1 / 100) * (-40) + (p2 / 100) * 8 + (p3 / 100) * 12 + (p4 / 100) * 2;
    const crashLoss = baseMoney * (crashPct / 100);
    // 温和历史年化参考（非保证）：权益 8.5%、国债 3.2%、黄金 5.0%、现金 2.0%
    const expRet = (p1 / 100) * 8.5 + (p2 / 100) * 3.2 + (p3 / 100) * 5.0 + (p4 / 100) * 2.0;

    // 机械再平衡演示：假设 1 年后权益大涨 +35%，其余持平
    const eqBefore = baseMoney * (p1 / 100);
    const eqAfter = eqBefore * 1.35;
    const newTotal = baseMoney - eqBefore + eqAfter;
    const targetEqAfter = newTotal * (p1 / 100);
    const sellEq = Math.max(0, eqAfter - targetEqAfter);

    // SVG 甜甜圈（周长 C = 2 * PI * 64 ≈ 402.12）
    const r = 64;
    const C = 2 * Math.PI * r;
    const segs = [
      { label: '权益宽基/红利', pct: p1, color: '#10b981' },
      { label: '国债/纯债', pct: p2, color: '#3b82f6' },
      { label: '黄金/抗通胀', pct: p3, color: '#d4af37' },
      { label: '现金/货基', pct: p4, color: '#94a3b8' }
    ];
    let offset = 0;
    const circles = segs.map(s => {
      const len = (s.pct / 100) * C;
      const out = `<circle cx="95" cy="95" r="${r}" fill="none" stroke="${s.color}" stroke-width="24" stroke-dasharray="${len.toFixed(2)} ${(C - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 95 95)" />`;
      offset += len;
      return out;
    }).join('');

    const sleepLevel = crashPct >= -12
      ? '🟢 安稳好眠级（极端股灾浮亏温和，普通人极易拿住并逆势再平衡）'
      : crashPct >= -22
        ? '🟡 均衡承受级（需做好心理建设，严守 3 年闲钱不动底线）'
        : '🔴 剧烈颠簸级（权益仓位极高，暴跌期极易情绪崩盘割在地板，请确认能否扛住）';

    const curPreset = ALLOC_PRESETS[allocState.preset];

    return `
      ${curPreset ? `<p class="study-text" style="margin:0 0 12px;"><strong>${h(curPreset.name)}定位：</strong>${h(curPreset.desc)}</p>` : ''}
      <div class="alloc-donut-grid">
        <div class="svg-lab-card alloc-donut-box">
          <svg viewBox="0 0 360 190" width="100%" role="img" aria-label="大类资产配置比例环形图">
            ${circles}
            <text x="95" y="90" text-anchor="middle" fill="#e5efe9" font-size="13" font-weight="700">模拟年化</text>
            <text x="95" y="110" text-anchor="middle" fill="#34d399" font-size="16" font-weight="800">~${expRet.toFixed(1)}%</text>
            ${segs.map((s, idx) => `
              <rect x="192" y="${30 + idx * 36}" width="12" height="12" rx="3" fill="${s.color}" />
              <text x="212" y="${41 + idx * 36}" fill="#d6e2dc" font-size="12.5">${s.label}</text>
              <text x="348" y="${41 + idx * 36}" text-anchor="end" fill="#ffffff" font-size="13" font-weight="700">${s.pct.toFixed(1)}%</text>
            `).join('')}
          </svg>
        </div>
        <div class="info-card" style="margin:0;">
          <div class="info-kicker">极端股灾压力测试（${h(baseNote)}）</div>
          <h4>权益暴跌 -40% 时，你的组合总波动：<span style="color:${crashPct < -22 ? '#f87171' : '#34d399'};">${crashPct >= 0 ? '+' : ''}${crashPct.toFixed(1)}%</span></h4>
          <p class="study-text" style="margin:6px 0;">对应账户账面变动：<strong>${crashLoss >= 0 ? '+' : ''}${crashLoss.toFixed(2)} 万元</strong>（对比满仓单押股票直接蒸发 <strong>-${(baseMoney * 0.4).toFixed(2)} 万元</strong>，足足少亏 <strong>${(baseMoney * 0.4 + crashLoss).toFixed(2)} 万元</strong>！）。</p>
          <p class="study-text" style="margin:6px 0;">${sleepLevel}</p>
          <div class="highlight-box" style="margin-top:10px;padding:10px 12px;">
            <strong>🔁 机械再平衡手把手示范：</strong>若明年牛市权益大涨 +35%（总资产涨至 ${newTotal.toFixed(1)} 万），你不用猜顶——只需机械<strong>卖出 ${sellEq.toFixed(2)} 万元超配权益</strong>，按比例补买国债与黄金，把权重拉回 ${p1.toFixed(0)}%，天然实现“高抛低吸”！
          </div>
        </div>
      </div>
    `;
  }

  function renderEtfLab(headerFn, sectionFn, wrapFn, btnFn, primaryFn) {
    const presetBtns = Object.entries(ALLOC_PRESETS).map(([k, p]) => {
      const cls = allocState.preset === k ? 'kg-link-chip study-current' : 'kg-link-chip';
      return `<button type="button" class="${cls}" data-study="etf-preset/${k}">${h(p.name)}</button>`;
    }).join('');

    const rulesHtml = `<div class="info-grid cols-2">${ETF_RULES.map(([t, d]) => `
      <div class="info-card">
        <div class="info-kicker">ETF 实操铁律</div>
        <h4>${h(t)}</h4>
        <p class="study-text">${h(d)}</p>
      </div>
    `).join('')}</div>`;

    const th = ETF_TABLE[0].map(c => `<th>${h(c)}</th>`).join('');
    const tr = ETF_TABLE.slice(1).map(row => `<tr>${row.map((c, i) => i === 0 ? `<td><strong>${h(c)}</strong></td>` : `<td>${h(c)}</td>`).join('')}</tr>`).join('');

    return headerFn(
      'etflab',
      '📊 资产配置 & ETF 实操手把手特训台',
      '绝大多数普通人亏钱，不是因为没买到十倍妖股，而是把买房的救命钱满仓冲进单一高波动股票。在这里按 3 步手把手分好三笔钱、搭出能穿越牛熊的 ETF 组合、算清股灾浮亏与再平衡金额。',
      '普通人最优胜率路径 · 三笔钱防火墙 + 股债金配仓 + 6 条挑基铁律'
    ) +
    sectionFn(
      'STEP 01 · 先划“三笔钱防火墙”（绝不拿活命钱炒股）',
      '输入你的真实情况，立刻算出真正允许承受股市波动的闲钱上限',
      `<div class="elder-form-grid">
        <label class="sc-field">
          <span>家庭可投资金融资产（万元）</span>
          <input type="number" step="1" min="0" id="etf-total" value="${threeState.total}" />
        </label>
        <label class="sc-field">
          <span>家庭月必需开销（万元/月）</span>
          <input type="number" step="0.1" min="0.1" id="etf-mexp" value="${threeState.monthlyExp}" />
        </label>
        <label class="sc-field">
          <span>未来 3 年必用大额开支（万元）</span>
          <input type="number" step="1" min="0" id="etf-need3y" value="${threeState.need3y}" />
        </label>
      </div>
      <div id="etf-three-res">${renderThreeBucketsHtml()}</div>`
    ) +
    sectionFn(
      'STEP 02 · 大类资产组合演练 & 极端股灾压力测试',
      '一键套用四大经典大师阵型，或拖动滑块微调比例，亲眼看见配置如何保护你的睡眠',
      `<div class="kg-links-wrap" style="margin-bottom:14px;">${presetBtns}</div>
      <div class="etf-sliders-grid">
        <label class="etf-slider-item">
          <div class="etf-slider-head"><span>🟢 权益宽基 / 红利低波</span><strong id="etf-lbl-eq">${allocState.eq} 份</strong></div>
          <input type="range" min="0" max="100" step="5" id="etf-rng-eq" value="${allocState.eq}" />
        </label>
        <label class="etf-slider-item">
          <div class="etf-slider-head"><span>🔵 国债 / 纯债压舱石</span><strong id="etf-lbl-bond">${allocState.bond} 份</strong></div>
          <input type="range" min="0" max="100" step="5" id="etf-rng-bond" value="${allocState.bond}" />
        </label>
        <label class="etf-slider-item">
          <div class="etf-slider-head"><span>🟡 黄金 / 抗滞胀保险</span><strong id="etf-lbl-gold">${allocState.gold} 份</strong></div>
          <input type="range" min="0" max="100" step="5" id="etf-rng-gold" value="${allocState.gold}" />
        </label>
        <label class="etf-slider-item">
          <div class="etf-slider-head"><span>⚪ 现金 / 货基抄底子弹</span><strong id="etf-lbl-cash">${allocState.cash} 份</strong></div>
          <input type="range" min="0" max="100" step="5" id="etf-rng-cash" value="${allocState.cash}" />
        </label>
      </div>
      <div id="etf-alloc-res" style="margin-top:14px;">${renderAllocResultHtml()}</div>`
    ) +
    sectionFn(
      'STEP 03 · 手把手挑宽基 ETF 的 6 条硬核实操铁律与速查表',
      '避开费率黑洞、小微清盘、QDII 溢价杀猪盘，只用最干净的底层工具执行你的配置',
      rulesHtml +
      `<h3 style="margin:18px 0 10px;font-size:15.5px;color:var(--primary);">📋 六大核心大类指数角色速查表（手机端可左右轻滑）</h3>
      <div class="dossier-table-wrap"><table class="library-table ind-duel-table"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>` +
      wrapFn(
        primaryFn('macrolab', '🌊 下一步：看懂宏观周期与利率如何影响股债金 →') +
        btnFn('tools', '📐 算基金 A/C 临界与 30 年费率差') +
        btnFn('backtest', '📈 去穿越牛熊沙盘验证再平衡') +
        btnFn('guide', '🗺️ 返回使用指南')
      )
    );
  }

  // ---------------- 二、宏观周期与利率重力状态 ----------------
  const macroState = { phase: 'recovery', rf: 2.5, erp: 4.5 };

  const CLOCK_PHASES = {
    recession: {
      name: '❄️ 衰退期（经济下行 + 通胀下行）',
      short: '衰退期',
      quad: 'GDP ↓ · CPI ↓',
      rank: '🥇 国债/长债 > 🥈 现金/高股息红利 > 🥉 股票 > 4️⃣ 大宗商品',
      logic: '经济需求走弱、通胀回落，央行往往开始降息放水救经济。利率下行直接推动长债价格大涨；股市整体盈利还在探底，但类债高股息防御资产最抗跌。',
      history: '典型历史切面：2008 年下半年全球金融海啸降息潮、2018 年底国内宽货币启动、2023–2024 年中国低利率周期（30 年国债与红利低波连创新高）。',
      action: '买方动作：持有长债享受降息红利，开始用股债性价比（ERP）分批定投被错杀的优质宽基与红利，绝不抄底高杠杆周期大宗商品。'
    },
    recovery: {
      name: '🌱 复苏期（经济上行 + 通胀低位）',
      short: '复苏期',
      quad: 'GDP ↑ · CPI ↓',
      rank: '🥇 股票（成长+顺周期）> 🥈 债券 > 🥉 现金 > 4️⃣ 大宗商品',
      logic: '前期宽松货币见效，企业订单回暖、成本仍低、毛利率快速扩张，同时通胀还不高不用担心央行加息——这是股票投资的“黄金甜蜜期”！',
      history: '典型历史切面：2009 年四万亿刺激后、2019–2020 年中 A 股与美股科技消费双牛市（盈利修复 + 低利率双击）。',
      action: '买方动作：这是提高权益仓位胜率最高的象限，稳稳拿住前期在悲观区收集的优质宽基与高 ROE 龙头，切忌涨 15% 就慌张下车。'
    },
    overheat: {
      name: '🔥 过热期（经济高位 + 通胀飙升）',
      short: '过热期',
      quad: 'GDP ↑ · CPI ↑',
      rank: '🥇 大宗商品/资源 > 🥈 股票（通胀受益）> 🥉 现金 > 4️⃣ 债券',
      logic: '经济产能打满、原材料全面涨价，通胀抬头逼迫央行转入加息紧缩周期。利率上行猛砸长债价格，拥有上游定价权的资源/能源和抗通胀资产领跑。',
      history: '典型历史切面：2007 年大宗牛市、2021 年全球供应链危机引发煤炭/锂矿/航运暴涨（同时高估值消费医疗见顶回落）。',
      action: '买方动作：极其警惕高市盈率（>40x）远期成长股的杀估值风险！对大涨超配的股票按纪律执行再平衡落袋为安，绝不在人声鼎沸时加杠杆追高。'
    },
    stagflation: {
      name: '🌪️ 滞胀期（经济停滞 + 通胀居高）',
      short: '滞胀期',
      quad: 'GDP ↓ · CPI ↑',
      rank: '🥇 现金/短期国债 > 🥈 黄金/能源必需品 > 🥉 债券 > 4️⃣ 股票',
      logic: '最凶险的“股债双杀”象限！企业既卖不动货（利润跌）又被迫面对央行暴力加息抗通胀（估值杀），戴维斯双杀让高估值成长股腰斩。',
      history: '典型历史切面：1970 年代美国石油危机、2022 年美联储激进加息至 5% 以上引发纳斯达克暴跌 -33% 且美债同步大跌（唯独美元现金、能源与后续黄金护体）。',
      action: '买方动作：现金与黄金就是氧气！把仓位收缩至极高安全边际的现金牛或短债，耐心熬到通胀见顶、加息尾声再扣动长期布局扳机。'
    }
  };

  const MACRO_INDICATORS = [
    ['10 年期国债收益率（中美）', '英为财情 / 中国债券信息网 / 东方财富宏观', '中债 ~1.6%–3.5%；美债 ~1.5%–5.0%', '所有资产的“地心引力锚”：利率跌利好估值与红利；美债飙破 4.5%–5% 时对全球高估值科技股压制极大'],
    ['股债性价比 ERP（1/PE − 国债息）', '理杏仁 / 韭圈儿 / 乌龟量化（免费查百分位）', '历史分位 > 80% 击球区；< 20% 过热区', '最接地气的择时温度计：当沪深300 盈利收益率高出 10 年国债 5%–6% 以上时，中长期买权益赔率极高'],
    ['社融存量同比增速', '中国人民银行官网 / 东方财富数据中心（月度）', '拐头向上扩张 vs 持续回落收缩', 'A股的“水龙头晴雨表”：实体借钱意愿企稳回升（信用脉冲转正）往往领先股市大级别行情 1–2 个季度'],
    ['M1 − M2 同比剪刀差', '央行月度金融统计数据报告', '剪刀差由极深负值收窄翻正', 'M1 是企业账上随时能花的活期存款。M1 加速回暖说明企业不再躺平存定期，开始补库存与扩张盈利'],
    ['制造业 PMI & CPI/PPI 差', '国家统计局（每月最后一天上午 9:30 发布）', 'PMI > 50 扩张，< 50 收缩；CPI−PPI 走扩', 'PMI 连续站上 50 代表景气复苏；当上游原材料 PPI 跌而下游 CPI 稳时，中下游消费制造企业毛利率迎来修复']
  ];

  function renderRateGravityHtml() {
    const rf = Number(macroState.rf) || 2.5;
    const erp = Number(macroState.erp) || 4.5;
    // 用带久期差异的简化戈登/两阶段贴现直觉模型：
    // 1) 高股息现金牛：永续增速 g=2.5%，风险系数 beta=0.75
    // 2) 稳健蓝筹核心：有效贴现增速等效 g=5.0%，beta=1.0
    // 3) 远期高成长科技：现金流久期极长，对利率敏感度高（g_eff=6.2%，beta=1.15，且折现分母下限保护）
    function calcPe(rfVal, erpVal, g, beta, cap) {
      const r = (rfVal + erpVal * beta) / 100;
      const spread = Math.max(0.018, r - g / 100);
      return Math.min(cap, +(1 / spread).toFixed(1));
    }

    const baseRf = 2.5;
    const items = [
      {
        name: '🏦 高股息现金牛',
        sub: '短久期 · 靠当下分红',
        color: '#34d399',
        basePe: calcPe(baseRf, erp, 2.5, 0.72, 35),
        curPe: calcPe(rf, erp, 2.5, 0.72, 35)
      },
      {
        name: '🏢 稳健蓝筹核心',
        sub: '中久期 · 盈利稳增',
        color: '#60a5fa',
        basePe: calcPe(baseRf, erp, 4.6, 1.0, 50),
        curPe: calcPe(rf, erp, 4.6, 1.0, 50)
      },
      {
        name: '🚀 远期高成长科技',
        sub: '超长久期 · 利润在远方',
        color: '#f59e0b',
        basePe: calcPe(baseRf, erp, 6.1, 1.15, 65),
        curPe: calcPe(rf, erp, 6.1, 1.15, 65)
      }
    ];

    const maxPe = 65;
    const bars = items.map((it, idx) => {
      const y = 26 + idx * 54;
      const wBase = (it.basePe / maxPe) * 280;
      const wCur = (it.curPe / maxPe) * 280;
      const chg = ((it.curPe - it.basePe) / it.basePe) * 100;
      const chgTxt = `${chg >= 0 ? '+' : ''}${chg.toFixed(0)}%`;
      const chgCol = chg >= 0 ? '#34d399' : '#f87171';
      return `
        <text x="16" y="${y + 12}" fill="#e5efe9" font-size="12.5" font-weight="700">${it.name}</text>
        <text x="16" y="${y + 28}" fill="#94a3b8" font-size="10.5">${it.sub}</text>
        <rect x="165" y="${y}" width="${wBase.toFixed(1)}" height="12" rx="4" fill="#26362e" />
        <text x="${(171 + wBase).toFixed(1)}" y="${y + 10}" fill="#94a3b8" font-size="10.5">基准 ${it.basePe}x</text>
        <rect x="165" y="${y + 16}" width="${wCur.toFixed(1)}" height="15" rx="4" fill="${it.color}" />
        <text x="${(171 + wCur).toFixed(1)}" y="${y + 28}" fill="#ffffff" font-size="12" font-weight="700">${it.curPe}x</text>
        <text x="544" y="${y + 26}" text-anchor="end" fill="${chgCol}" font-size="12.5" font-weight="800">${chgTxt}</text>
      `;
    }).join('');

    const techChg = (((items[2].curPe - items[2].basePe) / items[2].basePe) * 100).toFixed(0);
    const divChg = (((items[0].curPe - items[0].basePe) / items[0].basePe) * 100).toFixed(0);

    return `
      <div class="svg-lab-card" style="margin-top:12px;">
        <svg viewBox="0 0 560 196" width="100%" role="img" aria-label="利率重力对三类股票合理PE的影响对比图">
          <text x="165" y="14" fill="#94a3b8" font-size="11">浅灰条 = 2.5% 基准利率 PE · 彩条 = 当前 ${rf.toFixed(1)}% 利率下合理 PE</text>
          <text x="544" y="14" text-anchor="end" fill="#94a3b8" font-size="11">估值变化</text>
          ${bars}
        </svg>
      </div>
      <div class="highlight-box ${rf >= 4.2 ? 'warning' : ''}" style="margin-top:12px;">
        <strong>🔬 利率重力实测结论（当前无风险利率 ${rf.toFixed(1)}% vs 基准 2.5%）：</strong>
        即使三家公司<strong>业务一分钱都没变差</strong>，仅仅因为利率变动，远期高成长科技股的合理估值就会剧烈波动 <strong>${Number(techChg) >= 0 ? '+' : ''}${techChg}%</strong>，而高股息现金牛仅变动 <strong>${Number(divChg) >= 0 ? '+' : ''}${divChg}%</strong>！这就是为什么 2022 年美联储加息至 5% 时，哪怕好科技股业绩没崩也会经历残酷“杀估值”。
      </div>
    `;
  }

  function renderMacroLab(headerFn, sectionFn, wrapFn, btnFn, primaryFn) {
    const cur = CLOCK_PHASES[macroState.phase] || CLOCK_PHASES.recovery;
    const phaseBtns = Object.entries(CLOCK_PHASES).map(([k, p]) => {
      const cls = macroState.phase === k ? 'kg-link-chip study-current' : 'kg-link-chip';
      return `<button type="button" class="${cls}" data-study="macro-phase/${k}">${h(p.short)}（${h(p.quad)}）</button>`;
    }).join('');

    const hi = k => macroState.phase === k ? '#123828' : '#0c120f';
    const st = k => macroState.phase === k ? '#10b981' : '#23332b';
    const tx = k => macroState.phase === k ? '#6ee7b7' : '#9fb3a8';

    const clockSvg = `
      <div class="svg-lab-card">
        <svg viewBox="0 0 540 230" width="100%" role="img" aria-label="美林投资时钟四象限图">
          <rect x="30" y="24" width="236" height="88" rx="12" fill="${hi('stagflation')}" stroke="${st('stagflation')}" stroke-width="2" />
          <text x="148" y="58" text-anchor="middle" fill="${tx('stagflation')}" font-size="14" font-weight="800">🌪️ 滞胀期（现金 / 黄金）</text>
          <text x="148" y="80" text-anchor="middle" fill="#94a3b8" font-size="11.5">经济 ↓ · 通胀 ↑（严防股债双杀）</text>

          <rect x="274" y="24" width="236" height="88" rx="12" fill="${hi('overheat')}" stroke="${st('overheat')}" stroke-width="2" />
          <text x="392" y="58" text-anchor="middle" fill="${tx('overheat')}" font-size="14" font-weight="800">🔥 过热期（大宗商品）</text>
          <text x="392" y="80" text-anchor="middle" fill="#94a3b8" font-size="11.5">经济 ↑ · 通胀 ↑（警惕加息杀估值）</text>

          <rect x="30" y="120" width="236" height="88" rx="12" fill="${hi('recession')}" stroke="${st('recession')}" stroke-width="2" />
          <text x="148" y="154" text-anchor="middle" fill="${tx('recession')}" font-size="14" font-weight="800">❄️ 衰退期（国债 / 红利）</text>
          <text x="148" y="176" text-anchor="middle" fill="#94a3b8" font-size="11.5">经济 ↓ · 通胀 ↓（降息周期债牛）</text>

          <rect x="274" y="120" width="236" height="88" rx="12" fill="${hi('recovery')}" stroke="${st('recovery')}" stroke-width="2" />
          <text x="392" y="154" text-anchor="middle" fill="${tx('recovery')}" font-size="14" font-weight="800">🌱 复苏期（股票黄金期）</text>
          <text x="392" y="176" text-anchor="middle" fill="#94a3b8" font-size="11.5">经济 ↑ · 通胀 ↓（盈利与估值双击）</text>

          <text x="270" y="15" text-anchor="middle" fill="#d4af37" font-size="11.5" font-weight="700">▲ 通胀（CPI）走高</text>
          <text x="270" y="224" text-anchor="middle" fill="#94a3b8" font-size="11">▼ 通胀回落 ｜ 左：经济放缓 ← → 右：经济扩张</text>
        </svg>
      </div>
    `;

    const th = ['核心宏观指标', '免费去哪查', '关键观察阈值', '普通人实战含义'].map(c => `<th>${h(c)}</th>`).join('');
    const tr = MACRO_INDICATORS.map(row => `<tr>${row.map((c, i) => i === 0 ? `<td><strong>${h(c)}</strong></td>` : `<td>${h(c)}</td>`).join('')}</tr>`).join('');

    return headerFn(
      'macrolab',
      '🌊 宏观周期、利率重力与资产定价仪表盘',
      '巴菲特说：“我们从不预测明天宏观，但必须永远知道自己此刻站在周期的哪一格。”用美林时钟看清股/债/金轮动，亲手拉动利率滑块看懂估值地心引力，再掌握 5 个普通人免费就能查的宏观晴雨表。',
      '宏观不预测但须敬畏 · 四象限时钟 + 利率估值模拟器 + 5 大免费先行指标'
    ) +
    sectionFn(
      'STEP 01 · 美林投资时钟四象限互动罗盘',
      '点击切换不同宏观象限，看清不同经济温度下为什么有些资产大涨、有些资产遭殃',
      `<div class="kg-links-wrap" style="margin-bottom:12px;">${phaseBtns}</div>` +
      clockSvg +
      `<div class="info-card tone-primary" style="margin-top:12px;">
        <div class="info-kicker">当前选中象限 · ${h(cur.quad)}</div>
        <h4>${h(cur.name)}</h4>
        <p class="study-text" style="margin:6px 0;"><strong>资产强弱排序：</strong>${h(cur.rank)}</p>
        <p class="study-text" style="margin:6px 0;"><strong>底层定价逻辑：</strong>${h(cur.logic)}</p>
        <p class="study-text" style="margin:6px 0;color:var(--gold-text);"><strong>历史真实切面：</strong>${h(cur.history)}</p>
        <p class="study-text" style="margin:6px 0 0;"><strong>🛡️ ${h(cur.action)}</strong></p>
      </div>`
    ) +
    sectionFn(
      'STEP 02 · “利率是所有资产的地心引力”实时估值模拟器',
      '试着把 10 年国债利率从 1.5% 一路拉高到 5.0%，亲眼目睹“业绩没变却被杀估值”的数学真相',
      `<div class="etf-sliders-grid">
        <label class="etf-slider-item">
          <div class="etf-slider-head"><span>🌍 10 年期无风险利率（Rf）</span><strong id="macro-lbl-rf">${macroState.rf.toFixed(1)}%</strong></div>
          <input type="range" min="1.5" max="5.5" step="0.1" id="macro-rng-rf" value="${macroState.rf}" />
        </label>
        <label class="etf-slider-item">
          <div class="etf-slider-head"><span>😰 市场风险溢价（恐慌越重越高）</span><strong id="macro-lbl-erp">${macroState.erp.toFixed(1)}%</strong></div>
          <input type="range" min="3.0" max="6.0" step="0.1" id="macro-rng-erp" value="${macroState.erp}" />
        </label>
      </div>
      <div id="macro-rate-res">${renderRateGravityHtml()}</div>`
    ) +
    sectionFn(
      'STEP 03 · 普通人只需盯紧这 5 个免费宏观指标就够了',
      '屏蔽 99% 的噪音财经新闻，每月花 5 分钟查一眼这 5 个硬核数据（手机端可左右轻滑）',
      `<div class="dossier-table-wrap"><table class="library-table ind-duel-table"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table></div>` +
      wrapFn(
        primaryFn('reportlab', '🔍 下一步：手把手逐行拆解一份真实年报 →') +
        btnFn('etflab', '📊 回到资产配置与 ETF 台') +
        btnFn('tools', '📐 打开 ERP 股债性价比温度计') +
        btnFn('guide', '🗺️ 返回使用指南')
      )
    );
  }

  function handleClick(action, id, sub, rerender) {
    if (action === 'etf-preset') {
      const p = ALLOC_PRESETS[id];
      if (!p) return true;
      allocState.preset = id;
      allocState.eq = p.eq;
      allocState.bond = p.bond;
      allocState.gold = p.gold;
      allocState.cash = p.cash;
      rerender();
      return true;
    }
    if (action === 'macro-phase') {
      if (CLOCK_PHASES[id]) {
        macroState.phase = id;
        rerender();
      }
      return true;
    }
    return false;
  }

  function handleInput(el) {
    if (el.id === 'etf-total' || el.id === 'etf-mexp' || el.id === 'etf-need3y') {
      if (el.id === 'etf-total') threeState.total = Number(el.value) || 0;
      if (el.id === 'etf-mexp') threeState.monthlyExp = Number(el.value) || 0.1;
      if (el.id === 'etf-need3y') threeState.need3y = Number(el.value) || 0;
      const box1 = document.getElementById('etf-three-res');
      if (box1) box1.innerHTML = renderThreeBucketsHtml();
      const box2 = document.getElementById('etf-alloc-res');
      if (box2) box2.innerHTML = renderAllocResultHtml();
      return true;
    }
    if (el.id === 'etf-rng-eq' || el.id === 'etf-rng-bond' || el.id === 'etf-rng-gold' || el.id === 'etf-rng-cash') {
      allocState.preset = 'custom';
      const val = Number(el.value) || 0;
      if (el.id === 'etf-rng-eq') { allocState.eq = val; const lb = document.getElementById('etf-lbl-eq'); if (lb) lb.textContent = val + ' 份'; }
      if (el.id === 'etf-rng-bond') { allocState.bond = val; const lb = document.getElementById('etf-lbl-bond'); if (lb) lb.textContent = val + ' 份'; }
      if (el.id === 'etf-rng-gold') { allocState.gold = val; const lb = document.getElementById('etf-lbl-gold'); if (lb) lb.textContent = val + ' 份'; }
      if (el.id === 'etf-rng-cash') { allocState.cash = val; const lb = document.getElementById('etf-lbl-cash'); if (lb) lb.textContent = val + ' 份'; }
      const box = document.getElementById('etf-alloc-res');
      if (box) box.innerHTML = renderAllocResultHtml();
      return true;
    }
    if (el.id === 'macro-rng-rf' || el.id === 'macro-rng-erp') {
      if (el.id === 'macro-rng-rf') {
        macroState.rf = Number(el.value) || 2.5;
        const lb = document.getElementById('macro-lbl-rf');
        if (lb) lb.textContent = macroState.rf.toFixed(1) + '%';
      }
      if (el.id === 'macro-rng-erp') {
        macroState.erp = Number(el.value) || 4.5;
        const lb = document.getElementById('macro-lbl-erp');
        if (lb) lb.textContent = macroState.erp.toFixed(1) + '%';
      }
      const box = document.getElementById('macro-rate-res');
      if (box) box.innerHTML = renderRateGravityHtml();
      return true;
    }
    return false;
  }

  function getSearchItems() {
    return [
      { id: 'etflab', title: '📊 资产配置 & ETF 实操手把手特训台', group: '资产配置', text: '三笔钱防火墙 永久组合 全天候 股债平衡 沪深300 红利低波 标普500 纳指 QDII 溢价 黄金 国债 机械再平衡' },
      { id: 'macrolab', title: '🌊 宏观周期、利率重力与资产定价仪表盘', group: '宏观利率', text: '美林投资时钟 衰退 复苏 过热 滞胀 10年期国债收益率 利率重力 杀估值 社融 M1 M2 PMI 股债性价比 ERP' }
    ];
  }

  return {
    renderEtfLab,
    renderMacroLab,
    handleClick,
    handleInput,
    getSearchItems
  };
}
