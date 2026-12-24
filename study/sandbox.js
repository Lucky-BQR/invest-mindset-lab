// ==================== 纯血投资沙盘与暴雷百科引擎：模拟仓位回测沙盘 + A/港/美股经典暴雷博物馆 (v17.0) ====================
function createInvestSandbox() {
  const h = escapeHtml;
  const BLOWUP_KEY = 'zhixing_invest_blowups_v1';

  // -------------------- 一、5 大经典历史阶段月度风格化回测剧本 --------------------
  // 注：用于交互式仓位与纪律演练，月度收益率序列还原对应历史阶段核心资产的真实波动、回撤幅度与关键节点特征
  // 每月数据格式：[进攻宽基成长%, 高息红利防御%, 长期利率债%, 现金弹药库%]
  const SCENARIOS = [
    {
      id: 'cn_21_24',
      name: '2021–2024 核心资产瓦解与红利崛起',
      badge: 'A股 48个月 · 极端分化',
      months: 48,
      summary: '高估成长股从 2021 年初抱团巅峰连跌三年腰斩（回撤超 50%），高股息红利逆势慢牛 +40%+，长债走牛；最后 2024 年 9 月政策转向暴涨。极度检验“资产相关性分散 + 机械再平衡”的威力！',
      events: [
        { m: 2, label: '21.02 抱团见顶' },
        { m: 16, label: '22.04 急跌冰点' },
        { m: 37, label: '24.02 微盘踩踏' },
        { m: 45, label: '24.09 政策急涨' }
      ],
      // 48 个月：[成长宽基, 高息红利, 长债, 现金]
      series: [
        [3.8, 0.8, -0.2, 0.2], [2.4, 2.2, -0.5, 0.2], [-7.6, 2.6, 0.7, 0.2], [2.1, -0.5, 0.6, 0.2],
        [3.4, 1.5, 0.4, 0.2], [-1.8, -1.2, 0.2, 0.2], [-8.5, -2.5, 1.4, 0.2], [-2.4, 4.2, 0.5, 0.2],
        [1.1, 3.6, -0.1, 0.2], [1.6, -2.2, 0.1, 0.2], [-1.9, -0.6, 0.7, 0.2], [1.8, 3.4, 0.6, 0.2],
        [-8.2, 1.2, 0.9, 0.2], [-1.5, 3.5, -0.4, 0.2], [-7.8, 2.1, 0.3, 0.2], [-6.4, -1.8, 0.2, 0.2],
        [3.2, 1.6, 0.5, 0.2], [8.5, 1.2, -0.6, 0.2], [-6.8, -2.4, 0.8, 0.2], [-3.2, 2.8, 0.7, 0.2],
        [-6.5, -1.5, -0.3, 0.2], [-7.2, -3.2, 0.5, 0.2], [7.8, 4.5, -1.1, 0.2], [0.8, -0.6, 0.4, 0.2],
        [6.4, 2.6, -0.2, 0.2], [-2.5, 1.8, 0.3, 0.2], [-1.4, 2.4, 0.5, 0.2], [-3.2, 4.6, 0.7, 0.2],
        [-5.6, -1.8, 0.8, 0.2], [1.2, 1.4, 0.3, 0.2], [2.8, 2.2, 0.2, 0.2], [-6.1, -1.2, 0.7, 0.2],
        [-2.8, 2.1, -0.4, 0.2], [-3.9, -1.4, 0.2, 0.2], [-2.2, 1.2, 0.4, 0.2], [-2.6, 2.4, 1.1, 0.2],
        [-7.5, 3.2, 1.2, 0.2], [8.6, 3.8, 0.8, 0.2], [-0.8, 1.5, 0.3, 0.2], [1.4, 3.1, -0.2, 0.2],
        [-1.8, 2.4, 0.6, 0.2], [-4.2, -0.8, 0.9, 0.2], [-2.1, -2.2, 1.1, 0.2], [-4.5, 0.6, 0.4, 0.2],
        [19.2, 7.8, -1.2, 0.2], [-3.4, -1.6, 0.6, 0.2], [1.2, 1.4, 1.1, 0.2], [-1.5, 3.6, 1.4, 0.2]
      ]
    },
    {
      id: 'cn_18_20',
      name: '2018–2020 去杠杆熊市 → 疫情黄金坑 → 大牛反转',
      badge: 'A股 36个月 · 深V定投试金石',
      months: 36,
      summary: '2018 全年去杠杆叠加贸易摩擦单边阴跌 -30%，2019 温和复苏，2020 年 3 月全球疫情恐慌砸出黄金坑，随后流动性宽松引爆结构大牛。最考验“大跌时能否坚持定投、绝不在地板割肉”！',
      events: [
        { m: 10, label: '18.10 质押爆仓底' },
        { m: 15, label: '19.03 春季躁动' },
        { m: 27, label: '20.03 疫情熔断坑' },
        { m: 31, label: '20.07 放量拉升' }
      ],
      series: [
        [4.2, 5.1, -0.4, 0.25], [-5.8, -3.2, 0.6, 0.25], [-3.1, -2.5, 0.9, 0.25], [-3.6, -1.2, 1.2, 0.25],
        [1.1, -0.8, -0.3, 0.25], [-7.8, -4.6, 0.8, 0.25], [-0.4, 2.1, 0.7, 0.25], [-5.4, -2.8, -0.2, 0.25],
        [2.4, 3.2, -0.3, 0.25], [-8.8, -4.2, 1.1, 0.25], [0.8, -1.2, 1.2, 0.25], [-4.8, -2.1, 0.9, 0.25],
        [5.8, 4.2, 0.6, 0.25], [14.2, 8.6, -0.5, 0.25], [5.4, 3.1, 0.3, 0.25], [0.6, 1.2, -1.1, 0.25],
        [-7.2, -3.8, 0.8, 0.25], [4.6, 2.5, 0.4, 0.25], [0.2, -0.9, 0.5, 0.25], [-1.2, -2.4, 0.7, 0.25],
        [0.4, 1.1, -0.4, 0.25], [1.8, 1.4, -0.6, 0.25], [-1.5, -1.2, 0.5, 0.25], [6.8, 4.6, 0.4, 0.25],
        [-2.4, -3.5, 1.4, 0.25], [-1.8, -2.2, 1.6, 0.25], [-7.4, -4.8, 1.2, 0.25], [6.2, 2.8, 0.9, 0.25],
        [-1.1, -1.6, -1.4, 0.25], [8.2, 2.4, -0.8, 0.25], [12.4, 5.8, -0.9, 0.25], [2.6, 1.5, -0.6, 0.25],
        [-5.2, -2.4, -0.2, 0.25], [2.2, 0.8, 0.1, 0.25], [5.4, 4.8, -0.5, 0.25], [5.1, 1.2, 0.8, 0.25]
      ]
    },
    {
      id: 'us_22_23',
      name: '2022–2023 暴力加息与“股债双杀”压力测试',
      badge: '美股 24个月 · 相关性反转',
      months: 24,
      summary: '2022 年高通胀引发激进加息，成长股暴跌 -33% 的同时长期美债罕见同步大跌 -24%，传统 60/40 与加杠杆风险平价同时遭重创；唯有高息防御与现金短债成为避风港，随后 2023 年成长股强力修复！',
      events: [
        { m: 3, label: '22.03 开启加息' },
        { m: 6, label: '22.06 股债双杀' },
        { m: 10, label: '22.10 通胀见顶' },
        { m: 17, label: '23.05 AI 领涨修复' }
      ],
      series: [
        [-8.6, -1.2, -3.8, 0.05], [-3.4, -0.8, -1.9, 0.05], [3.2, 2.6, -5.2, 0.08], [-12.4, -2.8, -6.8, 0.1],
        [-2.1, 1.6, 0.4, 0.12], [-8.8, -6.2, -1.8, 0.15], [11.6, 4.8, 2.6, 0.18], [-4.8, -2.4, -4.5, 0.22],
        [-10.2, -6.8, -6.4, 0.25], [4.2, 8.4, -4.2, 0.3], [4.6, 5.2, 5.1, 0.34], [-8.4, -3.1, -1.6, 0.36],
        [9.8, 2.4, 5.2, 0.38], [-1.2, -2.6, -4.1, 0.39], [6.4, 0.8, 4.4, 0.4], [0.6, 1.6, 0.5, 0.41],
        [5.8, -2.8, -2.4, 0.42], [6.5, 4.2, 0.2, 0.43], [3.8, 2.6, -1.8, 0.43], [-2.2, -1.8, -2.9, 0.44],
        [-5.6, -3.1, -6.2, 0.44], [-2.8, -2.2, -4.8, 0.44], [10.4, 5.2, 7.6, 0.44], [5.4, 3.8, 6.4, 0.44]
      ]
    },
    {
      id: 'cn_15_16',
      name: '2015 杠杆疯牛与三轮千股跌停股灾',
      badge: 'A股 24个月 · 极端泡沫防线',
      months: 24,
      summary: '上半年场外配资驱动半年翻倍狂潮，随后清查杠杆引发连续三轮股灾与 2016 初熔断腰斩。最残酷对照“机械再平衡高位自动落袋” vs “情绪组暴涨追高、股灾割肉”的天壤之别！',
      events: [
        { m: 6, label: '15.06 5178 杠杆顶' },
        { m: 8, label: '15.08 股灾2.0' },
        { m: 13, label: '16.01 熔断股灾3.0' },
        { m: 22, label: '16.10 蓝筹修复' }
      ],
      series: [
        [2.5, -1.8, 1.2, 0.3], [5.8, 2.4, 0.4, 0.3], [16.4, 10.2, -0.6, 0.3], [19.6, 15.8, 1.1, 0.3],
        [14.2, 2.1, 0.7, 0.3], [-9.4, -4.8, 0.5, 0.3], [-16.2, -11.4, 1.4, 0.3], [-14.8, -9.6, 0.9, 0.3],
        [-4.2, -3.2, 1.3, 0.3], [12.8, 6.4, 1.6, 0.3], [4.6, 1.2, -0.4, 0.3], [2.4, 2.8, 1.5, 0.3],
        [-22.6, -15.4, 0.6, 0.25], [-1.8, -0.8, 0.3, 0.25], [12.4, 8.6, 0.8, 0.25], [-2.2, -1.2, -0.7, 0.25],
        [-0.8, 0.6, 0.4, 0.25], [1.2, 1.4, 0.9, 0.25], [1.6, 3.2, 1.2, 0.25], [3.8, 3.6, 0.4, 0.25],
        [-2.4, -1.5, 0.5, 0.25], [2.8, 3.2, 0.6, 0.25], [3.6, 4.8, -1.8, 0.25], [-5.4, -2.8, -1.4, 0.25]
      ]
    },
    {
      id: 'glb_08_10',
      name: '2008–2010 全球次贷海啸与危机求生',
      badge: '全球 30个月 · 防御弹药库',
      months: 30,
      summary: '雷曼倒闭触发百年一遇金融海啸，权益单边腰斩 -52%，避险国债逆势暴涨 +22% 充当救命弹药库；随后 2009 年全球放水迎来史诗级深 V 反弹。',
      events: [
        { m: 3, label: '08.03 贝尔斯登' },
        { m: 9, label: '08.09 雷曼破产' },
        { m: 15, label: '09.03 世纪大底' },
        { m: 24, label: '09.12 强力修复' }
      ],
      series: [
        [-6.2, -4.1, 2.4, 0.3], [-3.6, -2.5, 1.2, 0.3], [-0.8, -0.4, 1.6, 0.25], [4.8, 3.4, -1.8, 0.25],
        [1.2, 0.8, -1.2, 0.25], [-8.6, -6.8, 1.4, 0.25], [-1.2, -0.5, 0.6, 0.2], [1.4, 1.1, 1.1, 0.2],
        [-9.4, -6.5, 2.6, 0.2], [-16.8, -11.8, 1.8, 0.15], [-7.5, -4.8, 8.2, 0.1], [0.8, 1.2, 7.6, 0.08],
        [-8.4, -6.2, -4.8, 0.05], [-10.6, -8.4, -1.2, 0.05], [8.6, 5.8, 2.4, 0.05], [9.4, 6.2, -3.2, 0.05],
        [5.4, 4.1, -2.6, 0.05], [0.2, 0.4, 0.8, 0.05], [7.5, 5.2, 0.6, 0.05], [3.4, 2.8, 1.4, 0.05],
        [3.6, 2.5, 1.2, 0.05], [-2.1, -1.4, -0.8, 0.05], [5.8, 4.4, 1.8, 0.05], [1.9, 1.5, -3.4, 0.05],
        [-3.6, -2.2, 2.6, 0.05], [3.1, 2.4, 0.4, 0.05], [5.9, 4.2, -1.2, 0.05], [1.6, 1.2, 1.8, 0.05],
        [-7.8, -5.4, 3.6, 0.05], [-5.2, -3.6, 2.8, 0.05]
      ]
    }
  ];

  const PRESETS = [
    { id: 'agg', label: '🔥 全攻激进 85/15/0/0', w: [85, 15, 0, 0] },
    { id: 'c6040', label: '⚖️ 经典股债 40/20/30/10', w: [40, 20, 30, 10] },
    { id: 'divbar', label: '🛡️ 红利防御 25/35/25/15', w: [25, 35, 25, 15] },
    { id: 'perm', label: '🏛️ 均衡四方 25/25/25/25', w: [25, 25, 25, 25] },
    { id: 'barbell', label: '💎 塔勒布杠铃 20/10/30/40', w: [20, 10, 30, 40] }
  ];

  const btState = {
    scenarioId: 'cn_21_24',
    w: [30, 30, 25, 15], // 进攻成长, 高息红利, 利率债, 现金弹药
    initial: 50,         // 初始资金（万元）
    monthly: 0.5,        // 每月定投（万元）
    rebal: 'rebal_6'     // rebal_6 | rebal_12 | drift
  };

  // 回测数学引擎：返回 3 条完整净值/回报率序列 + 关键统计指标
  function runSimulation() {
    const sc = SCENARIOS.find(s => s.id === btState.scenarioId) || SCENARIOS[0];
    const wSum = btState.w.reduce((a, b) => a + b, 0);
    const normW = wSum > 0 ? btState.w.map(v => v / wSum) : [0.25, 0.25, 0.25, 0.25];
    const initCap = btState.initial;
    const dca = btState.monthly;
    const rebalStep = btState.rebal === 'rebal_6' ? 6 : (btState.rebal === 'rebal_12' ? 12 : 9999);

    // 1. 你的纪律组合
    let buckets = normW.map(w => initCap * w);
    // 2. 纯进攻权益基准（100% 满仓成长）
    let eqBench = initCap;
    // 3. 人性情绪对照组（还原散户真实“短视追涨 + 阴跌割肉 + 换手摩擦”行为）
    // 起点与用户同等资金，但随过去 3 个月动量情绪化大幅折腾仓位
    let emoBuckets = [initCap * 0.65, initCap * 0.15, initCap * 0.10, initCap * 0.10];
    let emoPeakUnit = 1.0;
    let emoUnit = 1.0;
    let emoPanicked = false;
    let emoEvents = [];
    const eqHist = []; // 追踪近 3 个月进攻权益单月涨幅

    // 追踪时间加权单位净值（消除定投金额干扰，精准算最大回撤和年化收益）
    let userUnit = 1.0;
    let benchUnit = 1.0;

    let invested = initCap;
    const userPts = [1.0];
    const benchPts = [1.0];
    const emoPts = [1.0];
    let rebalCount = 0;

    // 统计指标辅助
    const calcStats = (units) => {
      let peak = units[0];
      let maxDD = 0;
      let curUnder = 0;
      let maxUnder = 0;
      for (let i = 1; i < units.length; i++) {
        if (units[i] >= peak) {
          peak = units[i];
          curUnder = 0;
        } else {
          curUnder++;
          if (curUnder > maxUnder) maxUnder = curUnder;
          const dd = (peak - units[i]) / peak;
          if (dd > maxDD) maxDD = dd;
        }
      }
      const totalRet = (units[units.length - 1] - 1) * 100;
      const years = sc.series.length / 12;
      const cagr = (Math.pow(Math.max(0.01, units[units.length - 1]), 1 / years) - 1) * 100;
      const calmar = maxDD > 0.001 ? (cagr / (maxDD * 100)) : 9.99;
      return { totalRet, cagr, maxDD: maxDD * 100, maxUnder, calmar };
    };

    sc.series.forEach((rets, idx) => {
      const m = idx + 1;
      const mults = rets.map(r => 1 + r / 100);
      eqHist.push(rets[0]);

      // 计算当月前总值，用于时间加权单位净值
      const userBefore = buckets.reduce((a, b) => a + b, 0);
      buckets = buckets.map((v, j) => v * mults[j]);
      const userAfter = buckets.reduce((a, b) => a + b, 0);
      if (userBefore > 0) userUnit *= (userAfter / userBefore);

      // 基准
      eqBench = eqBench * mults[0];
      benchUnit *= mults[0];

      // 情绪组收益计算
      const emoBefore = emoBuckets.reduce((a, b) => a + b, 0);
      emoBuckets = emoBuckets.map((v, j) => v * mults[j]);
      const emoAfter = emoBuckets.reduce((a, b) => a + b, 0);
      if (emoBefore > 0) emoUnit *= (emoAfter / emoBefore);

      // 每月定投注入
      if (dca > 0) {
        invested += dca;
        buckets = buckets.map((v, j) => v + dca * normW[j]);
        eqBench += dca;
        // 情绪组：恐慌期停投全部攒成现金，亢奋期全冲进攻热点
        if (emoPanicked) emoBuckets[3] += dca;
        else emoBuckets[0] += dca;
      }

      // 纪律组：定期机械再平衡
      if (m % rebalStep === 0 && m < sc.series.length) {
        const tot = buckets.reduce((a, b) => a + b, 0);
        buckets = normW.map(w => tot * w);
        rebalCount++;
      }

      // 情绪组人性行为模拟（短视外推追涨 + 回撤/阴跌恐慌割肉 + 0.4% 高换手摩擦）：
      const roll3 = eqHist.slice(-3).reduce((acc, r) => acc * (1 + r / 100), 1) - 1;
      if (emoUnit > emoPeakUnit) emoPeakUnit = emoUnit;
      const curDD = (emoPeakUnit - emoUnit) / emoPeakUnit;

      // ① 暴涨/连涨 FOMO 追高：单月暴涨 ≥10% 或近 3 个月大涨 ≥14% 时，散户急不可耐满仓追热点
      if ((rets[0] >= 10 || roll3 >= 0.14) && (emoBuckets[0] / emoAfter) < 0.80) {
        const tot = emoBuckets.reduce((a, b) => a + b, 0) * 0.996;
        emoBuckets = [tot * 0.88, tot * 0.06, 0, tot * 0.06];
        emoUnit *= 0.996;
        emoPanicked = false;
        emoPeakUnit = emoUnit;
        emoEvents.push(`第 ${m} 月暴涨踏空焦虑 → 高位追仓至 88% 热点进攻仓`);
      }
      // ② 恐慌割肉杀跌：自高点回撤 ≥13% 或近 3 个月连续暴跌 ≤-13% 时崩溃斩仓、停投躲进现金
      else if (!emoPanicked && (curDD >= 0.13 || roll3 <= -0.13)) {
        const tot = emoBuckets.reduce((a, b) => a + b, 0) * 0.996;
        emoBuckets = [tot * 0.12, tot * 0.08, tot * 0.10, tot * 0.70];
        emoUnit *= 0.996;
        emoPanicked = true;
        emoEvents.push(`第 ${m} 月连跌/回撤破防 → 恐慌割肉砍仓并暂停定投`);
      }

      userPts.push(userUnit);
      benchPts.push(benchUnit);
      emoPts.push(emoUnit);
    });

    const userFinal = buckets.reduce((a, b) => a + b, 0);
    const benchFinal = eqBench;
    const emoFinal = emoBuckets.reduce((a, b) => a + b, 0);
    const userStat = calcStats(userPts);
    const benchStat = calcStats(benchPts);
    const emoStat = calcStats(emoPts);

    return {
      sc, normW, wSum, invested, rebalCount,
      userFinal, benchFinal, emoFinal,
      userPts, benchPts, emoPts,
      userStat, benchStat, emoStat,
      emoEvents: emoEvents.slice(0, 3)
    };
  }

  function renderSvgChart(sim) {
    const W = 720, H = 308;
    const padL = 52, padR = 24, padT = 44, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const n = sim.userPts.length - 1;

    const allVals = [...sim.userPts, ...sim.benchPts, ...sim.emoPts];
    let minV = Math.min(...allVals, 0.85);
    let maxV = Math.max(...allVals, 1.15);
    const span = Math.max(0.2, maxV - minV);
    minV = Math.max(0.2, minV - span * 0.08);
    maxV = maxV + span * 0.16;

    const xOf = i => padL + (i / n) * plotW;
    const yOf = v => padT + (1 - (v - minV) / (maxV - minV)) * plotH;
    const pathOf = pts => pts.map((v, i) => `${i === 0 ? 'M' : 'L'}${xOf(i).toFixed(1)},${yOf(v).toFixed(1)}`).join(' ');

    // 水平参考网格线（4–5 条）
    const gridLines = [];
    const steps = 4;
    for (let k = 0; k <= steps; k++) {
      const val = minV + (maxV - minV) * (k / steps);
      const y = yOf(val);
      const pct = Math.round((val - 1) * 100);
      gridLines.push(`
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="var(--border)" stroke-dasharray="${k === 0 ? '' : '3 4'}" stroke-width="1" />
        <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" fill="var(--text-light)" font-size="11">${pct >= 0 ? '+' : ''}${pct}%</text>
      `);
    }

    // 0% 基准线
    const yZero = yOf(1.0);
    const zeroLine = (1.0 >= minV && 1.0 <= maxV)
      ? `<line x1="${padL}" y1="${yZero.toFixed(1)}" x2="${W - padR}" y2="${yZero.toFixed(1)}" stroke="var(--border-strong)" stroke-width="1.2" />`
      : '';

    // 历史关键事件标注竖线（统一悬浮在绘图区顶部安全带内，绝不压到折线）
    const eventMarks = sim.sc.events.map((ev, idx) => {
      const ratio = Math.min(n, ev.m) / n;
      const x = xOf(Math.min(n, ev.m));
      const labelY = idx % 2 === 0 ? 15 : 31;
      const anchor = ratio > 0.85 ? 'end' : (ratio < 0.12 ? 'start' : 'middle');
      return `
        <line x1="${x.toFixed(1)}" y1="${padT - 4}" x2="${x.toFixed(1)}" y2="${H - padB}" stroke="var(--gold)" stroke-opacity="0.32" stroke-dasharray="2 3" />
        <text x="${x.toFixed(1)}" y="${labelY}" text-anchor="${anchor}" fill="var(--gold-text)" font-size="11" font-weight="600">${h(ev.label)}</text>
      `;
    }).join('');

    // 你的纪律组合下方微光渐变面积
    const userPath = pathOf(sim.userPts);
    const userArea = `${userPath} L${xOf(n).toFixed(1)},${(H - padB).toFixed(1)} L${xOf(0).toFixed(1)},${(H - padB).toFixed(1)} Z`;

    // 横轴月份刻度
    const xTicks = [0, Math.round(n * 0.25), Math.round(n * 0.5), Math.round(n * 0.75), n].map(m =>
      `<text x="${xOf(m).toFixed(1)}" y="${H - 10}" text-anchor="middle" fill="var(--text-light)" font-size="11">第 ${m} 月</text>`
    ).join('');

    const endUserY = yOf(sim.userPts[n]);
    const endBenchY = yOf(sim.benchPts[n]);
    const endEmoY = yOf(sim.emoPts[n]);

    return `
      <div class="bt-chart-wrap">
        <div class="bt-legend">
          <span><i class="bt-dot bt-dot-user"></i>你的纪律组合（${sim.userStat.totalRet >= 0 ? '+' : ''}${sim.userStat.totalRet.toFixed(1)}%）</span>
          <span><i class="bt-dot bt-dot-bench"></i>纯进攻满仓基准（${sim.benchStat.totalRet >= 0 ? '+' : ''}${sim.benchStat.totalRet.toFixed(1)}%）</span>
          <span><i class="bt-dot bt-dot-emo"></i>人性追涨杀跌对照组（${sim.emoStat.totalRet >= 0 ? '+' : ''}${sim.emoStat.totalRet.toFixed(1)}%）</span>
        </div>
        <svg viewBox="0 0 ${W} ${H}" class="bt-svg" role="img" aria-label="模拟仓位回测净值对比曲线">
          <defs>
            <linearGradient id="btUserGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#52B788" stop-opacity="0.28" />
              <stop offset="100%" stop-color="#52B788" stop-opacity="0.01" />
            </linearGradient>
          </defs>
          ${gridLines.join('')}
          ${zeroLine}
          ${eventMarks}
          <path d="${userArea}" fill="url(#btUserGrad)" />
          <path d="${pathOf(sim.benchPts)}" fill="none" stroke="var(--text-light)" stroke-width="1.8" stroke-dasharray="5 4" />
          <path d="${pathOf(sim.emoPts)}" fill="none" stroke="var(--danger)" stroke-width="2" stroke-dasharray="3 3" />
          <path d="${userPath}" fill="none" stroke="var(--primary)" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" />
          <circle cx="${xOf(n).toFixed(1)}" cy="${endBenchY.toFixed(1)}" r="3.5" fill="var(--text-light)" />
          <circle cx="${xOf(n).toFixed(1)}" cy="${endEmoY.toFixed(1)}" r="3.8" fill="var(--danger)" />
          <circle cx="${xOf(n).toFixed(1)}" cy="${endUserY.toFixed(1)}" r="4.8" fill="var(--primary)" stroke="var(--surface)" stroke-width="2" />
          ${xTicks}
        </svg>
      </div>`;
  }

  function mentorDiagnosis(sim) {
    const diffEmo = sim.userFinal - sim.emoFinal;
    const eqShare = (sim.normW[0] + sim.normW[1]) * 100;
    const notes = [];
    if (sim.userStat.maxDD <= 15) {
      notes.push(`🛡️ **顶级抗跌睡得香**：本剧本下组合最大回撤仅 **-${sim.userStat.maxDD.toFixed(1)}%**（远低于纯进攻基准的 -${sim.benchStat.maxDD.toFixed(1)}%），完全不会触发心理崩溃斩仓线！`);
    } else if (sim.userStat.maxDD <= 28) {
      notes.push(`⚖️ **进退平衡型结构**：组合最大回撤 **-${sim.userStat.maxDD.toFixed(1)}%**，水下最长煎熬 **${sim.userStat.maxUnder} 个月**，只要使用 5 年闲钱并严守纪律即可稳健穿越周期。`);
    } else {
      notes.push(`⚠️ **高波动颠簸预警**：你的组合权益暴露达 ${eqShare.toFixed(0)}%，最大回撤深达 **-${sim.userStat.maxDD.toFixed(1)}%**（水下煎熬 ${sim.userStat.maxUnder} 个月）！扪心自问：真金白银浮亏这么多时，你真能扛住不在地板割肉吗？`);
    }
    if (diffEmo > 0.5) {
      notes.push(`🏆 **纪律红利变现**：同样的资金和起跑线，仅仅靠“不追高、不恐慌割肉 + ${btState.rebal === 'drift' ? '拿得住' : '机械再平衡'}”，你比情绪化追涨杀跌的自己多赚了 **+${diffEmo.toFixed(1)} 万元**（单位净值领先 ${(sim.userStat.totalRet - sim.emoStat.totalRet).toFixed(1)} 个百分点）！`);
    } else {
      notes.push(`💡 **再试一试极端剧本**：当前参数下情绪组未触发剧烈割肉，试着切换到「2015 杠杆疯牛股灾」或「2021–2024 核心资产瓦解」，亲眼见证纪律护栏如何救命！`);
    }
    if (btState.scenarioId === 'us_22_23' && sim.normW[2] >= 0.35) {
      notes.push(`🔥 **2022 股债双杀警示**：你给长债配了 ${(sim.normW[2] * 100).toFixed(0)}%，在高通胀加息期股债相关性由负转正，传统股债对冲局部失灵——提升高息价值/现金短债占比能显著减轻双杀冲击！`);
    }
    if (sim.emoEvents.length) {
      notes.push(`📉 **情绪对照组犯错实录**：${sim.emoEvents.join(' → ')}。`);
    }
    return notes;
  }

  function renderBacktest(headerFn, sectionFn, wrapFn, btnFn) {
    const sim = runSimulation();
    const wSum = sim.wSum;
    const sumWarn = wSum === 100
      ? `✅ 当前配置合计正好 100%（权益暴露 ${btState.w[0] + btState.w[1]}% ／ 固收现金防守 ${btState.w[2] + btState.w[3]}%）`
      : `⚠️ 当前配置合计 ${wSum}%（建议微调至 100%，引擎已自动按比例归一化模拟）`;

    const scOpts = SCENARIOS.map(s =>
      `<option value="${s.id}" ${s.id === btState.scenarioId ? 'selected' : ''}>${h(s.name)}</option>`
    ).join('');
    const scenarioBtns = `<div class="deck-select-wrap" style="margin-bottom:10px;"><select class="deck-select" data-study-jump="bt-sc" aria-label="选择历史极端压力剧本">${scOpts}</select></div>`;

    const presetBtns = PRESETS.map(p =>
      `<button type="button" class="kg-link-chip" data-study="bt-preset/${p.id}">${h(p.label)}</button>`
    ).join('');

    const rebalBtns = [
      ['rebal_6', '⚖️ 每半年机械再平衡'],
      ['rebal_12', '📅 每年底机械再平衡'],
      ['drift', '🛌 不调仓任其漂移']
    ].map(([k, lbl]) =>
      `<button type="button" class="kg-link-chip ${btState.rebal === k ? 'study-current' : ''}" data-study="bt-rebal/${k}">${lbl}</button>`
    ).join('');

    const slidersMeta = [
      ['bt-w-0', '⚔️ 进攻宽基 / 成长仓', 0, 100, 5, btState.w[0], '%'],
      ['bt-w-1', '🛡️ 高息红利 / 价值防御', 0, 100, 5, btState.w[1], '%'],
      ['bt-w-2', '🏛️ 长期利率债对冲仓', 0, 100, 5, btState.w[2], '%'],
      ['bt-w-3', '💵 现金 / 短债弹药库', 0, 100, 5, btState.w[3], '%'],
      ['bt-init', '💰 初始投入本金', 10, 200, 10, btState.initial, ' 万'],
      ['bt-dca', '📆 每月坚持定投金额', 0, 5, 0.5, btState.monthly, ' 万/月']
    ];

    const diffMoney = sim.userFinal - sim.emoFinal;
    const totalProfit = sim.userFinal - sim.invested;
    const profitPct = (totalProfit / sim.invested) * 100;

    return headerFn(
      'backtest',
      '📈 穿越牛熊仓位回测演练场',
      '别等真金白银亏掉 40% 才测试自己的风险承受力！在这里自选 5 大历史极端剧本、自由配置股债红利现金比例与定投，同屏直击「机械纪律再平衡」与「人性追涨杀跌」的残酷收益剪刀差。',
      `5 大极端牛熊剧本 · 3 条曲线同屏对比 · 实时计算最大回撤与水下煎熬月数`
    ) +
    sectionFn('01 · 选择历史极端压力剧本', '挑一场历史上最折磨人性的周期来压力测试',
      wrapFn(scenarioBtns) +
      `<div class="highlight-box" style="margin-top:12px;">
        <strong>${h(sim.sc.name)}（${h(sim.sc.badge)}）</strong>
        <p class="study-text" style="margin-top:6px;">${h(sim.sc.summary)}</p>
      </div>`
    ) +
    sectionFn('02 · 配置你的仓位阵型与纪律策略', '支持一键套用大师阵型，或微调 4 大资产权重与每月定投',
      `<div style="margin-bottom:10px;"><span class="study-hint">快捷阵型预设：</span></div>` +
      wrapFn(presetBtns) +
      `<div class="controls-grid cols-2" style="margin-top:14px;">${slidersMeta.map(([id, label, min, max, step, val, unit]) => `
        <label class="control-item">
          <span class="control-top">${label}<span class="control-val"><span id="${id}-val">${val}</span>${unit}</span></span>
          <input type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-bt="${id}" aria-label="${label}">
        </label>`).join('')}
      </div>
      <div class="study-hint" id="bt-sum-hint" style="margin:8px 0 12px;color:${wSum === 100 ? 'var(--primary)' : 'var(--danger)'};font-weight:600;">${sumWarn}</div>
      <div style="margin-bottom:8px;"><span class="study-hint">调仓纪律模式：</span></div>` +
      wrapFn(rebalBtns)
    ) +
    sectionFn('03 · 实时回测净值曲线与导师压力诊断', '绿线（你的纪律）vs 灰虚线（满仓基准）vs 红虚线（人性追涨杀跌）',
      `<div id="bt-output-mount">${renderBacktestOutput(sim, totalProfit, profitPct, diffMoney)}</div>` +
      `<p class="study-hint" style="margin-top:10px;">说明：沙盘基于对应历史阶段月度风格化特征仿真，不代表未来收益承诺；核心价值在于提前体验最大回撤深度、水下煎熬时长与纪律再平衡的反人性意义。</p>` +
      wrapFn(
        btnFn('lesson/lesson145', '📖 第 145 课：凯利公式与半凯利') +
        btnFn('lesson/lesson146', '📖 第 146 课：定投、再平衡与估值锚') +
        btnFn('lesson/lesson147', '📖 第 147 课：警惕回测过拟合陷阱') +
        btnFn('tools', '🎲 去算凯利仓位上限 →')
      )
    );
  }

  function renderBacktestOutput(sim, totalProfit, profitPct, diffMoney) {
    const diagHtml = mentorDiagnosis(sim).map(line =>
      `<li>${line.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</li>`
    ).join('');
    return `
      ${renderSvgChart(sim)}
      <div class="bt-kpi-grid">
        <div class="bt-kpi-card">
          <span class="bt-kpi-lbl">期末总资产（总投入 ${sim.invested.toFixed(1)} 万）</span>
          <strong class="bt-kpi-val" style="color:var(--primary);">${sim.userFinal.toFixed(1)} 万</strong>
          <span class="bt-kpi-sub">盈亏 ${totalProfit >= 0 ? '+' : ''}${totalProfit.toFixed(1)} 万（${profitPct >= 0 ? '+' : ''}${profitPct.toFixed(1)}%）</span>
        </div>
        <div class="bt-kpi-card">
          <span class="bt-kpi-lbl">时间加权年化复利（CAGR）</span>
          <strong class="bt-kpi-val">${sim.userStat.cagr >= 0 ? '+' : ''}${sim.userStat.cagr.toFixed(1)}%</strong>
          <span class="bt-kpi-sub">基准年化 ${sim.benchStat.cagr >= 0 ? '+' : ''}${sim.benchStat.cagr.toFixed(1)}% ｜ 再平衡 ${sim.rebalCount} 次</span>
        </div>
        <div class="bt-kpi-card">
          <span class="bt-kpi-lbl">最大回撤（MDD）与水下煎熬</span>
          <strong class="bt-kpi-val" style="color:${sim.userStat.maxDD > 28 ? 'var(--danger)' : 'var(--gold-text)'};">-${sim.userStat.maxDD.toFixed(1)}%</strong>
          <span class="bt-kpi-sub">基准 -${sim.benchStat.maxDD.toFixed(1)}% ｜ 最长套牢 ${sim.userStat.maxUnder} 个月</span>
        </div>
        <div class="bt-kpi-card">
          <span class="bt-kpi-lbl">纪律相对“追涨杀跌”多赚</span>
          <strong class="bt-kpi-val" style="color:${diffMoney >= 0 ? 'var(--primary)' : 'var(--danger)'};">${diffMoney >= 0 ? '+' : ''}${diffMoney.toFixed(1)} 万</strong>
          <span class="bt-kpi-sub">情绪组期末 ${sim.emoFinal.toFixed(1)} 万（回撤 -${sim.emoStat.maxDD.toFixed(1)}%）</span>
        </div>
      </div>
      <div class="highlight-box" style="margin-top:14px;">
        <strong>🧭 沙盘压力诊断报告</strong>
        <ul class="bt-diag-list">${diagHtml}</ul>
      </div>
    `;
  }

  // -------------------- 二、A/港/美股历史经典暴雷博物馆（12 宗法医解剖全案） --------------------
  const BLOWUPS = [
    {
      id: 'kangmei', name: '康美药业', market: 'A股', type: '财务造假', year: '2019',
      peak: '峰值市值 ~1,390 亿', drop: '最大跌幅 -93% · 重整',
      summary: 'A 股史上最震撼的“300 亿货币资金一夜蒸发”案：2016–2018 连续三年系统性伪造银行回单与定期存单，虚增货币资金高达 887 亿元（巅峰单年 300 亿），同时虚增中药材存货与营业收入。',
      redFlags: [
        '典型【存贷双高】：2018Q3 账面号称躺着 377 亿现金，同时却背着 347 亿有息负债并频繁高息发债融资',
        '货币资金利息率异常：账面超 300 亿现金，年利息收入仅 2.6 亿（收益率不到 0.8%，远低于正常协定存款）',
        '存货奇高且难以实物盘点：消耗性生物/中药材存货从几十亿暴涨至 184 亿，周转天数持续恶化',
        '大股东高比例股权质押（近 99%）且在建工程长期挂账不转固'
      ],
      timeline: [
        '2018.10 媒体质疑“存贷双高”与大股东质押风险，股价接连跌停',
        '2018.12 证监会正式立案调查',
        '2019.04 一纸《前期会计差错更正》公告承认“多计货币资金 299.44 亿元”，震惊全市场',
        '2021.11 广州中院一审判赔 5.2 万名投资者 24.59 亿元，开启 A 股集体诉讼新纪元'
      ],
      illusion: '暴雷前许多投资者迷信“千亿中药白马龙头 + 账面 300 亿现金怎么可能假 + 跌了一半 PE 不到 15 倍好便宜”，疯狂左侧接飞刀。',
      rule: '只要见到“存贷双高 + 现金利息率 <1% + 难以盘点的巨额存货”，无论白马光环多亮，直接一票否决！',
      lesson: 139, tool: 'maaudit'
    },
    {
      id: 'kangdexin', name: '康得新', market: 'A股', type: '财务造假', year: '2019',
      peak: '峰值市值 ~945 亿', drop: '退市归零 -99%+',
      summary: '昔日千亿光学膜“白马股王”，账面赫然躺着 150 亿元货币资金，却连区区 10 亿元超短融债券都违约还不上！真相是 122 亿元资金被大股东通过《现金管理合作协议》暗中归集挪用，且四年虚增利润 119 亿元。',
      redFlags: [
        '极端【存贷双高】：2017 年报货币资金 185 亿 + 理财 8.5 亿 = 193 亿，同时背负 140 亿有息负债；年利息支出 5.77 亿（~5%）vs 利息收入仅 1.67 亿（~1%），一借一存年净损约 4 亿',
        '账面现金余额为 0 的“联动归集”陷阱：北京银行西单支行网银显示余额与可用余额存在重大差异，122 亿被大股东集团资金池归集挪用',
        '境外销售收入离奇暴增、毛利率远超全球光学膜龙头 3M，却连年需要外部融资输血',
        '实控人持股质押率高达 99% 以上，筹资现金流长期靠借新还旧维系'
      ],
      timeline: [
        '2018.06 市场质疑大股东高质押与存贷双高，深交所连发问询函',
        '2019.01 账面 150 亿现金却对 10 亿超短融违约，随后 5 亿再违约',
        '2019.04 北京银行回函确认上市公司账户“应计余额 122 亿、实际余额 0 元”',
        '2021.05 正式摘牌退市，13 万户股东血本无归'
      ],
      illusion: '第一次违约时仍有人幻想“只是临时流动性周转不开，光学膜技术世界第一、跌成 3 元肯定有国资救场”，结果一路拿到退市清零。',
      rule: '账面巨额现金却借高息债 + 债券违约 = 100% 实锤资金造假或挪用，发现瞬间清仓绝不赌白衣骑士！',
      lesson: 139, tool: 'maaudit'
    },
    {
      id: 'luckin', name: '瑞幸咖啡', market: '美股', type: '财务造假', year: '2020',
      peak: '峰值市值 ~125 亿美元', drop: '单日暴跌 -80% · 粉单退市',
      summary: '2019 年仅用 18 个月创造最快美股 IPO 神话，随后被浑水转发的 89 页匿名草根调研报告精准扒皮：通过大额跳号小票与虚假团购券，在 2019Q2–Q4 累计伪造 22 亿元人民币交易流水！',
      redFlags: [
        '草根验证彻底打脸财报：调查团队雇佣 92 名全职 + 1,418 名兼职蹲守 981 个门店录下 11,260 小时录像，发现日均单店销量比财报虚高 69%–88%',
        '小票订单号跳号异常 + 单笔客单价从 1.14 件被注水到 1.38 件，靠巨额广告费回流虚增营收',
        '疯狂补贴换增速（单杯净亏）却靠“中国星巴克”资本叙事半年暴涨 200%',
        '上市不到一年核心高管即大规模质押股票套现近半流通股比例'
      ],
      timeline: [
        '2020.01.31 浑水公开 89 页匿名做空报告，瑞幸次日强硬否认“毫无依据”',
        '2020.04.02 公司自爆内部调查确认 COO 等人伪造 22 亿元交易，盘前暴跌 -85%',
        '2020.06.29 纳斯达克强制摘牌转入粉单市场（OTC）',
        '注：后经大钲资本接管彻底换血、真刀真枪跑出 2 万家盈利门店才实现涅槃重生'
      ],
      illusion: '2020 年 2 月公司严词否认做空报告后股价一度反弹回 40 美元，大批散户坚信“做空机构恶意抹黑中国品牌”重仓抄底，两个月后单日蒸发八成。',
      rule: '面对证据链极其扎实（录像/小票/海关数据）的做空报告，绝不可用情绪或立场替代验证；商业模型未跑通盈利前的疯狂扩张往往滋生造假！',
      lesson: 141, tool: 'maaudit'
    },
    {
      id: 'enron', name: '安然 Enron', market: '美股', type: '财务造假', year: '2001',
      peak: '峰值市值 ~700 亿美元', drop: '破产清零 -100%',
      summary: '曾连续 6 年被《财富》评为“美国最具创新精神公司”，却靠两把会计毒刃——“按市价入账（Mark-to-Market）”提前透支未来 20 年假设利润 + 上百个表外特殊目的实体（SPE）藏匿百亿债务——酿成华尔街世纪大崩盘，并直接送葬全球五大会计师事务所之一的安达信！',
      redFlags: [
        '营运现金流断崖式恶化却掩盖在增长净利下：营运现金流从 1998 年 16 亿 → 1999 年 12 亿 → 2000 年前 9 个月仅 1 亿美元，但公告净利润连年上升',
        '债务激增与表外 SPE 藏雷：2000 年前三季新发债 39 亿、总债务飙至 130 亿，附注充斥大量晦涩难懂的表外关联合伙企业（LJM / Raptor）',
        '管理层只强调不断创新的“轻资产能源交易估值故事”，却拒绝解释盈利到底来自哪项可重复现金业务',
        '高管一边鼓吹股价能上 130 美元，一边悄悄通过期权减持套现超 11 亿美元'
      ],
      timeline: [
        '2001.03 《财富》记者贝丝妮·麦克林发表《安然估值是否过高？》灵魂拷问“它到底怎么赚钱”',
        '2001.08 明星 CEO 斯基林突然以“个人原因”闪电辞职',
        '2001.10 公告计提 10 亿美元亏损并调减 12 亿美元股东权益，信用评级遭降级触发 SPE 担保违约',
        '2001.12.02 申请破产保护，股价从 90 美元跌至 0.26 美元，直接催生《萨班斯-奥克斯利法案》'
      ],
      illusion: '华尔街 15 位顶尖分析师在崩盘前夕依然全部给出“强力买入”评级，散户深信“全美最受尊敬的大公司+安达信审计绝不会假”。',
      rule: '永远恪守能力圈铁律：如果一家公司连专业分析师都说不清“它到底靠什么赚现金”、财报附注像天书一样遮遮掩掩，直接拉黑！',
      lesson: 141, tool: 'evdiv'
    },
    {
      id: 'evergrande', name: '中国恒大', market: '港股', type: '债务杠杆', year: '2021',
      peak: '峰值市值 ~4,000 亿港元', drop: '清盘除牌 -99%+',
      summary: '高杠杆、高周转、高分红模式在“三道红线”与行业见顶后的反身性崩塌总标本：不仅表内有息负债惊人，更叠加巨额商业承兑汇票、表外明股实债与预售购房款，总负债膨胀至约 2.4 万亿元！',
      redFlags: [
        '2022 年报最终戳穿巨额债务黑洞：总资产 1.84 万亿、总负债高达 2.44 万亿（预收购房款 7,200 亿+、银行与债券 6,100 亿+、应付建企及供应商超 1 万亿）、净资产 -6,000 亿、日利息高达 2 亿元',
        '“三道红线”全部踩穿：剔预资产负债率 >70%、净负债率 >100%、现金短债比 <1，触发有息负债增速上限 0%',
        '表面低 PE（仅 4–5 倍）+ 高分红幻觉：借着高息美元债一边疯狂分红给实控人，一边把杠杆越拉越紧',
        '多元跨界大跃进（造车/足球/冰泉/粮油）持续消耗主业现金流'
      ],
      timeline: [
        '2020.08 监管推出房企“三道红线”，同时一份逼宫求助文件在市场流传引发美元债波动',
        '2021.06 商票大规模逾期、理财产品停兑，供应商停工引发销售与融资双冻结',
        '2021.12 境外美元债正式实质违约，随后补发年报披露两年合计巨亏超 8,100 亿元',
        '2024.01 香港高等法院正式颁布清盘令，彻底退出历史舞台'
      ],
      illusion: '2020–2021 初无数价值派看着“3 倍 PE、10% 股息率、土地储备超两万亿、大到不能倒”冲进去抄底，彻底忽视了高杠杆房企的反身性流动性雪崩。',
      rule: '高负债重资产公司绝不能看表面 PE 和股息率！必须用 EV（真实要价）和穿透商票/明股实债的净负债率体检，且严禁左侧抄底高杠杆反身性资产！',
      lesson: 142, tool: 'evdiv'
    },
    {
      id: 'leshi', name: '乐视网', market: 'A股', type: '商业泡沫', year: '2017',
      peak: '峰值市值 ~1,700 亿', drop: '退市崩塌 -99%',
      summary: '创业板曾经的“1,700 亿生态之王”，依靠“平台+内容+终端+应用”七大生态 PPT 宏大叙事、激进研发支出与影视版权资本化美化利润，辅以关联方应收账款掏空，最终因手机与造车资金链断裂轰然倒塌。',
      redFlags: [
        '极端激进研发资本化魔术：2014 年净利 1.29 亿却研发资本化 4.82 亿；2015 年研发投入 12.24 亿、资本化高达 7.31 亿（~60%），当年净利仅 2.17 亿，若全额费用化实际亏损超 5 亿元',
        '少数股东损益“奇妙”帮母公司扛亏：子公司乐视致新等连年巨亏却由少数股东承担大头，归母净利润常年光鲜为正',
        '关联交易与应收账款失控：对乐视非上市体系关联应收账款暴增至数十亿且长期无法收回',
        '实控人一边高位减持套现百亿“免息借给上市公司”，一边大额质押股份'
      ],
      timeline: [
        '2015.05 著名学者刘姝威公开质疑烧钱模式与高管减持，股价处于 1,700 亿历史巅峰',
        '2016.11 供应链讨债曝光，贾跃亭发内部信承认“蒙眼狂奔”资金链紧张',
        '2017.07 资产遭冻结、实控人赴美造车“下周回国”，融创 150 亿驰援仍难挽狂澜',
        '2020.07 正式摘牌退市，复牌后连续一字跌停几乎全军覆没'
      ],
      illusion: '哪怕在危机爆发、孙宏斌 150 亿入场后，仍有大批投资者相信“超级电视口碑不错、大佬接盘必翻身”，却没看清非上市关联黑洞早已吸干现金。',
      rule: '凡是“研发资本化率 >30% + 少数股东长期替母公司扛巨亏 + 巨额关联方应收账款”，都是教科书级利润注水信号！',
      lesson: 140, tool: 'maaudit'
    },
    {
      id: 'zhangzidao', name: '獐子岛', market: 'A股', type: '财务造假', year: '2014',
      peak: '峰值市值 ~240 亿', drop: '最大跌幅 -88%',
      summary: 'A 股“农林牧渔造假”永恒名场面：2014 年底突爆“北黄海冷水团来袭、数亿元底播虾夷扇贝全部跑路”巨亏 11.89 亿；此后 2017、2019 年扇贝又神奇地“游回来、再饿死”。最终监管靠北斗卫星船只航行轨迹大数据才抓获造假铁证！',
      redFlags: [
        '【消耗性生物资产】黑箱：海底养殖的扇贝/海参/生猪/林木极难由审计师逐一实物盘点，成为虚增存货与成本跨期调节的天然温床',
        '存货占总资产比重长期高达 30%–45%，毛利率在自然灾害频发的农业领域竟一度神奇稳定在 35%–40%',
        '应收、存货与经营现金流周期性背离，且极度依赖高额政府农业补贴撑利润'
      ],
      timeline: [
        '2014.10 “冷水团”突袭公告计提存货核销及跌价准备 7.35 亿元，全网哗然',
        '2018.01 扇贝再度“瘦死跑路”巨亏 7.2 亿，证监会立案并动用北斗航行大数据取证',
        '2019.07 证监会查明其通过采捕面积造假、秋测抽测作假连续多年系统性财务造假',
        '2020.06 顶格罚款并市场禁入，公司沦为长期微利 ST 边缘股'
      ],
      illusion: '很多投资者觉得“海水养殖是稀缺自然资源垄断、跌完冷水团利空出尽就会大反转”，结果连吃三次扇贝消失。',
      rule: '农林牧渔股天然面临“存货极难盘点 + 税务免征现金交易多”的双重审计盲区；对生物资产占比奇高的农业公司须保持最高警惕！',
      lesson: 144, tool: 'maaudit'
    },
    {
      id: 'tianshen', name: '天神娱乐', market: 'A股', type: '商业泡沫', year: '2018',
      peak: '峰值市值 ~370 亿', drop: '单年亏超总市值 · -94%',
      summary: '2014–2017 年 A 股“外延并购大跃进”的世纪墓碑：连续发起十余起高溢价跨界并购（游戏/影视/广告），把商誉堆积到惊人的 65 亿元（占净资产超 70%）。2018 年业绩对赌期一过，业绩集体变脸，单年计提减值巨亏 71.5 亿元——亏损额竟比当时公司总市值还大！',
      redFlags: [
        '商誉占净资产比例突破 70%（远超 25% 警戒线），账面净资产几乎全是收购泡沫',
        '连续 300%–1,000%+ 超高评估增值率收购轻资产游戏/广告公司，对赌期（3年）一过立刻利润断崖',
        '业绩补偿条款漏洞百出，原股东早已减持套现或股权质押无力赔付',
        '经营现金流完全跟不上“并表净利润”，不断靠定增和并购贷续命'
      ],
      timeline: [
        '2015–2017 疯狂并购妙趣横生、雷尚科技、幻想悦游等十余家标的，商誉飙至 65 亿',
        '2018.06 影视与游戏版号监管趋严，并购标的业绩集体跳水',
        '2019.01 业绩预告单年巨亏 71.51 亿元夺得当年 A 股“亏损王”，商誉一次性大洗澡 40.6 亿',
        '2020 濒临破产重整，股价从巅峰跌去 94% 以上'
      ],
      illusion: '2016–2017 年软件上显示“业绩连年翻倍增长 + 动态 PE 只有 18 倍的成长股”，让无数只看 PE 和净利润增速的投资者掉进并购商誉黑洞。',
      rule: '并购排雷硬铁律：商誉/净资产 >30%、增值率 >300%、业绩补偿覆盖率 <47% 且靠外延并表撑增速的标的，远离为上！',
      lesson: 140, tool: 'maaudit'
    },
    {
      id: 'yongmei', name: '永煤控股', market: 'A股', type: '债务杠杆', year: '2020',
      peak: 'AAA 级大型省属煤企', drop: '10 亿超短融突发实质违约',
      summary: '2020 年 11 月轰动全国债市的“信仰粉碎”大事件：作为主体评级最高 AAA 的大型国企，永煤三季报账面赫然躺着 470 亿元货币资金，却突然对区区 10 亿元到期超短融宣布实质违约，引爆全市场信用债踩踏！',
      redFlags: [
        '连续四年系统性虚增货币资金：2017–2020 年 9 月末分别虚增 112.74 亿、235.64 亿、241.07 亿、271.74 亿，累计虚增高达 861 亿元，通过不并表的集团财务公司归集资金挪用',
        '违约前夕刚刚将最核心优质盈利资产（中原银行股权等）无偿划出，严重削弱偿债底盘',
        '母公司长期盈利微薄、高度依赖“借新还旧”滚动发行短融与中票维持流动性'
      ],
      timeline: [
        '2020.10.20 刚刚成功新发 10 亿元中票，市场毫无防备',
        '2020.11.02 公告将部分核心金融股权无偿划转',
        '2020.11.10 “20永煤SCP003”10 亿元意外违约，债券二级市场价格瞬间暴跌至 10 元以下',
        '2020.11 触发全市场信用利差飙升与弱资质国企债抛售潮，彻底打破无脑 AAA 刚兑信仰'
      ],
      illusion: '大量固收投资者误把“AAA 外部评级 + 合并报表 470 亿货币资金”等同于绝对安全，完全没有穿透看母公司口径与受限资金比例。',
      rule: '看大型集团财报（股票或转债/信用债）必须同时核对“母公司报表现金 vs 合并报表受限现金”——子公司有钱绝不等于母公司能随便调动还债！',
      lesson: 142, tool: 'bondcb'
    },
    {
      id: 'hanergy', name: '汉能薄膜发电', market: '港股', type: '治理失控', year: '2015',
      peak: '峰值市值 ~3,000 亿港元', drop: '24 分钟腰斩 -47% · 停牌退市',
      summary: '港股经典高度控盘 + 关联交易坐庄神话破灭案：2014–2015 年股价在诡异尾盘拉升中一年暴涨 10 倍，市值冲上 3,000 亿港元一度让实控人登顶首富；2015 年 5 月 20 日开盘 24 分钟突遭瀑布闪崩 -47% 紧急停牌，从此一停四年直至除牌！',
      redFlags: [
        '超 60%–90% 营业收入来自向母公司汉能控股集团出售光伏薄膜设备的【关联交易】，缺乏独立第三方客户验证',
        '应收账款与巨额关联方欠款滚雪球式暴增，利润丰厚却几乎收不到外部真现金',
        '诡异的尾盘拉升 K 线：金融时报统计其连续两年总在收盘最后 10 分钟离奇拉涨，实控人高度控盘',
        '估值彻底脱离地心引力（动态 PE 飙破 90 倍、PB 超 20 倍），远超全部光伏同行'
      ],
      timeline: [
        '2015.01–03 《金融时报》连续发文质疑其巨额关联交易与收盘前 10 分钟异常拉升',
        '2015.05.20 股东大会召开当天，股价在 24 分钟内垂直雪崩 -46.95%，蒸发 1,440 亿港元并紧急停牌',
        '2015.07 香港证监会罕见动用第 8(1) 条强制勒令持续停牌调查',
        '2019.06 接受私有化方案正式从港交所除牌，高位接盘者历经四年漫长锁死'
      ],
      illusion: '沪港通开通初期内地资金热炒“清洁能源革命 + 中国首富加持 + 每天稳稳上涨”，对高达七成的关联交易和海外主流媒体预警充耳不闻。',
      rule: '凡是“单一关联方贡献超 30% 以上营收 + 现金回款极差 + 尾盘走势违背常识”的港股，无论市值多庞大都属于高危雷区！',
      lesson: 141, tool: 'sbcrep'
    },
    {
      id: 'huishan', name: '辉山乳业', market: '港股', type: '财务造假', year: '2017',
      peak: '峰值市值 ~400 亿港元', drop: '半小时闪崩 -85% · 清盘除牌',
      summary: '港股史上最骇人听闻的“半小时蒸发 320 亿港元”闪崩案：2016 年底浑水发布两份详尽做空报告直指辉山虚构苜蓿草 100% 自给、夸大牧场资本开支及实控人挪用资产，公司硬扛三个月后终因债务断裂触发股权质押强平，半小时暴跌 85%！',
      redFlags: [
        '毛利率离奇高于全球所有顶尖乳企（号称近 60%，同行仅 30%–35%），理由是“苜蓿草完全自给”，却被浑水实地查出大量外购进口草料',
        '资本开支（牧场建设）被成倍夸大以掩盖虚增利润形成的现金缺口',
        '实控人将超 70% 股权悉数质押给银行融资，股价成为一碰即碎的“反身性玻璃塔”',
        '短期有息债务高达百亿且频繁向小贷与融资租赁借入高息过桥资金'
      ],
      timeline: [
        '2016.12 浑水发布两份深度做空报告直指“价值近乎归零”，实控人随即增持硬扛稳住股价',
        '2017.03.23 债权银行会议爆出百亿债务窟窿且资金链已断',
        '2017.03.24 11:00–11:30 仅用半小时股价从 2.80 港元垂直砸至 0.42 港元（-85%）并永久停牌',
        '2019.12 正式取消港交所上市地位'
      ],
      illusion: '浑水做空后股价横盘三个月纹丝不动，许多散户误以为“浑水看走眼了、大股东护盘实力雄厚、股价稳如泰山”，殊不知高质押强平线一破连逃命时间都没有！',
      rule: '高质押 + 远超行业常识的离奇高毛利 + 持续高额资本开支 = 最经典的“利润造假+资产虚增”闭环，切忌被短期横盘护盘蒙蔽！',
      lesson: 141, tool: 'sbcrep'
    },
    {
      id: 'ltcm', name: '长期资本 LTCM', market: '美股', type: '债务杠杆', year: '1998',
      peak: '管理规模 47 亿 → 撬动 1,250 亿资产', drop: '4 个月亏光 92% · 美联储紧急接管',
      summary: '由两位诺贝尔经济学奖得主与华尔街债券教父组建的“梦之队”：前四年年化收益 21%–43% 近乎零回撤，用 25 倍表内杠杆（叠加衍生品名义杠杆超 250 倍）大举套利各国债微薄利差。1998 年 8 月俄罗斯主权债违约引发全球流动性冻结，所有低相关资产瞬间相关性飙升至 1，4 个月巨亏 46 亿美元濒临摧毁整个华尔街！',
      redFlags: [
        '致命杠杆与“捡钢镚”负偏度：为了把 0.2% 的无风险套利放大成 40% 年化回报，把杠杆推至 25–100 倍',
        '盲信正态分布历史回测：模型测算“亏光本金是 10 西格玛（宇宙诞生至今都不会发生）的事件”，完全忽略极端胖尾与流动性踩踏',
        '头寸过于拥挤且缺乏流动性：全华尔街都在模仿它的交易，危机时想平仓根本找不到对手盘'
      ],
      timeline: [
        '1994–1997 连续四年狂赚 21%/43%/41%/17%，退还投资者资金进一步推高杠杆',
        '1998.08.17 俄罗斯卢布贬值并宣布国债违约，全球资金疯狂逃向美债导致所有信用利差史诗级走阔',
        '1998.08–09 仅 5 周狂亏超 40 亿美元，净值暴跌 92% 触发连环追保',
        '1998.09.23 纽约联储连夜召集 14 家华尔街投行注资 36 亿美元联合接管有序平仓'
      ],
      illusion: '哪怕拥有全球最聪明的诺奖大脑和 99.9% 胜率的数学模型，人们依然误把“4 年历史低波动”当成“永远安全可加 30 倍杠杆”。',
      rule: '永远敬畏非遍历性与尾部相关性飙升：再高胜率的策略，一旦加上高杠杆，一次黑天鹅就能把你永久踢出牌桌！',
      lesson: 148, tool: 'kelly'
    },
    {
      id: 'worldcom', name: '世通 WorldCom', market: '美股', type: '财务造假', year: '2002',
      peak: '峰值市值 ~1,800 亿美元', drop: '破产清零 -100%',
      summary: '继安然之后震撼华尔街的世纪会计魔术总标本：面对电信泡沫破灭后的盈利崩塌，世通将 2001 年高达 27 亿美元的日常电信线路租赁费伪装成“长期固定资产设备采购”进行资本化，累计虚报利润 38–110 亿美元，将真实巨亏包装成 15 亿美元盈利！',
      redFlags: [
        '极端费用资本化魔术：2001 年低估线路成本 30 亿美元（其中 27 亿直接计入资本开支资产化），若还原费用化当年实为亏损',
        '疯狂举债并购与债务爆炸：长期债务从 2000 年底的 177 亿美元短短时间飙升至 410 亿美元，商誉堆积如山',
        '自由现金流彻底崩塌：虽然账面报告 15 亿美元净利，但剔除虚假资本化后真实现金流连年失血',
        'CEO 借走上市公司超 4 亿美元个人贷款用于补仓股票质押，公司治理彻底失控'
      ],
      timeline: [
        '1998–2000 发起 60 余起高溢价电信并购冲上 1,800 亿美元巅峰市值',
        '2001–2002.05 内部审计师辛西娅·库珀冒着解雇风险深夜查账，揪出 38 亿美元非法费用资本化铁证',
        '2002.06.26 世通被迫公告财务造假，单日暴跌逾 90% 跌成几美分仙股',
        '2002.07.21 申请美国当时史上最大规模破产保护，创始人 Ebbers 终审获刑 25 年'
      ],
      illusion: '当时无数投资者信奉“互联网光纤流量每年翻倍、全美第二大长途电信巨头永远不会倒”，完全没检查其暴增的资本开支与债务。',
      rule: '凡是费用突然大降而“资本开支/无形资产/开发支出”莫名暴增的公司，立刻按 100% 费用化还原重算真实盈利！',
      lesson: 143, tool: 'maaudit'
    },
    {
      id: 'lantian', name: '蓝田股份', market: 'A股', type: '财务造假', year: '2001',
      peak: '号称“中国农业第一股”', drop: '退市崩塌 -95%+',
      summary: 'A 股农业水产造假鼻祖：依靠洪湖 20 万亩水面，财报竟号称每亩水面年产值高达同行的 10–30 倍、流动比率低至 0.77 却现金销售占比离奇爆棚！最终被学者刘姝威仅凭一篇 600 字的短文《应立即停止对蓝田股份发放贷款》精准击碎神话！',
      redFlags: [
        '违背物理与商业常识的亩产神话：20 万亩湖水号称亩产鱼鸭莲藕产值达同业 10–30 倍，水下存货无法实地盘点',
        '极端依赖个人现金交易：宣称绝大多数销售为“现金一手交钱一手交货”，利用农业免税政策躲避增值税发票核查',
        '短期偿债能力严重恶化：2000 年流动比率低至 0.77、速动比率仅 0.35，全靠持续银行新增贷款借新还旧续命',
        '营收连年暴涨却常年大额增发与借债，与声称的“暴利现金奶牛”逻辑完全矛盾'
      ],
      timeline: [
        '1996–2000 股价暴涨数倍，成为当年 A 股著名的“蓝筹农业神话”',
        '2001.10 刘姝威撰写 600 字内参《应立即停止对蓝田股份发放贷款》，直指其全靠银行输血与现金流造假',
        '2001.11 银行果断停止新增放贷，公司资金链瞬间断裂、业绩彻底露馅',
        '2002.01 证监会立案调查并抓获高管，随后沦为 ST 生态并黯然退市'
      ],
      illusion: '当年无数人迷信“大水面生态农业是垄断暴利金矿，媒体和学者是恶意诋毁民族农业龙头”。',
      rule: '面对“产值或毛利率远超行业常识 3–10 倍 + 无法盘点的水产生物资产 + 全现金免税交易”的公司，直接一票否决！',
      lesson: 144, tool: 'maaudit'
    },
    {
      id: 'svb', name: '硅谷银行 SVB', market: '美股', type: '债务杠杆', year: '2023',
      peak: '总资产 2,090 亿美元 · 全美第 16 大行', drop: '48 小时倒闭接管 -100%',
      summary: '没有买垃圾次贷、也没有账目造假，却因最经典的“短存长投期限错配”在 48 小时内轰然倒塌：把 1,200 亿美元随时可取的硅谷活期存款押进低息 10 年长期美债与 MBS，遇暴力加息引爆百亿久期浮亏，抛售坐实 18 亿亏损后遭单日 420 亿美元人类史上最快挤兑！',
      redFlags: [
        '致命久期错配（短存长投）：1,754 亿美元随时可取存款中，约 1,200 亿被锁死在低息超长久期美债与 MBS 里且几乎未做利率对冲',
        '藏在“持有至到期（HTM）”里的百亿未实现浮亏：2022–2023 美联储暴力加息让其证券组合浮亏足以吞噬全部核心股本',
        '客户群高度单一且未受保比例极高：超 85% 存款超过 25 万美元 FDIC 保险上限，且集中在同质化硅谷风投圈层，易同时共振挤兑'
      ],
      timeline: [
        '2020–2021 零利率创投狂潮存款暴增，SVB 疯狂配置 1,200 亿美元超低息长久期美债与 MBS',
        '2023.03.08 公告被迫抛售 210 亿证券补流动性、确认 18 亿美元实亏并拟紧急融资 22.5 亿，次日股价暴跌 -60%',
        '2023.03.09 硅谷风投群疯传预警，单日手机挤兑提走高达 420 亿美元（人类史上最快银行挤兑）',
        '2023.03.10 加州监管紧急关闭、FDIC 接管（仅 48 小时）；外溢致签名银行倒闭与第一共和 5,000 亿存款大迁徙'
      ],
      illusion: '直至崩盘前一周，市场仍认为“买的都是美国国债和机构 MBS，零违约风险，只是暂时账面浮亏，熬到到期就没事”。',
      rule: '零信用违约 ≠ 零风险！无论是银行还是个人家庭，把随时要用的短期资金错配进超长久期高波资产，遇加息或急用钱就是灭顶之灾！',
      lesson: 162, tool: 'bondcb'
    },
    {
      id: 'countrygarden', name: '碧桂园', market: '港股', type: '债务杠杆', year: '2023',
      peak: '昔日全国销冠 · 峰值逾 3,500 亿港元', drop: '境外债 150 亿美元违约 · 跌超 95%',
      summary: '曾经号称“三四线宇宙第一房企”的民营标杆，凭借极致高周转（456 拿地开盘）与低毛利薄利多销在棚改期登顶全国销冠；但当三四线楼市需求断崖、预售监管收紧叠加外债到期高峰，2023 年 10 月无力支付区区 1,540 万美元利息，引爆超 150 亿美元境外债务违约潮！',
      redFlags: [
        '极致高周转模式极度依赖持续高额销售回款，一旦三四线去化速度减半，庞大在建项目瞬间变成吞金黑洞',
        '毛利率与净利率远低于核心一二线央企，安全缓冲垫极其单薄，经不起房价 15%–20% 下跌冲击',
        '表内外有息负债叠加巨额应付工程款与境外美元债到期集中，2023H1 业绩骤然由盈转巨亏数百亿'
      ],
      timeline: [
        '2021–2022 民营房企违约潮中曾一度坚持兑付，被称为“最后一批示范民营房企”',
        '2023.08 未能按期支付两笔美元债 2,250 万美元利息（宽限期内勉强补齐），引发股债剧烈震荡',
        '2023.10 宽限期满仍无力支付 1,540 万美元利息，正式触发超 150 亿美元境外债交叉违约',
        '2024.05 境内两笔中票 6,595 万元利息违约，随后长期停牌步入漫长债务重组（同类房企融创亦被迫将 680 亿境外债全额转股）'
      ],
      illusion: '2022–2023 初大批抄底者坚信“恒大倒了但示范民企碧桂园土地多、政策一定会救、跌到 1 港元已经见底”。',
      rule: '高杠杆薄毛利顺周期行业一旦遭遇底层需求周期拐点，切忌以“曾经的示范生/大到不能倒”为由左侧抄底！',
      lesson: 142, tool: 'evdiv'
    }
  ];

  let blowupFilter = { market: 'ALL', type: 'ALL' };
  let studiedBlowups = loadBlowups();

  function loadBlowups() {
    try {
      const raw = localStorage.getItem(BLOWUP_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) return new Set(arr);
      }
    } catch {}
    return new Set();
  }

  function saveBlowups() {
    try { localStorage.setItem(BLOWUP_KEY, JSON.stringify([...studiedBlowups])); } catch {}
  }

  let blowupPage = 1;

  function renderBlowups(headerFn, sectionFn, wrapFn, btnFn) {
    const markets = ['ALL', 'A股', '港股', '美股'];
    const types = ['ALL', '财务造假', '债务杠杆', '商业泡沫', '治理失控'];
    const cntOf = m => BLOWUPS.filter(b => m === 'ALL' || b.market === m).length;
    const marketLabels = {
      ALL: `全部市场 (${cntOf('ALL')})`,
      A股: `A股与信用债 (${cntOf('A股')})`,
      港股: `港股市场 (${cntOf('港股')})`,
      美股: `美股与衍生品 (${cntOf('美股')})`
    };
    const typeLabels = { ALL: '全部雷型', 财务造假: '🚨 财务造假', 债务杠杆: '💣 债务与杠杆', 商业泡沫: '🫧 商业/并购泡沫', 治理失控: '🕸️ 关联/治理失控' };

    const list = BLOWUPS.filter(b =>
      (blowupFilter.market === 'ALL' || b.market === blowupFilter.market) &&
      (blowupFilter.type === 'ALL' || b.type === blowupFilter.type)
    );

    const mBtns = `<div class="ui-seg-bar" role="tablist" aria-label="暴雷市场筛选">${markets.map(m =>
      `<button type="button" class="ui-seg-item ${blowupFilter.market === m ? 'is-active' : ''}" data-study="bu-m/${m}">${marketLabels[m]}</button>`
    ).join('')}</div>`;
    const tBtns = `<div class="ui-seg-bar" role="tablist" aria-label="暴雷类型筛选">${types.map(t =>
      `<button type="button" class="ui-seg-item ${blowupFilter.type === t ? 'is-active' : ''}" data-study="bu-t/${t}">${typeLabels[t]}</button>`
    ).join('')}</div>`;

    const pageSize = 4;
    const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
    if (blowupPage > totalPages) blowupPage = totalPages;
    const curPage = Math.max(1, blowupPage);
    const pageList = list.slice((curPage - 1) * pageSize, curPage * pageSize);

    const buPager = totalPages > 1 ? `
      <div class="wiki-pager-bar">
        <div class="wpager-info">共 <strong>${list.length}</strong> 宗暴雷案 · 第 <strong>${curPage} / ${totalPages}</strong> 页</div>
        <div class="wpager-controls">
          <button type="button" class="wpager-btn" ${curPage <= 1 ? 'disabled' : ''} data-study="bu-page/${curPage - 1}">← 上一页</button>
          <div class="wpager-nums">
            ${Array.from({ length: totalPages }, (_, i) => i + 1).map(p =>
              `<button type="button" class="wpager-num ${p === curPage ? 'active' : ''}" data-study="bu-page/${p}">${p}</button>`
            ).join('')}
          </div>
          <button type="button" class="wpager-btn" ${curPage >= totalPages ? 'disabled' : ''} data-study="bu-page/${curPage + 1}">下一页 →</button>
        </div>
      </div>` : '';

    const cardsHtml = pageList.map(b => {
      const done = studiedBlowups.has(b.id);
      return `
        <article class="info-card blowup-card ${done ? 'is-studied' : ''}">
          <div class="blowup-top">
            <div class="blowup-badges">
              <span class="blowup-tag tag-mkt">${h(b.market)} · ${h(b.year)}</span>
              <span class="blowup-tag tag-type">${h(b.type)}</span>
            </div>
            <span class="blowup-drop">${h(b.drop)}</span>
          </div>
          <h4>${h(b.name)} <span class="blowup-peak">（${h(b.peak)}）</span></h4>
          <p class="study-text">${h(b.summary)}</p>

          <div class="blowup-box blowup-red">
            <strong>🚩 事前必现的财务 / 治理红灯</strong>
            <ul>${b.redFlags.map(f => `<li>${h(f)}</li>`).join('')}</ul>
          </div>

          <details class="study-stop" style="margin-top:10px;">
            <summary>⏱️ 展开崩盘时间线与“散户抄底幻觉”解剖</summary>
            <div style="margin-top:10px;">
              <strong>崩盘 4 节点：</strong>
              <ol class="blowup-tl">${b.timeline.map(t => `<li>${h(t)}</li>`).join('')}</ol>
              <div class="blowup-illusion"><strong>🕳️ 当时最致命的“抄底幻觉”：</strong>${h(b.illusion)}</div>
            </div>
          </details>

          <div class="blowup-rule"><strong>🛡️ 一句话排雷铁律：</strong>${h(b.rule)}</div>
          <div class="ui-footnote-bar" style="margin-top:12px;">
            <button type="button" class="ui-check-link ${done ? 'is-done' : ''}" data-study="bu-toggle/${b.id}">${done ? '✅ 已刻入雷达' : '○ 标记已掌握'}</button>
            <div class="ufb-right">
              <button type="button" class="ui-inline-ref" data-study="lesson/lesson${b.lesson}">📖 第 ${b.lesson} 课</button>
              <span class="ui-dot">·</span>
              <button type="button" class="ui-text-action" data-study="tools">量化排雷 →</button>
            </div>
          </div>
        </article>`;
    }).join('');

    return headerFn(
      'blowups',
      `💣 资本市场法医解剖室（${BLOWUPS.length} 宗世纪暴雷全案）`,
      `别人用数千亿真金白银换来的血泪学费，我们在这里免费解剖！每一宗千亿白马或明星银行崩盘事前都在资产负债表与现金流量表里拉响过刺耳警报——把这 ${BLOWUPS.length} 张法医档案刻进大脑，终身绕开九成致命地雷。`,
      `已刻入排雷雷达：${studiedBlowups.size} / ${BLOWUPS.length} 宗 · 横跨 A 股 / 港股 / 美股`
    ) +
    sectionFn('01 · 双维检索暴雷档案', '按市场与雷型快速筛查同类型历史惨案',
      `<div style="display:flex; flex-direction:column; gap:8px;">${mBtns}${tBtns}</div>`
    ) +
    sectionFn(`02 · 法医解剖档案（当前命中 ${list.length} 宗）`, '先看事前红灯，再展开复盘当时抄底者的致命幻觉',
      list.length
        ? `${buPager}<div class="blowup-grid">${cardsHtml}</div>${buPager}`
        : `<p class="study-text">当前筛选组合暂无档案，点击上方「全部市场 / 全部雷型」即可查看全部 ${BLOWUPS.length} 宗经典暴雷全案。</p>`
    );
  }

  // -------------------- 三、事件处理（无缝接入 study.js） --------------------
  function handleClick(action, id, sub, renderFn) {
    if (action === 'bt-sc') {
      btState.scenarioId = id;
      renderFn();
      return true;
    }
    if (action === 'bt-preset') {
      const p = PRESETS.find(x => x.id === id);
      if (p) {
        btState.w = [...p.w];
        renderFn();
        showToast(`已套用「${p.label}」阵型并重算净值曲线`);
      }
      return true;
    }
    if (action === 'bt-rebal') {
      btState.rebal = id;
      renderFn();
      return true;
    }
    if (action === 'bu-page') {
      blowupPage = Number(id) || 1;
      renderFn();
      return true;
    }
    if (action === 'bu-m') {
      blowupFilter.market = id || 'ALL';
      blowupPage = 1;
      renderFn();
      return true;
    }
    if (action === 'bu-t') {
      blowupFilter.type = id || 'ALL';
      blowupPage = 1;
      renderFn();
      return true;
    }
    if (action === 'bu-toggle') {
      if (studiedBlowups.has(id)) studiedBlowups.delete(id);
      else studiedBlowups.add(id);
      saveBlowups();
      renderFn();
      showToast(studiedBlowups.has(id)
        ? `已将此案刻入排雷雷达（${studiedBlowups.size}/${BLOWUPS.length}）`
        : '已取消掌握标记');
      return true;
    }
    return false;
  }

  function handleInput(el) {
    const key = el.dataset.bt;
    if (!key) return false;
    const val = Number(el.value);
    if (key.startsWith('bt-w-')) {
      const idx = Number(key.slice(5));
      btState.w[idx] = val;
    } else if (key === 'bt-init') {
      btState.initial = val;
    } else if (key === 'bt-dca') {
      btState.monthly = val;
    }
    const valEl = document.getElementById(key + '-val');
    if (valEl) valEl.textContent = String(val);

    const sim = runSimulation();
    const sumEl = document.getElementById('bt-sum-hint');
    if (sumEl) {
      sumEl.style.color = sim.wSum === 100 ? 'var(--primary)' : 'var(--danger)';
      sumEl.textContent = sim.wSum === 100
        ? `✅ 当前配置合计正好 100%（权益暴露 ${btState.w[0] + btState.w[1]}% ／ 固收现金防守 ${btState.w[2] + btState.w[3]}%）`
        : `⚠️ 当前配置合计 ${sim.wSum}%（建议微调至 100%，引擎已自动按比例归一化模拟）`;
    }
    const out = document.getElementById('bt-output-mount');
    if (out) {
      const totalProfit = sim.userFinal - sim.invested;
      const profitPct = (totalProfit / sim.invested) * 100;
      const diffMoney = sim.userFinal - sim.emoFinal;
      out.innerHTML = renderBacktestOutput(sim, totalProfit, profitPct, diffMoney);
    }
    return true;
  }

  function getSearchItems() {
    return BLOWUPS.map(b => ({
      id: b.id,
      title: `💣 暴雷档案：${b.name}（${b.market} · ${b.year} · ${b.type}）`,
      sub: `${b.drop} · ${b.rule}`,
      badge: `${b.market}暴雷`,
      text: `${b.name} ${b.market} ${b.type} ${b.summary} ${b.redFlags.join(' ')} ${b.rule}`
    }));
  }

  return {
    renderBacktest,
    renderBlowups,
    handleClick,
    handleInput,
    getSearchItems,
    getBlowups: () => BLOWUPS,
    blowupCount: BLOWUPS.length,
    scenarioCount: SCENARIOS.length
  };
}
