// ==================== 全领域人类核心词条百科引擎 (v6.0 · 跨界金融同构满级版) ====================
const WIKI_DONE_KEY = 'zhixing_wiki_done_v1';
const WIKI_NOTES_KEY = 'zhixing_wiki_notes_v1';
const WIKI_LENS_PREF_KEY = 'zhixing_wiki_show_lens_v1';

let wikiDone = new Set();
let wikiNotes = {};
let wikiState = {
  activeDomain: 'all',
  activeFinanceTheme: 'all',
  showFinanceLens: true,
  searchQuery: '',
  filterStatus: 'all', // 'all' | 'todo' | 'done'
  page: 1,
  pageSize: 12,
  openTermId: null,
  initialized: false
};

function getAllWikiDomains() {
  return window.WIKI_REGISTRY || [];
}

function getAllWikiTerms() {
  const list = [];
  getAllWikiDomains().forEach(dom => {
    dom.terms.forEach(([id, name, group, source, summary, detail]) => {
      list.push({
        id,
        name,
        group,
        source,
        summary,
        detail,
        domainId: dom.id,
        domainName: dom.name,
        domainIcon: dom.icon,
        color: dom.color,
        lightColor: dom.lightColor
      });
    });
  });
  return list;
}

function getWikiColor(dom) {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  return isDark ? dom.color : dom.lightColor;
}

function loadWikiStorage() {
  try {
    const rawDone = localStorage.getItem(WIKI_DONE_KEY);
    if (rawDone) {
      const arr = JSON.parse(rawDone);
      if (Array.isArray(arr)) wikiDone = new Set(arr);
    }
    const rawNotes = localStorage.getItem(WIKI_NOTES_KEY);
    if (rawNotes) {
      wikiNotes = JSON.parse(rawNotes) || {};
    }
    const rawLens = localStorage.getItem(WIKI_LENS_PREF_KEY);
    if (rawLens !== null) {
      wikiState.showFinanceLens = rawLens !== '0';
    }
  } catch {
    // 忽略异常
  }
}

function saveWikiDone() {
  try {
    localStorage.setItem(WIKI_DONE_KEY, JSON.stringify([...wikiDone]));
  } catch {
    // 忽略异常
  }
}

function saveWikiNote(termId, val) {
  wikiNotes[termId] = val;
  try {
    localStorage.setItem(WIKI_NOTES_KEY, JSON.stringify(wikiNotes));
  } catch {
    // 忽略异常
  }
}

function termMatchesFinanceTheme(termId, themeId) {
  if (!themeId || themeId === 'all') return true;
  const info = window.WikiFinanceBridge?.getTermBridge(termId);
  return info ? info.themeIds.includes(themeId) : true;
}

function updateWikiStatsUI() {
  const domains = getAllWikiDomains();
  const allTerms = getAllWikiTerms();
  const statsEl = document.getElementById('wikiStatsText');
  if (statsEl) {
    statsEl.textContent = `已掌握 ${wikiDone.size} / ${allTerms.length} 个核心词条 · 覆盖 ${domains.length} 大人类全领域 · 已全量打通 40 卷 200 堂金融大课与跨界投研映射`;
  }
  if (typeof syncDashboardKPIs === 'function') syncDashboardKPIs();
}

// 渲染顶部「金融·经济母题底线标签栏」（去胶囊按钮化 · 杂志级底线导航）
function renderWikiFinanceBar() {
  const bar = document.getElementById('wikiFinanceFilterBar');
  if (!bar || !window.WIKI_FIN_THEMES) return;

  const domains = getAllWikiDomains();
  const targetDomains = wikiState.activeDomain === 'all'
    ? domains
    : domains.filter(d => d.id === wikiState.activeDomain);
  const scopedTerms = targetDomains.flatMap(d => d.terms);

  const tabsHtml = window.WIKI_FIN_THEMES.map(th => {
    const cnt = th.id === 'all'
      ? scopedTerms.length
      : scopedTerms.filter(([id]) => termMatchesFinanceTheme(id, th.id)).length;
    const isAct = wikiState.activeFinanceTheme === th.id;
    const label = th.id === 'all' ? '全部母题' : th.short;
    return `
      <button type="button" class="wiki-theme-tab ${isAct ? 'active' : ''}" onclick="selectWikiFinanceTheme('${th.id}')" title="${escapeHtml(th.desc)}">
        <span>${th.icon} ${escapeHtml(label)}</span>
        <small>${cnt}</small>
      </button>
    `;
  }).join('');

  const curThemeObj = window.WIKI_FIN_THEMES.find(t => t.id === wikiState.activeFinanceTheme);
  const activeHint = curThemeObj && curThemeObj.id !== 'all'
    ? `<div class="wiki-fin-active-note">
        <span>${curThemeObj.icon} <strong>${escapeHtml(curThemeObj.name)}：</strong>${escapeHtml(curThemeObj.desc)}</span>
        <button type="button" class="ui-text-action" onclick="selectWikiFinanceTheme('all')">清除母题筛选 ×</button>
      </div>`
    : '';

  bar.innerHTML = `
    <div class="wiki-theme-strip">
      <div class="wiki-theme-tabs" role="tablist" aria-label="金融与经济母题透镜">${tabsHtml}</div>
      <button type="button" class="wiki-lens-switch ${wikiState.showFinanceLens ? 'on' : ''}" onclick="toggleWikiFinanceLens()" title="在卡片上展示或收起金融同构速览">
        映射速览：${wikiState.showFinanceLens ? '开' : '关'}
      </button>
    </div>
    ${activeHint}
  `;
}

function selectWikiFinanceTheme(themeId) {
  wikiState.activeFinanceTheme = themeId || 'all';
  wikiState.page = 1;
  renderWikiFinanceBar();
  renderWikiSidebar();
  renderWikiContent();
}

function toggleWikiFinanceLens() {
  wikiState.showFinanceLens = !wikiState.showFinanceLens;
  try {
    localStorage.setItem(WIKI_LENS_PREF_KEY, wikiState.showFinanceLens ? '1' : '0');
  } catch {}
  renderWikiFinanceBar();
  renderWikiContent();
}

// 渲染左侧 24 大领域导航
function renderWikiSidebar() {
  const box = document.getElementById('wikiDomainList');
  if (!box) return;
  const domains = getAllWikiDomains();
  const allTerms = getAllWikiTerms();
  const themeActive = wikiState.activeFinanceTheme !== 'all';

  const allMatchedCnt = themeActive
    ? allTerms.filter(t => termMatchesFinanceTheme(t.id, wikiState.activeFinanceTheme)).length
    : allTerms.length;

  const allItem = `
    <button class="wiki-dom-btn ${wikiState.activeDomain === 'all' ? 'active' : ''}" onclick="selectWikiDomain('all')">
      <span class="wiki-dom-left"><span>🌐</span><strong>全部全领域</strong></span>
      <span class="wiki-dom-count">${themeActive ? `${allMatchedCnt}条` : `${wikiDone.size}/${allTerms.length}`}</span>
    </button>
  `;

  const items = domains.map(dom => {
    const doneCnt = dom.terms.filter(([id]) => wikiDone.has(id)).length;
    const themeCnt = themeActive
      ? dom.terms.filter(([id]) => termMatchesFinanceTheme(id, wikiState.activeFinanceTheme)).length
      : dom.terms.length;
    const isAct = wikiState.activeDomain === dom.id;
    const dimZero = themeActive && themeCnt === 0 ? ' style="opacity:0.42;"' : '';
    return `
      <button class="wiki-dom-btn ${isAct ? 'active' : ''}"${dimZero} onclick="selectWikiDomain('${dom.id}')">
        <span class="wiki-dom-left"><span>${dom.icon}</span><strong>${escapeHtml(dom.name)}</strong></span>
        <span class="wiki-dom-count">${themeActive ? `${themeCnt}条` : `${doneCnt}/${dom.terms.length}`}</span>
      </button>
    `;
  }).join('');

  box.innerHTML = allItem + items;
}

function buildWikiPageNums(cur, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [1];
  const start = Math.max(2, cur - 1);
  const end = Math.min(total - 1, cur + 1);
  if (start > 2) pages.push('…');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push('…');
  pages.push(total);
  return pages;
}

function renderWikiPagerHtml(totalItems, curPage, totalPages, isBottom = false) {
  if (totalItems <= wikiState.pageSize && wikiState.pageSize === 12) return '';
  const nums = buildWikiPageNums(curPage, totalPages).map(p =>
    p === '…'
      ? `<span class="wpager-ellipsis">…</span>`
      : `<button type="button" class="wpager-num ${p === curPage ? 'active' : ''}" onclick="goWikiPage(${p}, ${isBottom})">${p}</button>`
  ).join('');
  return `
    <div class="wiki-pager-bar ${isBottom ? 'is-bottom' : 'is-top'}" role="navigation" aria-label="词条分页导航">
      <div class="wpager-info">
        共 <strong>${totalItems}</strong> 条词条 · 第 <strong>${curPage} / ${totalPages}</strong> 页
      </div>
      <div class="wpager-controls">
        <button type="button" class="wpager-btn" ${curPage <= 1 ? 'disabled' : ''} onclick="goWikiPage(${curPage - 1}, ${isBottom})">← 上一页</button>
        <div class="wpager-nums">${nums}</div>
        <button type="button" class="wpager-btn" ${curPage >= totalPages ? 'disabled' : ''} onclick="goWikiPage(${curPage + 1}, ${isBottom})">下一页 →</button>
        <select class="wpager-size" onchange="setWikiPageSize(this.value)" aria-label="每页显示条数">
          <option value="12" ${wikiState.pageSize === 12 ? 'selected' : ''}>12 条/页</option>
          <option value="24" ${wikiState.pageSize === 24 ? 'selected' : ''}>24 条/页</option>
          <option value="48" ${wikiState.pageSize === 48 ? 'selected' : ''}>48 条/页</option>
        </select>
      </div>
    </div>
  `;
}

function goWikiPage(pageNum, shouldScroll = false) {
  wikiState.page = Number(pageNum) || 1;
  renderWikiContent();
  if (shouldScroll) {
    document.getElementById('wikiTermStage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function setWikiPageSize(sz) {
  wikiState.pageSize = Number(sz) || 12;
  wikiState.page = 1;
  renderWikiContent();
}

// 渲染主区词条索引墙（清爽每页 12 条分页 · 顶部与底部双分页栏 · 告别万字超长滚动页）
function renderWikiContent() {
  const stage = document.getElementById('wikiTermStage');
  if (!stage) return;

  const q = wikiState.searchQuery.trim().toLowerCase();
  const domains = getAllWikiDomains();
  const targetDomains = wikiState.activeDomain === 'all'
    ? domains
    : domains.filter(d => d.id === wikiState.activeDomain);

  const flatMatches = [];
  targetDomains.forEach(dom => {
    const color = getWikiColor(dom);
    dom.terms.forEach(([id, name, group, source, summary, detail]) => {
      if (wikiState.filterStatus === 'done' && !wikiDone.has(id)) return;
      if (wikiState.filterStatus === 'todo' && wikiDone.has(id)) return;
      if (!termMatchesFinanceTheme(id, wikiState.activeFinanceTheme)) return;
      if (q) {
        const bridge = window.WikiFinanceBridge?.getTermBridge(id);
        const lessonTag = bridge ? bridge.lessons.map(n => `第${n}课 lesson${n}`).join(' ') : '';
        const themeTag = bridge ? bridge.themes.map(x => x.name).join(' ') : '';
        const lensTxt = bridge ? bridge.lens : '';
        const hay = `${name} ${group} ${source} ${summary} ${detail} ${dom.name} ${lensTxt} ${themeTag} ${lessonTag}`.toLowerCase();
        if (!hay.includes(q)) return;
      }
      flatMatches.push({ t: { id, name, group, source, summary, detail }, dom, color });
    });
  });

  if (flatMatches.length === 0) {
    stage.innerHTML = `
      <div style="text-align:center; padding:60px 20px; color:var(--text-light);">
        没有找到匹配的词条，换个关键词或切换上方金融母题 / 状态试试吧～
      </div>
    `;
    return;
  }

  const totalItems = flatMatches.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / wikiState.pageSize));
  if (wikiState.page > totalPages) wikiState.page = totalPages;
  if (wikiState.page < 1) wikiState.page = 1;
  const curPage = wikiState.page;
  const startIdx = (curPage - 1) * wikiState.pageSize;
  const pageItems = flatMatches.slice(startIdx, startIdx + wikiState.pageSize);

  const singleDom = wikiState.activeDomain !== 'all' ? targetDomains[0] : null;
  const singleDomHeader = singleDom ? `
    <div class="wiki-domain-head" style="margin-bottom:14px;">
      <div>
        <h3 style="color:${getWikiColor(singleDom)};">${singleDom.icon} ${escapeHtml(singleDom.name)} <span>(${totalItems} 词条)</span></h3>
        <p>${escapeHtml(singleDom.desc)}</p>
      </div>
    </div>
  ` : '';

  const showDomPrefix = wikiState.activeDomain === 'all';
  const cardsGridHtml = `
    <div class="wiki-cards-grid">
      ${pageItems.map(({ t, dom, color }) => renderTermCardHtml(t, dom, color, showDomPrefix)).join('')}
    </div>
  `;

  stage.innerHTML =
    singleDomHeader +
    renderWikiPagerHtml(totalItems, curPage, totalPages, false) +
    cardsGridHtml +
    renderWikiPagerHtml(totalItems, curPage, totalPages, true);
}

function renderTermCardHtml(t, dom, color, showDomPrefix = false) {
  const isDone = wikiDone.has(t.id);
  const hasNote = Boolean((wikiNotes[t.id] || '').trim());
  const bridge = window.WikiFinanceBridge?.getTermBridge(t.id);

  let bridgeHtml = '';
  if (bridge) {
    const th = bridge.primaryTheme;
    const lessonStr = bridge.lessons.slice(0, 3).join('/');
    if (wikiState.showFinanceLens) {
      const prefix = bridge.isInvest ? '🏛️ 投研坐标' : '💰 金融同构';
      bridgeHtml = `
        <div class="wiki-card-bridge ${bridge.isInvest ? 'is-invest' : ''}">
          <div class="wiki-card-bridge-top">
            <span class="wiki-card-fin-tag">${th.icon} ${escapeHtml(th.short)}</span>
            <span class="wiki-card-fin-lessons">📖 第 ${lessonStr} 课</span>
          </div>
          <p class="wiki-card-bridge-lens"><strong>${prefix}：</strong>${escapeHtml(bridge.lens)}</p>
        </div>
      `;
    } else {
      bridgeHtml = `
        <div class="wiki-card-bridge-mini">
          <span class="wiki-card-fin-tag">${th.icon} ${escapeHtml(th.short)}</span>
          <span class="wiki-card-fin-lessons">📖 关联第 ${lessonStr} 课</span>
        </div>
      `;
    }
  }

  const shortDomName = dom.name.split(/[（·/]/)[0];
  const topLabel = showDomPrefix
    ? `${dom.icon} ${escapeHtml(shortDomName)} · ${escapeHtml(t.group)}`
    : escapeHtml(t.group);

  return `
    <article class="wiki-term-card ${isDone ? 'is-done' : ''}" style="--term-accent:${color};" onclick="openWikiTerm('${t.id}')">
      <div class="wiki-term-top">
        <span class="wiki-term-group" style="color:${color};">${topLabel}</span>
        <span class="wiki-term-badges">
          ${hasNote ? '<span title="已写笔记">📝</span>' : ''}
          <span>${isDone ? '✨' : '○'}</span>
        </span>
      </div>
      <h4 class="wiki-term-name">${escapeHtml(t.name)}</h4>
      <p class="wiki-term-summary">${escapeHtml(t.summary)}</p>
      ${bridgeHtml}
      <div class="wiki-term-foot">
        <span>${escapeHtml(t.source)}</span>
        <strong>精读 &amp; 金融关联 →</strong>
      </div>
    </article>
  `;
}

function selectWikiDomain(domainId) {
  wikiState.activeDomain = domainId;
  wikiState.page = 1;
  renderWikiFinanceBar();
  renderWikiSidebar();
  renderWikiContent();
  const stage = document.getElementById('wikiTermStage');
  if (stage && window.innerWidth <= 900) {
    stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function setWikiStatusFilter(status, btnEl) {
  wikiState.filterStatus = status;
  wikiState.page = 1;
  document.querySelectorAll('.wiki-status-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderWikiContent();
}

// 弹出词条精读与一键深挖模态框
function openWikiTerm(termId) {
  const term = getAllWikiTerms().find(t => t.id === termId);
  if (!term) return;
  const changedTerm = wikiState.openTermId !== termId;
  wikiState.openTermId = termId;

  const modal = document.getElementById('wikiModal');
  const backdrop = document.getElementById('wikiModalBackdrop');
  const body = document.getElementById('wikiModalBody');
  if (!modal || !backdrop || !body) return;

  const color = getWikiColor(term);
  const isDone = wikiDone.has(term.id);
  const noteVal = wikiNotes[term.id] || '';

  // 同领域其他推荐词条
  const peers = getAllWikiTerms()
    .filter(t => t.domainId === term.domainId && t.id !== term.id)
    .slice(0, 6);

  const financeBridgeHtml = window.WikiFinanceBridge?.renderModalBridge(term.id) || '';
  const peerInlineHtml = peers
    .map(p => `<button type="button" class="ui-inline-ref" onclick="openWikiTerm('${p.id}')">${escapeHtml(p.name.split('（')[0])}</button>`)
    .join('<span class="ui-dot">·</span>');
  const extraStudyLinks = window.Study?.termLinks(termId) || '';

  body.innerHTML = `
    <div class="wiki-modal-meta">
      <span class="kg-domain-pill" style="border-color:${color}; color:${color};">${term.domainIcon} ${escapeHtml(term.domainName)} · ${escapeHtml(term.group)}</span>
      <span style="font-size:12px; color:var(--text-light);">出处 / 代表：${escapeHtml(term.source)}</span>
    </div>

    <h3 class="wiki-modal-title">${escapeHtml(term.name)}</h3>
    <div class="kg-detail-tagline">“${escapeHtml(term.summary)}”</div>

    <div class="kg-detail-section">
      <h4>📖 精要解读与现实映射</h4>
      <p>${escapeHtml(term.detail)}</p>
    </div>

    ${financeBridgeHtml}

    <div class="kg-detail-section">
      <h4>📝 我的理解与笔记（自动保存在本机）</h4>
      <textarea id="wikiModalNoteInput" class="kg-node-note" placeholder="记下你的第一直觉、跨界投研联想或真实商业案例...">${escapeHtml(noteVal)}</textarea>
    </div>

    <div class="wiki-modal-footer-bar">
      <details class="wiki-ai-dropdown">
        <summary class="wiki-ai-trigger">🤖 AI 导师深挖与猜想 ▾</summary>
        <div class="wiki-ai-popover">
          <button type="button" class="wiki-ai-opt" onclick="window.WikiFinanceBridge?.copyFinancePrompt('${term.id}'); this.closest('details').open=false;">
            <strong>💰 复制跨界投研深挖指令</strong>
            <small>打通宏观周期、护城河与 A/港/美股正反案例</small>
          </button>
          <button type="button" class="wiki-ai-opt" onclick="copyDeepDivePrompt('${term.id}'); this.closest('details').open=false;">
            <strong>⚡ 复制学科原意深挖指令</strong>
            <small>溯源原典脉络、现实案例与延伸专业名词</small>
          </button>
          <button type="button" class="wiki-ai-opt" data-study="write/term/${term.id}">
            <strong>✍️ 记入“我的投资猜想”档案</strong>
            <small>把本词条启发转化为可追踪的投资判断</small>
          </button>
        </div>
      </details>

      <button class="btn ${isDone ? 'btn-secondary' : 'btn-primary'} wiki-master-cta" onclick="toggleWikiTermDone('${term.id}')">
        ${isDone ? '✓ 已掌握（点击取消）' : '✨ 懂了！标记已掌握'}
      </button>
    </div>

    <details class="wiki-quiet-drawer">
      <summary>展开同领域延伸词条与跨学科问题探索</summary>
      <div class="wqd-body">
        ${extraStudyLinks}
        <div class="wqd-row"><span class="wip-label">同领域延伸：</span>${peerInlineHtml}</div>
      </div>
    </details>
  `;

  const noteInput = document.getElementById('wikiModalNoteInput');
  if (noteInput) {
    noteInput.addEventListener('input', () => {
      saveWikiNote(term.id, noteInput.value);
      renderWikiContent();
      if (typeof syncInternalizationUI === 'function') syncInternalizationUI();
    });
  }

  backdrop.classList.add('open');
  modal.classList.add('open');
  if (changedTerm) modal.scrollTop = 0;
}

function closeWikiModal() {
  const modal = document.getElementById('wikiModal');
  const backdrop = document.getElementById('wikiModalBackdrop');
  if (modal) modal.classList.remove('open');
  if (backdrop) backdrop.classList.remove('open');
  wikiState.openTermId = null;
}

function toggleWikiTermDone(termId) {
  if (wikiDone.has(termId)) {
    wikiDone.delete(termId);
    showToast('已取消掌握标记');
  } else {
    wikiDone.add(termId);
    showToast(`✨ 知识广度 +1！（已掌握 ${wikiDone.size} / ${getAllWikiTerms().length}）`);
  }
  saveWikiDone();
  updateWikiStatsUI();
  renderWikiFinanceBar();
  renderWikiSidebar();
  renderWikiContent();
  if (typeof currentViewName !== 'undefined' && currentViewName.startsWith('lesson')) {
    const target = document.getElementById(`view-${currentViewName}`) || document.getElementById('view-dynamic-lesson');
    window.Study?.onView(currentViewName, target);
  }
  if (wikiState.openTermId === termId) {
    openWikiTerm(termId);
  }
}

function copyDeepDivePrompt(termId) {
  const term = getAllWikiTerms().find(t => t.id === termId);
  if (!term) return;
  const prompt = `请作为我的跨学科导师，带我彻底深挖【${term.domainName} · ${term.group}】的核心词条：「${term.name}」（出处/代表：${term.source}）。\n\n请按以下结构给我讲透：\n1. 最通俗的大白话本质（让我一秒懂它在解决什么问题）；\n2. 它的历史由来或原典核心脉络；\n3. 2 个极其生动的现实/商业/生活案例；\n4. 最容易理解错的盲点；\n5. 如果想继续顺藤摸瓜深挖这个方向，接下来必学的 5 个延伸专业名词是什么？`;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(prompt).then(() => {
      showToast('⚡ 已复制学科原意深挖指令！直接粘贴到对话框就能深度精讲');
    }).catch(() => {
      showToast('复制失败，请手动复制');
    });
  } else {
    showToast('当前环境不支持一键复制');
  }
}

function wikiRandomTerm() {
  const all = getAllWikiTerms().filter(t => termMatchesFinanceTheme(t.id, wikiState.activeFinanceTheme));
  const todo = all.filter(t => !wikiDone.has(t.id));
  const pool = todo.length > 0 ? todo : all;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  if (!pick) return;
  openWikiTerm(pick.id);
}

// 兼容主题切换重绘
function drawKnowledgeGraph() {
  renderWikiFinanceBar();
  renderWikiSidebar();
  renderWikiContent();
  if (wikiState.openTermId) openWikiTerm(wikiState.openTermId);
}

function initKnowledgeGraph() {
  loadWikiStorage();
  updateWikiStatsUI();
  renderWikiFinanceBar();
  renderWikiSidebar();
  renderWikiContent();

  if (!wikiState.initialized) {
    wikiState.initialized = true;
    const searchInput = document.getElementById('wikiSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        wikiState.searchQuery = searchInput.value;
        wikiState.page = 1;
        renderWikiContent();
      });
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && wikiState.openTermId) closeWikiModal();
    });
  }
}
