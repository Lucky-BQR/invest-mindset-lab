// ==================== 全局状态与持久化 ====================
const STORAGE_KEY = 'zhixing_invest_mindset_v1';
const THEME_KEY = 'zhixing_invest_theme';

function applyTheme(theme) {
  const isDark = theme !== 'light';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  const btn = document.getElementById('themeToggleBtn');
  if (btn) {
    btn.textContent = isDark ? '☀️ 浅色' : '🌙 纯黑';
  }
  try {
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
  } catch {
    // 忽略存储异常
  }
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  renderCompoundLab();
  showToast(next === 'dark' ? '已切换至纯黑护眼模式 🌙' : '已切换至宣纸浅色模式 ☀️');
}

function initTheme() {
  let saved = 'dark';
  try {
    saved = localStorage.getItem(THEME_KEY) || 'dark';
  } catch {
    saved = 'dark';
  }
  applyTheme(saved);
}

const defaultState = {
  completed: {}, // { lesson1: true, lesson2: false }
  notes: {
    lesson1: '',
    lesson2: ''
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    const parsed = JSON.parse(raw);
    return {
      completed: parsed.completed || {},
      notes: {
        lesson1: parsed.notes?.lesson1 || '',
        lesson2: parsed.notes?.lesson2 || ''
      }
    };
  } catch {
    return structuredClone(defaultState);
  }
}

let appState = loadState();

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch {
    // 忽略无痕模式等存储异常
  }
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

// ==================== 视图切换 ====================
function switchView(viewName) {
  document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  if (viewName === 'notes') {
    renderNotesSummary();
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== 进度与笔记系统 ====================
function syncProgressUI() {
  const doneCount = Object.values(appState.completed).filter(Boolean).length;
  const progressText = document.getElementById('progressText');
  if (progressText) {
    progressText.textContent = `已修习 ${doneCount} / 6 课`;
  }

  ['lesson1', 'lesson2'].forEach(id => {
    const isDone = Boolean(appState.completed[id]);
    const badge = document.getElementById(`badge-${id}`);
    const btn = document.getElementById(`doneBtn-${id}`);
    if (badge) {
      badge.textContent = isDone ? '已完成 ✓' : '已上线 · 可精读';
      badge.className = isDone ? 'badge badge-done' : 'badge badge-live';
    }
    if (btn) {
      btn.textContent = isDone ? '已完成（点击取消打卡）' : `✓ 打卡完成第${id === 'lesson1' ? '一' : '二'}课`;
    }
  });
}

function toggleLessonDone(lessonId) {
  appState.completed[lessonId] = !appState.completed[lessonId];
  saveState();
  syncProgressUI();
  showToast(appState.completed[lessonId] ? '太棒了！又沉淀了一块认知基石 ✓' : '已取消完成标记');
}

function initNotes() {
  ['lesson1', 'lesson2'].forEach(id => {
    const area = document.getElementById(`note-${id}`);
    const hint = document.getElementById(`saveHint-${id}`);
    if (!area) return;
    area.value = appState.notes[id] || '';
    area.addEventListener('input', () => {
      appState.notes[id] = area.value;
      saveState();
      if (hint) {
        const now = new Date();
        const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        hint.textContent = `已自动保存于 ${t}`;
      }
    });
  });
}

function copyNote(lessonId) {
  const text = (appState.notes[lessonId] || '').trim();
  if (!text) {
    showToast('先在文本框里写一点你的想法吧～');
    return;
  }
  const title = lessonId === 'lesson1' ? '第一课：财富的真相与复利的魔法' : '第二课：买股票就是买公司';
  const payload = `【${title} · 我的思考笔记】\n${text}\n\n请以导师的身份点评我的思考，指出盲点并给我延伸启发。`;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(payload).then(() => {
      showToast('已复制笔记！直接粘贴到对话框就能一起讨论');
    }).catch(() => {
      showToast('复制失败，请手动选中文本复制');
    });
  } else {
    showToast('当前环境不支持一键复制，请手动选中复制');
  }
}

function renderNotesSummary() {
  const box = document.getElementById('notesSummary');
  if (!box) return;
  const lessons = [
    { id: 'lesson1', title: '第一课：财富的真相与复利的魔法' },
    { id: 'lesson2', title: '第二课：买股票就是买公司' }
  ];

  box.innerHTML = lessons.map(item => {
    const content = (appState.notes[item.id] || '').trim();
    const isDone = appState.completed[item.id] ? '已完成 ✓' : '学习中';
    return `
      <div style="background: var(--bg); border: 1px solid var(--border); border-radius: 12px; padding: 18px 20px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:10px; flex-wrap:wrap;">
          <strong style="color: var(--primary); font-family: var(--font-serif); font-size: 16px;">${item.title}</strong>
          <span class="badge ${appState.completed[item.id] ? 'badge-done' : 'badge-live'}">${isDone}</span>
        </div>
        <p style="font-size: 14px; color: ${content ? 'var(--text)' : 'var(--text-light)'}; white-space: pre-wrap;">
          ${content ? escapeHtml(content) : '还没有写下思考笔记，去课程末尾记录一下你的感悟吧。'}
        </p>
      </div>
    `;
  }).join('');
}

// ==================== 导师复盘档案数据（持续迭代沉淀） ====================
const mentorArchives = [
  {
    id: 'lesson2-20261219',
    lessonId: 'lesson2',
    lessonTitle: '第二课：买股票就是买公司',
    date: '2026-12-19 · 经两轮深度复盘沉淀',
    studentNotes: [
      '选十年不能卖的公司：苹果，亲身用过 Mac、iPhone、iPad 以及 AirPods 全家桶，生态体验“太舒适了”。',
      '反面坏生意观察：前司（储能行业），打着科技的名声做着金融的勾当，不在意产品本身、不重视研发创新，企业管理混乱，核心人员持续变动。',
      '从“硬扛”到“踏实拿着”的差距：本质是认知——要对企业的商业模式和盈利模式有足够了解；真正的价值投资还要兼顾价格合适、时机合适，以及用不影响生活和人生进程的闲钱。'
    ],
    mentorPoints: [
      {
        title: '一、从“太舒适了”看见护城河，再迈向好生意三要素',
        paragraphs: [
          '作为 Mac + iPhone + iPad + AirPods 深度用户，你说的“太舒适了”是一手商业体感——翻译成投资语言，就是苹果最难被逾越的两道护城河：生态协同效应与极高的用户转换成本。',
          '同时牢记两个重要提醒：① 警惕“借来的信仰”——没用过、只听别人说好的公司，暴跌 35% 时你一定拿不住；② “我喜欢它的产品”只是必要条件，还要看它能否靠产品力轻松赚到真金白银。'
        ],
        formula: '顶级公司 = 用户极度舒适（产品力） + 换掉很痛苦（护城河） + 源源不断的自由现金流（好商业模式）'
      },
      {
        title: '二、满分级别的“排雷雷达”：排除坏公司比蒙对牛股更值钱',
        paragraphs: [
          '你从前司储能行业亲身总结出的 4 个信号，每一个都是机构尽调最看重的顶级排雷指标：① 打着科技名义做金融勾当（不本分，赚融资/故事的钱而非用户的钱）；② 忽视产品与研发（违背“生意好坏关键且只取决于产品”）；③ 管理混乱；④ 核心骨干持续流失（财报往往滞后一两年，内部人离职是最早的“用脚投票”）。',
          '这段经历是你专属的商业“照妖镜”，未来看任何硬科技或热门赛道时，能帮你提前避开无数伪科技大坑。'
        ]
      },
      {
        title: '三、守护生活与人生进程，打磨“时机合适”的本质',
        paragraphs: [
          '把“用不影响生活和人生进程的闲钱”写进原则非常珍贵——投资是为人服务的，只有不伤及生活的钱，才能在市场暴跌时守住“平常心”。',
          '再打磨一个微妙的词“时机合适”：不要把它误解成“精准猜大盘明天涨跌（择时）”。在价值投资者眼里，好价格本身就是好时机——只要好公司因暂时悲观跌到了划算的价格，那就是可以安心陪伴十年的起点。'
        ]
      }
    ]
  }
];

function renderMentorArchiveCard(item) {
  const notesHtml = item.studentNotes.map(n => `<li>${escapeHtml(n)}</li>`).join('');
  const pointsHtml = item.mentorPoints.map(p => `
    <div class="mentor-point">
      <h4>${escapeHtml(p.title)}</h4>
      ${p.paragraphs.map(text => `<p>${escapeHtml(text)}</p>`).join('')}
      ${p.formula ? `<div class="mentor-formula">${escapeHtml(p.formula)}</div>` : ''}
    </div>
  `).join('');

  return `
    <article class="mentor-archive">
      <div class="mentor-archive-head">
        <h3 class="mentor-archive-title">🎓 导师复盘档案 · ${escapeHtml(item.lessonTitle)}</h3>
        <span class="mentor-date">${escapeHtml(item.date)}</span>
      </div>
      <div class="student-note-box">
        <h4>我的思考笔记（修订沉淀版）</h4>
        <ol>${notesHtml}</ol>
      </div>
      <div class="mentor-points">
        ${pointsHtml}
      </div>
    </article>
  `;
}

function renderMentorArchives() {
  // 渲染到对应课程页
  ['lesson1', 'lesson2'].forEach(lessonId => {
    const slot = document.getElementById(`mentor-archive-${lessonId}`);
    if (!slot) return;
    const matched = mentorArchives.filter(a => a.lessonId === lessonId);
    slot.innerHTML = matched.map(renderMentorArchiveCard).join('');
  });

  // 渲染到「笔记与书单」总览页
  const allSlot = document.getElementById('allMentorArchives');
  if (allSlot) {
    allSlot.innerHTML = mentorArchives.length
      ? mentorArchives.map(renderMentorArchiveCard).join('')
      : '<p style="font-size:14px; color:var(--text-light);">暂无已归档的导师复盘记录。</p>';
  }
}

function exportAllNotes() {
  const archiveMd = mentorArchives.map(a => {
    const stu = a.studentNotes.map((n, i) => `${i + 1}. ${n}`).join('\n');
    const men = a.mentorPoints.map(p => [
      `#### ${p.title}`,
      ...p.paragraphs,
      p.formula ? `> **核心公式**：${p.formula}` : ''
    ].filter(Boolean).join('\n\n')).join('\n\n');
    return `### ${a.lessonTitle}（${a.date}）\n\n**我的思考笔记：**\n${stu}\n\n**导师点评与盲点拆解：**\n\n${men}`;
  }).join('\n\n---\n\n');

  const md = [
    '# 知行 · 投资认知实验室 — 我的思考笔记与导师复盘档案',
    `> 导出时间：${new Date().toLocaleString('zh-CN')}`,
    '',
    '## 一、本机实时草稿',
    '### 第一课：财富的真相与复利的魔法',
    appState.notes.lesson1?.trim() || '（暂无草稿）',
    '',
    '### 第二课：买股票就是买公司',
    appState.notes.lesson2?.trim() || '（暂无草稿）',
    '',
    '## 二、已归档的导师复盘档案',
    archiveMd || '（暂无归档）',
    ''
  ].join('\n');

  const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '我的投资认知笔记与导师复盘.md';
  a.click();
  URL.revokeObjectURL(url);
  showToast('已导出《我的投资认知笔记与导师复盘.md》');
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

// ==================== 实验室 ①：复利滚雪球模拟器 ====================
function formatMoney(valWan) {
  if (valWan >= 10000) {
    return `${(valWan / 10000).toFixed(2)} 亿`;
  }
  return `${valWan.toFixed(1)} 万`;
}

function renderCompoundLab() {
  const principal = Number(document.getElementById('inPrincipal').value);
  const rate = Number(document.getElementById('inRate').value) / 100;
  const years = Number(document.getElementById('inYears').value);
  const showShock = document.getElementById('toggleShock').checked;

  document.getElementById('valPrincipal').textContent = `${principal} 万`;
  document.getElementById('valRate').textContent = `${Math.round(rate * 100)}%`;
  document.getElementById('valYears').textContent = `${years} 年`;

  const pointsNormal = [];
  const pointsShock = [];
  const shockYear = Math.min(10, Math.floor(years / 2));

  let curNormal = principal;
  let curShock = principal;

  for (let y = 0; y <= years; y++) {
    pointsNormal.push({ y, v: curNormal });
    pointsShock.push({ y, v: curShock });
    curNormal = curNormal * (1 + rate);
    if (y + 1 === shockYear) {
      // 模拟中途踩雷腰斩 (-50%)
      curShock = curShock * 0.5;
    } else {
      curShock = curShock * (1 + rate);
    }
  }

  const finalNormal = pointsNormal[years].v;
  const finalShock = pointsShock[years].v;
  const totalGain = finalNormal - principal;
  const year10Idx = Math.min(10, years);
  const first10Gain = pointsNormal[year10Idx].v - principal;
  const first10Pct = totalGain > 0 ? (first10Gain / totalGain) * 100 : 0;

  document.getElementById('outFinal').textContent = formatMoney(finalNormal);
  document.getElementById('outMultiple').textContent = `累计 ${(finalNormal / principal).toFixed(1)} 倍`;
  document.getElementById('outFirst10').textContent = years > 10 ? `${first10Pct.toFixed(1)}%` : '100%（尚未过10年）';
  document.getElementById('outCompareLabel').textContent = `若第 ${shockYear} 年踩雷腰斩 (-50%)`;
  document.getElementById('outShock').textContent = formatMoney(finalShock);
  document.getElementById('outShockLoss').textContent = `永久蒸发 ${formatMoney(finalNormal - finalShock)}`;

  // 绘制 SVG 曲线
  const svg = document.getElementById('compoundChart');
  const W = 720, H = 230;
  const padL = 58, padR = 24, padT = 22, padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxVal = Math.max(finalNormal, principal * 2);

  const xPos = y => padL + (y / years) * plotW;
  const yPos = v => padT + plotH - (v / maxVal) * plotH;

  const pathNormal = pointsNormal.map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(p.y).toFixed(1)},${yPos(p.v).toFixed(1)}`).join(' ');
  const areaNormal = `${pathNormal} L${xPos(years).toFixed(1)},${(padT + plotH).toFixed(1)} L${xPos(0).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;
  const pathShock = pointsShock.map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(p.y).toFixed(1)},${yPos(p.v).toFixed(1)}`).join(' ');

  // 根据当前主题动态取色
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const cPrimary = isDark ? '#52B788' : '#1B4332';
  const cDanger = isDark ? '#EA7B54' : '#C85A32';
  const cGold = isDark ? '#E0B276' : '#C5935B';
  const cGoldText = isDark ? '#E5BA82' : '#9A6B34';
  const cGrid = isDark ? '#262626' : '#E8E0D5';
  const cAxis = isDark ? '#8C9691' : '#828A84';

  // Y轴参考线
  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(ratio => {
    const val = maxVal * ratio;
    const yy = yPos(val);
    return `
      <line x1="${padL}" y1="${yy.toFixed(1)}" x2="${W - padR}" y2="${yy.toFixed(1)}" stroke="${cGrid}" stroke-dasharray="3 3"/>
      <text x="${padL - 8}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="${cAxis}">${formatMoney(val)}</text>
    `;
  }).join('');

  // 第 10 年分水岭标记
  const year10Marker = years > 10 ? `
    <line x1="${xPos(10).toFixed(1)}" y1="${padT}" x2="${xPos(10).toFixed(1)}" y2="${padT + plotH}" stroke="${cGold}" stroke-width="1.4" stroke-dasharray="4 4"/>
    <text x="${(xPos(10) + 6).toFixed(1)}" y="${padT + 14}" font-size="11.5" font-weight="600" fill="${cGoldText}">第10年分水岭</text>
  ` : '';

  const shockSvg = showShock ? `
    <path d="${pathShock}" fill="none" stroke="${cDanger}" stroke-width="2.5" stroke-dasharray="6 4"/>
    <circle cx="${xPos(years).toFixed(1)}" cy="${yPos(finalShock).toFixed(1)}" r="4.5" fill="${cDanger}"/>
  ` : '';

  svg.innerHTML = `
    <defs>
      <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${cPrimary}" stop-opacity="${isDark ? '0.28' : '0.24'}"/>
        <stop offset="100%" stop-color="${cPrimary}" stop-opacity="0.02"/>
      </linearGradient>
    </defs>
    ${gridLines}
    ${year10Marker}
    <path d="${areaNormal}" fill="url(#greenGrad)"/>
    <path d="${pathNormal}" fill="none" stroke="${cPrimary}" stroke-width="3"/>
    <circle cx="${xPos(years).toFixed(1)}" cy="${yPos(finalNormal).toFixed(1)}" r="5" fill="${cPrimary}"/>
    ${shockSvg}
    <text x="${padL}" y="${H - 8}" font-size="11" fill="${cAxis}">第 0 年</text>
    <text x="${xPos(Math.floor(years / 2)).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="${cAxis}">第 ${Math.floor(years / 2)} 年</text>
    <text x="${W - padR}" y="${H - 8}" text-anchor="end" font-size="11" fill="${cAxis}">第 ${years} 年</text>
  `;
}

// ==================== 实验室 ②：回撤杀伤力计算器 ====================
function renderDrawdownLab() {
  const lossPct = Number(document.getElementById('inDrawdown').value);
  const remain = 100 - lossPct;
  const needPct = ((100 / remain) - 1) * 100;

  document.getElementById('valDrawdown').textContent = `-${lossPct}%`;
  document.getElementById('ddLossText').textContent = `-${lossPct}%（100 万 变成 ${remain} 万）`;
  document.getElementById('ddNeedText').textContent = `+${needPct.toFixed(0)}%（需涨 ${(needPct / 100).toFixed(2)} 倍才回到起点）`;

  document.getElementById('ddLossBar').style.width = `${lossPct}%`;
  document.getElementById('ddNeedBar').style.width = `${Math.min(100, (needPct / 400) * 100)}%`;

  let insight = '';
  if (lossPct <= 20) {
    insight = '温和波动：回本压力还在可控范围内，这就是为什么控制单次错误规模至关重要。';
  } else if (lossPct <= 50) {
    insight = '危险区：亏 50% 需要翻一倍（+100%）才能解套。如果你按 15% 年化复利稳健增长，需要整整 5 年才能回到原点！';
  } else {
    insight = '毁灭区：亏 80% 需要大涨 400%（翻 5 倍）才能回本！这就是段永平反复强调“不做空、不用杠杆、不懂不碰”的数学铁律。';
  }
  document.getElementById('ddInsight').textContent = `💡 认知洞察：${insight}`;
}

// ==================== 实验室 ③：咖啡馆情景演练 ====================
const cafeScenarios = [
  {
    quote: '【情景一 · 市场恐慌】最近全城下雨，股市大跌，路边情绪激动的“市场先生”冲进你的咖啡馆喊道：“经济完蛋了！我只出 60 万买你这家店，不卖以后更不值钱！”但你看了眼账本：老客照常来喝咖啡，今年利润依然稳稳在 20 万左右。',
    options: [
      { label: '赶紧 60 万卖掉避险', type: 'bad', feedback: '❌ 掉进了“筹码思维”陷阱！一家年赚 20 万的健康生意，60 万卖掉等于 3 年利润就把摇钱树送人了。你被“市场先生”的恐慌传染，忘了自己拥有的是实体生意。' },
      { label: '无视他，照常经营收利润', type: 'good', feedback: '✅ 很稳的股东心态！段永平说“价格围绕价值上下波动”，只要咖啡馆的商业模式和老客没变，外面怎么报价都伤不到你一分钱。' },
      { label: '问问他旁边同款好店卖不卖，想再买半家', type: 'best', feedback: '🌟 顶级价值投资者直觉！巴菲特和段永平都把“波动当朋友”——当好生意因为市场恐慌而打折时，不是风险，而是难得的便宜筹码。' }
    ]
  },
  {
    quote: '【情景二 · 狂热泡沫】今年全网突然爆火“咖啡概念”，一群不懂经营的土豪排着队敲你的门：“老板，我们不管你一年赚多少钱，我出 400 万（20年利润！）买下你这家店！”',
    options: [
      { label: '这么火，再捂着等涨到 800 万', type: 'bad', feedback: '⚠️ 小心贪婪！一家稳赚 20 万的小店要靠自己赚回 400 万得花 20 年。如果指望下一个更傻的人出 800 万接盘，你就从“买公司”变成了“博傻”。' },
      { label: '认真评估：400 万卖掉，这钱拿去存稳健资产或买更便宜的好生意', type: 'best', feedback: '🌟 清醒的股东视角！买股票就是买公司，当市场给出远超公司未来十几年现金流折现的疯狂高价时，礼貌地把店卖给“市场先生”是极理性的选择。' },
      { label: '借钱加杠杆，按 400 万估值再盘下 3 家店', type: 'bad', feedback: '❌ 极度危险！在高估泡沫期加杠杆扩张，正是段永平“不为清单”最严厉警告的死法——一旦热潮退去，高息负债会直接让你出局。' }
    ]
  },
  {
    quote: '【情景三 · 短期利空】市政要在你店门口修地铁，封路半年。这半年你的客流预计会掉 40%，但半年后地铁口就在你店门口 50 米，未来十年的客流和口碑只会更强。此时有人嘲笑你：“生意不行了吧，75 万转让给我算了。”',
    options: [
      { label: '受不了半年业绩下滑，75 万割肉卖掉', type: 'bad', feedback: '❌ 短视陷阱！你为了躲避 6 个月的短期波动，放弃了未来 10 年黄金地段的长期复利。' },
      { label: '看长远，趁修路期打磨产品和会员体系，淡定持有', type: 'best', feedback: '🌟 正解！段永平说“想 10 年 20 年后”、“好公司不怕暂时萧条”。只要根基没坏，暂时的乌云反而是检验好生意和淘汰弱对手的时机。' },
      { label: '每天站在门口焦虑地数路人，彻夜失眠', type: 'bad', feedback: '⚠️ 心态失衡了！就像每天盯着分时图看涨跌一样，焦虑不会让地铁修得更快，反而会让你在情绪崩溃时做出最差的决定。' }
    ]
  },
  {
    quote: '【情景四 · 文化变质】你把咖啡馆交给了新店长打理。半年后你发现：他为了把报表利润做高 30%，偷偷把优质咖啡豆换成了廉价劣质豆，还克扣员工工资。虽然这个季度利润暴涨，但老顾客开始默默不来了。',
    options: [
      { label: '利润涨了 30%，好业绩！继续不管', type: 'bad', feedback: '❌ 只看短期数字、不看企业文化！劣质豆透支的是最核心的信任与复购，利润表滞后于真实口碑，等数字崩塌时已经晚了。' },
      { label: '立刻干预整改；如果对方拒不改正，果断换人或退出', type: 'best', feedback: '🌟 抓住了灵魂！段永平反复强调看懂公司靠两点：商业模式 + 企业文化（本分）。一旦企业失去“本分”和用户导向，再好看的短期财报也要果断远离。' },
      { label: '等明年利润真的跌了再说', type: 'bad', feedback: '⚠️ 太迟了！在真实商业世界里，定性判断（文化是否走偏）永远比定量财报更早发出预警。' }
    ]
  }
];

let currentScenarioIdx = 0;

function renderScenario() {
  const sc = cafeScenarios[currentScenarioIdx];
  document.getElementById('scCounter').textContent = `情景 ${currentScenarioIdx + 1} / ${cafeScenarios.length}`;
  document.getElementById('scText').textContent = sc.quote;

  const optBox = document.getElementById('scOptions');
  const fbBox = document.getElementById('scFeedback');
  fbBox.classList.remove('show');
  fbBox.textContent = '';

  optBox.innerHTML = sc.options.map((opt, idx) => `
    <button class="choice-btn" onclick="selectScenarioOption(${idx})">${opt.label}</button>
  `).join('');

  document.getElementById('scPrevBtn').disabled = currentScenarioIdx === 0;
  document.getElementById('scNextBtn').textContent =
    currentScenarioIdx === cafeScenarios.length - 1 ? '重新演练 ↺' : '下一情景 →';
}

function selectScenarioOption(idx) {
  const sc = cafeScenarios[currentScenarioIdx];
  const buttons = document.querySelectorAll('#scOptions .choice-btn');
  buttons.forEach((b, i) => b.classList.toggle('selected', i === idx));

  const fbBox = document.getElementById('scFeedback');
  fbBox.textContent = sc.options[idx].feedback;
  fbBox.classList.add('show');
}

function moveScenario(delta) {
  if (delta > 0 && currentScenarioIdx === cafeScenarios.length - 1) {
    currentScenarioIdx = 0;
  } else {
    currentScenarioIdx = Math.max(0, Math.min(cafeScenarios.length - 1, currentScenarioIdx + delta));
  }
  renderScenario();
}

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  syncProgressUI();
  initNotes();
  renderMentorArchives();
  renderCompoundLab();
  renderDrawdownLab();
  renderScenario();

  ['inPrincipal', 'inRate', 'inYears', 'toggleShock'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', renderCompoundLab);
    if (el) el.addEventListener('change', renderCompoundLab);
  });

  const ddInput = document.getElementById('inDrawdown');
  if (ddInput) ddInput.addEventListener('input', renderDrawdownLab);
});
