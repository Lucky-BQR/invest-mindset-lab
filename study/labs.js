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
