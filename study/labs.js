function studyLabs() {
  const amount = x => `${Number(x.toFixed(2))} 万元`;
  const pct = x => `${Number(x.toFixed(2))}%`;
  const labs = {
    weight: {
      title:'只改变价格，看看仓位怎么漂移',
      sliders:[['科技股涨跌',-80,80,5,-25],['其余资产涨跌',-80,80,5,0]],
      calc([tech,other]) {
        const a = 40 * (1 + tech / 100);
        const b = 60 * (1 + other / 100);
        return `没有任何交易。科技股 ${amount(a)}，其他资产 ${amount(b)}，科技股占比为 ${pct(100 * a / (a + b))}。`;
      },
      task:'把两类资产的涨跌幅设为相同的数，再把其他资产的涨幅调高。'
    },
    currency: {
      title:'把海外收益换成支出货币',
      sliders:[['美元资产回报',-50,50,1,10],['每美元兑人民币变动',-40,40,1,-10]],
      calc([asset,change]) {
        const fx = 7 * (1 + change / 100);
        const value = (1 + asset / 100) * fx;
        return `期末每美元兑 ${fx.toFixed(2)} 元。投入 7 万元，折回 ${amount(value)}，人民币回报 ${pct((value / 7 - 1) * 100)}。`;
      },
      task:'试着只改变汇率，让同一笔美元盈利在人民币口径下变成亏损。忽略对冲和税费。'
    },
    balance: {
      title:'资产配置实验室 · 两期再平衡',
      sliders:[['股票目标权重',10,90,5,50],['调仓阈值',1,20,1,5,' 个百分点'],['第一期股票回报',-80,80,1,-33],['第一期债券回报',-30,30,1,0],['第二期股票回报',-80,80,5,30],['第二期债券回报',-30,30,1,0]],
      calc([target,band,s1,b1,s2,b2]) {
        const stock = target * (1 + s1 / 100);
        const bond = (100 - target) * (1 + b1 / 100);
        const total = stock + bond;
        const weight = 100 * stock / total;
        const trade = Math.abs(weight - target) + 1e-9 >= band ? total * target / 100 - stock : 0;
        const hold = stock * (1 + s2 / 100) + bond * (1 + b2 / 100);
        const rule = hold + trade * (s2 - b2) / 100;
        const action = trade ? `${trade > 0 ? '买入' : '卖出'}股票 ${amount(Math.abs(trade))}，债券反向调整同额` : '未触发调仓';
        return `第一期末共 ${amount(total)}，股票占 ${pct(weight)}，${action}。\n第二期末按规则执行为 ${amount(rule)}，始终不动为 ${amount(hold)}。两者相差 ${amount(Math.abs(rule - hold))}。`;
      },
      task:'以 100 万元起步，第一期末检查一次，偏离达到阈值时调回。滑杆按整数百分比取值，−33% 略小于三分之一的跌幅。试试第二期继续跌，再改为上涨。暂不计税费和资金进出。'
    },
    tang3yr: {
      title:'📐 三年自由现金流估值与买/卖点推演器',
      sliders:[
        ['当年归母净利润',10,1500,10,100,' 亿元'],
        ['利润含金量（FCF/净利）',50,120,5,100,'%'],
        ['未来三年年化增速',-10,30,1,12,'%'],
        ['无风险收益率（下限2%）',2,6,0.5,3.5,'%'],
        ['高杠杆折扣（0=否 / 1=打七折）',0,1,1,0,''],
        ['当前总市值',10,30000,20,1800,' 亿元']
      ],
      calc([profit,fcfRatio,growth,rf,isLev,mktCap]) {
        const fcfNow = profit * (fcfRatio / 100);
        const fcf3 = fcfNow * Math.pow(1 + growth / 100, 3);
        const rawMult = Math.min(50, 100 / Math.max(2, rf));
        const effMult = rawMult * (isLev ? 0.7 : 1);
        const fair3 = fcf3 * effMult;
        const buyPt = fair3 * 0.5;
        const sellBy150 = fair3 * 1.5;
        const sellBy50x = fcfNow * 50;
        const sellPt = Math.min(sellBy150, sellBy50x);
        const zone = mktCap <= buyPt ? '🟢 黄金击球买点区（≤ 三年后合理估值 50%）'
          : mktCap >= sellPt ? '🔴 泡沫卖点警戒区（触发 150% 或 50x 动态上限）'
          : '🟡 呆坐持有观察区（买点之上、卖点之下）';
        return `3 年后预计自由现金流：${fcf3.toFixed(1)} 亿元 ｜ 锚定倍数：${effMult.toFixed(1)}x（硬上限 50x${isLev ? '，高杠杆已打七折' : ''}）\n` +
          `3 年后合理估值：${fair3.toFixed(0)} 亿元\n` +
          `理想买点（50% 安全垫）：≤ ${buyPt.toFixed(0)} 亿元 ｜ 一年内卖点上限：≥ ${sellPt.toFixed(0)} 亿元（取 150% 即 ${sellBy150.toFixed(0)} 亿与当年 50x 即 ${sellBy50x.toFixed(0)} 亿较低者）\n` +
          `当前总市值 ${mktCap} 亿元 → ${zone}`;
      },
      task:'先确认企业满足“利润为真、可持续、无需大量资本投入”三大前提，再拖动滑块实时核算三年后合理估值、半价买点与 50 倍上限卖点。'
    },
    volmdd: {
      title:'📉 波动率 × 夏普 × 回撤标度律 & 仓位上限器',
      sliders:[
        ['资产年化波动率 σ',5,90,1,25,'%'],
        ['预期年化夏普比率 Sharpe',0.1,1.5,0.1,0.5,''],
        ['持有观察年限 T',1,30,1,10,' 年'],
        ['组合最大可忍受回撤',5,40,1,15,'%']
      ],
      calc([sigmaPct,sharpe,years,maxTolPct]) {
        const sigma = sigmaPct / 100;
        const u = sharpe * Math.sqrt(years);
        const avgDD = Math.min(0.95, sigma / (2 * Math.max(0.05, sharpe)));
        // 连续标度函数 G(u)：低 u 趋近 sqrt(pi/2)≈1.2533，高 u 趋近 (0.635 + ln u)/u
        const gLow = Math.sqrt(Math.PI / 2) * (1 - 0.28 * u);
        const gHigh = (0.635 + Math.log(Math.max(1, u))) / Math.max(1, u);
        const g = u <= 1 ? Math.max(0.635, gLow) : gHigh;
        const expMDD = Math.min(0.95, sigma * Math.sqrt(years) * g);
        const lev2 = Math.min(0.99, expMDD * 2.16);
        const lev3 = Math.min(0.99, expMDD * 3.52);
        const maxWeight = Math.min(100, (maxTolPct / (expMDD * 100)) * 100);
        return `无量纲标度参数 u = Sharpe·√T = ${u.toFixed(2)}（分界线 u ≈ 1）\n` +
          `平稳平均回撤 E[DD] = σ/(2·Sharpe) ≈ ${(avgDD * 100).toFixed(1)}% ｜ ${years} 年期期望最大回撤 E[MDD] ≈ ${(expMDD * 100).toFixed(1)}%\n` +
          `若加 2 倍杠杆预期最大回撤飙升至 ≈ ${(lev2 * 100).toFixed(1)}%（约 2.16×），3 倍杠杆 ≈ ${(lev3 * 100).toFixed(1)}%（约 3.52×）！\n` +
          `按纪律公式（可忍受回撤 ${maxTolPct}% ÷ 期望最大回撤 ${(expMDD * 100).toFixed(1)}%）：该单一品种安全仓位上限建议 ≤ ${maxWeight.toFixed(1)}%`;
      },
      task:'回撤约束本质上是波动率约束（“挖坑是 σ²，填坑是 μ”）。试试拉长持有年限 T 看 Track Record 长度效应，或调高波动率看单品种安全仓位如何骤降。'
    },
    evdiv: {
      title:'🏢 真实要价（EV）排雷 & 股息 10 年回本推演器',
      sliders:[
        ['公司总市值',50,5000,50,1800,' 亿元'],
        ['净有息负债（负值=净现金）',-1000,3000,50,1500,' 亿元'],
        ['常态年净利润',10,1000,10,300,' 亿元'],
        ['买入市净率 PB',0.5,10,0.1,3.0,' 倍'],
        ['长期稳定 ROE',5,35,1,25,'%'],
        ['现金分红率',10,90,5,50,'%']
      ],
      calc([mktCap,netDebt,profit,pb,roePct,payoutPct]) {
        const ev = Math.max(1, mktCap + netDebt);
        const surfacePE = mktCap / profit;
        const trueMult = ev / profit;
        const roe = roePct / 100;
        const payout = payoutPct / 100;
        const initEY = (roe / pb) * 100;
        const initDivYield = initEY * payout;
        const retainG = roe * (1 - payout);
        let cum10 = 0;
        let div20 = 0;
        for (let y = 1; y <= 20; y++) {
          const yrDiv = (initDivYield / 100) * Math.pow(1 + retainG, y - 1);
          if (y <= 10) cum10 += yrDiv;
          if (y === 20) div20 = yrDiv;
        }
        const evHint = netDebt > 0
          ? `⚠️ 加上 ${netDebt} 亿净负债后，买下整家公司的真实要价从 ${mktCap} 亿跃升至 ${ev} 亿（真实倍数 ${trueMult.toFixed(1)}x vs 表面 PE ${surfacePE.toFixed(1)}x）！`
          : `✅ 扣除 ${Math.abs(netDebt)} 亿净现金后，真实要价降至 ${ev} 亿（真实倍数 ${trueMult.toFixed(1)}x 优于表面 PE ${surfacePE.toFixed(1)}x）。`;
        return `【真实要价体检】${evHint}\n` +
          `【股息长持复利】按 PB=${pb.toFixed(1)}x、ROE=${roePct}%、分红率=${payoutPct}%：初始股东权益回报率 = ${initEY.toFixed(1)}%，当年股息率 = ${initDivYield.toFixed(2)}%，内生复利增速 = ${(retainG * 100).toFixed(1)}%/年。\n` +
          `不计股价涨跌，仅靠增长的分红：第 10 年累计分红可收回本金的 ${(cum10 * 100).toFixed(1)}%（${cum10 >= 1 ? '🎯 已达成 10 年分红回本！' : '尚未回本，试调低买入 PB 或提高 ROE'}）；第 20 年单年分红即占初始本金的 ${(div20 * 100).toFixed(1)}%！`;
      },
      task:'上半部分默认还原“1800 亿市值 + 1500 亿净负债 = 3300 亿真实要价”的经典教训；下半部分默认还原“3 倍 PB、25% ROE、50% 分红率”的十年分红回本模型，试把净负债拉到负值或调高 PB 对比差异。'
    },
    erpcheck: {
      title:'📊 股债性价比（ERP / DRP）与拥挤度温度计',
      sliders:[
        ['宽基/大盘当前 PE（倍）',6,40,0.5,12,' 倍'],
        ['10 年期无风险国债收益率',1,5.5,0.1,2.0,'%'],
        ['标的/指数当前股息率',0.5,8,0.1,3.5,'%'],
        ['历史估值分位',0,100,2,25,'%'],
        ['成交集中度 / 换手分位',0,100,2,55,'%']
      ],
      calc([pe,rf,divY,valPct,crowdPct]) {
        const ey = (100 / pe);
        const erp = ey - rf;
        const drp = divY - rf;
        const valScore = valPct <= 20 ? 100 : valPct <= 50 ? 75 : valPct <= 80 ? 40 : 10;
        const crowdScore = (crowdPct >= 40 && crowdPct <= 80) ? 100 : crowdPct < 40 ? 80 : crowdPct < 95 ? 45 : 5;
        const composite = Math.round(valScore * 0.5 + crowdScore * 0.5);
        const erpVerdict = erp >= 5.5 ? '🟢 高赔率击球区（股票相对国债性价比极具优势）'
          : erp >= 3.5 ? '🟡 均衡配置区（适合按战略比例定投/持有）'
          : '🔴 性价比偏低警戒区（权益溢价微薄，注意防守与降预期）';
        const crowdWarn = crowdPct >= 95
          ? '⚠️ 交易拥挤度已达 ≥95% 极端过热红线，警惕“买预期卖事实”踩踏！'
          : crowdPct <= 20 ? '❄️ 市场处于冰点无人问津区，左侧布局需预留足够耐心与分批纪律。'
          : '✅ 成交活跃度处于健康可控区间。';
        return `股票盈利收益率 (1/PE)：${ey.toFixed(2)}% ｜ 股债风险溢价 ERP (1/PE − Rf)：${erp.toFixed(2)}%\n` +
          `大盘股息债息差 DRP (股息率 − Rf)：${drp >= 0 ? '+' : ''}${drp.toFixed(2)}%（${(drp * 100).toFixed(0)} bp，注意：DRP 仅适用于大中盘高分红指数，不适用于低分红小盘股）\n` +
          `赔率 × 拥挤度综合健康分：${composite} / 100 → ${erpVerdict}\n` +
          `${crowdWarn}`;
      },
      task:'结合股债风险溢价（ERP）、大盘股息债息差（DRP）与拥挤度红线，给当前权益资产做跨资产温度校准。试着把 PE 拉高到 25 倍或把拥挤度拉到 96% 观察预警变化。'
    },
    maaudit: {
      title:'🛡️ 财报含金量与并购商誉排雷体检器',
      sliders:[
        ['经营现金流 / 净利润（净现比）',-0.5,2.0,0.1,1.1,' 倍'],
        ['商誉占净资产比例',0,80,2,10,'%'],
        ['并购评估增值率（无并购设为 0）',0,900,20,0,'%'],
        ['业绩补偿覆盖率（无对赌设为 100）',0,100,2,100,'%'],
        ['应收账款增速 − 营收增速',-20,100,5,0,' 个百分点'],
        ['有息负债率',0,85,2,22,'%']
      ],
      calc([ocfRatio,gwPct,premPct,covPct,arGap,debtPct]) {
        const flags = [];
        if (ocfRatio < 0) flags.push('🚨【一票否决】净利为正但经营现金流为负，盈利含金量严重存疑！');
        else if (ocfRatio < 0.8) flags.push('⚠️【现金偏弱】净现比低于 0.8，需核查是否靠赊账压货做高账面利润。');
        if (gwPct >= 30) flags.push(`🚨【商誉高压】商誉占净资产达 ${gwPct}%，一旦对赌变脸将触发巨额减值！`);
        if (premPct > 700) flags.push(`🚨【极端画饼】并购增值率 ${premPct}% 突破 700% 极端红旗线！`);
        else if (premPct > 300) flags.push(`⚠️【高溢价警示】并购增值率 ${premPct}% 超 300%，必须对未来盈利预测做严苛压力测试。`);
        if (premPct > 0 && covPct < 30) flags.push(`🚨【重大缺陷】业绩补偿覆盖率仅 ${covPct}%（<30%），对赌失灵时上市公司根本追不回损失！`);
        else if (premPct > 0 && covPct < 47) flags.push(`⚠️【对赌偏薄】补偿覆盖率 ${covPct}% 低于常规 47% 下限。`);
        if (arGap >= 25) flags.push(`🚨【应收失控】应收增速大幅跑赢营收 ${arGap} 个百分点，严查渠道压货或坏账风险！`);
        if (debtPct >= 55) flags.push(`⚠️【高杠杆预警】有息负债率 ${debtPct}%，务必改用“市值+净负债（EV）”核算真实要价！`);
        const verdict = flags.some(f => f.startsWith('🚨'))
          ? '🔴 高危排雷警报：触发至少一项致命红线，按纪律应暂停买入甚至直接一票否决！'
          : flags.length ? '🟡 存疑观察区：存在财务或溢价瑕疵，必须穿透报表附注逐项核实。'
          : '🟢 财务底盘清爽健康：未触发商誉、现金流与杠杆排雷红线，可继续研究商业护城河与买点。';
        return `${verdict}\n${flags.length ? flags.join('\n') : '✅ 六项定量指标全部落在健康安全区间（净现比充沛、无高溢价商誉地雷、应收与负债克制）。'}`;
      },
      task:'浓缩专业投前审查“七维排雷红线”：试着把并购增值率调到 760%、补偿覆盖率降到 28%，或把净现比拉到 -0.2，体验一键触发并购与财务造假红旗警报！'
    },
    bondcb: {
      title:'🎫 可转债双低 / 强赎杀伤 & 长债久期利率冲击测算器',
      sliders:[
        ['可转债当前市场价',75,220,1,118,' 元'],
        ['对应转股价值（平价）',50,190,1,102,' 元'],
        ['纯债债底估算值',80,115,1,98,' 元'],
        ['是否触发强赎（0=未触发 / 1=已公告强赎）',0,1,1,0,''],
        ['长端债券修正久期',1,25,1,18,' 年'],
        ['市场利率变动 Δr（基点 bp）',-120,120,10,30,' bp']
      ],
      calc([cbPrice,parity,bondFloor,isCall,dur,drBp]) {
        const convPremPct = ((cbPrice / parity) - 1) * 100;
        const doubleLow = cbPrice + convPremPct;
        const newDoubleLow = 2 * cbPrice - bondFloor - parity;
        const callDropPct = ((parity / cbPrice) - 1) * 100;
        const drPct = drBp / 100;
        const bondImpact = -dur * drPct;
        let cbNote = '';
        if (isCall === 1) {
          cbNote = convPremPct > 5
            ? `🚨【强赎杀溢价警报】公告强赎后 ${convPremPct.toFixed(1)}% 的高转股溢价将向 0 暴力压缩，哪怕正股一分不跌，转债理论即面临 ${callDropPct.toFixed(1)}% 急跌，且切勿忘记在窗口期内卖出或转股！`
            : `⚠️ 已进入强赎窗口，请务必在最后交易/转股日前卖出或转股，避免被按面值加微薄利息强制赎回！`;
        } else if (cbPrice < 95) {
          cbNote = '⚠️ 跌破面值已不再等于“无脑保底”！2023 年搜特/蓝盾已打破零退市，务必核查正股是否 ST、评级下调或有信用违约隐患。';
        } else if (doubleLow <= 130 && convPremPct <= 25) {
          cbNote = '🟢 处于经典低双低 / 攻守兼备区间（排除信用雷后适合分散摊大饼或周频轮动）。';
        } else if (parity >= 125 && convPremPct >= 15) {
          cbNote = '🟡 临近 130 元强赎敏感带且溢价偏高，谨防突发强赎公告杀溢价！';
        } else {
          cbNote = '🟡 中性偏高双低区间，弹性或债底保护相对一般，注意控制仓位与分散度。';
        }
        return `【可转债体检】转股溢价率：${convPremPct.toFixed(1)}% ｜ 经典双低值：${doubleLow.toFixed(1)} ｜ 新双低值：${newDoubleLow.toFixed(1)}\n` +
          `${cbNote}\n` +
          `【债券久期冲击】修正久期 ${dur} 年的债券遇到利率变动 ${drBp >= 0 ? '+' : ''}${drBp} bp（${drPct >= 0 ? '+' : ''}${drPct.toFixed(2)}%）：理论价格变动 ≈ ${bondImpact >= 0 ? '+' : ''}${bondImpact.toFixed(2)}%` +
          (dur >= 12 && drBp > 0 ? '（⚠️ 低利率下超长久期回撤极易吞噬全年票息，短期资金严守 <6月货基 / >6月短债分层！）' : '');
      },
      task:'上半部测算可转债转股溢价率、双低值与强赎归零杀伤（试把现价拉到 165、平价 135 并把强赎开关拨到 1）；下半部测算超长债在利率反弹 30–50bp 时的真实价格回撤！'
    },
    sbcrep: {
      title:'💰 跨境净回购（扣 SBC 稀释）& 港股通税后股息测算器',
      sliders:[
        ['期初稀释总股本',1,200,1,94,' 亿股'],
        ['年度回购注销股数',0,15,0.1,1.4,' 亿股'],
        ['年度 SBC 股权激励新发/归属股数',0,10,0.1,1.1,' 亿股'],
        ['标的表面股息率',0,12,0.2,6.0,'%'],
        ['红利税档（0=10% / 1=港股通20% / 2=红筹28%）',0,2,1,1,''],
        ['年内汇率变动（外币相对本币）',-15,15,1,0,'%']
      ],
      calc([shares,buyback,sbc,divPct,taxMode,fxPct]) {
        const netShares = buyback - sbc;
        const grossRepPct = (buyback / shares) * 100;
        const netRepPct = (netShares / shares) * 100;
        const taxRates = [10, 20, 28];
        const taxLabels = ['10%（直投基准/低税）', '20%（港股通 H 股/本地股）', '28%（红筹叠加 10%+90%×20%）'];
        const taxRate = taxRates[taxMode] ?? 20;
        const afterTaxDiv = divPct * (1 - taxRate / 100);
        const taxDrag = divPct - afterTaxDiv;
        const totalShareholderYield = netRepPct + afterTaxDiv;
        const fxAdjustedYield = ((1 + totalShareholderYield / 100) * (1 + fxPct / 100) - 1) * 100;
        const repVerdict = netRepPct >= 1.5
          ? `🟢 真金白银净注销增厚（净回购 +${netRepPct.toFixed(2)}%/年，远超 SBC 稀释）`
          : netRepPct >= 0
            ? `🟡 温和净回购（名义回购 ${grossRepPct.toFixed(2)}% 中，大部分用于对冲 ${(sbc / shares * 100).toFixed(2)}% 的 SBC 稀释，净增厚仅 +${netRepPct.toFixed(2)}%）`
            : `🔴 持续净稀释警报！SBC 增发超过回购注销，老股东每年被净摊薄 ${Math.abs(netRepPct).toFixed(2)}%！`;
        return `【净回购体检】${repVerdict}\n` +
          `【税后股息算账】按税档 ${taxLabels[taxMode]}：名义股息 ${divPct.toFixed(1)}% → 税后实得 ${afterTaxDiv.toFixed(2)}%（红利税吃掉 ${taxDrag.toFixed(2)} 个百分点）\n` +
          `【跨境综合股东回报】净回购率 + 税后股息率 = ${totalShareholderYield >= 0 ? '+' : ''}${totalShareholderYield.toFixed(2)}% ｜ 计入 ${fxPct >= 0 ? '+' : ''}${fxPct}% 汇率变动后本币综合回报 ≈ ${fxAdjustedYield >= 0 ? '+' : ''}${fxAdjustedYield.toFixed(2)}%`;
      },
      task:'上半部默认还原“回购 1.4 亿股 vs SBC 1.1 亿股”的真实净回购对冲算账；下半部可一键切换港股通 20% 与红筹叠加 28% 红利税，并叠加汇率变动查看真实本币回报！'
    },
    kelly: {
      title:'🎲 凯利公式、半凯利单票上限 & 连续亏损残余本金测算器',
      sliders:[
        ['估算胜率 p（看对概率）',20,85,1,55,'%'],
        ['估算赔率 b（赚时幅度 ÷ 亏时幅度）',0.5,5.0,0.1,2.0,' 倍'],
        ['实际下注比例（0=全凯利 / 1=半凯利 / 2=1/4凯利）',0,2,1,1,''],
        ['单次止损/看错可能亏损幅度',10,100,5,30,'%'],
        ['极端连续看错次数（压力测试）',3,10,1,5,' 次']
      ],
      calc([winPct,odds,mode,lossPct,streak]) {
        const p = winPct / 100;
        const q = 1 - p;
        const rawKelly = (odds * p - q) / odds; // 标准凯利分数（假设全额押注输光）
        const expEdge = p * odds - q;           // 每单位风险期望收益
        if (rawKelly <= 0) {
          return `【凯利判定】🔴 期望优势为负（${(expEdge * 100).toFixed(1)}%），标准凯利仓位 = 0%！\n` +
            `【执行铁律】胜率 ${winPct}% × 赔率 ${odds.toFixed(1)} 倍在数学上属于“久赌必输”的负期望局，严禁出手（哪怕只买 5% 也是送钱）！`;
        }
        const mults = [1, 0.5, 0.25];
        const modeNames = ['全凯利（高波动警戒）', '半凯利（收益占 75% · 波动砍半）', '1/4 凯利（超稳健睡眠模式）'];
        const chosenFrac = rawKelly * (mults[mode] ?? 0.5);
        // 若单次看错最大亏损为 lossPct%，换算为股票仓位权重，但硬封顶 35% 防黑天鹅未知未知风险
        const rawStockPos = Math.min(100, (chosenFrac * 100));
        const cappedPos = Math.min(35, rawStockPos);
        const perLossImpact = (cappedPos / 100) * (lossPct / 100);
        const remAfterStreak = Math.pow(1 - perLossImpact, streak) * 100;
        const ddAfterStreak = 100 - remAfterStreak;
        const warning = mode === 0
          ? '⚠️ 警告：全凯利对胜率高估极度敏感！一旦胜率估高 10%，全凯利就会变成“过度下注”，波动剧烈且复利反降！'
          : '🟢 半凯利或 1/4 凯利只需牺牲约 25% 理论极致增速，却能把净值方差砍掉 75%，大幅降低黑天鹅爆仓概率。';
        return `【期望优势】每冒 1 元风险期望赚 +${expEdge.toFixed(2)} 元 ｜ 理论全凯利分数：${(rawKelly * 100).toFixed(1)}%\n` +
          `【${modeNames[mode]}】建议风控仓位：${rawStockPos.toFixed(1)}%（叠加上限护栏 ≤35% 后执行上限：${cappedPos.toFixed(1)}%）\n` +
          `【连亏 ${streak} 次压力测试】每次该仓位看错跌 -${lossPct}% 时，总账户回撤 ≈ -${ddAfterStreak.toFixed(1)}%（残余本金 ${remAfterStreak.toFixed(1)}%）\n` +
          warning;
      },
      task:'输入你对某笔机会估算的胜率与赔率，对比全凯利 / 半凯利 / 1/4 凯利的仓位差异，并测试极端连亏 5–8 次后你的总账户还能活下来多少本金！'
    }
  };
  function describe(key, values) {
    const lab = labs[key];
    const inputs = lab.sliders.map(([name,,,,,unit],i) => `${name} ${values[i]}${unit ?? '%'}`);
    return `${lab.title}\n${inputs.join('，')}\n${lab.calc(values)}`;
  }
  function render(key, saved) {
    const lab = labs[key];
    if (!lab) return '';
    const values = saved || lab.sliders.map(s => s[4]);
    return `<div class="lab-box" data-lab="${key}">
      <div class="lab-header"><h3 class="lab-title">${lab.title}</h3><span class="lab-tag">交互实验</span></div>
      <p>${lab.task}</p>
      <div class="controls-grid cols-2">${lab.sliders.map(([label,min,max,step,,unit],i) => `
        <label class="control-item">
          <span class="control-top">${label}<span class="control-val"><span>${values[i]}</span>${unit ?? '%'}</span></span>
          <input type="range" min="${min}" max="${max}" step="${step}" value="${values[i]}" aria-label="${label}">
        </label>`).join('')}</div>
      <div class="highlight-box study-text" aria-live="polite">${lab.calc(values)}</div>
    </div>`;
  }
  function update(input) {
    const box = input.closest('[data-lab]');
    input.closest('label').querySelector('.control-val span').textContent = input.value;
    const values = Array.from(box.querySelectorAll('input'), el => Number(el.value));
    box.querySelector('.highlight-box').textContent = labs[box.dataset.lab].calc(values);
    return values;
  }
  return {render, update, describe};
}
