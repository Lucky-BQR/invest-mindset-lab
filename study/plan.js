function allocationExercise() {
  // 样例只做静态算术。现金支出和市场损失分开计算，避免把支出算成亏损。
  const fields = [
    ['budget','模拟本金（万元）',100,0.01,1000000],
    ['need','期内必须支付（万元）',20,0,1000000],
    ['cash','现金占比（%）',20,0,100],
    ['equity','股票占比（%）',50,0,100],
    ['stockReturn','情景中股票涨跌（%）',-30,-100,500],
    ['bondReturn','情景中债券涨跌（%）',-10,-100,500],
    ['limit','可承受的市场损失（万元）',15,0,1000000]
  ];
  const money = n => `${Number(n.toFixed(4))} 万元`;
  function calculate(input) {
    const numbers = [];
    for (const [id,label,,min,max] of fields) {
      const n = Number(input[id]);
      if (input[id] === '' || !Number.isFinite(n) || n < min || n > max) {
        return {error:`请检查“${label}”，范围为 ${min} 到 ${max}。`};
      }
      numbers.push(n);
    }
    const [budget,need,cash,equity,s,b,limit] = numbers;
    if (cash + equity > 100) return {error:'股票和现金的占比合计不能超过 100%。'};
    const bonds = +(100 - equity - cash).toFixed(8);
    const flow = budget * cash / 100 - need;
    const pnl = budget * (s * equity + b * bonds) / 10000;
    const end = budget + pnl - need;
    return {
      input:`本金 ${money(budget)}，预计支出 ${money(need)}，可承受损失 ${money(limit)}。\n现金 ${cash}%，股票 ${equity}%，债券 ${bonds}%。股票涨跌 ${s}%，债券涨跌 ${b}%。`,
      output:[
        `债券占剩余的 ${bonds}%。市场变化后组合为 ${money(budget + pnl)}，${pnl < 0 ? '损失' : '收益'} ${money(Math.abs(pnl))}。`,
        flow < -1e-8 ? `现金缺口 ${money(-flow)}，需要另找资金或卖出资产。` : `按期支付后现金还剩 ${money(Math.max(0,flow))}。`,
        -pnl > limit + 1e-8 ? `市场损失超出预设上限 ${money(-pnl - limit)}。` : '此情景的市场损失在预设范围内。',
        end < -1e-8 ? `即使全部变现，支付后仍有 ${money(-end)} 缺口。` : `扣除这笔支出，组合剩余 ${money(Math.max(0,end))}。`
      ].join('\n')
    };
  }
  function values() {
    return Object.fromEntries(fields.map(([id]) => [id,document.getElementById('plan-'+id).value]));
  }
  function update() {
    const result = calculate(values());
    document.getElementById('plan-result').textContent = result.error || result.output;
    return result;
  }
  function form(draft) {
    return `<div class="controls-grid cols-2">${fields.map(([id,label,start,min,max]) => {
      const v = draft[id] === '' ? '' : Number(draft[id] ?? start);
      return `<label class="control-item"><span class="control-top">${label}</span>
        <input class="kg-search" id="plan-${id}" data-field="${id}" type="number" step="any" min="${min}" max="${max}" value="${v}"></label>`;
    }).join('')}</div>
    <div class="highlight-box study-text" id="plan-result" aria-live="polite"></div>`;
  }
  function describeDraft(draft) {
    const input = Object.fromEntries(fields.map(([id,,start]) => [id,draft[id] ?? start]));
    const result = calculate(input);
    if (!result.error) return result.input+'\n'+result.output;
    return fields.map(([id,label]) => label+' '+(input[id] === '' ? '未填' : input[id])).join('，')+'\n'+result.error;
  }
  return {form,update,values,describeDraft};
}
