// ==================== v18.0 高阶核心课动态 SVG 原理图库 + 跨设备全站 JSON 备份与恢复引擎 ====================
(function () {
  // -------------------- 一、8 堂核心硬核实战课高清 SVG 原理图（纯黑/浅色自适应 + 手机端大字清晰） --------------------
  const LESSON_DIAGRAMS = {
    lesson103: {
      title: '📐 一图秒懂：老唐三年估值锚与 50% 安全边际区间',
      caption: '满足“真盈利、可持续、低资本开支”三大前提，把三年后合理市值砍半作为理想击球买点。',
      svg: `
        <svg viewBox="0 0 680 210" class="lesson-svg-diagram" role="img" aria-label="三年自由现金流估值标尺图">
          <rect x="20" y="72" width="190" height="58" rx="10" fill="rgba(82,183,136,0.22)" stroke="var(--primary)" stroke-width="2" />
          <text x="115" y="97" text-anchor="middle" fill="var(--primary)" font-size="14" font-weight="700">🟢 黄金击球买点</text>
          <text x="115" y="118" text-anchor="middle" fill="var(--text)" font-size="12.5">≤ 50% 三年合理市值</text>

          <rect x="235" y="72" width="210" height="58" rx="10" fill="rgba(224,178,118,0.16)" stroke="var(--gold)" stroke-width="2" />
          <text x="340" y="97" text-anchor="middle" fill="var(--gold-text)" font-size="14" font-weight="700">🟡 合理持有复利区</text>
          <text x="340" y="118" text-anchor="middle" fill="var(--text)" font-size="12.5">三年后净利 × 25x（约 100%）</text>

          <rect x="470" y="72" width="190" height="58" rx="10" fill="rgba(224,93,93,0.18)" stroke="var(--danger)" stroke-width="2" />
          <text x="565" y="97" text-anchor="middle" fill="var(--danger)" font-size="14" font-weight="700">🔴 泡沫收割卖点</text>
          <text x="565" y="118" text-anchor="middle" fill="var(--text)" font-size="12.5">≥ 50x 动态 PE 或 150%+</text>

          <path d="M210 101 L231 101" stroke="var(--text-light)" stroke-width="2" marker-end="url(#arr)" />
          <path d="M445 101 L466 101" stroke="var(--text-light)" stroke-width="2" />
          <text x="340" y="34" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">三年 100% 预期空间 = 26% 隐含年化复利安全垫</text>
          <text x="340" y="172" text-anchor="middle" fill="var(--text-muted)" font-size="12.5">前提闸门：① 利润真（排除存贷双高） ② 可持续（真护城河） ③ 维持盈利无需持续大额烧钱</text>
        </svg>`
    },
    lesson105: {
      title: '🏢 一图秒懂：穿透“表面 6 倍 PE”的真实要价（EV）',
      caption: '收购整家公司必须连同全部净有息负债一起兜底，真实要价 EV = 总市值 + 有息负债 − 自由现金。',
      svg: `
        <svg viewBox="0 0 680 215" class="lesson-svg-diagram" role="img" aria-label="企业价值 EV 真实要价拆解图">
          <text x="340" y="30" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">同样年赚 300 亿：别被高负债公司的“表面 6 倍 PE”骗了！</text>
          <text x="30" y="80" fill="var(--text-muted)" font-size="13" font-weight="600">表面市值（PE 6x）</text>
          <rect x="190" y="58" width="210" height="36" rx="8" fill="rgba(82,183,136,0.28)" stroke="var(--primary)" stroke-width="2" />
          <text x="295" y="81" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">总市值 1,800 亿</text>

          <text x="30" y="142" fill="var(--danger)" font-size="13" font-weight="700">真实要价（EV 11x）</text>
          <rect x="190" y="120" width="210" height="36" rx="8" fill="rgba(82,183,136,0.28)" stroke="var(--primary)" stroke-width="2" />
          <text x="295" y="143" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">总市值 1,800 亿</text>
          <rect x="406" y="120" width="234" height="36" rx="8" fill="rgba(224,93,93,0.26)" stroke="var(--danger)" stroke-width="2" />
          <text x="523" y="143" text-anchor="middle" fill="var(--danger)" font-size="13" font-weight="700">+ 净有息负债 1,500 亿</text>

          <text x="340" y="190" text-anchor="middle" fill="var(--gold-text)" font-size="12.5" font-weight="600">结论：买下它实际要付 3,300 亿（真实倍数 11 倍，债主每天还要先抽走刚性利息！）</text>
        </svg>`
    },
    lesson117: {
      title: '🛡️ 一图秒懂：并购商誉“一票否决”红线拦截闸',
      caption: '高溢价画饼 + 残缺业绩对赌 + 负经营现金流，几乎必演变成对赌期结束后的商誉减值大洗澡。',
      svg: `
        <svg viewBox="0 0 680 215" class="lesson-svg-diagram" role="img" aria-label="并购商誉红线拦截图">
          <rect x="24" y="42" width="186" height="86" rx="12" fill="rgba(224,93,93,0.16)" stroke="var(--danger)" stroke-width="1.8" />
          <text x="117" y="72" text-anchor="middle" fill="var(--danger)" font-size="13.5" font-weight="700">红线 1 · 评估增值率</text>
          <text x="117" y="96" text-anchor="middle" fill="var(--text)" font-size="13">&gt; 300% 警戒</text>
          <text x="117" y="116" text-anchor="middle" fill="var(--danger)" font-size="12.5" font-weight="700">&gt; 700% 极危高溢价</text>

          <rect x="247" y="42" width="186" height="86" rx="12" fill="rgba(224,178,118,0.16)" stroke="var(--gold)" stroke-width="1.8" />
          <text x="340" y="72" text-anchor="middle" fill="var(--gold-text)" font-size="13.5" font-weight="700">红线 2 · 补偿覆盖率</text>
          <text x="340" y="96" text-anchor="middle" fill="var(--text)" font-size="13">&lt; 47% 脆弱对赌</text>
          <text x="340" y="116" text-anchor="middle" fill="var(--danger)" font-size="12.5" font-weight="700">&lt; 30% 卖方旱涝保收</text>

          <rect x="470" y="42" width="186" height="86" rx="12" fill="rgba(224,93,93,0.16)" stroke="var(--danger)" stroke-width="1.8" />
          <text x="563" y="72" text-anchor="middle" fill="var(--danger)" font-size="13.5" font-weight="700">红线 3 · 商誉与现金</text>
          <text x="563" y="96" text-anchor="middle" fill="var(--text)" font-size="13">商誉 / 净资产 &gt; 30%</text>
          <text x="563" y="116" text-anchor="middle" fill="var(--danger)" font-size="12.5" font-weight="700">净利为正 · 现金流为负</text>

          <rect x="140" y="152" width="400" height="40" rx="10" fill="rgba(82,183,136,0.16)" stroke="var(--primary)" stroke-width="1.8" />
          <text x="340" y="177" text-anchor="middle" fill="var(--primary)" font-size="13.5" font-weight="700">🚨 触发任意两项 → 立即启动一票否决，避开天神娱乐式惨案！</text>
        </svg>`
    },
    lesson127: {
      title: '💰 一图秒懂：港股通 H 股 20% vs 红筹股 28% 叠加红利税',
      caption: '对比 AH 折价与港股高息股时，必须全部按税后实得股息率算账，不能只看软件里的税前数字。',
      svg: `
        <svg viewBox="0 0 680 215" class="lesson-svg-diagram" role="img" aria-label="港股通红利税20%与28%对比图">
          <text x="340" y="28" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">假设名义派息 100 元（对应 7.0% 表面股息率）</text>
          <text x="30" y="78" fill="var(--primary)" font-size="13" font-weight="700">H 股 / 本地股（20%）</text>
          <rect x="205" y="56" width="352" height="34" rx="8" fill="rgba(82,183,136,0.28)" stroke="var(--primary)" stroke-width="2" />
          <text x="381" y="78" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">实得 80 元（税后股息 5.60%）</text>
          <rect x="562" y="56" width="88" height="34" rx="8" fill="rgba(224,93,93,0.22)" stroke="var(--danger)" stroke-width="1.8" />
          <text x="606" y="78" text-anchor="middle" fill="var(--danger)" font-size="12" font-weight="700">扣 20%</text>

          <text x="30" y="138" fill="var(--gold-text)" font-size="13" font-weight="700">红筹叠加税（28%）</text>
          <rect x="205" y="116" width="316" height="34" rx="8" fill="rgba(224,178,118,0.24)" stroke="var(--gold)" stroke-width="2" />
          <text x="363" y="138" text-anchor="middle" fill="var(--text)" font-size="13" font-weight="700">实得 72 元（税后股息 5.04%）</text>
          <rect x="526" y="116" width="54" height="34" rx="6" fill="rgba(224,93,93,0.26)" stroke="var(--danger)" stroke-width="1.6" />
          <text x="553" y="138" text-anchor="middle" fill="var(--danger)" font-size="11.5" font-weight="700">企税10</text>
          <rect x="584" y="116" width="66" height="34" rx="6" fill="rgba(224,93,93,0.34)" stroke="var(--danger)" stroke-width="1.6" />
          <text x="617" y="138" text-anchor="middle" fill="var(--danger)" font-size="11.5" font-weight="700">个税18</text>

          <text x="340" y="188" text-anchor="middle" fill="var(--text-muted)" font-size="12.5">公式：10% 企业所得税 + 剩余 90% × 20% 个税 = 28% ｜ 另加双边 0.84% 摩擦 + 5.81% 汇率缓冲</text>
        </svg>`
    },
    lesson133: {
      title: '⚡ 一图秒懂：卖 Put（看跌期权）1 : 52 负 Gamma 非对称盈亏图',
      caption: '向右盈利被薄薄一层权利金封死，向左暴跌亏损敞开无底且越跌越快——100% 现金备兑是唯一生路。',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="卖 Put 非对称盈亏曲线图">
          <line x1="60" y1="88" x2="640" y2="88" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="360" y1="24" x2="360" y2="195" stroke="var(--gold)" stroke-dasharray="4 4" stroke-width="1.5" />
          <text x="360" y="18" text-anchor="middle" fill="var(--gold-text)" font-size="12.5" font-weight="700">行权价 100 元</text>

          <path d="M90,190 L360,64 L620,64" fill="none" stroke="var(--danger)" stroke-width="3" stroke-linejoin="round" />
          <path d="M360,64 L620,64" fill="none" stroke="var(--primary)" stroke-width="3.2" />
          <circle cx="360" cy="64" r="5" fill="var(--gold)" />

          <text x="495" y="50" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">最大收益封顶：+1,880 元（1 份）</text>
          <text x="200" y="160" text-anchor="middle" fill="var(--danger)" font-size="13" font-weight="700">暴跌深渊：最高亏 -98,120 元（52 份！）</text>
          <text x="200" y="180" text-anchor="middle" fill="var(--text-muted)" font-size="12">负 Gamma：越跌 Delta 越逼近 1，加杠杆瞬间强平！</text>
          <text x="630" y="106" text-anchor="end" fill="var(--text-light)" font-size="12">标的股价 →</text>
        </svg>`
    },
    lesson139: {
      title: '🚨 一图秒懂：存贷双高 & 集团资金池“假现金归集”路径',
      caption: '康得新 193 亿现金吃 ~1% 利息却借 140 亿付 ~5% 高息，真相是资金每天自动归零划入大股东账户。',
      svg: `
        <svg viewBox="0 0 680 220" class="lesson-svg-diagram" role="img" aria-label="存贷双高资金池归集路径图">
          <rect x="24" y="42" width="180" height="72" rx="12" fill="rgba(82,183,136,0.16)" stroke="var(--primary)" stroke-width="1.8" />
          <text x="114" y="72" text-anchor="middle" fill="var(--primary)" font-size="13.5" font-weight="700">上市公司财报</text>
          <text x="114" y="95" text-anchor="middle" fill="var(--text)" font-size="12.5">账面号称 193 亿现金</text>

          <rect x="250" y="42" width="180" height="72" rx="12" fill="rgba(224,178,118,0.18)" stroke="var(--gold)" stroke-width="1.8" />
          <text x="340" y="72" text-anchor="middle" fill="var(--gold-text)" font-size="13.5" font-weight="700">银行“联动归集协议”</text>
          <text x="340" y="95" text-anchor="middle" fill="var(--text)" font-size="12.5">子账户余额每日自动归 0</text>

          <rect x="476" y="42" width="180" height="72" rx="12" fill="rgba(224,93,93,0.22)" stroke="var(--danger)" stroke-width="2" />
          <text x="566" y="72" text-anchor="middle" fill="var(--danger)" font-size="13.5" font-weight="700">大股东集团主账户</text>
          <text x="566" y="95" text-anchor="middle" fill="var(--danger)" font-size="12.5">122 亿被悄悄挪用掏空</text>

          <line x1="204" y1="78" x2="246" y2="78" stroke="var(--gold)" stroke-width="2.4" />
          <line x1="430" y1="78" x2="472" y2="78" stroke="var(--danger)" stroke-width="2.4" />

          <rect x="70" y="142" width="540" height="52" rx="10" fill="rgba(224,93,93,0.12)" stroke="var(--danger)" stroke-dasharray="4 3" stroke-width="1.5" />
          <text x="340" y="164" text-anchor="middle" fill="var(--danger)" font-size="13" font-weight="700">🔍 必现法医指纹：被迫向外高息借债 140 亿（付息 5%）+ 现金利息率仅 ~1%</text>
          <text x="340" y="184" text-anchor="middle" fill="var(--text-muted)" font-size="12">一借一存每年白亏 4 亿利差 → 10 亿超短融突发违约 → 退市清零</text>
        </svg>`
    },
    lesson145: {
      title: '🎲 一图秒懂：凯利曲线左右不对称性与“半凯利”甜蜜区',
      caption: '半凯利（0.5×f*）稳拿 75% 理论极致增速、却把方差狂砍 75%；一旦滑过 2×f* 直接坠入破产深渊！',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="凯利与半凯利增长率曲线图">
          <line x1="56" y1="158" x2="640" y2="158" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="56" y1="24" x2="56" y2="195" stroke="var(--border-strong)" stroke-width="1.5" />
          <path d="M56,158 Q180,26 300,44 Q415,62 500,158 L565,208" fill="none" stroke="var(--primary)" stroke-width="3" />
          <path d="M500,158 L565,208" fill="none" stroke="var(--danger)" stroke-width="3.2" />

          <line x1="175" y1="54" x2="175" y2="158" stroke="var(--primary)" stroke-dasharray="4 3" stroke-width="1.8" />
          <circle cx="175" cy="64" r="5.5" fill="var(--primary)" />
          <text x="175" y="42" text-anchor="middle" fill="var(--primary)" font-size="12.5" font-weight="700">🟢 半凯利 0.5×f*</text>
          <text x="175" y="176" text-anchor="middle" fill="var(--primary)" font-size="12">75% 增速 · 方差砍 75%</text>

          <line x1="295" y1="44" x2="295" y2="158" stroke="var(--gold)" stroke-dasharray="4 3" stroke-width="1.5" />
          <circle cx="295" cy="44" r="5" fill="var(--gold)" />
          <text x="295" y="28" text-anchor="middle" fill="var(--gold-text)" font-size="12.5" font-weight="700">🟡 全凯利 1.0×f*（翻倍前腰斩率 2/3）</text>

          <circle cx="500" cy="158" r="5" fill="var(--danger)" />
          <text x="530" y="144" text-anchor="middle" fill="var(--danger)" font-size="12.5" font-weight="700">🔴 2×f* 增速归 0</text>
          <text x="580" y="198" text-anchor="middle" fill="var(--danger)" font-size="12">过度下注必破产 ↓</text>
        </svg>`
    },
    lesson150: {
      title: '🏛️ 150 课终极蓝图：排雷 × 仓位 × 纪律 反脆弱财富机器',
      caption: '三大支柱互锁咬合：排雷让你不踩归零地雷，仓位与再平衡平滑牛熊，书面宪法守住人性底线。',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="150课反脆弱财富机器铁三角图">
          <polygon points="340,36 140,182 540,182" fill="rgba(82,183,136,0.09)" stroke="var(--primary)" stroke-width="2" />
          <rect x="225" y="16" width="230" height="48" rx="12" fill="var(--surface)" stroke="var(--danger)" stroke-width="2" />
          <text x="340" y="37" text-anchor="middle" fill="var(--danger)" font-size="13.5" font-weight="700">🛡️ 支柱一 · 排雷不亏大钱</text>
          <text x="340" y="55" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">十条清单 · 12暴雷库 · 全科体检台</text>

          <rect x="26" y="156" width="236" height="52" rx="12" fill="var(--surface)" stroke="var(--primary)" stroke-width="2" />
          <text x="144" y="178" text-anchor="middle" fill="var(--primary)" font-size="13.5" font-weight="700">⚖️ 支柱二 · 赔率与半凯利仓位</text>
          <text x="144" y="197" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">8 大量化工具 · 5 剧本回测再平衡</text>

          <rect x="418" y="156" width="236" height="52" rx="12" fill="var(--surface)" stroke="var(--gold)" stroke-width="2" />
          <text x="536" y="178" text-anchor="middle" fill="var(--gold-text)" font-size="13.5" font-weight="700">📜 支柱三 · 宪法与每日微练</text>
          <text x="536" y="197" text-anchor="middle" fill="var(--text-muted)" font-size="11.5">每日 5 分钟 · 错题本 · 个人投资宪法</text>

          <text x="340" y="128" text-anchor="middle" fill="var(--primary)" font-size="15" font-weight="700">反脆弱长期复利</text>
          <text x="340" y="148" text-anchor="middle" fill="var(--text-muted)" font-size="12">永远留在牌桌上 · 把时间变朋友</text>
        </svg>`
    }
  };

  window.renderLessonSvgDiagram = function (lessonId) {
    const item = LESSON_DIAGRAMS[lessonId];
    if (!item) return '';
    return `
      <div class="lesson-diagram-card">
        <div class="lesson-diagram-head">
          <div class="lesson-diagram-title">${item.title}</div>
          <span class="lesson-diagram-hint">← 左右轻滑看清细节 →</span>
        </div>
        <div class="lesson-diagram-scroll">${item.svg}</div>
        <p class="lesson-diagram-cap">${item.caption}</p>
      </div>`;
  };

  // -------------------- 二、跨设备全站学习档案 JSON 备份与恢复引擎 --------------------
  const BACKUP_KEYS = [
    'zhixing_invest_theme',
    'zhixing_invest_mindset_v1',
    'zhixing_wiki_done_v1',
    'zhixing_wiki_notes_v1',
    'zhixing_study_v1',
    'zhixing_invest_charter_v1',
    'zhixing_invest_quiz_stat_v1',
    'zhixing_invest_blowups_v1',
    'zhixing_invest_daily_v1',
    'zhixing_invest_mistakes_v1',
    'zhixing_invest_stockcheck_v1'
  ];

  function safeParse(k, fallback) {
    try {
      const raw = localStorage.getItem(k);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function gatherBackupStats() {
    const mindset = safeParse('zhixing_invest_mindset_v1', { completed: {}, notes: {} });
    const doneLessons = Object.values(mindset.completed || {}).filter(Boolean).length;
    const noteChars = Object.values(mindset.notes || {}).reduce((acc, s) => acc + String(s || '').trim().length, 0);
    const wikiDone = safeParse('zhixing_wiki_done_v1', []);
    const study = safeParse('zhixing_study_v1', { records: [] });
    const blowups = safeParse('zhixing_invest_blowups_v1', []);
    const daily = safeParse('zhixing_invest_daily_v1', { dates: [] });
    const mistakes = safeParse('zhixing_invest_mistakes_v1', {});
    return {
      doneLessons,
      noteChars,
      wikiDone: Array.isArray(wikiDone) ? wikiDone.length : 0,
      studyRecords: Array.isArray(study.records) ? study.records.length : 0,
      blowups: Array.isArray(blowups) ? blowups.length : 0,
      dailyDays: Array.isArray(daily.dates) ? daily.dates.length : 0,
      mistakes: Object.keys(mistakes || {}).length
    };
  }

  window.renderBackupCenter = function () {
    const mount = document.getElementById('backupCenterMount');
    if (!mount) return;
    const st = gatherBackupStats();
    mount.innerHTML = `
      <div class="step-block backup-card">
        <div class="step-label">CROSS-DEVICE SYNC · 跨设备学习档案备份中心</div>
        <h2>💾 全站进度一键导出与跨设备恢复</h2>
        <p style="font-size: 14px; color: var(--text-muted); margin-bottom: 14px;">
          本网站所有数据 100% 存储在你自己的设备本地，无任何隐私上传。电脑与手机之间同步学习进度（含 150 课打卡、全部笔记、暴雷雷达、每日微练、错题本、个人投资宪法与单股体检数据），只需导出一个 <code>.json</code> 文件发给另一台设备导入即可无缝接续！
        </p>
        <div class="backup-stats-grid">
          <div class="backup-stat"><strong>${st.doneLessons}</strong><span>已修大课</span></div>
          <div class="backup-stat"><strong>${st.wikiDone}</strong><span>已读词条</span></div>
          <div class="backup-stat"><strong>${st.noteChars}</strong><span>笔记字数</span></div>
          <div class="backup-stat"><strong>${st.dailyDays}</strong><span>微练天数</span></div>
          <div class="backup-stat"><strong>${st.blowups} / 12</strong><span>暴雷雷达</span></div>
          <div class="backup-stat"><strong>${st.mistakes}</strong><span>待攻克错题</span></div>
        </div>
        <div class="backup-actions">
          <button type="button" class="btn btn-primary" onclick="exportFullBackupJson()">⬇️ 一键导出全站备份 (.json)</button>
          <label class="btn btn-secondary backup-import-label">
            ⬆️ 导入恢复备份 (.json)
            <input type="file" accept=".json,application/json" onchange="importFullBackupJson(this)" hidden />
          </label>
          <button type="button" class="btn btn-gold" onclick="exportAllNotes()">📝 导出全部笔记 (.md)</button>
        </div>
      </div>`;
  };

  window.exportFullBackupJson = function () {
    const payload = {
      app: 'zhixing-invest-mindset-lab',
      version: '18.0',
      exportedAt: new Date().toISOString(),
      storage: {}
    };
    let count = 0;
    BACKUP_KEYS.forEach(k => {
      try {
        const val = localStorage.getItem(k);
        if (val !== null) {
          payload.storage[k] = val;
          count++;
        }
      } catch {}
    });
    const d = new Date();
    const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zhixing-invest-backup-${stamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    if (typeof showToast === 'function') {
      showToast(`✅ 已导出全站完整备份（含 ${count} 项档案数据）！`);
    }
  };

  window.importFullBackupJson = function (inputEl) {
    const file = inputEl?.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || ''));
        if (!parsed || parsed.app !== 'zhixing-invest-mindset-lab' || !parsed.storage || typeof parsed.storage !== 'object') {
          throw new Error('INVALID_FORMAT');
        }
        let restored = 0;
        BACKUP_KEYS.forEach(k => {
          if (typeof parsed.storage[k] === 'string') {
            localStorage.setItem(k, parsed.storage[k]);
            restored++;
          }
        });
        if (typeof showToast === 'function') {
          showToast(`🎉 成功恢复 ${restored} 项全站档案，正在同步刷新页面...`);
        }
        setTimeout(() => location.reload(), 900);
      } catch {
        if (typeof showToast === 'function') {
          showToast('❌ 导入失败：请选择由本站导出的有效 .json 备份文件');
        }
      } finally {
        if (inputEl) inputEl.value = '';
      }
    };
    reader.readAsText(file, 'utf-8');
  };
})();
