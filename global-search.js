// ==================== 全站统一命令搜索 (v12.0 · Ctrl+K / /) ====================
(function () {
  const HOT_QUERIES = ['使用指南', '交易规则', '反收割', '低估高估', '止盈止损', 'ETF', '宏观利率', '年报拆解', '段永平', '去名盲盒'];
  const QUANT_TOOLS = [
    { id: 'guide', title: '🗺️ 全站新手使用指南 & 30 天手把手通关路线图', sub: '30 秒看懂五大板块怎么配合 · 3 套场景 SOP · 30 天可勾选打卡主线 · 手机 PWA 安装与备份教程', badge: '使用指南' },
    { id: 'rules', title: '📘 零基础交易规则 & 省钱避坑手册（佣金 · 除权红利税 · 限价单 · 逆回购）', sub: '场内 vs 场外 · 万一佣金与最低 5 元陷阱算账 · 持股红利税 20%/10%/0% · A/港/美三地交易制度速查', badge: '交易规则' },
    { id: 'antiscam', title: '🚫 散户 10 大归零血泪坑 · 反收割避雷馆', sub: '两融杠杆强平 · QDII 高溢价 · 可转债强赎忘转股 · 冠军基魔咒 · 高息杀猪盘 · ST 退市 · 盲目做 T', badge: '反收割' },
    { id: 'valuation', title: '⚖️ 估值温度计 & 买卖纪律实战台（低估/高估 · 止盈止损 · 分批建仓）', sub: '先分物种选尺子(PE/PB/PEG/百分位) · 排 4 大假低估陷阱 · 三把卖出硬钥匙决策树 · 金字塔分批建仓止盈表', badge: '估值买卖' },
    { id: 'etflab', title: '📊 资产配置 & ETF 实操手把手特训台', sub: '家庭三笔钱防火墙 · 永久/全天候/股债平衡 SVG 环形图与股灾压测 · 6 条挑基铁律与再平衡算账', badge: 'ETF配置' },
    { id: 'macrolab', title: '🌊 宏观周期、利率重力与资产定价仪表盘', sub: '美林投资时钟 4 象限互动罗盘 · 10 年国债利率杀估值模拟器 · 5 个免费宏观先行指标速查', badge: '宏观利率' },
    { id: 'reportlab', title: '🔍 真实年报逐行手把手拆解实训营（7 步通关）', sub: '茅台/苹果 10-K/康美三份真实年报切片对照 · 审计/扣非/存贷双高/应收存货/净现比/FCF 验真小测', badge: '年报拆解' },
    { id: 'masters', title: '🏛️ 殿堂级 8 大投资宗师全景流派档案馆', sub: '格雷厄姆/巴菲特/芒格/林奇/马克斯/段永平/达利欧/费雪卡拉曼 · 核心铁律、封神一战与真实翻车教训', badge: '8大宗师' },
    { id: 'elderlog', title: '📓 埃尔德左右页情绪决策日志 & 过程 A–E 打分台', sub: '左页锁死物种/清单/证伪红线/真实情绪 · 右页事后按过程纪律独立打 A–E 分与情绪违规透视', badge: '情绪日志' },
    { id: 'blindbox', title: '⏳ 去名盲盒 · 15 家中外真实公司逐年决策剧场', sub: '10 中国经典 + 5 全球巨头（苹果/英伟达/微软/好市多/爱马仕）· Year 1→Year 3 迷雾盲测揭晓真身', badge: '去名盲盒' },
    { id: 'industries', title: '🧭 十二大核心行业 · 买方案头速查图鉴', sub: '白酒/乳业/煤炭/水电/银行/互联网/安防海康大华/储能/器械/定制家居避坑/宠食/半导体', badge: '行业图鉴' },
    { id: 'roundtable', title: '🪑 六大宗师跨时空圆桌 · 12 大心魔直答馆', sub: '巴菲特/芒格/段永平/马克斯/老唐/散户乙同屏直答套牢/踏空/10万起步/辞职全职/集中分散', badge: '宗师圆桌' },
    { id: 'dossiers', title: '🧬 经典公司“跨十年全生命周期”深度病例档案库（15 案）', sub: '10 A/港股 + 5 全球美/欧巨头（苹果/英伟达/微软/好市多/爱马仕）· 一键导入单股体检台出五维雷达', badge: '十年病例' },
    { id: 'daily', title: '⚡ 每日 5 分钟认知微练 & 智能错题本', sub: '今日一测 + 今日一雷 + 今日一辨 + 今日一词 · 连续打卡火苗与错题重做闭环', badge: '每日微练' },
    { id: 'stockcheck', title: '🏥 单股体检 · 一键全科财报体检台（五维 SVG 雷达）', sub: '单股体检录入 14 项年报数字，一键输出存贷双高/净现比/商誉/EV/三年估值/股东回报诊断书', badge: '全科体检' },
    { id: 'backtest', title: '📈 穿越牛熊模拟仓位回测沙盘（5 大极端历史剧本）', sub: '自由配比股/红利/债/现金与定投 · 机械再平衡 vs 人性追涨杀跌 SVG 净值对比曲线', badge: '回测沙盘' },
    { id: 'blowups', title: '💣 A/港/美股历史经典暴雷博物馆（16 宗法医解剖全案）', sub: '康美/康得新/瑞幸/安然/恒大/乐视/獐子岛/天神/永煤/汉能/辉山/LTCM/世通/蓝田/硅谷银行/碧桂园', badge: '暴雷库' },
    { id: 'quiz', title: '🎯 纯投资实战模拟考场（52 题库 · 四维能力测评）', sub: '随机抽取 8 道硬核情景题 · 商业护城河 / 财报排雷 / 量化风控 / 周期执行雷达评分', badge: '模拟考场' },
    { id: 'charter', title: '📜 个人投资宪法生成器（可导出 .md）', sub: '定制能力圈白名单、八条不为清单、战略资产配比与 -15%/-25% 回撤熔断闸', badge: '投资宪法' },
    { id: 'roadmap', title: '🧭 四阶段纯投资进阶路线图（200 课通关导航）', sub: '筑基 → 财报尽调与会计排雷 → 物种估值与低费配置 → 危机手术、周期标本与 200 课满级大圆满', badge: '路线图' },
    { id: 'checklist', title: '📋 买入前十条防错检查清单', sub: '能力圈、护城河、净现比、存贷双高、EV 真实要价与仓位上限十维拦截', badge: '买前清单' },
    { id: 'tools', title: '🎲 凯利公式、半凯利单票上限 & 连亏残余本金测算器', sub: '胜率×赔率期望优势 · 半凯利方差砍 75% · 连亏 5–10 次压力测试', badge: '仓位工具' },
    { id: 'tools', title: '📐 三年自由现金流估值与买/卖点推演器', sub: '老唐三年估值法 · 三大前提 · 50% 安全垫买点与 50x 动态卖点上限', badge: '量化工具' },
    { id: 'tools', title: '📉 波动率 × 夏普 × 回撤标度律 & 仓位上限器', sub: '挖坑 σ² vs 填坑 μ · 2x/3x 杠杆回撤放大 · 单一品种最大安全仓位', badge: '量化工具' },
    { id: 'tools', title: '🏢 真实要价（EV）排雷 & 股息 10 年回本推演器', sub: '市值 + 净负债真实要价 · 3 倍 PB / 25% ROE 十年分红回本进度', badge: '量化工具' },
    { id: 'tools', title: '📊 股债性价比（ERP / DRP）与拥挤度温度计', sub: '1/PE − Rf 股债溢价 · 大盘股息债息差 · 拥挤度 ≥95% 过热预警', badge: '量化工具' },
    { id: 'tools', title: '🛡️ 财报含金量与并购商誉七维排雷体检器', sub: '净现比、商誉/净资产、增值率 >300%/700% 与补偿覆盖率 <47%/30% 红旗', badge: '排雷工具' },
    { id: 'tools', title: '🎫 可转债双低 / 强赎杀伤 & 长债久期利率冲击测算器', sub: '转股溢价率、双低值、强赎溢价归零预警与修正久期利率回撤估算', badge: '固收工具' },
    { id: 'tools', title: '💰 跨境净回购（扣 SBC 稀释）& 港股通税后股息测算器', sub: '净回购率 (回购−SBC)/总股本 · 港股通 20% vs 红筹 28% 叠加红利税与汇率', badge: '跨境工具' },
    { id: 'tools', title: '💸 基金 A/C 份额临界 & 30 年费率黑洞 + A 股红利税测算器', sub: '174万 vs 95万 30年费率对比 · 三方1折 A/C 临界天数 · 20%/10%/0% 红利税三档', badge: '省钱工具' },
    { id: 'tools', title: '🕵️ 财报“坏账/隐藏利润”侦探 & EPV 护城河半衰期模拟器', sub: '迁徙率少提坏账还原 · 茅台母子隐藏业绩倒推 · 小商品城 EPV 地板与美的 ROIC 半衰期曲线', badge: '排雷估值' },
    { id: 'tools', title: '🕸️ 网格破网压力测试 & 50ETF 备兑开仓（Covered Call）收益沙盘', sub: '测试单边跌幅何时打光子弹破网 · 50ETF 备兑收租 vs 纯持股动态折线图', badge: '交易沙盘' },
    { id: 'plan', title: '💼 资产配置抗跌压力情景推演器', sub: '股债现金配比 · 极端下跌与资金使用约束检验', badge: '配置推演' }
  ];
  let activeIndex = -1;
  let flatResults = [];

  function highlightMatch(text, query) {
    const safe = escapeHtml(text || '');
    if (!query) return safe;
    const escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    try {
      return safe.replace(new RegExp(`(${escapedQ})`, 'gi'), '<mark class="gsearch-mark">$1</mark>');
    } catch {
      return safe;
    }
  }

  function isOpen() {
    return Boolean(document.getElementById('globalSearchModal')?.classList.contains('open'));
  }

  function openGlobalSearch(initialQuery) {
    const backdrop = document.getElementById('globalSearchBackdrop');
    const modal = document.getElementById('globalSearchModal');
    const input = document.getElementById('globalSearchInput');
    if (!backdrop || !modal || !input) return;

    if (typeof closeCourseSheet === 'function') closeCourseSheet();
    if (typeof wikiState !== 'undefined' && wikiState.openTermId && typeof closeWikiModal === 'function') {
      closeWikiModal();
    }

    backdrop.classList.add('open');
    modal.classList.add('open');
    if (typeof initialQuery === 'string') {
      input.value = initialQuery;
    }
    renderGlobalSearchResults(input.value);
    requestAnimationFrame(() => {
      input.focus();
      input.select();
    });
  }

  function closeGlobalSearch() {
    const backdrop = document.getElementById('globalSearchBackdrop');
    const modal = document.getElementById('globalSearchModal');
    if (backdrop) backdrop.classList.remove('open');
    if (modal) modal.classList.remove('open');
    activeIndex = -1;
  }

  function buildSearchResults(rawQuery) {
    const q = rawQuery.trim().toLowerCase();
    const groups = [];
    if (!q) return groups;
    const tokens = q.split(/\s+/).filter(Boolean);
    const matchText = hay => {
      const low = String(hay || '').toLowerCase();
      return tokens.every(tok => low.includes(tok));
    };

    // 1. 核心大课 (110)
    if (typeof LESSONS !== 'undefined') {
      const lessonHits = LESSONS.filter(l => {
        const extra = typeof EXTRA_COURSE_MAP !== 'undefined' ? EXTRA_COURSE_MAP[l.id] : null;
        const extraHay = extra ? `${extra.step1?.title || ''} ${extra.step2?.title || ''} ${(extra.step2?.cards || []).map(c => c.title).join(' ')}` : '';
        return matchText(`${l.num} ${l.title} ${l.source} ${l.desc} ${extraHay}`);
      });
      if (lessonHits.length) {
        groups.push({
          title: '核心大课',
          icon: '🏛️',
          total: lessonHits.length,
          items: lessonHits.slice(0, 5).map(l => ({
            type: 'lesson',
            id: l.id,
            title: l.title,
            sub: `${l.source} · ${l.desc}`,
            badge: `第 ${l.num} 课`
          }))
        });
      }
    }

    // 2. 全领域词条 (574 · 含跨界金融同构映射检索)
    if (typeof getAllWikiTerms === 'function') {
      const wikiHits = getAllWikiTerms().filter(t => {
        const br = window.WikiFinanceBridge?.getTermBridge(t.id);
        const brTxt = br ? `${br.lens} ${br.themes.map(x => x.name).join(' ')}` : '';
        return matchText(`${t.name} ${t.group} ${t.domainName} ${t.source} ${t.summary} ${t.detail || ''} ${brTxt}`);
      });
      if (wikiHits.length) {
        groups.push({
          title: '全领域词条库（含跨界金融同构）',
          icon: '📚',
          total: wikiHits.length,
          items: wikiHits.slice(0, 6).map(t => {
            const br = window.WikiFinanceBridge?.getTermBridge(t.id);
            const finHint = br && !br.isInvest ? ` ｜ 💰 ${br.lens}` : '';
            return {
              type: 'wiki',
              id: t.id,
              title: t.name,
              sub: `${t.domainName} · ${t.summary}${finHint}`,
              badge: br ? `${br.primaryTheme.icon} ${br.primaryTheme.short}` : t.group
            };
          })
        });
      }
    }

    const pool = window.Study?.getSearchPool?.();
    if (pool) {
      // 2.5 量化工具与沙盘
      const toolHits = QUANT_TOOLS.filter(t => matchText(`${t.title} ${t.sub} ${t.badge}`));
      if (toolHits.length) {
        groups.push({
          title: '量化工具与沙盘道场',
          icon: '📐',
          total: toolHits.length,
          items: toolHits.map(t => ({ type: 'tool', id: t.id, title: t.title, sub: t.sub, badge: t.badge }))
        });
      }

      // 2.55 行业图鉴 / 去名盲盒 / 宗师圆桌 / 十年病例 (v22.0)
      const indHits = (pool.industries || []).filter(x => matchText(`${x.title} ${x.group} ${x.text}`));
      if (indHits.length) {
        groups.push({
          title: '核心行业买方图鉴',
          icon: '🧭',
          total: indHits.length,
          items: indHits.slice(0, 4).map(x => ({ type: 'industry', id: x.id, title: x.title, sub: x.text, badge: x.group }))
        });
      }
      const dosHits = (pool.dossiers || []).filter(x => matchText(`${x.title} ${x.group} ${x.text}`));
      if (dosHits.length) {
        groups.push({
          title: '跨十年公司病例库',
          icon: '🧬',
          total: dosHits.length,
          items: dosHits.slice(0, 4).map(x => ({ type: 'dossier', id: x.id, title: x.title, sub: x.text, badge: x.group }))
        });
      }
      const rtHits = (pool.roundtable || []).filter(x => matchText(`${x.title} ${x.text}`));
      if (rtHits.length) {
        groups.push({
          title: '六大宗师心魔圆桌',
          icon: '🪑',
          total: rtHits.length,
          items: rtHits.slice(0, 4).map(x => ({ type: 'roundtable', id: x.id, title: x.title, sub: x.text, badge: '宗师直答' }))
        });
      }
      const bbHits = (pool.blindboxes || []).filter(x => matchText(`${x.title} ${x.group} ${x.text}`));
      if (bbHits.length) {
        groups.push({
          title: '去名盲盒逐年剧场',
          icon: '⏳',
          total: bbHits.length,
          items: bbHits.slice(0, 4).map(x => ({ type: 'blindbox', id: x.id, title: x.title, sub: x.text, badge: x.group }))
        });
      }

      const masterHits = (pool.masters || []).filter(x => matchText(`${x.title} ${x.group} ${x.text}`));
      if (masterHits.length) {
        groups.push({
          title: '8 大投资宗师档案',
          icon: '🏛️',
          total: masterHits.length,
          items: masterHits.slice(0, 4).map(x => ({ type: 'master', id: x.id, title: x.title, sub: x.text, badge: x.group }))
        });
      }

      const scamHits = (pool.antiscam || []).filter(x => matchText(`${x.title} ${x.group} ${x.text}`));
      if (scamHits.length) {
        groups.push({
          title: '散户 10 大反收割避雷馆',
          icon: '🚫',
          total: scamHits.length,
          items: scamHits.slice(0, 4).map(x => ({ type: 'antiscam', id: x.id, title: x.title, sub: x.text, badge: x.group }))
        });
      }

      // 2.6 A/港/美股经典暴雷博物馆 (16)
      const blowupHits = (pool.blowups || []).filter(b => matchText(`${b.title} ${b.text}`));
      if (blowupHits.length) {
        groups.push({
          title: '经典暴雷博物馆',
          icon: '💣',
          total: blowupHits.length,
          items: blowupHits.slice(0, 6).map(b => ({
            type: 'blowup',
            id: b.id,
            title: b.title,
            sub: b.sub,
            badge: b.badge
          }))
        });
      }

      // 3. 投资实战案例 (21)
      const caseHits = pool.cases.filter(c =>
        matchText(`${c.title} ${c.group} ${c.text}`)
      );
      if (caseHits.length) {
        groups.push({
          title: '投资实战案例',
          icon: '⚔️',
          total: caseHits.length,
          items: caseHits.slice(0, 5).map(c => ({
            type: 'case',
            id: c.id,
            title: c.title,
            sub: c.text,
            badge: c.group
          }))
        });
      }

      // 4. 百组双向对读 (112)
      const debateHits = pool.debates.filter(d =>
        matchText(`${d.title} ${d.text}`)
      );
      if (debateHits.length) {
        groups.push({
          title: '百组双向对读',
          icon: '⚖️',
          total: debateHits.length,
          items: debateHits.slice(0, 6).map(d => ({
            type: 'debate',
            id: d.id,
            title: d.title,
            sub: d.text,
            badge: '正反交锋'
          }))
        });
      }

      // 5. 跨学科世界探索 (22)
      const trailHits = pool.trails.filter(w =>
        matchText(`${w.title} ${w.group} ${w.text}`)
      );
      if (trailHits.length) {
        groups.push({
          title: '世界探索专题',
          icon: '🌍',
          total: trailHits.length,
          items: trailHits.slice(0, 4).map(w => ({
            type: 'trail',
            id: w.id,
            title: w.title,
            sub: w.text,
            badge: w.group
          }))
        });
      }

      // 6. 研读资料索引 (1,739)
      const matHits = pool.materials.filter(m =>
        matchText(`${m.title} ${m.shelf} ${m.text}`)
      );
      if (matHits.length) {
        groups.push({
          title: '研读资料索引',
          icon: '🗂️',
          total: matHits.length,
          items: matHits.slice(0, 6).map(m => ({
            type: 'material',
            id: m.rawTitle,
            title: m.title,
            sub: `${m.shelf ? m.shelf + ' · ' : ''}${m.kind}`,
            badge: '资料库'
          }))
        });
      }
    }

    return groups;
  }

  function renderGlobalSearchResults(rawQuery) {
    const body = document.getElementById('globalSearchBody');
    const meta = document.getElementById('globalSearchMeta');
    if (!body) return;

    const q = (rawQuery || '').trim();
    flatResults = [];
    activeIndex = -1;

    if (!q) {
      const stats = window.Study?.getStats?.() || { cases: 15, debates: 106, trails: 18, materials: 1739 };
      const lessonCount = typeof LESSONS !== 'undefined' ? LESSONS.length : 102;
      const termCount = typeof getAllWikiTerms === 'function' ? getAllWikiTerms().length : 454;
      if (meta) {
        meta.textContent = `全站贯通：${lessonCount} 课 · ${termCount} 词条 · ${stats.cases} 案例 · ${stats.debates} 对读 · ${stats.trails} 探索 · ${stats.materials} 材料`;
      }
      body.innerHTML = `
        <div class="gsearch-empty">
          <div class="gsearch-section-label">🔥 热门认知关键词</div>
          <div class="gsearch-chips">
            ${HOT_QUERIES.map(word => `<button type="button" class="kg-link-chip" onclick="fillGlobalSearch('${word}')">${word}</button>`).join('')}
          </div>
          <div class="gsearch-section-label" style="margin-top:18px;">⚡ 快捷直达入口</div>
          <div class="gsearch-quick-grid">
            <button type="button" class="gsearch-quick-card" onclick="closeGlobalSearch(); window.Study?.open('guide')">
              <span>🗺️</span>
              <div><strong>全站新手使用指南 &amp; 30 天路线图</strong><small>不知道怎么用？3 分钟看懂并开始打卡</small></div>
            </button>
            <button type="button" class="gsearch-quick-card" onclick="closeGlobalSearch(); window.Study?.open('valuation')">
              <span>⚖️</span>
              <div><strong>估值温度计 &amp; 买卖纪律实战台</strong><small>一眼判低估高估 · 排假低估 · 什么时候卖</small></div>
            </button>
            <button type="button" class="gsearch-quick-card" onclick="closeGlobalSearch(); window.Study?.open('reportlab')">
              <span>🔍</span>
              <div><strong>真实年报逐行手把手拆解营</strong><small>茅台/苹果/康美 7 步逐行对账验真</small></div>
            </button>
            <button type="button" class="gsearch-quick-card" onclick="closeGlobalSearch(); window.Study?.open('etflab')">
              <span>📊</span>
              <div><strong>资产配置 &amp; ETF 实操特训台</strong><small>三笔钱防火墙 · 股债金配仓与股灾压测</small></div>
            </button>
            <button type="button" class="gsearch-quick-card" onclick="closeGlobalSearch(); window.Study?.open('daily')">
              <span>⚡</span>
              <div><strong>每日 5 分钟微练 &amp; 错题本</strong><small>1 题 + 1 雷 + 1 辨 + 1 词 · 打卡火苗</small></div>
            </button>
            <button type="button" class="gsearch-quick-card" onclick="closeGlobalSearch(); window.Study?.open('stockcheck')">
              <span>🏥</span>
              <div><strong>单股一键全科财报体检台</strong><small>14 项年报指标 → 五维雷达与红绿灯报告</small></div>
            </button>
            <button type="button" class="gsearch-quick-card" onclick="closeGlobalSearch(); window.Study?.open('backtest')">
              <span>📈</span>
              <div><strong>穿越牛熊模拟仓位回测沙盘</strong><small>5 大极端历史剧本 · 纪律 vs 追涨杀跌曲线</small></div>
            </button>
            <button type="button" class="gsearch-quick-card" onclick="closeGlobalSearch(); window.Study?.open('blowups')">
              <span>💣</span>
              <div><strong>A/港/美股经典暴雷博物馆</strong><small>16 宗世纪暴雷法医解剖与事前红灯清单</small></div>
            </button>
          </div>
        </div>
      `;
      return;
    }

    const groups = buildSearchResults(q);
    const totalHits = groups.reduce((sum, g) => sum + g.total, 0);
    if (meta) {
      meta.textContent = totalHits
        ? `共命中 ${totalHits} 条跨库结果（涵盖 ${groups.length} 大认知模块）· ↑↓ 切换 · Enter 跳转`
        : '未找到完全匹配的内容，试试更短的关键词（如“复利”“银行”“AI”）';
    }

    if (!groups.length) {
      body.innerHTML = `
        <div class="gsearch-empty" style="text-align:center; padding: 34px 16px;">
          <p style="color:var(--text-muted); margin-bottom:14px;">没有在 200 课、574 词条、16 宗暴雷、154 对读与 1,739 份材料中找到 “${escapeHtml(q)}”</p>
          <div class="gsearch-chips" style="justify-content:center;">
            ${HOT_QUERIES.slice(0, 6).map(word => `<button type="button" class="kg-link-chip" onclick="fillGlobalSearch('${word}')">${word}</button>`).join('')}
          </div>
        </div>
      `;
      return;
    }

    let idxCounter = 0;
    body.innerHTML = groups.map(g => {
      const itemsHtml = g.items.map(item => {
        const myIdx = idxCounter++;
        flatResults.push(item);
        const snippet = (item.sub || '').slice(0, 88);
        return `
          <button type="button" class="gsearch-item" data-gidx="${myIdx}" onclick="jumpGlobalSearchResult(${myIdx})">
            <div class="gsearch-item-main">
              <div class="gsearch-item-title">${highlightMatch(item.title, q)}</div>
              <div class="gsearch-item-sub">${highlightMatch(snippet, q)}</div>
            </div>
            <span class="gsearch-item-badge">${escapeHtml(item.badge)}</span>
          </button>
        `;
      }).join('');
      const moreTip = g.total > g.items.length ? `（显示前 ${g.items.length} / 共 ${g.total} 条）` : `（${g.total} 条）`;
      return `
        <div class="gsearch-group">
          <div class="gsearch-group-head">${g.icon} ${escapeHtml(g.title)} <span>${moreTip}</span></div>
          <div class="gsearch-group-list">${itemsHtml}</div>
        </div>
      `;
    }).join('');
  }

  function fillGlobalSearch(word) {
    const input = document.getElementById('globalSearchInput');
    if (!input) return;
    input.value = word;
    renderGlobalSearchResults(word);
    input.focus();
  }

  function jumpGlobalSearchResult(idx) {
    const item = flatResults[idx];
    if (!item) return;
    closeGlobalSearch();
    switch (item.type) {
      case 'lesson':
        switchView(item.id);
        break;
      case 'wiki':
        if (typeof openWikiTerm === 'function') openWikiTerm(item.id);
        break;
      case 'case':
        window.Study?.open('case/' + item.id);
        break;
      case 'debate':
        window.Study?.open('debate/' + item.id);
        break;
      case 'trail':
        window.Study?.open('trail/' + item.id);
        break;
      case 'material':
        window.Study?.openLibrarySearch(item.id);
        break;
      case 'tool':
        window.Study?.open(item.id);
        break;
      case 'blowup':
        window.Study?.open('blowups');
        break;
      case 'industry':
        window.Study?.open('industries');
        break;
      case 'dossier':
        window.Study?.open('dossiers');
        break;
      case 'roundtable':
        window.Study?.open('roundtable');
        break;
      case 'blindbox':
        window.Study?.open('blindbox');
        break;
      case 'master':
        window.Study?.open('masters/' + item.id);
        break;
      case 'antiscam':
        window.Study?.open('antiscam/' + item.id);
        break;
    }
  }

  function updateActiveHighlight() {
    const items = document.querySelectorAll('#globalSearchBody .gsearch-item');
    items.forEach((el, i) => {
      const isCur = i === activeIndex;
      el.classList.toggle('is-active', isCur);
      if (isCur) el.scrollIntoView({ block: 'nearest' });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const input = document.getElementById('globalSearchInput');
    if (input) {
      input.addEventListener('input', () => renderGlobalSearchResults(input.value));
    }
  });

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen()) closeGlobalSearch();
      else openGlobalSearch();
      return;
    }

    if (e.key === '/' && !isOpen()) {
      const tag = (document.activeElement?.tagName || '').toLowerCase();
      if (!['input', 'textarea', 'select'].includes(tag) && !document.activeElement?.isContentEditable) {
        e.preventDefault();
        openGlobalSearch();
      }
      return;
    }

    if (!isOpen()) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeGlobalSearch();
    } else if (e.key === 'ArrowDown' && flatResults.length) {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % flatResults.length;
      updateActiveHighlight();
    } else if (e.key === 'ArrowUp' && flatResults.length) {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + flatResults.length) % flatResults.length;
      updateActiveHighlight();
    } else if (e.key === 'Enter' && flatResults.length) {
      e.preventDefault();
      jumpGlobalSearchResult(activeIndex >= 0 ? activeIndex : 0);
    }
  });

  window.openGlobalSearch = openGlobalSearch;
  window.closeGlobalSearch = closeGlobalSearch;
  window.fillGlobalSearch = fillGlobalSearch;
  window.jumpGlobalSearchResult = jumpGlobalSearchResult;
})();
