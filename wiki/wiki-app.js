// ==================== 全领域人类核心词条百科引擎 (v5.0) ====================
const WIKI_DONE_KEY = 'zhixing_wiki_done_v1';
const WIKI_NOTES_KEY = 'zhixing_wiki_notes_v1';

let wikiDone = new Set();
let wikiNotes = {};
let wikiState = {
  activeDomain: 'all',
  searchQuery: '',
  filterStatus: 'all', // 'all' | 'todo' | 'done'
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

function updateWikiStatsUI() {
  const domains = getAllWikiDomains();
  const allTerms = getAllWikiTerms();
  const statsEl = document.getElementById('wikiStatsText');
  if (statsEl) {
    statsEl.textContent = `已掌握 ${wikiDone.size} / ${allTerms.length} 个核心词条 · 覆盖 ${domains.length} 大人类全领域 · 点击任意词条即可一键复制给 AI 深挖`;
  }
  if (typeof syncDashboardKPIs === 'function') syncDashboardKPIs();
}

// 渲染左侧 18 大领域导航
function renderWikiSidebar() {
  const box = document.getElementById('wikiDomainList');
  if (!box) return;
  const domains = getAllWikiDomains();
  const allTerms = getAllWikiTerms();

  const allItem = `
    <button class="wiki-dom-btn ${wikiState.activeDomain === 'all' ? 'active' : ''}" onclick="selectWikiDomain('all')">
      <span class="wiki-dom-left"><span>🌐</span><strong>全部全领域</strong></span>
      <span class="wiki-dom-count">${wikiDone.size}/${allTerms.length}</span>
    </button>
  `;

  const items = domains.map(dom => {
    const doneCnt = dom.terms.filter(([id]) => wikiDone.has(id)).length;
    const isAct = wikiState.activeDomain === dom.id;
    return `
      <button class="wiki-dom-btn ${isAct ? 'active' : ''}" onclick="selectWikiDomain('${dom.id}')">
        <span class="wiki-dom-left"><span>${dom.icon}</span><strong>${escapeHtml(dom.name)}</strong></span>
        <span class="wiki-dom-count">${doneCnt}/${dom.terms.length}</span>
      </button>
    `;
  }).join('');

  box.innerHTML = allItem + items;
}

// 渲染主区词条索引墙
function renderWikiContent() {
  const stage = document.getElementById('wikiTermStage');
  if (!stage) return;

  const q = wikiState.searchQuery.trim().toLowerCase();
  const domains = getAllWikiDomains();
  const targetDomains = wikiState.activeDomain === 'all'
    ? domains
    : domains.filter(d => d.id === wikiState.activeDomain);

  const sectionsHtml = targetDomains.map(dom => {
    const color = getWikiColor(dom);
    const matchedTerms = dom.terms
      .map(([id, name, group, source, summary, detail]) => ({ id, name, group, source, summary, detail }))
      .filter(t => {
        if (wikiState.filterStatus === 'done' && !wikiDone.has(t.id)) return false;
        if (wikiState.filterStatus === 'todo' && wikiDone.has(t.id)) return false;
        if (!q) return true;
        const hay = `${t.name} ${t.group} ${t.source} ${t.summary} ${t.detail} ${dom.name}`.toLowerCase();
        return hay.includes(q);
      });

    if (matchedTerms.length === 0) return '';

    // 选定单一领域时，按子流派/子模块清晰分组；“全部”视图下按领域分组展示
    let bodyHtml = '';
    if (wikiState.activeDomain !== 'all') {
      const byGroup = {};
      matchedTerms.forEach(t => {
        if (!byGroup[t.group]) byGroup[t.group] = [];
        byGroup[t.group].push(t);
      });
      bodyHtml = Object.entries(byGroup).map(([gName, list]) => `
        <div class="wiki-subgroup">
          <div class="wiki-subgroup-title" style="color:${color};">▪ ${escapeHtml(gName)} <span>(${list.length})</span></div>
          <div class="wiki-cards-grid">
            ${list.map(t => renderTermCardHtml(t, dom, color)).join('')}
          </div>
        </div>
      `).join('');
    } else {
      bodyHtml = `
        <div class="wiki-cards-grid">
          ${matchedTerms.map(t => renderTermCardHtml(t, dom, color)).join('')}
        </div>
      `;
    }

    return `
      <section class="wiki-domain-section">
        <div class="wiki-domain-head">
          <div>
            <h3 style="color:${color};">${dom.icon} ${escapeHtml(dom.name)} <span>(${matchedTerms.length} 词条)</span></h3>
            <p>${escapeHtml(dom.desc)}</p>
          </div>
        </div>
        ${bodyHtml}
      </section>
    `;
  }).filter(Boolean).join('');

  stage.innerHTML = sectionsHtml || `
    <div style="text-align:center; padding:60px 20px; color:var(--text-light);">
      没有找到匹配的词条，换个关键词或切换筛选状态试试吧～
    </div>
  `;
}

function renderTermCardHtml(t, dom, color) {
  const isDone = wikiDone.has(t.id);
  const hasNote = Boolean((wikiNotes[t.id] || '').trim());
  return `
    <article class="wiki-term-card ${isDone ? 'is-done' : ''}" style="--term-accent:${color};" onclick="openWikiTerm('${t.id}')">
      <div class="wiki-term-top">
        <span class="wiki-term-group" style="color:${color};">${escapeHtml(t.group)}</span>
        <span class="wiki-term-badges">
          ${hasNote ? '<span title="已写笔记">📝</span>' : ''}
          <span>${isDone ? '✨' : '○'}</span>
        </span>
      </div>
      <h4 class="wiki-term-name">${escapeHtml(t.name)}</h4>
      <p class="wiki-term-summary">${escapeHtml(t.summary)}</p>
      <div class="wiki-term-foot">
        <span>${escapeHtml(t.source)}</span>
        <strong>查看 / 深挖 →</strong>
      </div>
    </article>
  `;
}

function selectWikiDomain(domainId) {
  wikiState.activeDomain = domainId;
  renderWikiSidebar();
  renderWikiContent();
  const stage = document.getElementById('wikiTermStage');
  if (stage && window.innerWidth <= 900) {
    stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function setWikiStatusFilter(status, btnEl) {
  wikiState.filterStatus = status;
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

    <div class="kg-detail-section">
      <h4>📝 我的理解与笔记（自动保存在本机）</h4>
      <textarea id="wikiModalNoteInput" class="kg-node-note" placeholder="记下你的第一直觉、疑问或生活里的例子...">${escapeHtml(noteVal)}</textarea>
    </div>

    <div class="wiki-modal-actions">
      <button class="btn btn-gold" onclick="copyDeepDivePrompt('${term.id}')">⚡ 复制 AI 深挖指令</button>
      <button class="btn ${isDone ? 'btn-secondary' : 'btn-primary'}" onclick="toggleWikiTermDone('${term.id}')">
        ${isDone ? '✓ 已掌握（点击取消）' : '✨ 懂了！标记已掌握'}
      </button>
    </div>

    ${window.Study?.termLinks(termId) || ''}
    <div class="kg-detail-section" style="margin-top:8px;">
      <h4>🔗 同领域延伸词条</h4>
      <div class="kg-links-wrap">
        ${peers.map(p => `<button class="kg-link-chip" onclick="openWikiTerm('${p.id}')">${escapeHtml(p.name.split('（')[0])}</button>`).join('')}
      </div>
    </div>
  `;

  const noteInput = document.getElementById('wikiModalNoteInput');
  if (noteInput) {
    noteInput.addEventListener('input', () => {
      saveWikiNote(term.id, noteInput.value);
      renderWikiContent();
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
  renderWikiSidebar();
  renderWikiContent();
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
      showToast('⚡ 已复制深挖指令！直接粘贴到对话框就能深度精讲');
    }).catch(() => {
      showToast('复制失败，请手动复制');
    });
  } else {
    showToast('当前环境不支持一键复制');
  }
}

function wikiRandomTerm() {
  const all = getAllWikiTerms();
  const todo = all.filter(t => !wikiDone.has(t.id));
  const pool = todo.length > 0 ? todo : all;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  if (!pick) return;
  openWikiTerm(pick.id);
}

// 兼容主题切换重绘
function drawKnowledgeGraph() {
  renderWikiSidebar();
  renderWikiContent();
  if (wikiState.openTermId) openWikiTerm(wikiState.openTermId);
}

function initKnowledgeGraph() {
  loadWikiStorage();
  updateWikiStatsUI();
  renderWikiSidebar();
  renderWikiContent();

  if (!wikiState.initialized) {
    wikiState.initialized = true;
    const searchInput = document.getElementById('wikiSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        wikiState.searchQuery = searchInput.value;
        renderWikiContent();
      });
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && wikiState.openTermId) closeWikiModal();
    });
  }
}
