// ==================== v23.0 埃尔德（Elder）左右页情绪决策日志 & 过程 A–E 打分台 ====================
function createElderLog() {
  const h = escapeHtml;
  const KEY = 'zhixing_invest_elderlog_v1';

  const EMOTIONS = [
    { id: 'calm', icon: '🧘', label: '冷静理性', tone: 'good', tip: '系统 2 主导，按买前清单与估值边界决策' },
    { id: 'fomo', icon: '😰', label: '怕踏空 FOMO', tone: 'danger', tip: '⚠️ 极高危情绪！先强制冷却 48 小时再决定' },
    { id: 'greedy', icon: '🔥', label: '贪婪兴奋', tone: 'warn', tip: '⚠️ 谨防线性外推与忽视安全边际' },
    { id: 'revenge', icon: '😤', label: '不甘心想回本', tone: 'danger', tip: '⚠️ 沉没成本锚定高发区！切忌报复性加仓' },
    { id: 'panic', icon: '😱', label: '恐慌想逃', tone: 'danger', tip: '⚠️ 跌停/暴跌杏仁核劫持！先跑 30 分钟五问 SOP' }
  ];
  const ACTIONS = ['模拟观察', '分批建仓', '低估加仓', '纪律止盈', '认错斩仓'];
  const SPECIES = ['稳定增长型', '快速增长型', '困境反转型', '强周期型', '缓慢高息/红利', '隐蔽资产型', '宽基指数 ETF'];
  const OUTCOMES = ['仍在跟踪/持有', '按计划获利兑现', '按计划小亏止损', '情绪违规导致大亏', '违规但撞大运赚钱（极危！）'];
  const GRADES = [
    { id: 'A', label: 'A 级 · 严格守宪', tone: 'good', desc: '完全遵守投资宪法、买前清单与证伪纪律（哪怕亏小钱也是 A 级！）' },
    { id: 'B', label: 'B 级 · 基本合规', tone: 'good', desc: '大方向严格符合体系，仅仓位节奏或细节有微小可优化处' },
    { id: 'C', label: 'C 级 · 略有摇摆', tone: 'warn', desc: '部分受短期噪音干扰，需要重读对应课程校准心态' },
    { id: 'D', label: 'D 级 · 情绪违规', tone: 'danger', desc: '明显受 FOMO/恐慌/不甘心驱使，哪怕撞大运赚钱也必须敲警钟！' },
    { id: 'E', label: 'E 级 · 严重破戒', tone: 'danger', desc: '触犯不为清单（加杠杆、买财报红灯股或盲目抄底），必须彻底复盘根因！' }
  ];

  function demoEntries() {
    return [
      {
        id: 'el_demo_1',
        isDemo: true,
        createdAt: '示范案例 · 守纪标杆',
        symbol: '海康威视（示范观察）',
        action: '模拟观察',
        species: '稳定增长型',
        checkScore: 9,
        emotion: 'calm',
        thesis: '1H26 毛利 49.97%、研发 61.7 亿是大华 3.1 倍、净现金 384 亿且派息率 74%；剔除存储涨价周期后按保守净利打 8 折核定安全边际，耐心等待击球区。',
        falsify: '若创新业务剔除存储后内生增速失速、应收周转天数恶化超 160 天或大额并购商誉异动，立刻调低评级或退出。',
        review: {
          updatedAt: '示范复盘',
          outcome: '仍在跟踪/持有',
          grade: 'A',
          lesson: '盘前用 30 分钟年报 SOP 和单股体检台把好坏账口径全部算清，情绪全程平稳，不急不躁。'
        }
      },
      {
        id: 'el_demo_2',
        isDemo: true,
        createdAt: '示范案例 · 情绪警钟',
        symbol: '某热门题材股（反面警示）',
        action: '分批建仓',
        species: '快速增长型',
        checkScore: 3,
        emotion: 'fomo',
        thesis: '看到群里都在晒连续三天涨停截图，没翻年报现金流也没算真实估值，怕明天再买不进就盘中追高冲进去了。',
        falsify: '下单时未写清证伪退出条件（高危破戒！）。',
        review: {
          updatedAt: '示范复盘',
          outcome: '违规但撞大运赚钱（极危！）',
          grade: 'D',
          lesson: '虽然碰巧次日冲高赚了 6% 跑掉，但按过程打分必须给 D 级！“坏纪律撞上好运气”是最毒的毒药，下次一定会让我加倍重仓栽进大坑——以后凡勾选“怕踏空 FOMO”一律强制锁屏 48 小时！'
        }
      }
    ];
  }

  function loadEntries() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {}
    return demoEntries();
  }

  function saveEntries(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch {}
  }

  let entries = loadEntries();
  let filterMode = 'all'; // all | pending | done | warn
  let editingReviewId = null;
  let draft = {
    symbol: '',
    action: '模拟观察',
    species: '稳定增长型',
    checkScore: 8,
    emotion: 'calm',
    thesis: '',
    falsify: ''
  };
  let reviewDraft = { outcome: '仍在跟踪/持有', grade: 'A', lesson: '' };

  function todayStamp() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function getEmotion(id) {
    return EMOTIONS.find(e => e.id === id) || EMOTIONS[0];
  }
  function getGrade(id) {
    return GRADES.find(g => g.id === id) || GRADES[0];
  }

  function buildMarkdown() {
    const lines = [
      '# 埃尔德左右页情绪决策日志 & 过程 A–E 复盘档案',
      `> 导出时间：${todayStamp()} ｜ 共 ${entries.length} 条记录 ｜ 知行认知 · 投资认知实验室`,
      ''
    ];
    entries.forEach((it, idx) => {
      const em = getEmotion(it.emotion);
      lines.push(`## ${idx + 1}. ${it.symbol}（${it.action} · ${it.species}）`);
      lines.push(`- **左页 · 记录时间**：${it.createdAt} ｜ **当下情绪**：${em.icon} ${em.label} ｜ **买前清单**：${it.checkScore} / 10`);
      lines.push(`- **核心逻辑与安全边际**：${it.thesis}`);
      lines.push(`- **预设证伪退出红线**：${it.falsify}`);
      if (it.review) {
        const g = getGrade(it.review.grade);
        lines.push(`- **右页 · 事后复盘（${it.review.updatedAt}）**：客观结果「${it.review.outcome}」 ｜ 过程纪律评分 **${g.label}**`);
        lines.push(`- **复盘洞察与改进**：${it.review.lesson}`);
      } else {
        lines.push(`- **右页 · 事后复盘**：待补充复盘`);
      }
      lines.push('');
    });
    return lines.join('\n');
  }

  function renderStatsPanel() {
    const total = entries.length;
    const reviewed = entries.filter(e => Boolean(e.review));
    const goodProcess = reviewed.filter(e => e.review.grade === 'A' || e.review.grade === 'B').length;
    const goodRate = reviewed.length ? Math.round((goodProcess / reviewed.length) * 100) : 0;
    const badEmotionCnt = entries.filter(e => e.emotion !== 'calm').length;
    const badEmotionPct = total ? Math.round((badEmotionCnt / total) * 100) : 0;

    const emoBars = EMOTIONS.map(em => {
      const grp = entries.filter(e => e.emotion === em.id);
      const revGrp = grp.filter(e => Boolean(e.review));
      const viol = revGrp.filter(e => e.review.grade === 'D' || e.review.grade === 'E').length;
      const share = total ? Math.round((grp.length / total) * 100) : 0;
      const barCol = em.tone === 'good' ? 'var(--primary)' : (em.tone === 'warn' ? 'var(--gold)' : 'var(--danger)');
      return `
        <div class="elder-emo-row">
          <div class="elder-emo-head">
            <span>${em.icon} ${em.label}</span>
            <span>${grp.length} 笔${revGrp.length ? ` · D/E 违规 ${viol}/${revGrp.length}` : ''}</span>
          </div>
          <div class="volume-bar-track">
            <div class="volume-bar-fill" style="width:${share}%; background:${barCol};"></div>
          </div>
        </div>`;
    }).join('');

    return `
      <div class="elder-kpi-grid">
        <div class="elder-kpi"><strong>${total}</strong><span>累计决策日志</span></div>
        <div class="elder-kpi"><strong>${reviewed.length}</strong><span>已完成右页复盘</span></div>
        <div class="elder-kpi" style="color:var(--primary);"><strong>${goodRate}%</strong><span>过程 A/B 守纪率</span></div>
        <div class="elder-kpi" style="color:${badEmotionPct >= 40 ? 'var(--danger)' : 'var(--gold-text)'};"><strong>${badEmotionPct}%</strong><span>非冷静情绪触发</span></div>
      </div>
      <div class="elder-emo-box">
        <div class="info-kicker" style="margin-bottom:8px;">📊 情绪 × 违规透视雷达（抓出你最容易破戒的情绪陷阱）</div>
        ${emoBars}
      </div>`;
  }

  function renderLeftForm(wrapFn, primaryFn, btnFn) {
    const curEmo = getEmotion(draft.emotion);
    const emoBtns = EMOTIONS.map(em =>
      `<button type="button" class="choice-btn elder-emo-btn ${draft.emotion === em.id ? 'selected' : ''}" data-study="el-emo/${em.id}">${em.icon} ${em.label}</button>`
    ).join('');

    const emoWarn = draft.emotion !== 'calm'
      ? `<div class="highlight-box warning" style="margin:10px 0 12px;"><strong>${curEmo.icon} 情绪冷却警报：</strong>${h(curEmo.tip)}</div>`
      : '';

    return `
      <div class="elder-form-grid">
        <label class="sc-field">
          <span class="sc-field-lbl">标的名称 / 代码 *</span>
          <input type="text" data-el="symbol" value="${h(draft.symbol)}" placeholder="例：长江电力 / 沪深300ETF" />
        </label>
        <label class="sc-field">
          <span class="sc-field-lbl">决策动作</span>
          <select class="elder-select" data-el="action">${ACTIONS.map(a => `<option value="${a}" ${draft.action === a ? 'selected' : ''}>${a}</option>`).join('')}</select>
        </label>
        <label class="sc-field">
          <span class="sc-field-lbl">林奇六类物种标签</span>
          <select class="elder-select" data-el="species">${SPECIES.map(s => `<option value="${s}" ${draft.species === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
        </label>
      </div>

      <label class="control-item" style="margin:12px 0;">
        <span class="control-top">买入前十条防错清单通过数<span class="control-val"><span id="el-chk-val">${draft.checkScore}</span> / 10</span></span>
        <input type="range" min="0" max="10" step="1" value="${draft.checkScore}" data-el="checkScore" aria-label="买入前十条清单通过数" />
      </label>

      <div class="study-label" style="margin-top:6px;">此刻内心最诚实的真实情绪（埃尔德日志核心项）*</div>
      <div class="elder-emo-grid">${emoBtns}</div>
      ${emoWarn}

      <label for="el-thesis" class="study-label">左页 · 核心逻辑、估值锚与安全边际 *</label>
      <textarea id="el-thesis" class="note-area" data-el="thesis" placeholder="用 3 句大白话写清：它靠什么赚钱？估值处于什么分位？为什么现在值得观察或出手？">${h(draft.thesis)}</textarea>

      <label for="el-falsify" class="study-label">左页 · 必须事前写死的「证伪卖出红线」 *</label>
      <textarea id="el-falsify" class="note-area" style="min-height:76px;" data-el="falsify" placeholder="如果未来财报或基本面出现什么具体变化（而非短期股价波动），我就果断认错离场？">${h(draft.falsify)}</textarea>

      ${wrapFn(primaryFn('el-add', '🔒 锁定写入左页入场日志 →') + btnFn('checklist', '📋 先核对十条买前清单') + btnFn('el-export', '📥 导出全部日志 (.md)'))}`;
  }

  function renderEntriesList(wrapFn, btnFn, primaryFn) {
    const tabs = [
      ['all', `全部 (${entries.length})`],
      ['pending', `待右页复盘 (${entries.filter(e => !e.review).length})`],
      ['done', `已复盘 (${entries.filter(e => e.review).length})`],
      ['warn', `D/E 警钟 (${entries.filter(e => e.review && (e.review.grade === 'D' || e.review.grade === 'E')).length})`]
    ];
    const filterBar = `<div class="kg-links-wrap" style="margin-bottom:14px;">${tabs.map(([k, lbl]) =>
      `<button type="button" class="${filterMode === k ? 'kg-link-chip study-current' : 'kg-link-chip'}" data-study="el-filter/${k}">${lbl}</button>`
    ).join('')}</div>`;

    const shown = entries.filter(e => {
      if (filterMode === 'pending') return !e.review;
      if (filterMode === 'done') return Boolean(e.review);
      if (filterMode === 'warn') return Boolean(e.review && (e.review.grade === 'D' || e.review.grade === 'E'));
      return true;
    });

    const cards = shown.length ? shown.map(it => {
      const em = getEmotion(it.emotion);
      const rev = it.review;
      const g = rev ? getGrade(rev.grade) : null;
      const isEditing = editingReviewId === it.id;

      let rightHtml = '';
      if (isEditing) {
        const gradeBtns = GRADES.map(gr =>
          `<button type="button" class="choice-btn ${reviewDraft.grade === gr.id ? 'selected' : ''}" data-study="el-rgrade/${gr.id}">${gr.label}</button>`
        ).join('');
        rightHtml = `
          <div class="elder-page elder-right-edit">
            <div class="info-kicker">✏️ 右页 · 事后过程复盘与 A–E 打分</div>
            <label class="sc-field" style="margin:8px 0 10px;">
              <span class="sc-field-lbl">客观结果分类</span>
              <select class="elder-select" data-el-rev="outcome">${OUTCOMES.map(o => `<option value="${o}" ${reviewDraft.outcome === o ? 'selected' : ''}>${o}</option>`).join('')}</select>
            </label>
            <div class="study-label">过程纪律独立打分（只看是否守宪，不以单次涨跌论英雄）</div>
            <div class="scenario-options" style="margin-bottom:10px;">${gradeBtns}</div>
            <label class="study-label">复盘反思与永久改进规则</label>
            <textarea class="note-area" style="min-height:80px;" data-el-rev="lesson" placeholder="写清哪一步做对了、哪一步被情绪带偏了、下一次用什么硬规则防错？">${h(reviewDraft.lesson)}</textarea>
            ${wrapFn(primaryFn(`el-rsave/${it.id}`, '💾 保存右页复盘') + btnFn('el-rcancel', '取消'))}
          </div>`;
      } else if (rev) {
        const gCls = g.tone === 'good' ? 'sc-tone-good' : (g.tone === 'warn' ? 'sc-tone-warn' : 'sc-tone-danger');
        rightHtml = `
          <div class="elder-page elder-right ${gCls}">
            <div class="info-kicker">右页 · 事后复盘（${h(rev.updatedAt)}）</div>
            <div class="elder-grade-line">
              <span class="ind-grade-pill tone-${g.tone === 'good' ? 'primary' : (g.tone === 'warn' ? 'gold' : 'danger')}">${h(g.label)}</span>
              <span class="elder-outcome-tag">${h(rev.outcome)}</span>
            </div>
            <p class="study-text" style="margin:8px 0 0;"><strong>复盘改进：</strong>${h(rev.lesson)}</p>
            <div class="kg-links-wrap" style="margin-top:10px; margin-bottom:0;">
              ${btnFn(`el-redit/${it.id}`, '✏️ 修订右页复盘')}
              ${btnFn(`el-del/${it.id}`, '🗑️ 删除记录')}
            </div>
          </div>`;
      } else {
        rightHtml = `
          <div class="elder-page elder-right-empty">
            <div class="info-kicker">右页 · 待事后复盘</div>
            <p class="study-text" style="margin:6px 0 12px;">等待一个季度、或完成平仓/证伪检验后，回来诚实给这次决策的“过程纪律”打 A–E 分！</p>
            <div class="kg-links-wrap" style="margin-bottom:0;">
              ${primaryFn(`el-redit/${it.id}`, '✏️ 填写右页复盘与 A–E 打分 →')}
              ${btnFn(`el-del/${it.id}`, '🗑️ 删除')}
            </div>
          </div>`;
      }

      return `
        <div class="elder-spread-card">
          <div class="elder-page elder-left">
            <div class="info-kicker">左页 · ${h(it.createdAt)} · ${h(it.action)} · ${h(it.species)}</div>
            <h3 style="margin:4px 0 8px;">${h(it.symbol)}</h3>
            <div class="elder-meta-tags">
              <span class="ind-grade-pill tone-${em.tone === 'good' ? 'primary' : (em.tone === 'warn' ? 'gold' : 'danger')}">${em.icon} ${em.label}</span>
              <span class="elder-chk-tag">买前清单 ${it.checkScore}/10</span>
            </div>
            <p class="study-text" style="margin:8px 0 6px;"><strong>核心逻辑：</strong>${h(it.thesis)}</p>
            <p class="study-text" style="margin:0; color:var(--gold-text);"><strong>证伪红线：</strong>${h(it.falsify)}</p>
          </div>
          ${rightHtml}
        </div>`;
    }).join('') : `<p class="study-text">当前筛选条件下暂无日志记录，可以在上方左页写下你的第一笔理性观察或决策！</p>`;

    return filterBar + cards;
  }

  function renderElderLog(headerFn, sectionFn, wrapFn, btnFn, primaryFn) {
    return headerFn(
      'elderlog',
      '📓 埃尔德左右页情绪决策日志 & 过程 A–E 打分台',
      '落地第 199 课亚历山大·埃尔德（Elder）职业交易日记体系：左页在下单/观察瞬间锁死逻辑、证伪红线与真实情绪，右页事后按“过程守纪度”独立打 A–E 分，把每一笔经验都炼成复利护甲！',
      `左页锁情绪与红线 · 右页打过程 A–E 分 · 已接入跨设备 JSON 备份`
    ) +
    sectionFn('01 · 情绪 × 过程纪律透视仪表板', '用冷冰冰的数据揪出最容易劫持你双手的情绪陷阱', renderStatsPanel()) +
    sectionFn('02 · 新建左页入场 / 模拟观察锁定卡', '盘前冷静写清四要素：物种 × 清单 × 情绪 × 证伪红线', renderLeftForm(wrapFn, primaryFn, btnFn)) +
    sectionFn('03 · 我的左右页决策档案库', '永远按过程打分，绝不把“坏纪律撞上好运气”当成实力', renderEntriesList(wrapFn, btnFn, primaryFn));
  }

  function handleInput(el) {
    if (el.dataset.el) {
      const k = el.dataset.el;
      draft[k] = k === 'checkScore' ? Number(el.value) : el.value;
      if (k === 'checkScore') {
        const vEl = document.getElementById('el-chk-val');
        if (vEl) vEl.textContent = el.value;
      }
      return true;
    }
    if (el.dataset.elRev) {
      reviewDraft[el.dataset.elRev] = el.value;
      return true;
    }
    return false;
  }

  function handleClick(action, id, sub, rerender) {
    if (action === 'el-emo') {
      draft.emotion = id || 'calm';
      rerender();
      return true;
    }
    if (action === 'el-add') {
      if (!draft.symbol.trim() || !draft.thesis.trim()) {
        if (typeof showToast === 'function') showToast('请至少填写「标的名称」与「左页核心逻辑」');
        return true;
      }
      const item = {
        id: 'el_' + Date.now(),
        createdAt: todayStamp(),
        symbol: draft.symbol.trim(),
        action: draft.action,
        species: draft.species,
        checkScore: Number(draft.checkScore) || 0,
        emotion: draft.emotion,
        thesis: draft.thesis.trim(),
        falsify: draft.falsify.trim() || '（尚未设定证伪红线，建议尽快补充！）',
        review: null
      };
      entries.unshift(item);
      saveEntries(entries);
      draft = { symbol: '', action: '模拟观察', species: draft.species, checkScore: 8, emotion: 'calm', thesis: '', falsify: '' };
      if (typeof showToast === 'function') showToast('🔒 已锁定写入左页日志！静候日后右页客观复盘');
      rerender();
      return true;
    }
    if (action === 'el-filter') {
      filterMode = id || 'all';
      rerender();
      return true;
    }
    if (action === 'el-redit') {
      const found = entries.find(e => e.id === id);
      if (found) {
        editingReviewId = id;
        reviewDraft = found.review
          ? { outcome: found.review.outcome, grade: found.review.grade, lesson: found.review.lesson }
          : { outcome: '仍在跟踪/持有', grade: found.emotion === 'calm' ? 'A' : 'D', lesson: '' };
        rerender();
      }
      return true;
    }
    if (action === 'el-rgrade') {
      reviewDraft.grade = id || 'A';
      rerender();
      return true;
    }
    if (action === 'el-rcancel') {
      editingReviewId = null;
      rerender();
      return true;
    }
    if (action === 'el-rsave') {
      const found = entries.find(e => e.id === id);
      if (found) {
        found.review = {
          updatedAt: todayStamp(),
          outcome: reviewDraft.outcome,
          grade: reviewDraft.grade,
          lesson: reviewDraft.lesson.trim() || '已完成过程复盘评分。'
        };
        saveEntries(entries);
        editingReviewId = null;
        if (typeof showToast === 'function') showToast(`✅ 已保存右页复盘（过程评分 ${found.review.grade} 级）`);
        rerender();
      }
      return true;
    }
    if (action === 'el-del') {
      entries = entries.filter(e => e.id !== id);
      if (editingReviewId === id) editingReviewId = null;
      saveEntries(entries);
      if (typeof showToast === 'function') showToast('已删除该条日志记录');
      rerender();
      return true;
    }
    if (action === 'el-export') {
      const md = buildMarkdown();
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `埃尔德左右页情绪决策日志-${todayStamp().slice(0, 10)}.md`;
      a.click();
      URL.revokeObjectURL(url);
      if (typeof showToast === 'function') showToast('📥 已导出《埃尔德左右页情绪决策日志.md》！');
      return true;
    }
    return false;
  }

  return {
    renderElderLog,
    handleInput,
    handleClick,
    count: () => entries.length
  };
}
