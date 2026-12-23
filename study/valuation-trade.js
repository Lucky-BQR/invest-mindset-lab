// ==================== 估值温度计 & 买卖纪律实战台 (v26.0) ====================
function createValuationTradeLab() {
  const h = typeof escapeHtml === 'function'
    ? escapeHtml
    : s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  // ---------------- 一、「先分物种、再选尺子」高估/低估诊断器 ----------------
  const SPECIES = {
    consumer: {
      id: 'consumer',
      name: '🥛 稳定印钞机 / 消费龙头',
      ruler: '主看 市盈率 PE + 股息率 + 历史估值百分位',
      tip: '盈利极度稳定（如白酒、调味品、必需日化、水电）。通常 12–18 倍 PE 配 3.5%+ 股息率极具吸引力；超过 35–40 倍 PE 往往严重透支未来数年业绩。',
      preset: { pe: 18, pb: 4.5, g: 10, div: 3.6, pct: 25 }
    },
    growth: {
      id: 'growth',
      name: '🚀 高成长科技 / 医药',
      ruler: '主看 PEG（市盈率 ÷ 未来3年年化增速）+ 商业渗透率',
      tip: '不能光看表面 PE 高低！25 倍 PE 配 30% 增速（PEG = 0.83）其实不贵；但 45 倍 PE 配 12% 增速（PEG = 3.75）一旦增速不及预期就会遭遇戴维斯双杀。',
      preset: { pe: 28, pb: 6.0, g: 25, div: 0.5, pct: 45 }
    },
    cyclical: {
      id: 'cyclical',
      name: '⚓ 强周期 / 银行 / 资源 / 航运',
      ruler: '主看 市净率 PB + 股息率（切忌在高景气低 PE 时接盘！）',
      tip: '反直觉死穴：周期股在行业最狂热顶点盈利暴增，把 PE 压到 4–6 倍，实则 PB 很高、最危险！反而在行业亏钱（PE 奇高甚至为负）但 PB 跌破 0.6–1.0 倍时，才是真底部。',
      preset: { pe: 5.5, pb: 2.6, g: 5, div: 4.0, pct: 75 }
    },
    index: {
      id: 'index',
      name: '📊 宽基指数 ETF（沪深300 / 红利 / 标普）',
      ruler: '主看 近 10 年 PE/PB 历史百分位 + 盈利收益率（1/PE）',
      tip: '宽基永不退市、自动吐故纳新！近 10 年估值百分位 < 25% 属于历史击球区（适合加倍定投）；百分位 > 80% 属于过热区（停止新投入并分批止盈）。',
      preset: { pe: 12.5, pb: 1.35, g: 8, div: 3.2, pct: 22 }
    },
    cigar: {
      id: 'cigar',
      name: '🏚️ 困境反转 / 破净烟蒂股',
      ruler: '主看 PB 破净程度 + 股息率 + 有息负债安全性',
      tip: '必须是“暂时遇冷、资产变现值远超现价且没大债”的活生意。若 PB < 0.8 且有真现金高分红，安全垫极厚；若行业已被时代淘汰且负债累累，破净也是价值陷阱！',
      preset: { pe: 14, pb: 0.72, g: 3, div: 5.2, pct: 12 }
    }
  };

  const valState = {
    species: 'consumer',
    pe: 18,
    pb: 4.5,
    g: 10,
    div: 3.6,
    pct: 25
  };

  const FAKE_TRAPS = [
    {
      title: '01 · 周期顶点“假低 PE”陷阱',
      eg: '例：航运、猪企、锂矿、煤炭在景气最疯狂的年份赚了平时 5 年的钱，把 PE 砸低到 4 倍！',
      why: '你冲进去以为捡了大便宜，第二年行业供过于求利润暴跌 90%，4 倍 PE 瞬间变成 40 倍 PE，股价直接腰斩再腰斩！',
      fix: '解药：强周期股反着看——景气高点看 PB 与产能扩张，绝不迷信低 PE！'
    },
    {
      title: '02 · 一次性卖楼/补贴“假低 PE”',
      eg: '例：主业连年亏损，年底突击卖掉两栋写字楼或拿一笔政府补助，表面 PE 瞬间降到 10 倍。',
      why: '房子卖完就没了，明年主业依然亏钱，按一次性横财算出来的“便宜”全是海市蜃楼。',
      fix: '解药：永远拿「扣非净利润」算真实 PE，并查净现比是否 ≥ 0.8！'
    },
    {
      title: '03 · 行业被时代颠覆的“永久低 PE”',
      eg: '例：柯达胶卷、传统纸媒、被新能源/AI 替代的旧技术龙头，从 15 倍跌到 8 倍再跌到 5 倍。',
      why: '便宜是因为利润明年会再少一半、五年后消失。衰退生意的低估值不是地板，而是无底洞！',
      fix: '解药：先过「10 年后这生意还在不在」的能力圈一票否决，再谈便宜！'
    },
    {
      title: '04 · 巨额负债掩盖的“表面低 PE”',
      eg: '例：市值 100 亿看似 PE 仅 8 倍，但资产负债表里背着 220 亿有息借款！',
      why: '如果你把整家公司买下来，真实要价 EV = 市值 + 净负债 ≈ 300 亿！实际付出的倍数贵了整整三倍，且随时面临利息压垮现金流！',
      fix: '解药：买前必看真实要价 EV = 市值 + 有息负债 − 货币资金！'
    }
  ];

  function evaluateValuation() {
    const sp = SPECIES[valState.species] || SPECIES.consumer;
    const pe = Math.max(0.1, Number(valState.pe) || 15);
    const pb = Math.max(0.1, Number(valState.pb) || 1.5);
    const g = Number(valState.g) || 0;
    const div = Math.max(0, Number(valState.div) || 0);
    const pct = Math.max(0, Math.min(100, Number(valState.pct) || 50));

    let temp = 50; // 0 = 极度冰点低估, 100 = 极度泡沫高估
    let trapWarn = '';
    let calcNote = '';

    if (sp.id === 'consumer') {
      const peScore = Math.min(100, Math.max(0, ((pe - 10) / 30) * 100));
      const divBonus = Math.max(-18, Math.min(12, (3.0 - div) * 6));
      temp = Math.round(peScore * 0.55 + pct * 0.45 + divBonus);
      calcNote = `当前 PE ${pe.toFixed(1)}x（对应盈利收益率 ${(100 / pe).toFixed(1)}%），股息率 ${div.toFixed(1)}%，近 10 年历史分位 ${pct}%。`;
      if (pe > 38) trapWarn = '⚠️ 稳定消费股若 PE 冲破 38x 且增速低于 12%，哪怕公司再好也极易迎来长达 3–5 年的“杀估值漫长消化期”！';
    } else if (sp.id === 'growth') {
      const effG = Math.max(2, g);
      const peg = pe / effG;
      const pegScore = Math.min(100, Math.max(0, ((peg - 0.5) / 1.8) * 100));
      temp = Math.round(pegScore * 0.65 + pct * 0.35);
      calcNote = `核心尺子 PEG = ${pe.toFixed(1)} ÷ ${effG.toFixed(1)}% = ${peg.toFixed(2)}（经验参考：< 0.8 偏低估，0.8–1.3 合理，> 1.8 偏泡沫）。`;
      if (peg > 2.0) trapWarn = `⚠️ 当前 PEG 高达 ${peg.toFixed(2)}！成长股最怕“高估值 + 增速突然放缓”的戴维斯双杀，请务必核实未来 3 年 ${effG}% 增速是否真有护城河支撑。`;
      else if (g < 8) trapWarn = '⚠️ 增速已掉到 8% 以下，它正在从“成长股”退化为“普通成熟股”，不能再按高成长给高 PE！';
    } else if (sp.id === 'cyclical') {
      const pbScore = Math.min(100, Math.max(0, ((pb - 0.55) / 2.2) * 100));
      const divBonus = Math.max(-15, Math.min(10, (4.0 - div) * 4));
      temp = Math.round(pbScore * 0.65 + pct * 0.35 + divBonus);
      calcNote = `强周期主看 PB = ${pb.toFixed(2)}x 与股息率 ${div.toFixed(1)}%（刻意淡化单年 PE，防止景气顶点幻觉）。`;
      if (pe <= 8 && pb >= 1.8) {
        temp = Math.max(temp, 78);
        trapWarn = `🚨 高度警报：命中“周期顶点假低 PE 陷阱”！表面 PE 仅 ${pe.toFixed(1)} 倍看似极便宜，但 PB 已高达 ${pb.toFixed(2)} 倍——历史上无数人正是在周期最赚钱、PE 最低时接了最后一棒！`;
      } else if (pb <= 0.85 && div >= 4.0) {
        calcNote += ' 当前 PB 破净且有厚实高股息托底，若资产质量无坏账雷，已进入逆向击球区间。';
      }
    } else if (sp.id === 'index') {
      const ey = 100 / pe;
      const erpApprox = ey - 2.2; // 粗略对标 10 年国债 ~2.2%
      const erpScore = Math.min(100, Math.max(0, ((7.5 - erpApprox) / 6.5) * 100));
      temp = Math.round(pct * 0.6 + erpScore * 0.4);
      calcNote = `宽基历史分位 ${pct}%，盈利收益率 1/PE = ${ey.toFixed(1)}%（相对 2.2% 国债溢价约 +${erpApprox.toFixed(1)}%）。`;
      if (pct >= 80) trapWarn = '⚠️ 指数估值已冲入近十年最贵的 20% 区域！此时坚决停止盲目追高定投，应按计划分批止盈转入国债/现金。';
    } else {
      // cigar
      const pbScore = Math.min(100, Math.max(0, ((pb - 0.45) / 1.1) * 100));
      const divBonus = Math.max(-16, Math.min(15, (4.5 - div) * 4));
      temp = Math.round(pbScore * 0.7 + pct * 0.3 + divBonus);
      calcNote = `烟蒂/困境股死盯 PB = ${pb.toFixed(2)}x 与股息率 ${div.toFixed(1)}%（必须同步去单股体检台确认净现金 > 有息负债）。`;
      if (div < 1.5 && g <= 0) trapWarn = '⚠️ 警惕“烂烟蒂陷阱”：既没有盈利增长、又不愿现金分红，破净可能是因为账面资产即将大幅减值！';
    }

    temp = Math.max(4, Math.min(98, temp));

    let zone = '';
    let color = '';
    let action = '';
    if (temp <= 25) {
      zone = '🟢 极度低估 · 黄金击球区';
      color = '#10b981';
      action = '赔率极具诱惑力！先去「🔍 年报逐行拆」与「🏥 单股体检」排除基本面永久恶化雷，确认无雷后可用下方正金字塔分 4 批从容收集。';
    } else if (temp <= 45) {
      zone = '🟢 偏低估 · 价值收集区';
      color = '#34d399';
      action = '安全边际较厚，非常适合按月定投或分批建仓，无需纠结能不能买在绝对最低点。';
    } else if (temp <= 65) {
      zone = '🟡 合理区间 · 持股观察区';
      color = '#d4af37';
      action = '不便宜也不算贵：手里已有底仓的继续安稳持有吃企业盈利复利；空仓新手不必着急追进，可先放自选观察等市场先生打折。';
    } else if (temp <= 80) {
      zone = '🟠 偏高估 · 警惕收手区';
      color = '#f59e0b';
      action = '安全垫明显变薄，上涨靠情绪而非便宜！严禁此时重仓追买或加仓，已有大额盈利的可开始准备分批止盈计划。';
    } else {
      zone = '🔴 严重泡沫 · 风险逃顶区';
      color = '#ef4444';
      action = '极度危险区！所有利好都已写进股价，稍有风吹草动就会暴跌杀估值。按纪律启动倒金字塔分批落袋，绝不接最后一棒！';
    }

    return { temp, zone, color, action, calcNote, trapWarn, sp };
  }

  function renderGaugeHtml() {
    const res = evaluateValuation();
    // 半圆仪表盘：圆心 (160, 145)，半径 105，0..100 对应 180deg..0deg
    const rad = Math.PI * (1 - res.temp / 100);
    const nx = 160 + Math.cos(rad) * 86;
    const ny = 145 - Math.sin(rad) * 86;

    return `
      <div class="alloc-donut-grid" style="margin-top:14px;">
        <div class="svg-lab-card alloc-donut-box">
          <svg viewBox="0 0 320 176" width="100%" role="img" aria-label="估值温度计仪表盘">
            <path d="M 55 145 A 105 105 0 0 1 118 49" fill="none" stroke="#10b981" stroke-width="18" stroke-linecap="round" />
            <path d="M 122 47 A 105 105 0 0 1 198 47" fill="none" stroke="#d4af37" stroke-width="18" />
            <path d="M 202 49 A 105 105 0 0 1 265 145" fill="none" stroke="#ef4444" stroke-width="18" stroke-linecap="round" />
            <line x1="160" y1="145" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" />
            <circle cx="160" cy="145" r="7" fill="${res.color}" stroke="#ffffff" stroke-width="2" />
            <text x="160" y="118" text-anchor="middle" fill="${res.color}" font-size="26" font-weight="800">${res.temp}°</text>
            <text x="52" y="166" text-anchor="middle" fill="#34d399" font-size="11">0° 极度低估</text>
            <text x="160" y="166" text-anchor="middle" fill="#d4af37" font-size="11">50° 合理</text>
            <text x="268" y="166" text-anchor="middle" fill="#f87171" font-size="11">100° 严重泡沫</text>
          </svg>
        </div>
        <div class="info-card" style="margin:0;">
          <div class="info-kicker">当前诊断物种：${h(res.sp.name)}</div>
          <h4 style="color:${res.color};">${h(res.zone)}（温度 ${res.temp}°）</h4>
          <p class="study-text" style="margin:6px 0;"><strong>核心尺子：</strong>${h(res.sp.ruler)}</p>
          <p class="study-text" style="margin:6px 0;"><strong>测算拆解：</strong>${h(res.calcNote)}</p>
          <p class="study-text" style="margin:6px 0 0;"><strong>买方动作：</strong>${h(res.action)}</p>
        </div>
      </div>
      ${res.trapWarn ? `<div class="highlight-box warning" style="margin-top:12px;"><strong>${h(res.trapWarn)}</strong></div>` : ''}
    `;
  }

  // ---------------- 二、三把卖出硬钥匙决策树 ----------------
  const sellState = {
    pnl: 'profit',      // profit | flat | loss
    fund: 'good',       // good | unclear | broken
    val: 'fair',        // cheap | fair | bubble
    alt: 'no'           // no | yes
  };

  function renderSellVerdictHtml() {
    let title = '';
    let tone = '';
    let why = '';
    let steps = [];

    if (sellState.fund === 'broken') {
      title = '🔴 触发第 1 把硬钥匙：基本面已证伪 → 果断清仓止损/止盈（绝不看成本价！）';
      tone = 'warning';
      why = '巴菲特与段永平最铁的一条卖出纪律：不管你现在是赚 50% 还是亏 40%，只要当初买入的核心逻辑已经破产（护城河被颠覆、财务造假、现金流恶化、管理层变质），每一秒继续持有都是在拿真金白银赌运气！';
      steps = [
        '立刻忘掉你的买入成本价！市场根本不在乎你在多少钱买的。',
        '1–3 个交易日内果断出清，绝不幻想“等它反弹回本一点我再卖”——烂公司反弹往往是最后的逃生门。',
        '把这次看错的教训写进「📓 埃尔德情绪日志」右页，防止下次再踩同一个坑。'
      ];
    } else if (sellState.val === 'bubble') {
      title = '🟠 触发第 2 把硬钥匙：估值严重泡沫 → 启动“倒金字塔分批止盈”';
      tone = 'warning';
      why = '好公司不等于任何价格都值得拿！当 PE 冲破 45–50 倍、股息率远低于无风险国债、菜市场都在热议时，未来 5 年的涨幅已经提前透支完了，继续满仓死扛极易坐一趟惨烈过山车。';
      steps = [
        '采用倒金字塔止盈：先落袋 30%–40% 锁定胜果，每再疯狂上涨 20% 卖一批。',
        '留出 10%–20% 纯利润底仓陪泡沫走到最后，既不踏空狂热鱼尾，又守住了绝大部分真利润。',
        '卖出来的现金立刻转入货币基金、国债或极度低估资产，绝不转身去追另一只泡沫股！'
      ];
    } else if (sellState.alt === 'yes') {
      title = '🔄 触发第 3 把硬钥匙：出现明显更优替代标的 → 从容执行“高切低换仓”';
      tone = '';
      why = '资金永远有机会成本。如果手头这只标的估值已回到合理区间（未来 3 年预期年化仅 6%），而另一家你同样研究透彻的优质龙头被错杀出 50% 安全垫（预期年化 15%+），换仓是极理性的复利跃迁。';
      steps = [
        '先确保新标的已经完整通过「📋 买入前十条清单」与「🏥 单股体检台」，绝不为了换而换！',
        '可分 2–3 批平滑置换，降低短期踏空或接飞刀的情绪波动。'
      ];
    } else if (sellState.fund === 'unclear') {
      title = '🟡 警觉信号：基本面出现模糊裂痕 → 严禁盲目补仓！降为观察仓并重查财报';
      tone = 'warning';
      why = sellState.pnl === 'loss'
        ? '套牢 -20% 以上最容易犯的致命错误，就是在没搞清“是暂时低谷还是永久衰落”之前盲目越跌越买摊低成本，结果把小亏补成倾家荡产！'
        : '既然已经看不清它 5 年后的盈利确定性，说明它可能滑出了你的能力圈边缘。';
      steps = [
        '立刻停手停止补仓！去「🔍 年报逐行拆」核查最新一季净现比、毛利率、应收账款与竞品份额。',
        '若仓位过重睡不着觉，先减仓至总资产 5% 以内，直到重新看透或决定彻底离场。'
      ];
    } else if (sellState.pnl === 'profit' && sellState.val === 'fair') {
      title = '🟢 捂股铁律：三大卖出钥匙均未触发 → 管住手，绝不拔掉鲜花！';
      tone = '';
      why = '彼得·林奇一生最大的遗憾就是“涨了 40% 就怕回吐急着卖掉，眼睁睁看着好公司后来又涨了 10 倍”。只要好生意依然在稳步赚钱且估值尚未泡沫，短线做 T 和过早止盈是复利头号杀手！';
      steps = [
        '如果只是单纯涨多后占总仓位比例过高（如单票超过总资金 25% 睡不着），只需微调削峰至安全仓位上限，核心底仓继续让企业替你滚雪球！',
        '如果手痒想操作，关掉行情软件去读 1 堂课或玩 1 个去名盲盒。'
      ];
    } else {
      title = '🟢 逆向好时机：基本面完好且估值便宜 → 拒绝恐慌割肉，按纪律拿稳或按批加仓';
      tone = '';
      why = sellState.pnl === 'loss'
        ? '恭喜你正在经历所有价值投资者必经的“至暗洗礼”（就像当年苹果、腾讯、茅台都曾多次腰斩 -40%）。只要反复核验基本面和现金流依然扎实，浮亏只是市场先生发神经给你的打折券！'
        : '标的健康且价格低估，耐心交给时间即可。';
      steps = [
        '确认是用 100% 3 年+ 闲钱无杠杆持有，关掉每分钟盯盘。',
        '若原本预留了分批建仓子弹，按下方「金字塔分批建仓表」到达预定跌幅档位再机械扣款，绝不情绪化乱补！'
      ];
    }

    return `
      <div class="highlight-box ${tone}" style="margin-top:14px;">
        <strong style="font-size:15px;">${h(title)}</strong>
        <p class="study-text" style="margin:8px 0;">${h(why)}</p>
        <ol class="guide-sop-list" style="margin-bottom:0;">${steps.map(s => `<li>${h(s)}</li>`).join('')}</ol>
      </div>
    `;
  }

  // ---------------- 三、金字塔分批抄底 & 倒金字塔止盈算账表 ----------------
  const batchState = {
    budget: 20,      // 计划投入总预算（万元）
    firstPrice: 100, // 首次建仓参考价（元）
    dropStep: 12,    // 每跌多少补一档（%）
    mode: 'pyramid'  // pyramid (15/20/25/40) | equal (25/25/25/25)
  };

  function renderBatchResultHtml() {
    const budget = Math.max(1, Number(batchState.budget) || 20);
    const p0 = Math.max(1, Number(batchState.firstPrice) || 100);
    const step = Math.max(5, Math.min(25, Number(batchState.dropStep) || 12));
    const weights = batchState.mode === 'pyramid' ? [0.15, 0.20, 0.25, 0.40] : [0.25, 0.25, 0.25, 0.25];

    let cumMoney = 0;
    let cumShares = 0;
    const rows = [];
    let lastPrice = p0;

    weights.forEach((w, idx) => {
      const price = +(p0 * Math.pow(1 - step / 100, idx)).toFixed(2);
      lastPrice = price;
      const amt = +(budget * w).toFixed(2);
      const shares = (amt * 10000) / price;
      cumMoney += amt;
      cumShares += shares;
      const avgCost = +((cumMoney * 10000) / cumShares).toFixed(2);
      const needBounce = +(((avgCost / price) - 1) * 100).toFixed(1);
      rows.push([
        `第 ${idx + 1} 批（${Math.round(w * 100)}%）`,
        idx === 0 ? `${price} 元（起始击球价）` : `${price} 元（累跌 ${(((price / p0) - 1) * 100).toFixed(0)}%）`,
        `${amt.toFixed(2)} 万元`,
        `${avgCost.toFixed(2)} 元`,
        needBounce <= 0 ? '0%（成本线）' : `仅需反弹 +${needBounce}% 即回本`
      ]);
    });

    const finalAvg = (cumMoney * 10000) / cumShares;
    const batchBounce = ((finalAvg / lastPrice) - 1) * 100;
    const allInBounce = ((p0 / lastPrice) - 1) * 100;
    const maxB = Math.max(allInBounce, 1);

    const wAllIn = Math.min(215, (allInBounce / maxB) * 215);
    const wBatch = Math.min(215, (batchBounce / maxB) * 215);

    const th = ['建仓批次与仓位', '触发买入参考价', '本批投入金额', '摊薄后平均成本', '若跌至此价回本所需涨幅']
      .map(c => `<th>${h(c)}</th>`).join('');
    const tr = rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<td><strong>${h(c)}</strong></td>` : `<td>${h(c)}</td>`).join('')}</tr>`).join('');

    // 倒金字塔止盈示范（相对平均成本）
    const tpRows = [
      ['第 1 档落袋（卖 25%）', `${(finalAvg * 1.4).toFixed(2)} 元（浮盈 +40% 且估值偏贵）`, '收回约 35% 原始本金，心情彻底放松'],
      ['第 2 档落袋（卖 30%）', `${(finalAvg * 1.7).toFixed(2)} 元（浮盈 +70% 逼近泡沫区）`, '已把本金与丰厚收益稳稳装进口袋'],
      ['第 3 档落袋（卖 25%）', `${(finalAvg * 2.0).toFixed(2)} 元（翻倍狂热全民讨论）`, '彻底锁死牛市主升浪大鱼身'],
      ['留存底仓（留 20%）', '纯利润免费筹码，陪伴极端鱼尾或长期吃股息', '彻底治好“怕卖飞”焦虑，涨跌皆大欢喜']
    ];
    const tpTr = tpRows.map(r => `<tr><td><strong>${h(r[0])}</strong></td><td>${h(r[1])}</td><td>${h(r[2])}</td></tr>`).join('');

    return `
      <div class="dossier-table-wrap" style="margin-top:12px;">
        <table class="library-table ind-duel-table"><thead><tr>${th}</tr></thead><tbody>${tr}</tbody></table>
      </div>
      <div class="svg-lab-card" style="margin-top:12px;">
        <svg viewBox="0 0 560 116" width="100%" role="img" aria-label="一把梭哈与金字塔分批建仓回本难度对比">
          <text x="16" y="20" fill="#94a3b8" font-size="11.5">假设一路跌到第 4 档（${lastPrice} 元），两种买法想回本各需反弹多少？</text>
          <text x="16" y="52" fill="#f87171" font-size="12.5" font-weight="700">💥 第一天一把梭哈 100%</text>
          <rect x="200" y="38" width="${wAllIn.toFixed(1)}" height="20" rx="5" fill="#ef4444" />
          <text x="${(208 + wAllIn).toFixed(1)}" y="53" fill="#ffffff" font-size="12.5" font-weight="800">需暴涨 +${allInBounce.toFixed(1)}%</text>

          <text x="16" y="92" fill="#34d399" font-size="12.5" font-weight="700">🔺 ${batchState.mode === 'pyramid' ? '正金字塔分 4 批建仓' : '等额四批分批建仓'}</text>
          <rect x="200" y="78" width="${wBatch.toFixed(1)}" height="20" rx="5" fill="#10b981" />
          <text x="${(208 + wBatch).toFixed(1)}" y="93" fill="#ffffff" font-size="12.5" font-weight="800">仅需反弹 +${batchBounce.toFixed(1)}%</text>
        </svg>
      </div>
      <h3 style="margin:16px 0 8px;font-size:14.5px;color:var(--gold-text);">🏆 配套参考：牛市“倒金字塔”分批止盈计划（按摊薄均价 ${finalAvg.toFixed(2)} 元推演）</h3>
      <div class="dossier-table-wrap">
        <table class="library-table ind-duel-table">
          <thead><tr><th>止盈档位</th><th>参考触发区间（须叠加估值偏贵/泡沫）</th><th>资金与心理效果</th></tr></thead>
          <tbody>${tpTr}</tbody>
        </table>
      </div>
    `;
  }

  function renderValuationTrade(headerFn, sectionFn, wrapFn, btnFn, primaryFn) {
    const spTabs = Object.values(SPECIES).map(s => {
      const cls = s.id === valState.species ? 'kg-link-chip study-current' : 'kg-link-chip';
      return `<button type="button" class="${cls}" data-study="vt-species/${s.id}">${h(s.name)}</button>`;
    }).join('');
    const curSp = SPECIES[valState.species] || SPECIES.consumer;

    const trapsHtml = `<div class="info-grid cols-2">${FAKE_TRAPS.map(t => `
      <div class="info-card tone-gold">
        <div class="info-kicker">避坑警报 · 价值陷阱</div>
        <h4>${h(t.title)}</h4>
        <p class="study-text" style="margin:6px 0;">${h(t.eg)}</p>
        <p class="study-text" style="margin:6px 0;color:#fca5a5;"><strong>致命后果：</strong>${h(t.why)}</p>
        <p class="study-text" style="margin:0;color:var(--primary);"><strong>🛡️ ${h(t.fix)}</strong></p>
      </div>
    `).join('')}</div>`;

    const selChip = (group, val, label) => {
      const cls = sellState[group] === val ? 'kg-link-chip study-current' : 'kg-link-chip';
      return `<button type="button" class="${cls}" data-study="vt-sell/${group}/${val}">${h(label)}</button>`;
    };

    const modeBtns = `
      <button type="button" class="${batchState.mode === 'pyramid' ? 'kg-link-chip study-current' : 'kg-link-chip'}" data-study="vt-bmode/pyramid">🔺 正金字塔（15% / 20% / 25% / 40% · 越跌越狠买）</button>
      <button type="button" class="${batchState.mode === 'equal' ? 'kg-link-chip study-current' : 'kg-link-chip'}" data-study="vt-bmode/equal">🧱 等额四批（25% / 25% / 25% / 25% · 极简省心）</button>
    `;

    return headerFn(
      'valuation',
      '⚖️ 估值温度计 & 买卖纪律实战台',
      '把“怎么看低估/高估”“怎么避开假低估陷阱”“涨了怕卖飞、套了不敢割到底该不该卖”“怎么分批建仓不打光子弹”四大实战痛点，全部做成一填数字就出结论的大白话手把手工作台！',
      '先分物种选尺子 · 排 4 大假低估 · 三把卖出钥匙 · 金字塔分批建仓'
    ) +
    sectionFn(
      '01 · 先分物种、再选尺子：高估 / 低估傻瓜诊断器',
      '不同生意用不同估值尺子！先点选你要看的资产物种（自动载入典型示例），再改成真实数字看温度计指针',
      `<div class="kg-links-wrap" style="margin-bottom:10px;">${spTabs}</div>
      <div class="highlight-box" style="margin-bottom:12px;">
        <strong>📏 本物种专属尺子：</strong>${h(curSp.ruler)}<br/>
        <span style="color:var(--text-muted);">${h(curSp.tip)}</span>
      </div>
      <div class="elder-form-grid" style="grid-template-columns:repeat(auto-fit,minmax(145px,1fr));">
        <label class="sc-field"><span>市盈率 PE（倍）</span><input type="number" step="0.5" min="0.1" id="vt-pe" value="${valState.pe}" /></label>
        <label class="sc-field"><span>市净率 PB（倍）</span><input type="number" step="0.1" min="0.1" id="vt-pb" value="${valState.pb}" /></label>
        <label class="sc-field"><span>3 年保守年化增速（%）</span><input type="number" step="1" id="vt-g" value="${valState.g}" /></label>
        <label class="sc-field"><span>当前股息率（%）</span><input type="number" step="0.1" min="0" id="vt-div" value="${valState.div}" /></label>
        <label class="sc-field"><span>近 10 年历史分位（0–100）</span><input type="number" step="1" min="0" max="100" id="vt-pct" value="${valState.pct}" /></label>
      </div>
      <div id="vt-gauge-res">${renderGaugeHtml()}</div>`
    ) +
    sectionFn(
      '02 · 避坑必背：一眼识破 4 大“假低估陷阱（价值陷阱）”',
      '普通人看估值亏大钱，90% 不是因为不会算除法，而是掉进了下面 4 种看起来极便宜的大坑',
      trapsHtml
    ) +
    sectionFn(
      '03 · “会买的是徒弟，会卖的是师傅”：三把卖出硬钥匙决策树',
      '遇到涨了怕卖飞、跌了心慌想割肉或补仓时，按这 4 行诚实点选当下情况，系统直接给出买方纪律裁决',
      `<div class="vt-sell-panel">
        <div class="vt-sell-row">
          <span class="vt-sell-label">① 当下持仓盈亏：</span>
          <div class="kg-links-wrap">
            ${selChip('pnl', 'profit', '📈 盈利 > +40%')}
            ${selChip('pnl', 'flat', '➖ 震荡微盈亏')}
            ${selChip('pnl', 'loss', '📉 浮亏 > -20% 套牢')}
          </div>
        </div>
        <div class="vt-sell-row">
          <span class="vt-sell-label">② 第一把钥匙 · 基本面变坏了吗？</span>
          <div class="kg-links-wrap">
            ${selChip('fund', 'good', '🟢 没变坏，护城河与现金流扎实')}
            ${selChip('fund', 'unclear', '🟡 开始模糊/增速失速')}
            ${selChip('fund', 'broken', '🔴 已证伪/恶化/暴雷')}
          </div>
        </div>
        <div class="vt-sell-row">
          <span class="vt-sell-label">③ 第二把钥匙 · 现在估值贵吗？</span>
          <div class="kg-links-wrap">
            ${selChip('val', 'cheap', '🟢 低估便宜')}
            ${selChip('val', 'fair', '🟡 合理区间')}
            ${selChip('val', 'bubble', '🔴 严重泡沫（PE > 50x / 全民狂热）')}
          </div>
        </div>
        <div class="vt-sell-row">
          <span class="vt-sell-label">④ 第三把钥匙 · 有性价比高 50%+ 的更优替代吗？</span>
          <div class="kg-links-wrap">
            ${selChip('alt', 'no', '没有更划算的')}
            ${selChip('alt', 'yes', '有！同样确定性但便宜得多')}
          </div>
        </div>
      </div>
      <div id="vt-sell-res">${renderSellVerdictHtml()}</div>`
    ) +
    sectionFn(
      '04 · 金字塔分批建仓 & 倒金字塔止盈算账表',
      '哪怕确认已经低估，市场先生依然可能再砸 -30%！提前排好 4 档子弹计划，永不一把梭哈、永不打光弹药',
      `<div class="kg-links-wrap" style="margin-bottom:12px;">${modeBtns}</div>
      <div class="elder-form-grid">
        <label class="sc-field"><span>单标的计划总预算（万元）</span><input type="number" step="1" min="1" id="vt-budget" value="${batchState.budget}" /></label>
        <label class="sc-field"><span>首次击球参考价（元）</span><input type="number" step="1" min="1" id="vt-p0" value="${batchState.firstPrice}" /></label>
        <label class="sc-field"><span>每下跌多少补一档（%）</span><input type="number" step="1" min="5" max="25" id="vt-drop" value="${batchState.dropStep}" /></label>
      </div>
      <div id="vt-batch-res">${renderBatchResultHtml()}</div>
      <div style="margin-top:14px;">${wrapFn(
        primaryFn('stockcheck', '🏥 拿具体股票去单股全科体检台跑五维雷达 →') +
        btnFn('reportlab', '🔍 真实年报逐行拆解营') +
        btnFn('tools', '📐 进阶：三年自由现金流估值 & EV 真实要价') +
        btnFn('elderlog', '📓 下单前写埃尔德情绪日志左页')
      )}</div>`
    );
  }

  function handleClick(action, id, sub, rerender) {
    if (action === 'vt-species') {
      const sp = SPECIES[id];
      if (!sp) return true;
      valState.species = id;
      valState.pe = sp.preset.pe;
      valState.pb = sp.preset.pb;
      valState.g = sp.preset.g;
      valState.div = sp.preset.div;
      valState.pct = sp.preset.pct;
      rerender();
      return true;
    }
    if (action === 'vt-sell') {
      if (id in sellState && sub) {
        sellState[id] = sub;
        rerender();
      }
      return true;
    }
    if (action === 'vt-bmode') {
      if (id === 'pyramid' || id === 'equal') {
        batchState.mode = id;
        rerender();
      }
      return true;
    }
    return false;
  }

  function handleInput(el) {
    if (el.id === 'vt-pe' || el.id === 'vt-pb' || el.id === 'vt-g' || el.id === 'vt-div' || el.id === 'vt-pct') {
      const v = Number(el.value);
      if (el.id === 'vt-pe') valState.pe = isNaN(v) ? 15 : v;
      if (el.id === 'vt-pb') valState.pb = isNaN(v) ? 1.5 : v;
      if (el.id === 'vt-g') valState.g = isNaN(v) ? 0 : v;
      if (el.id === 'vt-div') valState.div = isNaN(v) ? 0 : v;
      if (el.id === 'vt-pct') valState.pct = isNaN(v) ? 50 : v;
      const box = document.getElementById('vt-gauge-res');
      if (box) box.innerHTML = renderGaugeHtml();
      return true;
    }
    if (el.id === 'vt-budget' || el.id === 'vt-p0' || el.id === 'vt-drop') {
      const v = Number(el.value);
      if (el.id === 'vt-budget') batchState.budget = isNaN(v) ? 20 : v;
      if (el.id === 'vt-p0') batchState.firstPrice = isNaN(v) ? 100 : v;
      if (el.id === 'vt-drop') batchState.dropStep = isNaN(v) ? 12 : v;
      const box = document.getElementById('vt-batch-res');
      if (box) box.innerHTML = renderBatchResultHtml();
      return true;
    }
    return false;
  }

  function getSearchItems() {
    return [
      {
        id: 'valuation',
        title: '⚖️ 估值温度计 & 买卖纪律实战台',
        group: '估值买卖',
        text: '低估 高估 估值温度计 PE PB PEG 股息率 历史百分位 假低估陷阱 周期顶点 什么时候卖 止盈 止损 割肉 换仓 金字塔分批建仓 倒金字塔止盈'
      }
    ];
  }

  return {
    renderValuationTrade,
    handleClick,
    handleInput,
    getSearchItems,
    speciesCount: Object.keys(SPECIES).length
  };
}
