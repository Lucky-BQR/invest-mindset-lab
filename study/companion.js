// ==================== v18.0 体验精修引擎：每日 5 分钟认知微练 + 智能错题本 + 单股一键全科财报体检台 ====================
function createInvestCompanion({ dojo, sandbox, coreReadings, investTerms, openDraft }) {
  const h = escapeHtml;
  const DAILY_KEY = 'zhixing_invest_daily_v1';
  const MISTAKE_KEY = 'zhixing_invest_mistakes_v1';
  const STOCK_KEY = 'zhixing_invest_stockcheck_v1';

  // -------------------- 一、共享智能错题本（联动模拟考场 + 每日 5 分钟微练） --------------------
  function loadMistakes() {
    try {
      const raw = localStorage.getItem(MISTAKE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {}
    return {}; // { qid: { wrongChoice, count, lastAt } }
  }
  function saveMistakes(obj) {
    try { localStorage.setItem(MISTAKE_KEY, JSON.stringify(obj)); } catch {}
  }

  let mistakes = loadMistakes();
  window.InvestMistakes = {
    record(qid, wrongChoice) {
      const prev = mistakes[qid] || { count: 0 };
      mistakes[qid] = { wrongChoice, count: (prev.count || 0) + 1, lastAt: Date.now() };
      saveMistakes(mistakes);
    },
    resolveIfHit(qid) {
      if (mistakes[qid]) {
        delete mistakes[qid];
        saveMistakes(mistakes);
        return true;
      }
      return false;
    },
    remove(qid) {
      delete mistakes[qid];
      saveMistakes(mistakes);
    },
    clear() {
      mistakes = {};
      saveMistakes(mistakes);
    },
    getAll() { return mistakes; },
    count() { return Object.keys(mistakes).length; }
  };

  // -------------------- 二、每日 5 分钟认知微练（连续打卡 Streak + 4 站轻任务 + 错题重做） --------------------
  function todayStr(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function dateHash(str) {
    let hash = 2166136261;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return Math.abs(hash >>> 0);
  }

  function loadDaily() {
    try {
      const raw = localStorage.getItem(DAILY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.dates)) return parsed;
      }
    } catch {}
    return { dates: [], totalBonus: 0 };
  }
  function saveDaily(st) {
    try { localStorage.setItem(DAILY_KEY, JSON.stringify(st)); } catch {}
  }

  let dailyStore = loadDaily();
  let dailySeedOffset = 0;
  let dailyQuizPick = null;
  let mistakeRetries = {}; // { qid: selectedIdx }
  let justCleared = new Set(); // 本次会话刚攻克的错题（本屏保留解析回显，待攻克计数已清零）

  function calcStreak(dates) {
    const set = new Set(dates);
    let streak = 0;
    let cursor = set.has(todayStr(0)) ? 0 : (set.has(todayStr(-1)) ? -1 : 1);
    if (cursor > 0) return 0;
    while (set.has(todayStr(cursor))) {
      streak++;
      cursor--;
    }
    return streak;
  }

  function getTodaySet() {
    const bankData = dojo?.getBank?.() || { dims: ['综合'], bank: [] };
    const blowups = sandbox?.getBlowups?.() || [];
    const debateKeys = Object.keys(coreReadings || {});
    const termsArr = investTerms || [];
    const seed = dateHash(todayStr(0)) + dailySeedOffset * 131;

    const q = bankData.bank.length ? bankData.bank[seed % bankData.bank.length] : null;
    const bu = blowups.length ? blowups[(seed + 3) % blowups.length] : null;
    const dk = debateKeys.length ? debateKeys[(seed + 7) % debateKeys.length] : null;
    const deb = dk ? coreReadings[dk] : null;
    const term = termsArr.length ? termsArr[(seed + 11) % termsArr.length] : null;
    return { dims: bankData.dims, bank: bankData.bank, q, bu, dk, deb, term };
  }

  function renderDaily(headerFn, sectionFn, wrapFn, btnFn, primaryFn) {
    const set = getTodaySet();
    const today = todayStr(0);
    const doneToday = dailyStore.dates.includes(today);
    const streak = calcStreak(dailyStore.dates);
    const mistakeIds = Object.keys(mistakes);

    // 近 7 天点阵日历
    const weekDays = [];
    for (let i = -6; i <= 0; i++) {
      const ds = todayStr(i);
      const isDone = dailyStore.dates.includes(ds);
      const lbl = i === 0 ? '今日' : ds.slice(5);
      weekDays.push(`
        <div class="daily-day ${isDone ? 'is-done' : ''} ${i === 0 ? 'is-today' : ''}">
          <span class="daily-dot">${isDone ? '✓' : '·'}</span>
          <span class="daily-lbl">${lbl}</span>
        </div>`);
    }

    const streakBar = `
      <div class="daily-streak-card">
        <div class="daily-streak-stats">
          <div class="daily-stat">
            <span class="daily-stat-num">🔥 ${streak}</span>
            <span class="daily-stat-lbl">连续打卡天数</span>
          </div>
          <div class="daily-stat">
            <span class="daily-stat-num">${dailyStore.dates.length}</span>
            <span class="daily-stat-lbl">累计微练天数</span>
          </div>
          <div class="daily-stat">
            <span class="daily-stat-num" style="color:${mistakeIds.length ? 'var(--danger)' : 'var(--primary)'};">${mistakeIds.length}</span>
            <span class="daily-stat-lbl">待攻克错题</span>
          </div>
        </div>
        <div class="daily-week">${weekDays.join('')}</div>
      </div>`;

    // 01 · 今日一测
    let quizHtml = '<p class="study-text">题库准备中。</p>';
    if (set.q) {
      const q = set.q;
      const answered = dailyQuizPick !== null;
      const isRight = answered && dailyQuizPick === q.ans;
      quizHtml = `
        <div class="info-kicker" style="margin-bottom:6px;">维度：${h(set.dims[q.dim] || '纯投资')} · 预计 1 分钟</div>
        <h3 style="margin-bottom:12px;">${h(q.q)}</h3>
        <div class="scenario-options">${q.opts.map((opt, oi) => {
          let cls = 'choice-btn';
          if (answered) {
            if (oi === q.ans) cls += ' selected';
            else if (oi === dailyQuizPick) cls += ' dojo-wrong';
          }
          return `<button type="button" class="${cls}" data-study="daily-ans/${oi}">${String.fromCharCode(65 + oi)}. ${h(opt)}</button>`;
        }).join('')}</div>
        ${answered ? `
          <div class="highlight-box" style="margin-top:12px;">
            <strong>${isRight ? '✅ 判断精准！你已绕开这个认知盲点。' : '❌ 答错了——已自动收入下方【智能错题本】，建议立刻回看对应大课！'}</strong>
            <p class="study-text" style="margin-top:6px;">${h(q.exp)}</p>
          </div>
          <div class="kg-links-wrap" style="margin-top:10px;">
            ${btnFn('lesson/lesson' + q.lesson, `📖 回看第 ${q.lesson} 课深读 →`)}
            ${btnFn('quiz', '🎯 去打整套 8 题模拟考场')}
          </div>` : ''}`;
    }

    // 02 · 今日一雷 & 03 · 今日一辨 & 04 · 今日一词
    const microCards = [];
    if (set.bu) {
      microCards.push(`
        <div class="info-card tone-danger">
          <div class="info-kicker">02 · 今日一雷（1 分钟）· ${h(set.bu.market)} · ${h(set.bu.year)}</div>
          <h4>💣 ${h(set.bu.name)}（${h(set.bu.drop)}）</h4>
          <p class="study-text"><strong>🚩 核心事前红灯：</strong>${h(set.bu.redFlags[0])}</p>
          <p class="study-text" style="color:var(--primary);font-weight:600;">🛡️ 排雷铁律：${h(set.bu.rule)}</p>
          <div class="kg-links-wrap">${btnFn('blowups', '💣 打开暴雷博物馆看全案 →')}${btnFn('lesson/lesson' + set.bu.lesson, `📖 第 ${set.bu.lesson} 课`)}</div>
        </div>`);
    }
    if (set.deb && set.dk) {
      microCards.push(`
        <div class="info-card tone-gold">
          <div class="info-kicker">03 · 今日一辨（2 分钟）· 正反思维交锋</div>
          <h4>⚖️ ${h(set.deb.title)}</h4>
          <p class="study-text"><strong>正方：</strong>${h(set.deb.sides[0].stance)}</p>
          <p class="study-text"><strong>反方：</strong>${h(set.deb.sides[1].stance)}</p>
          <div class="kg-links-wrap">${btnFn('debate/' + set.dk, '⚔️ 进入正反交锋 →')}</div>
        </div>`);
    }
    if (set.term) {
      microCards.push(`
        <div class="info-card tone-primary">
          <div class="info-kicker">04 · 今日一词（1 分钟）· ${h(set.term.group)}</div>
          <h4>📚 ${h(set.term.name)}</h4>
          <p class="study-text">${h(set.term.summary)}</p>
          <div class="kg-links-wrap">${btnFn('term/' + set.term.id, '🔍 展开完整词条精读 →')}${btnFn('stockcheck', '🏥 用单股体检台实战')}</div>
        </div>`);
    }

    // 05 · 智能错题本专区
    const bankMap = new Map(set.bank.map(q => [q.id, q]));
    const displayIds = [...new Set([...mistakeIds, ...justCleared])];
    const mistakeItems = displayIds.map(qid => bankMap.get(qid)).filter(Boolean);
    const mistakesHtml = mistakeItems.length
      ? mistakeItems.map(q => {
          const rec = mistakes[q.id] || { count: 1 };
          const clearedNow = justCleared.has(q.id) && !mistakes[q.id];
          const picked = mistakeRetries[q.id];
          const tried = picked !== undefined;
          const hit = tried && picked === q.ans;
          return `
            <div class="study-stop mistake-card">
              <div class="blowup-top">
                <span class="blowup-tag ${clearedNow ? 'tag-mkt' : 'tag-type'}">${clearedNow ? '✅ 刚刚攻克已移出' : `曾错 ${rec.count || 1} 次`} · ${h(set.dims[q.dim] || '纯投资')}</span>
                ${clearedNow ? '' : `<button type="button" class="kg-link-chip" data-study="mistake-del/${q.id}">移出错题本</button>`}
              </div>
              <h4 style="margin:6px 0 10px;">${h(q.q)}</h4>
              <div class="scenario-options">${q.opts.map((opt, oi) => {
                let cls = 'choice-btn';
                if (tried) {
                  if (oi === q.ans) cls += ' selected';
                  else if (oi === picked) cls += ' dojo-wrong';
                }
                return `<button type="button" class="${cls}" data-study="mistake-try/${q.id}/${oi}">${String.fromCharCode(65 + oi)}. ${h(opt)}</button>`;
              }).join('')}</div>
              ${tried ? `
                <div class="highlight-box" style="margin-top:10px;">
                  <strong>${hit ? '🎉 彻底攻克！本题已自动从智能错题本清零，解析留存供复看：' : '⚠️ 还是踩坑了，仔细读一遍解析后再攻克它：'}</strong>
                  <p class="study-text" style="margin-top:5px;">${h(q.exp)}</p>
                </div>` : ''}
              <div class="kg-links-wrap" style="margin-top:10px;">
                ${btnFn('lesson/lesson' + q.lesson, `📖 回看第 ${q.lesson} 课`)}
              </div>
            </div>`;
        }).join('') + (mistakeIds.length ? wrapFn(btnFn('mistake-clear', '🧹 清空全部待攻克错题')) : '')
      : `<div class="highlight-box"><strong>✨ 恭喜！你的智能错题本目前干干净净（0 道待攻克）。</strong><p class="study-text" style="margin-top:6px;">平时在「⚡ 每日微练」或「🎯 模拟考场」中做错的任何题目，都会自动收录到这里，方便考前和睡前集中消灭盲点。</p></div>`;

    return headerFn(
      'daily',
      '⚡ 每日 5 分钟认知微练 & 智能错题本',
      '面对 150 堂大课不用有压力！每天只花 5 分钟完成“1 题情景测 + 1 宗暴雷警钟 + 1 组正反交锋 + 1 条投资核心词”，把正确的投资直觉一点点长进骨子里。',
      `今日日期：${today} · ${doneToday ? '✅ 今日已完成打卡' : '⏳ 今日待打卡'} · 连续 ${streak} 天`
    ) +
    sectionFn('00 · 每日精进火苗', '比单日狂学十小时更厉害的，是每天 5 分钟不间断',
      streakBar +
      wrapFn(
        primaryFn('daily-checkin', doneToday ? '✅ 今日已完成 5 分钟打卡（很棒！）' : '🔥 完成今日 5 分钟打卡') +
        btnFn('daily-shuffle', '🎲 再换一组加练') +
        btnFn('stockcheck', '🏥 单股全科体检台') +
        btnFn('backtest', '📈 回测沙盘')
      )
    ) +
    sectionFn('01 · 今日一测（1 分钟直觉校验）', '先选再看解析，做错自动记入下方智能错题本', quizHtml) +
    sectionFn('02–04 · 今日一雷 · 一辨 · 一词', '每天 4 分钟吸收三个最值钱的投资锚点', `<div class="daily-micro-grid">${microCards.join('')}</div>`) +
    sectionFn(`05 · 智能错题本（当前待攻克 ${mistakeIds.length} 题）`, '联动模拟考场与每日微练——错题重做答对即攻克清零', mistakesHtml);
  }

  // -------------------- 三、🏥 单股一键全科财报体检台（12 项年报数字 → SVG 五维雷达 + 诊断书） --------------------
  const STOCK_SAMPLES = [
    {
      id: 'moat_leader', label: '🟢 优质现金牛制造龙头',
      data: { name: '全链制造现金牛（教学样本）', mcap: 1500, equity: 340, profit: 75, profit3y: 110, fairPe: 25, cash: 190, interestInc: 4.5, debt: 95, ocf: 88, goodwill: 5, rdCapPct: 0, divYield: 3.6, netRepPct: 0.8, taxRate: 0 }
    },
    {
      id: 'tech_capex', label: '🟡 转型重投入科技巨头',
      data: { name: 'AI 重投入互联网巨头（教学样本）', mcap: 36000, equity: 9200, profit: 1900, profit3y: 2500, fairPe: 22, cash: 4200, interestInc: 110, debt: 3600, ocf: 2450, goodwill: 1900, rdCapPct: 6, divYield: 1.1, netRepPct: 0.4, taxRate: 20 }
    },
    {
      id: 'fraud_bomb', label: '🔴 存贷双高 + 商誉爆雷样本',
      data: { name: '存贷双高+商誉雷区（警示样本）', mcap: 420, equity: 160, profit: 26, profit3y: 32, fairPe: 20, cash: 193, interestInc: 1.67, debt: 140, ocf: 8, goodwill: 92, rdCapPct: 56, divYield: 0.4, netRepPct: -1.8, taxRate: 0 }
    },
    {
      id: 'hk_highdiv', label: '🔵 高息红筹港股样本（28% 税）',
      data: { name: '港股通高息红筹蓝筹（教学样本）', mcap: 2800, equity: 3400, profit: 320, profit3y: 350, fairPe: 12, cash: 950, interestInc: 24, debt: 1200, ocf: 370, goodwill: 60, rdCapPct: 2, divYield: 7.5, netRepPct: 0.5, taxRate: 28 }
    }
  ];

  function readStoredStock() {
    try {
      const raw = localStorage.getItem(STOCK_KEY);
      if (raw) return { ...STOCK_SAMPLES[0].data, ...JSON.parse(raw) };
    } catch {}
    return { ...STOCK_SAMPLES[0].data };
  }
  function saveStock(s) {
    try { localStorage.setItem(STOCK_KEY, JSON.stringify(s)); } catch {}
  }

  let stock = readStoredStock();

  function evaluateStock(s) {
    const mcap = Math.max(1, Number(s.mcap) || 0);
    const equity = Math.max(1, Number(s.equity) || 0);
    const profit = Number(s.profit) || 0;
    const profit3y = Number(s.profit3y) || 0;
    const fairPe = Math.max(5, Number(s.fairPe) || 20);
    const cash = Math.max(0, Number(s.cash) || 0);
    const interestInc = Math.max(0, Number(s.interestInc) || 0);
    const debt = Math.max(0, Number(s.debt) || 0);
    const ocf = Number(s.ocf) || 0;
    const goodwill = Math.max(0, Number(s.goodwill) || 0);
    const rdCapPct = Math.max(0, Number(s.rdCapPct) || 0);
    const divYield = Math.max(0, Number(s.divYield) || 0);
    const netRepPct = Number(s.netRepPct) || 0;
    const taxRate = Math.max(0, Math.min(40, Number(s.taxRate) || 0));

    // 1. 现金真伪与存贷双高
    const cashRate = cash > 0 ? (interestInc / cash) * 100 : 2.0;
    const debtToCash = cash > 0 ? debt / cash : (debt > 0 ? 5 : 0);
    const isDualHigh = cash >= 20 && debt >= 15 && debtToCash >= 0.55 && cashRate < 1.25;
    let cashScore = 92;
    let cashTone = 'good';
    let cashMsg = `货币资金利息率 ${cashRate.toFixed(2)}%，有息负债/现金 = ${(debtToCash * 100).toFixed(0)}%，现金质量健康。`;
    if (isDualHigh || (cash >= 10 && cashRate < 1.0 && debt > cash * 0.4)) {
      cashScore = 18;
      cashTone = 'danger';
      cashMsg = `🚨 触发【存贷双高致命红灯】！账面 ${cash} 亿现金年利息率仅 ${cashRate.toFixed(2)}%（<1.25%），同时背负 ${debt} 亿有息债务，高度警报现金受限、被归集挪用或造假！`;
    } else if (debt > cash * 1.5) {
      cashScore = 54;
      cashTone = 'warn';
      cashMsg = `⚠️ 净负债偏重（有息债 ${debt} 亿显著高于现金 ${cash} 亿），须按 EV 真实要价核算并排查利率与续贷压力。`;
    } else if (cash > 0 && cashRate < 1.3) {
      cashScore = 66;
      cashTone = 'warn';
      cashMsg = `⚠️ 货币资金利息率偏低（${cashRate.toFixed(2)}%），建议翻查附注确认是否存在大额受限资金或季末冲时点。`;
    }

    // 2. 盈利含金量（净现比 + 研发资本化）
    const ocfRatio = profit > 0 ? ocf / profit : (ocf > 0 ? 1 : 0);
    let earnScore = 90;
    let earnTone = 'good';
    if (profit <= 0) {
      earnScore = 25;
      earnTone = 'danger';
    } else if (ocfRatio < 0.7) {
      earnScore = 32;
      earnTone = 'danger';
    } else if (ocfRatio < 0.95) {
      earnScore = 68;
      earnTone = 'warn';
    }
    if (rdCapPct > 30) {
      earnScore = Math.max(15, earnScore - 30);
      earnTone = 'danger';
    } else if (rdCapPct > 15) {
      earnScore = Math.max(40, earnScore - 12);
      if (earnTone === 'good') earnTone = 'warn';
    }
    const earnMsg = profit <= 0
      ? `🔴 当期净利润为负（${profit} 亿），不具备稳健盈利估值底盘。`
      : `净现比（经营现金流÷净利）= ${ocfRatio.toFixed(2)}，研发资本化率 ${rdCapPct.toFixed(0)}%。` +
        (ocfRatio < 0.7 ? ' 🚨 严重低于 0.7 警戒线，纸面利润未变现！' : (rdCapPct > 30 ? ' 🚨 研发资本化率 >30%，高度疑似利润注水，请按 100% 费用化还原！' : ' 盈利含金量扎实。'));

    // 3. 资产洁净度（商誉占比 + 有形 ROE）
    const gwRatio = (goodwill / equity) * 100;
    const roe = (profit / equity) * 100;
    let assetScore = 92;
    let assetTone = 'good';
    if (gwRatio > 30) {
      assetScore = 24;
      assetTone = 'danger';
    } else if (gwRatio > 15) {
      assetScore = 66;
      assetTone = 'warn';
    }
    if (roe < 8) {
      assetScore = Math.max(20, assetScore - 18);
      if (assetTone === 'good') assetTone = 'warn';
    }
    const assetMsg = `商誉/净资产 = ${gwRatio.toFixed(1)}%（有形净资产 ${Math.max(0, equity - goodwill).toFixed(0)} 亿），当前 ROE ≈ ${roe.toFixed(1)}%。` +
      (gwRatio > 30 ? ' 🚨 突破 30% 商誉爆雷红线，严防并购减值大洗澡！' : (gwRatio > 15 ? ' ⚠️ 存在一定并购商誉，请逐笔排查对赌到期年份。' : ' 资产负债表洁净无商誉包袱。'));

    // 4. 真实要价 EV & 三年估值安全垫
    const netDebt = debt - cash;
    const ev = Math.max(1, mcap + netDebt);
    const pe = profit > 0 ? mcap / profit : 999;
    const evProfit = profit > 0 ? ev / profit : 999;
    const val3y = Math.max(0, profit3y * fairPe);
    const idealBuy = val3y * 0.5;
    const safetyGapPct = val3y > 0 ? ((val3y - mcap) / val3y) * 100 : -100;
    let valScore = 60;
    let valTone = 'warn';
    if (mcap <= idealBuy && profit3y > 0) {
      valScore = 96;
      valTone = 'good';
    } else if (mcap <= val3y * 0.72 && profit3y > 0) {
      valScore = 78;
      valTone = 'good';
    } else if (mcap > val3y * 1.05 || evProfit > fairPe * 1.4) {
      valScore = 28;
      valTone = 'danger';
    }
    if (ev > mcap * 1.35) valScore = Math.max(20, valScore - 18);
    const valMsg = `表面 PE ${pe >= 900 ? '亏损' : pe.toFixed(1) + 'x'} ｜ 真实要价 EV = ${ev.toFixed(0)} 亿（EV/净利 ${evProfit >= 900 ? '—' : evProfit.toFixed(1) + 'x'}）｜ 三年后合理市值 ${val3y.toFixed(0)} 亿，50% 安全垫理想买点 ≤ ${idealBuy.toFixed(0)} 亿（当前折价空间 ${safetyGapPct >= 0 ? '+' : ''}${safetyGapPct.toFixed(1)}%）。`;

    // 5. 股东真实到手回报（税后股息 + 净回购）
    const afterTaxDiv = divYield * (1 - taxRate / 100);
    const totalYield = afterTaxDiv + netRepPct;
    let retScore = 55;
    let retTone = 'warn';
    if (totalYield >= 5.0) { retScore = 95; retTone = 'good'; }
    else if (totalYield >= 3.0) { retScore = 78; retTone = 'good'; }
    else if (totalYield < 0.5 || netRepPct < -1.0) { retScore = 26; retTone = 'danger'; }
    const retMsg = `名义股息 ${divYield.toFixed(1)}%（按 ${taxRate}% 税后实得 ${afterTaxDiv.toFixed(2)}%）+ 扣 SBC 净回购 ${netRepPct >= 0 ? '+' : ''}${netRepPct.toFixed(1)}% = 真实综合股东回报 ${totalYield >= 0 ? '+' : ''}${totalYield.toFixed(2)}%/年。` +
      (netRepPct < -0.5 ? ' ⚠️ 股权激励持续净稀释老股东！' : '');

    // 致命红灯一票否决拦截
    const vetoes = [];
    if (cashTone === 'danger') vetoes.push('存贷双高/假现金警报');
    if (profit > 0 && ocfRatio < 0.7) vetoes.push('净现比 <0.7 纸面利润');
    if (gwRatio > 30) vetoes.push('商誉占比 >30% 爆雷红线');
    if (rdCapPct > 30) vetoes.push('研发资本化 >30% 利润注水');

    let totalScore = Math.round(cashScore * 0.25 + earnScore * 0.25 + assetScore * 0.15 + valScore * 0.20 + retScore * 0.15);
    if (vetoes.length) totalScore = Math.min(totalScore, 48);

    const grade = vetoes.length
      ? { badge: '🔴 D 级 · 触发一票否决红灯', color: 'var(--danger)', advice: `已触发 ${vetoes.length} 项致命排雷红灯（${vetoes.join(' / ')}），按知行纪律坚决放弃，严禁贪便宜抄底！` }
      : totalScore >= 85
        ? { badge: '🏆 S/A 级 · 优质击球区标的', color: 'var(--primary)', advice: '财务质地洁净、现金流扎实且赔率具备吸引力，可进入「📋 买入前十条检查清单」做最终定性确认与半凯利分批建仓！' }
        : totalScore >= 68
          ? { badge: '🟡 B 级 · 质地尚可 / 需等更好价格或核查黄灯', color: 'var(--gold-text)', advice: '无致命造假红灯，但存在部分估值安全垫不足或黄灯提示项，建议列入观察池耐心等待击球价或核清疑点。' }
          : { badge: '🟠 C 级 · 偏弱 / 缺乏安全边际', color: 'var(--danger)', advice: '综合得分偏低，暂不值得动用核心仓位。' };

    return {
      dims: [
        { name: '现金安全', score: cashScore, tone: cashTone, msg: cashMsg },
        { name: '盈利含金', score: earnScore, tone: earnTone, msg: earnMsg },
        { name: '资产洁净', score: assetScore, tone: assetTone, msg: assetMsg },
        { name: '估值赔率', score: valScore, tone: valTone, msg: valMsg },
        { name: '股东回报', score: retScore, tone: retTone, msg: retMsg }
      ],
      vetoes, totalScore, grade,
      ev, val3y, idealBuy, cashRate, ocfRatio, gwRatio, totalYield
    };
  }

  function renderRadarSvg(ev) {
    const cx = 180, cy = 144, R = 82;
    const angles = [-90, -18, 54, 126, 198].map(deg => (deg * Math.PI) / 180);
    const pt = (r, i) => [cx + r * Math.cos(angles[i]), cy + r * Math.sin(angles[i])];
    const poly = frac => angles.map((_, i) => pt(R * frac, i).map(n => n.toFixed(1)).join(',')).join(' ');
    const dataPoly = ev.dims.map((d, i) => pt(R * (Math.max(10, d.score) / 100), i).map(n => n.toFixed(1)).join(',')).join(' ');
    const fillCol = ev.vetoes.length ? 'rgba(224, 93, 93, 0.24)' : 'rgba(82, 183, 136, 0.26)';
    const strokeCol = ev.vetoes.length ? 'var(--danger)' : 'var(--primary)';

    const labels = ev.dims.map((d, i) => {
      const dist = (i === 1 || i === 4) ? R + 16 : R + 22;
      const [lx, ly] = pt(dist, i);
      const anchor = i === 0 ? 'middle' : (i === 1 || i === 2 ? 'start' : 'end');
      const dy = i === 0 ? -4 : (i === 2 || i === 3 ? 12 : 4);
      return `<text x="${lx.toFixed(1)}" y="${(ly + dy).toFixed(1)}" text-anchor="${anchor}" fill="var(--text)" font-size="12.5" font-weight="600">${d.name} ${d.score}</text>`;
    }).join('');

    const dots = ev.dims.map((d, i) => {
      const [dx, dy] = pt(R * (Math.max(10, d.score) / 100), i);
      return `<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="4.2" fill="${strokeCol}" stroke="var(--surface)" stroke-width="1.6" />`;
    }).join('');

    return `
      <svg viewBox="0 0 360 284" class="sc-radar-svg" role="img" aria-label="单股五维全科财报体检雷达图">
        ${[0.25, 0.5, 0.75, 1].map(f => `<polygon points="${poly(f)}" fill="none" stroke="var(--border)" stroke-width="1" />`).join('')}
        ${angles.map((_, i) => {
          const [x2, y2] = pt(R, i);
          return `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--border)" stroke-width="1" />`;
        }).join('')}
        <polygon points="${dataPoly}" fill="${fillCol}" stroke="${strokeCol}" stroke-width="2.5" stroke-linejoin="round" />
        ${dots}
        ${labels}
      </svg>`;
  }

  function buildStockMarkdown(s, ev) {
    return [
      `# 单股全科财报体检报告：${s.name || '未命名标的'}`,
      `> 体检日期：${todayStr(0)} ｜ 综合评分：**${ev.totalScore} / 100** ｜ 评级：**${ev.grade.badge}**`,
      '',
      '## 一、核心体检结论',
      ev.grade.advice,
      ev.vetoes.length ? `\n> 🚨 一票否决红灯：${ev.vetoes.join('、')}` : '',
      '',
      '## 二、五维量化诊断明细',
      ...ev.dims.map(d => {
        const icon = d.tone === 'good' ? '🟢' : (d.tone === 'warn' ? '🟡' : '🔴');
        return `- ${icon} **${d.name}（${d.score} 分）**：${d.msg}`;
      }),
      '',
      '## 三、原始录入年报核心数据',
      `- 总市值 ${s.mcap} 亿 ｜ 净资产 ${s.equity} 亿 ｜ 当年净利 ${s.profit} 亿 ｜ 3 年后预估净利 ${s.profit3y} 亿（合理 PE ${s.fairPe}x）`,
      `- 货币资金 ${s.cash} 亿（年利息收入 ${s.interestInc} 亿） ｜ 有息负债 ${s.debt} 亿 ｜ 经营现金流 ${s.ocf} 亿`,
      `- 商誉 ${s.goodwill} 亿 ｜ 研发资本化率 ${s.rdCapPct}% ｜ 名义股息 ${s.divYield}%（税档 ${s.taxRate}%） ｜ 净回购率 ${s.netRepPct}%`
    ].filter(Boolean).join('\n');
  }

  function renderStockResult(s, ev) {
    const itemsHtml = ev.dims.map(d => {
      const cls = d.tone === 'good' ? 'sc-tone-good' : (d.tone === 'warn' ? 'sc-tone-warn' : 'sc-tone-danger');
      const icon = d.tone === 'good' ? '🟢' : (d.tone === 'warn' ? '🟡' : '🔴');
      return `
        <div class="sc-diag-item ${cls}">
          <div class="sc-diag-head"><strong>${icon} ${d.name}</strong><span>${d.score} 分</span></div>
          <p>${h(d.msg)}</p>
        </div>`;
    }).join('');

    return `
      <div class="sc-result-grid">
        <div class="sc-radar-card">
          <div class="sc-score-pill" style="color:${ev.grade.color};">
            <span class="sc-score-big">${ev.totalScore}</span>
            <span class="sc-score-unit">/ 100 分</span>
          </div>
          <div class="sc-grade-badge" style="color:${ev.grade.color};">${h(ev.grade.badge)}</div>
          ${renderRadarSvg(ev)}
          <p class="study-text" style="text-align:left;margin-top:8px;">${h(ev.grade.advice)}</p>
        </div>
        <div class="sc-diag-list">${itemsHtml}</div>
      </div>`;
  }

  function renderStockCheck(headerFn, sectionFn, wrapFn, btnFn, primaryFn) {
    if (!stock || typeof stock !== 'object') stock = readStoredStock();
    const ev = evaluateStock(stock);
    const sampleBtns = `<div class="ui-seg-bar" role="group" aria-label="载入教学财报样本">
      <span class="ui-seg-prefix">快速载入样本：</span>
      ${STOCK_SAMPLES.map(sp =>
        `<button type="button" class="ui-seg-item ${stock.name === sp.data.name ? 'is-active' : ''}" data-study="sc-sample/${sp.id}">${sp.label}</button>`
      ).join('')}
    </div>`;

    const fields = [
      ['mcap', '当前总市值', '亿元', '0.1'],
      ['equity', '归母净资产', '亿元', '0.1'],
      ['profit', '当年归母净利润', '亿元', '0.1'],
      ['profit3y', '3 年后预估净利润', '亿元', '0.1'],
      ['fairPe', '合理估值 PE 倍数', '倍', '1'],
      ['cash', '账面货币资金', '亿元', '0.1'],
      ['interestInc', '全年利息收入', '亿元', '0.01'],
      ['debt', '有息负债总额', '亿元', '0.1'],
      ['ocf', '经营现金流净额', '亿元', '0.1'],
      ['goodwill', '账面商誉余额', '亿元', '0.1'],
      ['rdCapPct', '研发支出资本化率', '%', '1'],
      ['divYield', '名义现金股息率', '%', '0.1'],
      ['netRepPct', '扣 SBC 净回购率', '%', '0.1'],
      ['taxRate', '红利税率(0/20/28)', '%', '1']
    ];

    return headerFn(
      'stockcheck',
      '🏥 单股一键全科财报体检台',
      '把存贷双高、净现比、研发资本化、商誉占比、真实要价 EV、三年估值安全垫与税后净回购串成一张全科诊断表！填入 14 项年报关键数字，实时输出五维雷达与红黄绿灯报告。',
      `14 项硬核年报指标 · 五维 SVG 雷达 · 4 项致命红灯一票否决`
    ) +
    sectionFn('01 · 一键载入教学样本，或录入你正在研究的公司', '点一下对比“现金牛龙头”与“存贷双高+商誉雷区”的五维雷达剧烈反差',
      sampleBtns +
      `<div class="sc-name-row">
        <label for="sc-in-name" class="study-label">标的 / 公司名称</label>
        <input id="sc-in-name" class="kg-search" type="text" data-sc="name" value="${h(stock.name)}" placeholder="输入公司名称，例如：福耀玻璃 / 招商银行" />
      </div>
      <div class="sc-input-grid">${fields.map(([k, lbl, unit, step]) => `
        <label class="sc-field">
          <span class="sc-field-lbl">${lbl} <small>(${unit})</small></span>
          <input type="number" inputmode="decimal" step="${step}" value="${stock[k]}" data-sc="${k}" aria-label="${lbl}" />
        </label>`).join('')}
      </div>`
    ) +
    sectionFn('02 · 五维全科诊断书（实时联动更新）', '先排查 4 项致命一票否决红灯，再看三年估值安全垫与股东真实回报',
      `<div id="sc-result-mount">${renderStockResult(stock, ev)}</div>
      <div class="ui-action-bar">
        ${primaryFn('sc-to-journal', '📝 记入“我的猜想”长期跟踪 →')}
        <div class="ui-quiet-links">
          <button type="button" class="ui-text-action" data-study="sc-export">导出报告 (.md)</button>
          <span class="ui-dot">·</span>
          <button type="button" class="ui-text-action" data-study="sc-copy">复制全文</button>
          <span class="ui-dot">·</span>
          <button type="button" class="ui-text-action" data-study="checklist">继续过十条买前清单 →</button>
        </div>
      </div>`
    );
  }

  // -------------------- 四、统一事件分派 --------------------
  function handleClick(action, id, sub, rerender) {
    if (action === 'daily-ans') {
      const set = getTodaySet();
      if (!set.q || dailyQuizPick !== null) return true;
      const pick = Number(id);
      dailyQuizPick = pick;
      if (pick === set.q.ans) {
        window.InvestMistakes.resolveIfHit(set.q.id);
      } else {
        window.InvestMistakes.record(set.q.id, pick);
      }
      rerender();
      return true;
    }
    if (action === 'daily-checkin') {
      const today = todayStr(0);
      if (!dailyStore.dates.includes(today)) {
        dailyStore.dates.push(today);
        dailyStore.dates.sort();
        saveDaily(dailyStore);
        showToast(`🔥 打卡成功！已连续精进 ${calcStreak(dailyStore.dates)} 天！`);
      } else {
        showToast('今日已完成 5 分钟打卡，可点击「换一组加练」继续强化！');
      }
      rerender();
      return true;
    }
    if (action === 'daily-shuffle') {
      dailySeedOffset++;
      dailyQuizPick = null;
      rerender();
      showToast('已刷新一组全新 5 分钟认知微练！');
      return true;
    }
    if (action === 'mistake-try') {
      const pick = Number(sub);
      mistakeRetries[id] = pick;
      const bankData = dojo?.getBank?.() || { bank: [] };
      const q = bankData.bank.find(x => x.id === id);
      if (q && pick === q.ans) {
        window.InvestMistakes.remove(id);
        justCleared.add(id);
        showToast('🎉 答对攻克！已自动移出智能错题本 ✅');
      }
      rerender();
      return true;
    }
    if (action === 'mistake-del') {
      window.InvestMistakes.remove(id);
      justCleared.delete(id);
      delete mistakeRetries[id];
      rerender();
      showToast('已从智能错题本移除 ✅');
      return true;
    }
    if (action === 'mistake-clear') {
      window.InvestMistakes.clear();
      justCleared.clear();
      mistakeRetries = {};
      rerender();
      showToast('已清空智能错题本');
      return true;
    }
    if (action === 'sc-sample') {
      const sp = STOCK_SAMPLES.find(x => x.id === id);
      if (sp) {
        stock = { ...sp.data };
        saveStock(stock);
        rerender();
        showToast(`已载入「${sp.label}」财报数据并重算五维雷达`);
      }
      return true;
    }
    if (action === 'sc-export') {
      const md = buildStockMarkdown(stock, evaluateStock(stock));
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `全科财报体检-${(stock.name || '标的').replace(/[\\/:*?"<>|]/g, '_')}.md`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已导出单股全科财报体检报告 (.md)！');
      return true;
    }
    if (action === 'sc-copy') {
      const md = buildStockMarkdown(stock, evaluateStock(stock));
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(md).then(() => showToast('已复制体检报告 Markdown 到剪贴板！')).catch(() => showToast('复制失败，请点击导出按钮'));
      }
      return true;
    }
    if (action === 'sc-to-journal') {
      const ev = evaluateStock(stock);
      const md = buildStockMarkdown(stock, ev);
      if (typeof openDraft === 'function') {
        openDraft(md, ev.vetoes.length ? `核心红灯未消除前（${ev.vetoes[0]}）坚决不买。` : '若净现比跌破 0.8 或商誉/存贷出现异常则果断退出。');
      }
      return true;
    }
    return false;
  }

  function handleInput(el) {
    const key = el.dataset.sc;
    if (!key) return false;
    stock[key] = key === 'name' ? el.value : (el.value === '' ? 0 : Number(el.value));
    saveStock(stock);
    const mount = document.getElementById('sc-result-mount');
    if (mount) mount.innerHTML = renderStockResult(stock, evaluateStock(stock));
    return true;
  }

  function loadStock(customData) {
    if (!customData || typeof customData !== 'object') return;
    stock = { ...STOCK_SAMPLES[0].data, ...customData };
    saveStock(stock);
  }

  return {
    renderDaily,
    renderStockCheck,
    loadStock,
    handleClick,
    handleInput,
    getStreak: () => calcStreak(dailyStore.dates),
    getMistakeCount: () => window.InvestMistakes.count()
  };
}
