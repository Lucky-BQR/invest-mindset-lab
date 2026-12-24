// ==================== 全站新手使用指南 & 30 天手把手通关路线图 (v30.0 留白曲线美学 · 原文零删改) ====================
function createGuidePlaybook() {
  const h = typeof escapeHtml === 'function'
    ? escapeHtml
    : s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const KEY = 'zhixing_invest_guide30_v1';
  let activeWeek = 1;
  let activeGuideTab = 'roadmap'; // 'roadmap' | 'pillars' | 'sops' | 'faqs'

  function loadDone() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  }
  function saveDone(map) {
    try { localStorage.setItem(KEY, JSON.stringify(map)); } catch {}
  }

  let doneMap = loadDone();

  // 五大板块速览地图（原文一字不删）
  const PILLARS = [
    {
      icon: '🏛️', name: '认知殿堂（首页与 40 卷 200 课）',
      what: '系统学习底层投资理念的主课堂。每堂课固定 4 步：直觉故事 → 图文交互实验 → 导师反直觉拆解 → 思考题存档。',
      when: '每天挑 1 课按顺序读，别贪多，关键是把每课末尾的思考题用自己大白话写下来。',
      dest: 'roadmap', btn: '🧭 查看 200 课四阶段地图'
    },
    {
      icon: '📊', name: '手把手实操特训台（ETF / 宏观 / 年报 / 体检）',
      what: '把枯燥理论变成直接能动手算、动手拆的实战工作台：分三笔钱配 ETF、看利率如何影响估值、逐行拆解真实年报、一键给单股出五维雷达。',
      when: '遇到不懂的概念（如资产怎么配、财报看哪几行、加息为何跌），直接进来动手调滑块演练。',
      dest: 'etflab', btn: '📊 打开资产配置与 ETF 台'
    },
    {
      icon: '⏳', name: '沉浸实战剧场（15 盲盒 · 15 十年病例 · 12 行业）',
      what: '打破“事后诸葛亮”幻觉。隐去 15 家中外真实公司名让你在迷雾中逐年决策；用 12 行业图鉴和 15 份十年财报病例复原历史拐点。',
      when: '学完基础课后用它检验自己到底真懂了还是假懂了，每周玩 2 个盲盒比看 10 篇股评有用。',
      dest: 'blindbox', btn: '⏳ 进入去名盲盒剧场'
    },
    {
      icon: '🏛️', name: '大师与思辨阵地（8 大宗师 · 圆桌 · 154 对读）',
      what: '不仅学格雷厄姆、巴菲特、芒格、段永平等 8 位大师怎么赢，更拆解他们怎么翻车；用 154 组正反观点对读治好盲从和线性外推。',
      when: '当你对某件事纠结（集中还是分散？套牢割不割？10 万怎么起步？）时，来找大师直答与反方意见。',
      dest: 'masters', btn: '🏛️ 走进 8 大宗师档案馆'
    },
    {
      icon: '📓', name: '私人防错护栏（买前十条清单 · 情绪日志 · 笔记备份）',
      what: '真掏钱前最后一道防火墙：用十条清单排雷、在埃尔德左页锁死理由与情绪状态、事后在右页独立打 A–E 过程分，全站笔记支持 JSON 一键备份。',
      when: '任何时候只要手痒想交易，先打卡买前清单和情绪日志左页，强制冷静 24 小时。',
      dest: 'elderlog', btn: '📓 打开埃尔德情绪日志'
    }
  ];

  // 3 套场景化使用 SOP（原文一字不删）
  const SOPS = [
    {
      tag: '场景 A · 每天只有 15 分钟',
      title: '🚇 通勤轻量复利流（最适合上班族坚持）',
      tone: 'tone-primary',
      steps: [
        '第 1–3 分钟：点开「⚡ 每日 5 分钟」，刷完今日 1 测 + 1 雷 + 1 辨，保持思维热身。',
        '第 4–11 分钟：按下方 30 天路线图精读 1 堂核心课，重点看图解和“反直觉提醒”。',
        '第 12–15 分钟：在课程底部的思考框随手写 2 句大白话心得，或盲测 1 个去名盲盒的 1 个年份。'
      ],
      actions: [['daily', '⚡ 每日5分钟'], ['blindbox', '⏳ 玩 1 个盲盒']]
    },
    {
      tag: '场景 B · 周末有 1 小时整块时间',
      title: '☕ 深度买方解剖流（从听懂到真会看公司）',
      tone: 'tone-gold',
      steps: [
        '第 1 步（15 分钟）：打开「🔍 年报逐行拆」，对比茅台、苹果、康美三份真实年报切片，亲手算通净现比和存贷双高。',
        '第 2 步（20 分钟）：进「🧭 12 行业图鉴」选一个你日常熟悉的行业，再进「🧬 15 十年病例」看该行业龙头的十年起落。',
        '第 3 步（25 分钟）：点“一键导入单股体检台”看五维雷达，再到「🪑 宗师圆桌」看看最难熬的回撤期大师怎么做。'
      ],
      actions: [['reportlab', '🔍 年报逐行拆'], ['dossiers', '🧬 十年病例']]
    },
    {
      tag: '场景 C · 以后真准备真金白银买入前',
      title: '🛡️ 交易前 5 道保命闸门（绝不凭感觉下单）',
      tone: 'tone-primary',
      steps: [
        '闸门 1：打开「📊 ETF 配置台」先算“三笔钱”，确认这笔钱 3 年内绝对用不到且绝不加杠杆。',
        '闸门 2：个股必须先过「🏥 单股全科体检台」和「💣 暴雷博物馆」对照，排除存贷双高与商誉雷。',
        '闸门 3：走一遍「📋 买入前十条防错清单」，低于 8 条通过直接亮红灯放弃。',
        '闸门 4：在「📓 埃尔德情绪日志」左页写清买入逻辑、证伪卖点并诚实勾选情绪（兴奋/怕踏空时强制冷静 24 小时）。',
        '闸门 5：买完后把过程和结果分开复盘，赚了但违纪依然在右页打 D/E 级，守纪但短期浮亏依然打 A 级！'
      ],
      actions: [['etflab', '📊 先算三笔钱'], ['checklist', '📋 买前十条清单'], ['elderlog', '📓 写情绪左页']]
    }
  ];

  // 30 天从零建立买方思维手把手通关路线图（原文一字不删）
  const WEEKS = [
    {
      week: 1,
      shortLabel: '第 1 周 · 先活下来',
      shortSub: '防亏与闲钱防火墙',
      title: '第 1 周（Day 1–7）· 先活下来：防亏、闲钱与复利底线',
      goal: '彻底戒掉“赚快钱”执念，划清闲钱防火墙，看懂复利与大亏的残酷数学。',
      days: [
        { day: 1, title: '看懂复利前 10 年的寂寞与“大亏杀伤力”', task: '精读第 1 课并拖动复利与回撤滑块，算清跌 50% 要涨 100% 才能回本。', dest: 'lesson/lesson1', btn: '📖 读第 1 课' },
        { day: 2, title: '先给家庭资产划出“三笔钱防火墙”', task: '打开「📊 ETF 配置台」，填进你真实的存款与月开销，算出真正能进股市的闲钱上限。', dest: 'etflab', btn: '📊 算三笔钱' },
        { day: 3, title: '建立“买股票就是买公司”的底层直觉', task: '精读第 2 课，用你日常最熟悉的一家品牌（如苹果/好市多）回答文末 3 问。', dest: 'lesson/lesson2', btn: '📖 读第 2 课' },
        { day: 4, title: '认识“市场先生”与情绪波动的本质', task: '精读第 3 课，顺手在「🏛️ 8 大宗师馆」阅读格雷厄姆档案。', dest: 'lesson/lesson3', btn: '📖 读第 3 课' },
        { day: 5, title: '用 100 万买 60 万生意，吃透安全边际', task: '精读第 4 课，重点看懂“往下有保护垫、往上有估值修复”的赔率不对称。', dest: 'lesson/lesson4', btn: '📖 读第 4 课' },
        { day: 6, title: '第一场防雷震撼课：看真实暴雷是怎么发生的', task: '打开「💣 暴雷博物馆」，精读康美药业与恒大 2 宗法医解剖，记住“存贷双高”死穴。', dest: 'blowups', btn: '💣 逛暴雷博物馆' },
        { day: 7, title: '第 1 周检阅：挑战人生第一个去名盲盒', task: '打开「⏳ 去名盲盒」独立跑完 #01 盲盒，体验没有上帝视角时的决策心理。', dest: 'blindbox', btn: '⏳ 挑战盲盒 #01' }
      ]
    },
    {
      week: 2,
      shortLabel: '第 2 周 · 拆好生意',
      shortSub: '真假年报逐行排雷',
      title: '第 2 周（Day 8–14）· 看懂好生意与真实年报逐行排雷',
      goal: '打破对 200 页年报的恐惧，亲手学会判断真护城河与假利润。',
      days: [
        { day: 8, title: '识破“护城河”真假：规模大不等于赚钱轻松', task: '精读第 6 课护城河，再打开「🧭 12 行业图鉴」对比白酒与定制家居的天壤之别。', dest: 'industries', btn: '🧭 看 12 行业图鉴' },
        { day: 9, title: '年报拆解入门：1 分钟用审计意见与扣非利润排雷', task: '打开「🔍 年报逐行拆」，完成 Step 1 与 Step 2 并在茅台/苹果/康美三份切片间切换对比。', dest: 'reportlab', btn: '🔍 年报 Step 1–2' },
        { day: 10, title: '年报排雷核心：查货币资金、有息负债与应收存货', task: '在「🔍 年报逐行拆」完成 Step 3 与 Step 4 随堂小测，亲手抓出造假股破绽。', dest: 'reportlab', btn: '🔍 年报 Step 3–4' },
        { day: 11, title: '现金流量表照妖镜：算清净现比与自由现金流 FCF', task: '在「🔍 年报逐行拆」通关 Step 5–7，彻底搞懂“账面赚 10 亿却没现金”的陷阱。', dest: 'reportlab', btn: '🔍 年报 Step 5–7' },
        { day: 12, title: '亲手给公司做一次“五维全科体检”', task: '打开「🧬 15 十年病例」，选贵州茅台或苹果点“一键导入单股体检台”，看懂五维雷达每一项。', dest: 'dossiers', btn: '🧬 病例导入体检' },
        { day: 13, title: '看懂“好公司也会腰斩”的跨十年真相', task: '在「🧬 15 十年病例」精读英伟达与腾讯病例，记住即使殿堂巨头也有 -60% 考验。', dest: 'dossiers', btn: '🧬 读英伟达/腾讯' },
        { day: 14, title: '第 2 周实战测验：2 个去名盲盒 + 模拟考场小测', task: '完成盲盒 #05 与 #11，顺手在「🎯 模拟考场」刷一套 8 题情景测试。', dest: 'quiz', btn: '🎯 模拟考场测试' }
      ]
    },
    {
      week: 3,
      shortLabel: '第 3 周 · 算清赔率',
      shortSub: '利率·估值·ETF配仓',
      title: '第 3 周（Day 15–21）· 宏观利率、估值安全垫与 ETF 实操配置',
      goal: '搞懂大盘为什么集体涨跌、利率如何压估值，以及普通人最稳妥的宽基 ETF 配仓法。',
      days: [
        { day: 15, title: '看懂“利率是所有资产的地心引力”', task: '打开「🌊 宏观与利率」，亲手把 10 年国债利率从 1.5% 拉到 5.0%，观察科技股与红利股估值剧变。', dest: 'macrolab', btn: '🌊 拖动利率重力' },
        { day: 16, title: '认识美林投资时钟与 5 个免费宏观先行指标', task: '在「🌊 宏观与利率」切遍衰退/复苏/过热/滞胀 4 象限，记下股债性价比 ERP 怎么查。', dest: 'macrolab', btn: '🌊 看美林时钟' },
        { day: 17, title: '搭出你的第一套“跌了也能睡安稳”资产组合', task: '打开「📊 ETF 配置台」，对比永久组合、全天候与股债平衡在权益暴跌 -40% 时的抗跌能力。', dest: 'etflab', btn: '📊 做股灾压力测试' },
        { day: 18, title: '手把手挑宽基 ETF：避开费率黑洞、高溢价与 A/C 坑', task: '阅读「📊 ETF 配置台」6 条选基铁律，再用「📐 11 大量化工具」算 30 年费率差额。', dest: 'tools', btn: '📐 算 30 年费率差' },
        { day: 19, title: '学会“先分物种判低估高估”与“三把卖出硬钥匙”', task: '打开「⚖️ 估值与买卖」，切遍 5 大物种看半圆估值温度计、识破周期顶假低估陷阱，再演练金字塔分批建仓与止盈纪律。', dest: 'valuation', btn: '⚖️ 估值与买卖实战' },
        { day: 20, title: '在历史极端股灾里演练“机械再平衡”', task: '打开「📈 回测沙盘」，把 2008 / 2015 / 2022 剧本各跑一遍，看纪律再平衡如何反超追涨杀跌。', dest: 'backtest', btn: '📈 跑穿越牛熊沙盘' },
        { day: 21, title: '第 3 周检阅：在 154 组对读里打破思维定势', task: '打开「⚖️ 154 对读」随机抽 3 组观点交锋，先选自己的直觉立场再看反方打脸。', dest: 'debates', btn: '⚖️ 玩 3 组双向对读' }
      ]
    },
    {
      week: 4,
      shortLabel: '第 4 周 · 管住人性',
      shortSub: '宗师心法与个人宪法',
      title: '第 4 周（Day 22–30）· 宗师心法、反人性纪律与立下个人宪法',
      goal: '把零散认知融成属于你自己的性格流派、仓位铁律与交易前检查流程。',
      days: [
        { day: 22, title: '拜访价值与复利双壁：巴菲特 & 芒格的成功与翻车', task: '打开「🏛️ 8 大宗师馆」，重点对比巴菲特买苹果封神与买航空/卡夫亨氏踩坑的教训。', dest: 'masters', btn: '🏛️ 读巴菲特/芒格' },
        { day: 23, title: '学最贴近普通人的成长与周期智慧：林奇 & 马克斯', task: '在「🏛️ 8 大宗师馆」精读彼得·林奇六类股法与霍华德·马克斯第二层思维。', dest: 'masters', btn: '🏛️ 读林奇/马克斯' },
        { day: 24, title: '学东方大道与宏观全天候：段永平 & 达利欧', task: '在「🏛️ 8 大宗师馆」写下最触动你的 3 条“不为清单”，再看看达利欧如何分散无关风险。', dest: 'masters', btn: '🏛️ 读段永平/达利欧' },
        { day: 25, title: '直面投资 12 大心魔：套牢、踏空与 10 万起步', task: '打开「🪑 宗师圆桌」，挑 3 个你最害怕的心魔问题，同屏看六位大师各自怎么解。', dest: 'roundtable', btn: '🪑 逛宗师圆桌' },
        { day: 26, title: '走通“买入前十条防错检查清单”模拟演练', task: '打开「📋 买前清单」，拿你最关注的一家公司逐条打勾体检，看它能否过 8 分线。', dest: 'checklist', btn: '📋 试跑买前清单' },
        { day: 27, title: '写下你的第一篇埃尔德“左右页情绪日志”', task: '打开「📓 情绪日志」，模拟记录一笔观察仓的左页（物种/理由/证伪线/情绪）并体验右页打分。', dest: 'elderlog', btn: '📓 写第一篇情绪日志' },
        { day: 28, title: '全球顶级视野收官：盲测 3 家全球美/欧巨头', task: '在「⏳ 去名盲盒」通关 #12、#14、#15（算力周期、会员零售、顶奢护城河）。', dest: 'blindbox', btn: '⏳ 盲测全球巨头' },
        { day: 29, title: '起草并导出你的《个人投资宪法》', task: '打开「📜 投资宪法」，写下你的能力圈白名单、不为清单、配比与回撤熔断线并导出 .md 留存。', dest: 'charter', btn: '📜 制定个人宪法' },
        { day: 30, title: '毕业典礼：把你的笔记与进度备份归档 + 开启长期精读', task: '点击底部「📝 笔记」导出全站 JSON 备份；之后每周按兴趣刷完 40 卷 200 课并持续记录实战日记！', dest: 'daily', btn: '⚡ 开启长期微练' }
      ]
    }
  ];

  const ALL_DAYS = WEEKS.flatMap(w => w.days);

  // 高频疑问（原文 4 问一字不删）
  const FAQS = [
    {
      q: '手机上怎么把本网站安装成“像原生 App 一样”的纯黑离线应用？',
      a: '① 苹果 iPhone（Safari 浏览器）：用 Safari 打开线上网址 → 点底部中间「分享图标（向上箭头）」→ 往下滑选「添加到主屏幕」→ 点右上角「添加」即可全屏纯黑打开，且断网地铁里也能完整看课和做题。② 安卓手机（Chrome / Edge / 夸克等）：点右上角「⋮」菜单 → 选「添加到主屏幕」或「安装应用」。'
    },
    {
      q: '我的笔记、打卡进度、投资宪法和情绪日志存在哪里？换手机会丢吗？',
      a: '所有数据 100% 存在你当前设备的浏览器本地（LocalStorage），绝不上传任何服务器，绝对隐私安全。换手机或清理浏览器缓存前，点击顶部/底部「笔记档案」→ 点击「📦 导出全站完整数据备份 (.json)」，传到新设备后点「📥 恢复备份」即可 1 秒无损还原全部课程进度、30 天打卡、盲盒记录与情绪日志！'
    },
    {
      q: '200 堂课那么多，我一定要按顺序全学完才能用工具吗？',
      a: '完全不用！推荐“主线 + 查字典”双轨法：平时每天按上方「30 天路线图」推进 1 小步；一旦在现实新闻或财报里碰到某个词（比如商誉、自由现金流、美债收益率、ETF 溢价），直接按键盘 Ctrl+K（手机点右上角 🔍 搜索放大镜）一秒定位对应词条、课程和计算器！'
    },
    {
      q: '网站里为什么不给具体股票代码推荐和实时买卖信号？',
      a: '因为任何“代码和买卖点”别人喂给你，你跌 20% 照样拿不住、涨 15% 就吓跑了。本站只提供经得起跨周期验证的底层认知、真实年报剖析方法和防错体检工具；所有公司案例（包括茅台、腾讯、苹果、英伟达等）均仅作历史商业模式与财报教学标本，绝不构成任何投资建议。'
    }
  ];

  // 开阔留白的「30天复利雪坡 · 四阶认知攀登曲线图」（零拥挤方框，点选曲线节点直接切换第 1~4 周）
  function renderSlopeRoadmapChart(curWeekNum, pct) {
    // 曲线精确过 4 个里程碑坐标：(115, 168) -> (325, 142) -> (540, 98) -> (748, 46)
    const curvePath = 'M 48,176 C 180,173 390,145 786,38';
    const areaPath = `${curvePath} L 786,196 L 48,196 Z`;
    const coords = [
      { week: 1, x: 122, y: 168 },
      { week: 2, x: 330, y: 141 },
      { week: 3, x: 542, y: 97 },
      { week: 4, x: 746, y: 47 }
    ];

    const gridSvg = [56, 102, 148, 194].map(yy =>
      `<line x1="48" y1="${yy}" x2="792" y2="${yy}" stroke="var(--border)" stroke-width="1" stroke-dasharray="3 5" />`
    ).join('');

    const beaconsSvg = coords.map((pt, idx) => {
      const w = WEEKS[idx];
      const wDone = w.days.filter(d => Boolean(doneMap['d' + d.day])).length;
      const wTotal = w.days.length;
      const isCur = w.week === curWeekNum;
      const isAllDone = wDone === wTotal;
      const mainCol = isAllDone ? 'var(--primary)' : (isCur ? 'var(--gold)' : 'var(--text-light)');
      const labelY = pt.y - 28;
      return `
        <g class="slope-beacon ${isCur ? 'is-active' : ''}" data-study="guide-week/${w.week}" role="button" tabindex="0">
          <!-- 垂直基准虚线 -->
          <line x1="${pt.x}" y1="${pt.y + 10}" x2="${pt.x}" y2="194" stroke="${isCur ? 'var(--gold)' : 'var(--border-strong)'}" stroke-width="1" stroke-dasharray="2 3" />
          <!-- 呼吸光晕与圆点 -->
          ${isCur ? `<circle cx="${pt.x}" cy="${pt.y}" r="18" fill="var(--gold)" opacity="0.16" />` : ''}
          <circle cx="${pt.x}" cy="${pt.y}" r="${isCur ? 10 : 7.5}" fill="var(--surface)" stroke="${mainCol}" stroke-width="${isCur ? 3 : 2.2}" />
          <circle cx="${pt.x}" cy="${pt.y}" r="${isCur ? 4.2 : 3}" fill="${mainCol}" />
          <!-- 纯净无框悬浮文字标注 -->
          <text x="${pt.x}" y="${labelY - 12}" text-anchor="middle" font-size="13" font-weight="800" fill="${isCur ? 'var(--gold-text)' : 'var(--text)'}">${w.shortLabel}</text>
          <text x="${pt.x}" y="${labelY + 4}" text-anchor="middle" font-size="11" fill="var(--text-muted)">${w.shortSub}（${wDone}/${wTotal}）</text>
        </g>
      `;
    }).join('');

    return `
      <div class="slope-chart-stage">
        <svg viewBox="0 -18 840 242" role="img" aria-label="30天买方认知四阶段攀登曲线图（点击节点可切换周次）">
          <defs>
            <linearGradient id="slopeAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.22" />
              <stop offset="100%" stop-color="var(--primary)" stop-opacity="0.01" />
            </linearGradient>
            <linearGradient id="slopeLineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="var(--primary)" />
              <stop offset="100%" stop-color="var(--gold)" />
            </linearGradient>
          </defs>
          ${gridSvg}
          <path d="${areaPath}" fill="url(#slopeAreaGrad)" />
          <path d="${curvePath}" fill="none" stroke="var(--border-strong)" stroke-width="3" stroke-linecap="round" />
          <path d="${curvePath}" pathLength="100" fill="none" stroke="url(#slopeLineGrad)" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="${Math.max(6, pct)} 100" />
          ${beaconsSvg}
          <text x="48" y="213" font-size="11" fill="var(--text-light)">Day 1 · 零基础起步</text>
          <text x="420" y="213" text-anchor="middle" font-size="11" fill="var(--gold-text)">👆 点击曲线上的任意阶段节点，直接切换下方每周打卡任务</text>
          <text x="792" y="213" text-anchor="end" font-size="11" fill="var(--text-light)">Day 30 · 导出个人投资宪法</text>
        </svg>
      </div>
    `;
  }

  function renderGuide(headerFn, sectionFn, wrapFn, btnFn, primaryFn) {
    const doneCount = ALL_DAYS.filter(d => Boolean(doneMap['d' + d.day])).length;
    const pct = Math.round((doneCount / ALL_DAYS.length) * 100);
    const curWeek = WEEKS.find(w => w.week === activeWeek) || WEEKS[0];

    const pillarsHtml = `<div class="info-grid cols-2">${PILLARS.map(p => `
      <div class="info-card">
        <div class="info-kicker">${p.icon} 核心模块</div>
        <h4>${h(p.name)}</h4>
        <p class="study-text" style="margin:6px 0;"><strong>它用来干嘛：</strong>${h(p.what)}</p>
        <p class="study-text" style="margin:0 0 10px;color:var(--gold-text);"><strong>什么时候用：</strong>${h(p.when)}</p>
        ${wrapFn(btnFn(p.dest, p.btn))}
      </div>
    `).join('')}</div>`;

    const sopsHtml = `<div class="info-grid cols-3">${SOPS.map(s => `
      <div class="info-card ${s.tone}">
        <div class="info-kicker">${h(s.tag)}</div>
        <h4>${h(s.title)}</h4>
        <ol class="guide-sop-list">${s.steps.map(st => `<li>${h(st)}</li>`).join('')}</ol>
        ${wrapFn(s.actions.map(([dest, label]) => btnFn(dest, label)).join(''))}
      </div>
    `).join('')}</div>`;

    const progressBar = `
      <div class="guide-progress-box">
        <div class="guide-progress-head">
          <strong>30 天买方思维通关总进度：${doneCount} / 30 天（${pct}%）</strong>
          <span style="font-size:12.5px;color:var(--text-light);">${doneCount === 30 ? '🎉 恭喜完成 30 天系统启蒙！' : '每天 15 分钟，完成即打勾'}</span>
        </div>
        <div class="guide-bar-track"><div class="guide-bar-fill" style="width:${pct}%"></div></div>
      </div>`;

    const daysHtml = `<div class="guide-days-list">${curWeek.days.map(d => {
      const isDone = Boolean(doneMap['d' + d.day]);
      return `
        <div class="guide-day-card ${isDone ? 'is-done' : ''}">
          <div class="guide-day-head">
            <button type="button" class="guide-check-btn ${isDone ? 'checked' : ''}" data-study="guide-toggle/${d.day}" aria-pressed="${isDone}">
              ${isDone ? '✓ 已完成' : '○ Day ' + d.day}
            </button>
            <strong class="guide-day-title">Day ${d.day} · ${h(d.title)}</strong>
          </div>
          <p class="study-text" style="margin:6px 0 10px;">${h(d.task)}</p>
          <div class="kg-links-wrap">
            ${btnFn(d.dest, d.btn + ' →')}
          </div>
        </div>
      `;
    }).join('')}</div>`;

    const faqHtml = FAQS.map(f => `
      <details class="study-stop">
        <summary>❓ ${h(f.q)}</summary>
        <p class="study-text" style="margin:8px 0 0;">${h(f.a)}</p>
      </details>
    `).join('');

    const guideTabsBar = `
      <div class="rep-sample-seg guide-four-tabs" role="tablist" aria-label="使用指南分栏切换">
        <button type="button" class="rep-seg-btn ${activeGuideTab === 'roadmap' ? 'is-active' : ''}" data-study="guide-tab/roadmap">🎯 30天打卡路线 (${doneCount}/30)</button>
        <button type="button" class="rep-seg-btn ${activeGuideTab === 'pillars' ? 'is-active' : ''}" data-study="guide-tab/pillars">🧭 五大板块配合</button>
        <button type="button" class="rep-seg-btn ${activeGuideTab === 'sops' ? 'is-active' : ''}" data-study="guide-tab/sops">🕒 三套场景 SOP</button>
        <button type="button" class="rep-seg-btn ${activeGuideTab === 'faqs' ? 'is-active' : ''}" data-study="guide-tab/faqs">📲 手机 App 与疑问</button>
      </div>
    `;

    let tabBodyHtml = '';
    if (activeGuideTab === 'pillars') {
      tabBodyHtml = sectionFn(
        '01 · 30 秒看懂网站五大板块怎么配合',
        '不需要一次全学会，先记住每块干嘛用，需要时像查字典一样随时进来',
        pillarsHtml
      );
    } else if (activeGuideTab === 'sops') {
      tabBodyHtml = sectionFn(
        '02 · 按你的现实场景选一套标准用法（SOP）',
        '无论每天只有 15 分钟，还是周末有 1 小时，甚至准备下场前排雷，直接照抄流程',
        sopsHtml
      );
    } else if (activeGuideTab === 'faqs') {
      tabBodyHtml = sectionFn(
        '04 · 手机安装独立 App（PWA）、跨设备备份与高频疑问',
        '点击展开对应问题的图文操作步骤',
        faqHtml
      );
    } else {
      tabBodyHtml = `<div id="guide-checklist-anchor"></div>` + sectionFn(
        '03 · 30 天从零建立买方思维（手把手打卡路线图）',
        `${curWeek.title} — ${curWeek.goal}`,
        progressBar +
        `<div class="kg-links-wrap" style="margin-bottom:14px;">${WEEKS.map(w => {
          const wDone = w.days.filter(d => Boolean(doneMap['d' + d.day])).length;
          const cls = w.week === curWeek.week ? 'kg-link-chip study-current' : 'kg-link-chip';
          return `<button type="button" class="${cls}" data-study="guide-week/${w.week}">第 ${w.week} 周（${wDone}/${w.days.length}）</button>`;
        }).join('')}</div>` +
        daysHtml +
        `<div style="margin-top:14px;">${wrapFn(
          primaryFn('etflab', '📊 去手把手分三笔钱 & 配 ETF →') +
          btnFn('reportlab', '🔍 真实年报逐行拆解营') +
          btnFn('macrolab', '🌊 宏观周期与利率重力') +
          btnFn('masters', '🏛️ 8 大宗师档案馆')
        )}</div>`
      );
    }

    return headerFn(
      'guide',
      '🗺️ 全站新手使用指南 & 30 天手把手通关路线图',
      '第一次进来看到 200 堂课和十几个实战工具不知从哪下手？别慌！用 3 分钟看完这份“从零到买方”的使用说明书，按你的每天空闲时间挑一条路线，跟着 30 天打卡表一步步走就行。',
      `全站使用手册 · 30 天通关已打卡 ${doneCount} / 30 天`
    ) +
    renderSlopeRoadmapChart(curWeek.week, pct) +
    guideTabsBar +
    tabBodyHtml;
  }

  function handleClick(action, id, sub, rerender) {
    if (action === 'guide-tab') {
      activeGuideTab = id || 'roadmap';
      rerender();
      return true;
    }
    if (action === 'guide-week') {
      activeWeek = Number(id) || 1;
      activeGuideTab = 'roadmap';
      rerender();
      return true;
    }
    if (action === 'guide-toggle') {
      const k = 'd' + Number(id);
      doneMap[k] = !doneMap[k];
      saveDone(doneMap);
      const cnt = ALL_DAYS.filter(d => Boolean(doneMap['d' + d.day])).length;
      if (typeof showToast === 'function') {
        showToast(doneMap[k] ? `✅ Day ${id} 打卡完成（累计 ${cnt}/30 天）` : `已取消 Day ${id} 打卡`);
      }
      rerender();
      return true;
    }
    return false;
  }

  function getSearchItems() {
    return [
      { id: 'guide', title: '🗺️ 全站新手使用指南 & 30 天手把手通关路线图', group: '使用指南', text: '怎么用 新手入门 使用说明书 30天打卡 PWA安装 备份恢复 通勤15分钟 买前五道闸门' }
    ];
  }

  return {
    renderGuide,
    handleClick,
    getSearchItems,
    dayCount: ALL_DAYS.length
  };
}
