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
    }
  };
  function describe(key, values) {
    const lab = labs[key];
    const inputs = lab.sliders.map(([name,,,,,unit],i) => `${name} ${values[i]}${unit || '%'}`);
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
          <span class="control-top">${label}<span class="control-val"><span>${values[i]}</span>${unit || '%'}</span></span>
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
