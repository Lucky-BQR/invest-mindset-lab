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
    },
    lesson153: {
      title: '🚨 一图秒懂：QDII 高溢价回归如何让“指数涨 10% 反亏 8%”',
      caption: '高溢价状态平均仅维持 1.7 天；严守 >0.5% 换场外、>3% 不买、>8% 绝对禁区三档红线！',
      svg: `
        <svg viewBox="0 0 680 215" class="lesson-svg-diagram" role="img" aria-label="QDII高溢价回归双杀图">
          <rect x="26" y="42" width="182" height="92" rx="12" fill="rgba(224,93,93,0.18)" stroke="var(--danger)" stroke-width="2" />
          <text x="117" y="72" text-anchor="middle" fill="var(--danger)" font-size="14" font-weight="700">高位追买（+20% 溢价）</text>
          <text x="117" y="96" text-anchor="middle" fill="var(--text)" font-size="13">真实净值：1.00 元</text>
          <text x="117" y="118" text-anchor="middle" fill="var(--danger)" font-size="13" font-weight="700">你付市价：1.20 元</text>

          <rect x="248" y="42" width="184" height="92" rx="12" fill="rgba(224,178,118,0.16)" stroke="var(--gold)" stroke-width="2" />
          <text x="340" y="72" text-anchor="middle" fill="var(--gold-text)" font-size="14" font-weight="700">方向看对了！涨 +10%</text>
          <text x="340" y="96" text-anchor="middle" fill="var(--primary)" font-size="13">净值升至：1.10 元</text>
          <text x="340" y="118" text-anchor="middle" fill="var(--text-muted)" font-size="12.5">但额度放开 · 溢价回归 2%</text>

          <rect x="472" y="42" width="182" height="92" rx="12" fill="rgba(224,93,93,0.24)" stroke="var(--danger)" stroke-width="2" />
          <text x="563" y="72" text-anchor="middle" fill="var(--danger)" font-size="14" font-weight="700">残酷结局：反亏 -6.5%</text>
          <text x="563" y="96" text-anchor="middle" fill="var(--text)" font-size="13">回归市价：1.12 元</text>
          <text x="563" y="118" text-anchor="middle" fill="var(--danger)" font-size="13" font-weight="700">若 50% 溢价归零亏 -33%!</text>

          <line x1="208" y1="88" x2="244" y2="88" stroke="var(--gold)" stroke-width="2.4" />
          <line x1="432" y1="88" x2="468" y2="88" stroke="var(--danger)" stroke-width="2.4" />
          <text x="340" y="178" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">铁律：&gt;0.5% 换场外按净值申购 ｜ &gt;3% 不买 ｜ &gt;8% 绝对不追反可同类高抛置换！</text>
        </svg>`
    },
    lesson154: {
      title: '🏗️ 一图秒懂：特许经营权 REITs “还本付息” vs 永续国债/产权资产',
      caption: '同样 100 元买入、10 年每年收 10 元：国债到期还本真实赚 10%/年，而到期归零的 REITs 真实 IRR 为 0%！',
      svg: `
        <svg viewBox="0 0 680 218" class="lesson-svg-diagram" role="img" aria-label="特许经营权REITs还本付息对比图">
          <text x="340" y="28" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">100 元本金 · 10 年每年派息 10 元（表面均为“10% 分派率”）</text>

          <rect x="28" y="48" width="292" height="114" rx="12" fill="rgba(82,183,136,0.16)" stroke="var(--primary)" stroke-width="2" />
          <text x="174" y="76" text-anchor="middle" fill="var(--primary)" font-size="14" font-weight="700">🟢 债券 / 永续产权资产</text>
          <text x="174" y="102" text-anchor="middle" fill="var(--text)" font-size="13">10 年累计分红：100 元</text>
          <text x="174" y="124" text-anchor="middle" fill="var(--text)" font-size="13">第 10 年末残值：100 元（还本/物业仍在）</text>
          <text x="174" y="148" text-anchor="middle" fill="var(--primary)" font-size="13.5" font-weight="700">真实年化 IRR = +10.0%</text>

          <rect x="360" y="48" width="292" height="114" rx="12" fill="rgba(224,93,93,0.16)" stroke="var(--danger)" stroke-width="2" />
          <text x="506" y="76" text-anchor="middle" fill="var(--danger)" font-size="14" font-weight="700">🔴 特许经营权 REITs（剩余 10 年）</text>
          <text x="506" y="102" text-anchor="middle" fill="var(--text)" font-size="13">10 年累计分红：100 元（含本金返还）</text>
          <text x="506" y="124" text-anchor="middle" fill="var(--danger)" font-size="13">第 10 年末残值：0 元（收费权到期归零！）</text>
          <text x="506" y="148" text-anchor="middle" fill="var(--danger)" font-size="13.5" font-weight="700">真实年化 IRR = 0.0%！</text>

          <text x="340" y="194" text-anchor="middle" fill="var(--gold-text)" font-size="12.5" font-weight="600">估值结论：买高速/环保/新能源等特许经营权 REITs，永远按剩余期限与到期归零算 IRR！</text>
        </svg>`
    },
    lesson159: {
      title: '🇯🇵 一图秒懂：巴菲特日本五大商社“借 1.35 亿收 8.12 亿”无汇率风险套利闭环',
      caption: '资产端收日元高股息，负债端发 1.3 万亿固定低息日元债——既锁定汇率又每年净白赚 6.77 亿美元利差！',
      svg: `
        <svg viewBox="0 0 680 220" class="lesson-svg-diagram" role="img" aria-label="巴菲特日本五大商社日元债套利闭环图">
          <rect x="24" y="42" width="192" height="90" rx="12" fill="rgba(224,178,118,0.18)" stroke="var(--gold)" stroke-width="2" />
          <text x="120" y="70" text-anchor="middle" fill="var(--gold-text)" font-size="13.5" font-weight="700">负债端 · 发固定日元债</text>
          <text x="120" y="94" text-anchor="middle" fill="var(--text)" font-size="13">规模：1.3 万亿日元</text>
          <text x="120" y="116" text-anchor="middle" fill="var(--danger)" font-size="13" font-weight="700">年债息成本：~1.35 亿美元</text>

          <rect x="244" y="42" width="192" height="90" rx="12" fill="rgba(82,183,136,0.18)" stroke="var(--primary)" stroke-width="2" />
          <text x="340" y="70" text-anchor="middle" fill="var(--primary)" font-size="13.5" font-weight="700">资产端 · 日本五大商社</text>
          <text x="340" y="94" text-anchor="middle" fill="var(--text)" font-size="13">成本 138 亿 → 市值 235 亿</text>
          <text x="340" y="116" text-anchor="middle" fill="var(--primary)" font-size="13" font-weight="700">年收股息：~8.12 亿美元</text>

          <rect x="464" y="42" width="192" height="90" rx="12" fill="rgba(82,183,136,0.26)" stroke="var(--primary)" stroke-width="2.2" />
          <text x="560" y="70" text-anchor="middle" fill="var(--primary)" font-size="13.5" font-weight="700">双重套利净果</text>
          <text x="560" y="94" text-anchor="middle" fill="var(--primary)" font-size="13.5" font-weight="700">年净息差：+6.77 亿美元</text>
          <text x="560" y="116" text-anchor="middle" fill="var(--gold-text)" font-size="12.5">外汇对冲反赚 23 亿税后收益</text>

          <line x1="216" y1="87" x2="240" y2="87" stroke="var(--gold)" stroke-width="2.4" />
          <line x1="436" y1="87" x2="460" y2="87" stroke="var(--primary)" stroke-width="2.4" />
          <text x="340" y="176" text-anchor="middle" fill="var(--text-muted)" font-size="12.5">关键护栏：全发“固定利率”无浮动利率风险 + 仅分红 1/3、其余 2/3 利润留在商社继续滚雪球！</text>
        </svg>`
    },
    lesson160: {
      title: '🧭 一图秒懂：哈利·布朗《永久投资组合》25%×4 经济四季与 15%/35% 带',
      caption: '不赌明年通胀还是衰退，每一季都有 25% 主力资产狂飙托底；1972–2023 年 52 年仅 7 年小亏！',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="永久投资组合25%四象限矩阵图">
          <rect x="26" y="24" width="302" height="76" rx="12" fill="rgba(82,183,136,0.18)" stroke="var(--primary)" stroke-width="2" />
          <text x="177" y="52" text-anchor="middle" fill="var(--primary)" font-size="14" font-weight="700">☀️ 经济繁荣 → 25% 股票宽基</text>
          <text x="177" y="78" text-anchor="middle" fill="var(--text)" font-size="11.8">1980–1999 名义年化 +17.9% · A股 510300/159338</text>

          <rect x="352" y="24" width="302" height="76" rx="12" fill="rgba(224,178,118,0.18)" stroke="var(--gold)" stroke-width="2" />
          <text x="503" y="52" text-anchor="middle" fill="var(--gold-text)" font-size="14" font-weight="700">🔥 高通胀滞胀 → 25% 黄金</text>
          <text x="503" y="78" text-anchor="middle" fill="var(--text)" font-size="12.5">1972–1979 黄金年化 +34.1% 救场 · A股 518880</text>

          <rect x="26" y="114" width="302" height="76" rx="12" fill="rgba(120,165,230,0.16)" stroke="#68a0e6" stroke-width="2" />
          <text x="177" y="142" text-anchor="middle" fill="#7cb3f5" font-size="14" font-weight="700">❄️ 经济通缩 → 25% 长期国债</text>
          <text x="177" y="168" text-anchor="middle" fill="var(--text)" font-size="12.5">2000–2009 稳拿 +7.7% · A股 511260/511090</text>

          <rect x="352" y="114" width="302" height="76" rx="12" fill="rgba(160,165,162,0.14)" stroke="var(--border-strong)" stroke-width="2" />
          <text x="503" y="142" text-anchor="middle" fill="var(--text)" font-size="14" font-weight="700">🌧️ 流动性衰退 → 25% 现金短债</text>
          <text x="503" y="168" text-anchor="middle" fill="var(--text)" font-size="12.5">抗 12–24 月衰退之锚 · A股 511360/货币基金</text>

          <text x="340" y="213" text-anchor="middle" fill="var(--primary)" font-size="12.5" font-weight="700">铁纪律：每年查一次，任一资产跌破 15% 或涨破 35% 即全部重置回 25%×4！</text>
        </svg>`
    },
    lesson163: {
      title: '🔍 一图秒懂：30 分钟解剖 300 页年报「四级漏斗」SOP',
      caption: '高手从不逐字从第 1 页读到第 300 页！先用 3 分钟六步红线刷掉 80% 雷股，再把 27 分钟集中砸在真白马核心附注上。',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="30分钟年报精读四级漏斗流程图">
          <rect x="20" y="26" width="150" height="114" rx="12" fill="rgba(224,93,93,0.18)" stroke="var(--danger)" stroke-width="2" />
          <text x="95" y="52" text-anchor="middle" fill="var(--danger)" font-size="13.5" font-weight="700">① 3 分钟排雷</text>
          <text x="95" y="74" text-anchor="middle" fill="var(--text)" font-size="11.5">非标审计 · 净现比&lt;0.6</text>
          <text x="95" y="94" text-anchor="middle" fill="var(--text)" font-size="11.5">存贷双高 · 商誉&gt;40%</text>
          <text x="95" y="114" text-anchor="middle" fill="var(--danger)" font-size="11.5" font-weight="700">一刀淘汰 80% 烂股!</text>

          <rect x="184" y="26" width="150" height="114" rx="12" fill="rgba(224,178,118,0.16)" stroke="var(--gold)" stroke-width="2" />
          <text x="259" y="52" text-anchor="middle" fill="var(--gold-text)" font-size="13.5" font-weight="700">② 10 分钟 MD&amp;A</text>
          <text x="259" y="74" text-anchor="middle" fill="var(--text)" font-size="11.5">分产品/分地区毛利</text>
          <text x="259" y="94" text-anchor="middle" fill="var(--text)" font-size="11.5">子公司简表寻真现金牛</text>
          <text x="259" y="114" text-anchor="middle" fill="var(--gold-text)" font-size="11.5" font-weight="700">抓“严重/困难”情感词</text>

          <rect x="348" y="26" width="150" height="114" rx="12" fill="rgba(120,165,230,0.16)" stroke="#68a0e6" stroke-width="2" />
          <text x="423" y="52" text-anchor="middle" fill="#7cb3f5" font-size="13.5" font-weight="700">③ 10 分钟附注</text>
          <text x="423" y="74" text-anchor="middle" fill="var(--text)" font-size="11.5">受限现金 · 应收账龄</text>
          <text x="423" y="94" text-anchor="middle" fill="var(--text)" font-size="11.5">未决诉讼“法律鱼雷”</text>
          <text x="423" y="114" text-anchor="middle" fill="#7cb3f5" font-size="11.5" font-weight="700">核查关联交易与质押</text>

          <rect x="512" y="26" width="148" height="114" rx="12" fill="rgba(82,183,136,0.2)" stroke="var(--primary)" stroke-width="2" />
          <text x="586" y="52" text-anchor="middle" fill="var(--primary)" font-size="13.5" font-weight="700">④ 7 分钟定论</text>
          <text x="586" y="74" text-anchor="middle" fill="var(--text)" font-size="11.5">巴菲特四尺定量检验</text>
          <text x="586" y="94" text-anchor="middle" fill="var(--text)" font-size="11.5">对手年报+问询函印证</text>
          <text x="586" y="114" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">写一页纸买方备忘录</text>

          <line x1="170" y1="83" x2="184" y2="83" stroke="var(--danger)" stroke-width="2.2" />
          <line x1="334" y1="83" x2="348" y2="83" stroke="var(--gold)" stroke-width="2.2" />
          <line x1="498" y1="83" x2="512" y2="83" stroke="#68a0e6" stroke-width="2.2" />

          <rect x="20" y="160" width="640" height="44" rx="10" fill="rgba(82,183,136,0.08)" stroke="var(--border-strong)" stroke-width="1.4" />
          <text x="340" y="187" text-anchor="middle" fill="var(--primary)" font-size="12.5" font-weight="700">巴菲特四把定量硬尺：净利率 &gt;20% ｜ SG&amp;A &lt;30% 毛利 ｜ 利息 &lt;15% 营业利润 ｜ 负债/权益 &lt;0.80</text>
        </svg>`
    },
    lesson169: {
      title: '🚀 一图秒懂：SaaS 单位经济学（LTV/CAC × Rule of 40）与经营杠杆拐点',
      caption: '高毛利标准化软件越过固定研发盈亏线后利润爆发；而低毛利定制外包成本与收入同步上涨，永远没有正向经营杠杆！',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="SaaS单位经济学与经营杠杆拐点图">
          <line x1="56" y1="172" x2="380" y2="172" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="56" y1="26" x2="56" y2="172" stroke="var(--border-strong)" stroke-width="1.5" />

          <line x1="56" y1="158" x2="365" y2="34" stroke="var(--primary)" stroke-width="3" />
          <text x="328" y="34" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">订阅收入（持续续费）</text>

          <line x1="56" y1="112" x2="365" y2="86" stroke="var(--gold)" stroke-width="2.5" stroke-dasharray="6 4" />
          <text x="315" y="108" text-anchor="middle" fill="var(--gold-text)" font-size="11.8" font-weight="600">固定研发 + 低边际成本</text>

          <circle cx="192" cy="103" r="5.5" fill="var(--primary)" />
          <line x1="192" y1="103" x2="192" y2="172" stroke="var(--primary)" stroke-dasharray="3 3" stroke-width="1.5" />
          <text x="192" y="190" text-anchor="middle" fill="var(--primary)" font-size="11.8" font-weight="700">盈亏拐点（此后净利爆发 ↑）</text>

          <text x="112" y="148" text-anchor="middle" fill="var(--danger)" font-size="11.5">前置投入亏损区</text>
          <text x="295" y="72" text-anchor="middle" fill="var(--primary)" font-size="12.5" font-weight="700">★ 自由现金流剪刀差</text>

          <rect x="404" y="24" width="256" height="176" rx="12" fill="var(--surface)" stroke="var(--primary)" stroke-width="1.8" />
          <text x="532" y="48" text-anchor="middle" fill="var(--primary)" font-size="13.5" font-weight="700">📐 单位经济学三把硬尺</text>
          <text x="422" y="76" fill="var(--text)" font-size="12">1. <tspan fill="var(--primary)" font-weight="700">LTV / CAC ≥ 3x</tspan>（回本 ≤18月）</text>
          <text x="422" y="102" fill="var(--text)" font-size="12">2. <tspan fill="var(--primary)" font-weight="700">净留存 NDR &gt;105%</tspan>（越用越增购）</text>
          <text x="422" y="128" fill="var(--text)" font-size="12">3. <tspan fill="var(--gold-text)" font-weight="700">Rule of 40</tspan>：增速% + FCF率% ≥40%</text>
          <line x1="422" y1="145" x2="642" y2="145" stroke="var(--border-strong)" stroke-width="1" />
          <text x="422" y="166" fill="var(--danger)" font-size="11.5" font-weight="700">⚠️ 边际预警：获客费率跳升而增速放缓</text>
          <text x="422" y="185" fill="var(--text-muted)" font-size="11.2">（如东鹏销售费率 15.56%→17.26%）</text>
        </svg>`
    },
    lesson172: {
      title: '🚑 一图秒懂：持仓突发业绩暴雷跌停「30 分钟处置决策树」',
      caption: '跌停瞬间肾上腺素飙升最易错卖或乱抄！用三道冷静分诊闸门把“造假绝症”“外生皮外伤”与“量级证伪”彻底分开。',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="持仓暴雷跌停30分钟处置决策树">
          <rect x="200" y="12" width="280" height="40" rx="10" fill="rgba(224,93,93,0.22)" stroke="var(--danger)" stroke-width="2" />
          <text x="340" y="37" text-anchor="middle" fill="var(--danger)" font-size="13.5" font-weight="700">🚨 重仓股突发利空 / 业绩雷跌停</text>

          <line x1="340" y1="52" x2="118" y2="86" stroke="var(--danger)" stroke-width="2" />
          <line x1="340" y1="52" x2="340" y2="86" stroke="var(--primary)" stroke-width="2" />
          <line x1="340" y1="52" x2="562" y2="86" stroke="var(--gold)" stroke-width="2" />

          <rect x="18" y="86" width="200" height="122" rx="12" fill="rgba(224,93,93,0.16)" stroke="var(--danger)" stroke-width="2" />
          <text x="118" y="112" text-anchor="middle" fill="var(--danger)" font-size="13.5" font-weight="700">🔴 通道 A · 诚信破产</text>
          <text x="118" y="135" text-anchor="middle" fill="var(--text)" font-size="11.8">财务造假 · 资金挪用</text>
          <text x="118" y="155" text-anchor="middle" fill="var(--text)" font-size="11.8">非标审计 · 实质违约</text>
          <text x="118" y="179" text-anchor="middle" fill="var(--danger)" font-size="12.2" font-weight="700">→ 零容忍直接清仓拉黑</text>
          <text x="118" y="198" text-anchor="middle" fill="var(--text-muted)" font-size="11">（康得新 / 康美铁律）</text>

          <rect x="240" y="86" width="200" height="122" rx="12" fill="rgba(82,183,136,0.16)" stroke="var(--primary)" stroke-width="2" />
          <text x="340" y="112" text-anchor="middle" fill="var(--primary)" font-size="13.5" font-weight="700">🟢 通道 B · 外生冲击</text>
          <text x="340" y="135" text-anchor="middle" fill="var(--text)" font-size="11.8">老唐五问全过 · 行业共难</text>
          <text x="340" y="155" text-anchor="middle" fill="var(--text)" font-size="11.8">用户粘性与护城河未伤</text>
          <text x="340" y="179" text-anchor="middle" fill="var(--primary)" font-size="12.2" font-weight="700">→ 呆坐 48h · 便宜则加仓</text>
          <text x="340" y="198" text-anchor="middle" fill="var(--text-muted)" font-size="11">（2018 腾讯 / 2012 茅台）</text>

          <rect x="462" y="86" width="200" height="122" rx="12" fill="rgba(224,178,118,0.16)" stroke="var(--gold)" stroke-width="2" />
          <text x="562" y="112" text-anchor="middle" fill="var(--gold-text)" font-size="13.5" font-weight="700">🟡 通道 C · 量级证伪</text>
          <text x="562" y="135" text-anchor="middle" fill="var(--text)" font-size="11.8">份额失守 · 现金流暴跌</text>
          <text x="562" y="155" text-anchor="middle" fill="var(--text)" font-size="11.8">如净利 -45% / 现流 -70%</text>
          <text x="562" y="179" text-anchor="middle" fill="var(--gold-text)" font-size="12.2" font-weight="700">→ 忘记成本 · 重估或换股</text>
          <text x="562" y="198" text-anchor="middle" fill="var(--text-muted)" font-size="11">（洋河 2025H1 标本）</text>
        </svg>`
    },
    lesson177: {
      title: '🧭 一图秒懂：42.6 个月基钦库存周期「四阶段资产轮动罗盘」',
      caption: '1998–2023 中国七轮基钦周期平均 42.6 个月（主动去库 12.7 月最长）；仅作仓位温和倾斜，严禁满仓赌单月拐点！',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="42.6个月基钦库存周期四阶段轮动罗盘图">
          <rect x="24" y="20" width="304" height="80" rx="12" fill="rgba(82,183,136,0.18)" stroke="var(--primary)" stroke-width="2" />
          <text x="176" y="47" text-anchor="middle" fill="var(--primary)" font-size="13.8" font-weight="700">① 被动去库（复苏春耕 · 需求抬头）</text>
          <text x="176" y="70" text-anchor="middle" fill="var(--text)" font-size="12">收入先升、库存惯性降 · 盈利弹性初现</text>
          <text x="176" y="89" text-anchor="middle" fill="var(--primary)" font-size="11.8" font-weight="700">领跑：布油(+3.31%/月) · 制造 · 顺周期消费</text>

          <rect x="352" y="20" width="304" height="80" rx="12" fill="rgba(224,178,118,0.18)" stroke="var(--gold)" stroke-width="2" />
          <text x="504" y="47" text-anchor="middle" fill="var(--gold-text)" font-size="13.8" font-weight="700">② 主动补库（繁荣盛夏 · 量价齐升）</text>
          <text x="504" y="70" text-anchor="middle" fill="var(--text)" font-size="12">企业乐观扩产补库存 · 景气与盈利冲顶</text>
          <text x="504" y="89" text-anchor="middle" fill="var(--gold-text)" font-size="11.8" font-weight="700">领跑：家电(+2.13%/月) · 机械 · 周期品</text>

          <rect x="352" y="116" width="304" height="80" rx="12" fill="rgba(224,93,93,0.16)" stroke="var(--danger)" stroke-width="2" />
          <text x="504" y="143" text-anchor="middle" fill="var(--danger)" font-size="13.8" font-weight="700">③ 被动补库（滞胀深秋 · 货卖不动）</text>
          <text x="504" y="166" text-anchor="middle" fill="var(--text)" font-size="12">需求回落、库存被迫积压 · 毛利承压</text>
          <text x="504" y="185" text-anchor="middle" fill="var(--danger)" font-size="11.8" font-weight="700">避风：医药/必选消费 · 现金 · 防御高息</text>

          <rect x="24" y="116" width="304" height="80" rx="12" fill="rgba(120,165,230,0.16)" stroke="#68a0e6" stroke-width="2" />
          <text x="176" y="143" text-anchor="middle" fill="#7cb3f5" font-size="13.8" font-weight="700">④ 主动去库（衰退寒冬 · 平均 12.7 月）</text>
          <text x="176" y="166" text-anchor="middle" fill="var(--text)" font-size="12">降价清仓甩货 · 宽货币降息启动</text>
          <text x="176" y="185" text-anchor="middle" fill="#7cb3f5" font-size="11.8" font-weight="700">领跑：长债 · 计算机 ｜ 垫底：煤炭(-1.60%)</text>

          <text x="340" y="216" text-anchor="middle" fill="var(--text-muted)" font-size="12">顺时针流转 ①→②→③→④ · 注意 2021 后受 PPI 价格与政策影响周期钝化，须叠合 M1–M2 与 OWC 互验！</text>
        </svg>`
    },
    lesson182: {
      title: '🕵️ 一图秒懂：资产负债表“三道跨期利润暗门”全景图',
      caption: '同样是调节利润：前两道向上注水藏雷，第三道则是顶级消费白马合法向下蓄水的业绩金库！',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="资产负债表三道跨期利润暗门全景图">
          <rect x="20" y="24" width="200" height="156" rx="12" fill="rgba(224,93,93,0.16)" stroke="var(--danger)" stroke-width="2" />
          <text x="120" y="50" text-anchor="middle" fill="var(--danger)" font-size="13.5" font-weight="700">🔴 暗门一 · 在建工程</text>
          <text x="120" y="75" text-anchor="middle" fill="var(--text)" font-size="12">已投产却故意不转固</text>
          <text x="120" y="96" text-anchor="middle" fill="var(--text)" font-size="12">躲折旧 + 利息资本化</text>
          <text x="120" y="122" text-anchor="middle" fill="var(--danger)" font-size="12" font-weight="700">致命信号：投入连增</text>
          <text x="120" y="142" text-anchor="middle" fill="var(--danger)" font-size="12" font-weight="700">工程进度却卡死停滞！</text>
          <text x="120" y="166" text-anchor="middle" fill="var(--text-muted)" font-size="11">防关联工程款体外循环</text>

          <rect x="240" y="24" width="200" height="156" rx="12" fill="rgba(224,178,118,0.16)" stroke="var(--gold)" stroke-width="2" />
          <text x="340" y="50" text-anchor="middle" fill="var(--gold-text)" font-size="13.5" font-weight="700">🟡 暗门二 · 跌价转回</text>
          <text x="340" y="75" text-anchor="middle" fill="var(--text)" font-size="12">商誉/固资减值永不可转回</text>
          <text x="340" y="96" text-anchor="middle" fill="var(--gold-text)" font-size="12" font-weight="700">唯独存货跌价可合法转回!</text>
          <text x="340" y="122" text-anchor="middle" fill="var(--text)" font-size="12">寒冬洗大澡 → 次年转回</text>
          <text x="340" y="142" text-anchor="middle" fill="var(--text)" font-size="12">冲减减值损失瞬间暴利</text>
          <text x="340" y="166" text-anchor="middle" fill="var(--text-muted)" font-size="11">标本：中铝 2015 转回 14 亿</text>

          <rect x="460" y="24" width="200" height="156" rx="12" fill="rgba(82,183,136,0.18)" stroke="var(--primary)" stroke-width="2" />
          <text x="560" y="50" text-anchor="middle" fill="var(--primary)" font-size="13.5" font-weight="700">🟢 暗门三 · 内部蓄水池</text>
          <text x="560" y="75" text-anchor="middle" fill="var(--text)" font-size="12">母公司发货给销售子公司</text>
          <text x="560" y="96" text-anchor="middle" fill="var(--text)" font-size="12">未对外售出则合并抵消</text>
          <text x="560" y="122" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">2024 茅台未实现 186 亿</text>
          <text x="560" y="142" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">反推 396 亿隐藏营收!</text>
          <text x="560" y="166" text-anchor="middle" fill="var(--text-muted)" font-size="11">隐藏归母净利 196 亿 / 税 47 亿</text>

          <text x="340" y="208" text-anchor="middle" fill="var(--text-muted)" font-size="12">买方铁律：读利润表永远对照资产负债表科目变动，识破注水雷、算清蓄水金库！</text>
        </svg>`
    },
    lesson189: {
      title: '⏳ 一图秒懂：护城河半衰期衰减曲线与 EPV 地板价护栏',
      caption: '美的 10 年 ROIC 从 19.3% 缓降至 12.4%（T≈10 年、年衰减 7.2%）；提前焊死 ROIC 10% 警戒线与 EPV 地板价！',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="护城河半衰期衰减与EPV地板价示意图">
          <line x1="56" y1="176" x2="390" y2="176" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="56" y1="26" x2="56" y2="176" stroke="var(--border-strong)" stroke-width="1.5" />

          <line x1="56" y1="118" x2="390" y2="118" stroke="var(--danger)" stroke-dasharray="5 4" stroke-width="1.8" />
          <text x="386" y="136" text-anchor="end" fill="var(--danger)" font-size="11.8" font-weight="700">ROIC 10% 减仓警戒线</text>

          <path d="M56,46 Q180,68 370,104" fill="none" stroke="var(--primary)" stroke-width="3.2" />
          <circle cx="56" cy="46" r="5" fill="var(--primary)" />
          <text x="128" y="42" text-anchor="middle" fill="var(--primary)" font-size="12" font-weight="700">2016: 19.3% (2.4x WACC)</text>
          <circle cx="370" cy="104" r="5" fill="var(--gold)" />
          <text x="305" y="88" text-anchor="middle" fill="var(--gold-text)" font-size="12" font-weight="700">2025: 12.4% (1.45x)</text>

          <text x="220" y="196" text-anchor="middle" fill="var(--text-muted)" font-size="11.8">半衰期 T ≈ 10 年 ｜ 年均衰减率 f = (72/T)% = 7.2%</text>

          <rect x="414" y="26" width="246" height="174" rx="12" fill="var(--surface)" stroke="var(--gold)" stroke-width="1.8" />
          <text x="537" y="52" text-anchor="middle" fill="var(--gold-text)" font-size="13.5" font-weight="700">🏛️ 护城河定量五预警</text>
          <text x="430" y="78" fill="var(--text)" font-size="11.8">1. ROIC 连续 3–5 年阶梯下行</text>
          <text x="430" y="102" fill="var(--text)" font-size="11.8">2. 砍必要研发/加杠杆硬撑 ROE</text>
          <text x="430" y="126" fill="var(--text)" font-size="11.8">3. 提价丢份额 · 靠打折保销量</text>
          <text x="430" y="150" fill="var(--text)" font-size="11.8">4. 跨界高溢价并购拖垮 ROIC</text>
          <text x="430" y="176" fill="var(--primary)" font-size="11.8" font-weight="700">底线：EPV 地板 &gt; 资产重置价值</text>
        </svg>`
    },
    lesson193: {
      title: '🕸️ 一图秒懂：网格“单边破网绞肉机”与做 T 期望值为负真相',
      caption: '震荡箱体里每格小赚 3% 令人沉迷；一旦跌穿下沿打光子弹“破网”，就瞬间变成 100% 满仓硬扛腰斩！',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="网格交易震荡区与单边破网风险示意图">
          <rect x="26" y="34" width="290" height="92" rx="10" fill="rgba(82,183,136,0.12)" stroke="var(--primary)" stroke-dasharray="5 3" stroke-width="1.6" />
          <text x="171" y="56" text-anchor="middle" fill="var(--primary)" font-size="12.5" font-weight="700">🟢 震荡箱体区（每格小赚 +3%）</text>
          <polyline points="42,96 86,68 130,108 174,72 218,112 262,76 300,118" fill="none" stroke="var(--primary)" stroke-width="2.8" />

          <rect x="332" y="114" width="322" height="86" rx="10" fill="rgba(224,93,93,0.16)" stroke="var(--danger)" stroke-width="2" />
          <polyline points="300,118 360,136 430,152 510,174 610,192" fill="none" stroke="var(--danger)" stroke-width="3.2" />
          <circle cx="360" cy="136" r="5.5" fill="var(--danger)" />
          <text x="498" y="138" text-anchor="middle" fill="var(--danger)" font-size="13" font-weight="700">🔴 破网死区：子弹 100% 打光!</text>
          <text x="498" y="160" text-anchor="middle" fill="var(--text)" font-size="12">越跌越满仓 · 随后全仓硬扛腰斩</text>
          <text x="498" y="182" text-anchor="middle" fill="var(--gold-text)" font-size="11.5" font-weight="700">50/50 随机游走：含费数学期望 &lt; 0</text>

          <rect x="332" y="34" width="322" height="68" rx="10" fill="rgba(224,178,118,0.14)" stroke="var(--gold)" stroke-width="1.6" />
          <text x="493" y="58" text-anchor="middle" fill="var(--gold-text)" font-size="13" font-weight="700">⚠️ 向上突破：早早卖光筹码踏空十倍!</text>
          <text x="493" y="82" text-anchor="middle" fill="var(--text)" font-size="11.8">做 T 同理：段永平自曝做波段亏 1.5–2 亿美元</text>

          <text x="171" y="158" text-anchor="middle" fill="var(--text-muted)" font-size="11.8">唯一安全区：永不退市宽基 ETF</text>
          <text x="171" y="178" text-anchor="middle" fill="var(--text-muted)" font-size="11.8">波动 &gt;20% · 成交 &gt;5亿 · 格利 &gt;5×费</text>
        </svg>`
    },
    lesson194: {
      title: '💸 一图秒懂：30 年基金费率复利黑洞（174 万 vs 129 万 vs 95 万）',
      caption: '10 万元按年化 10% 复利 30 年：每年仅多扣 2% 费率，竟活生生吃掉近一半终值身家！',
      svg: `
        <svg viewBox="0 0 680 225" class="lesson-svg-diagram" role="img" aria-label="30年0%、1%、2%基金费率复利三线黑洞图">
          <line x1="56" y1="176" x2="420" y2="176" stroke="var(--border-strong)" stroke-width="1.5" />
          <line x1="56" y1="24" x2="56" y2="176" stroke="var(--border-strong)" stroke-width="1.5" />

          <path d="M56,168 Q240,152 406,36" fill="none" stroke="var(--primary)" stroke-width="3.2" />
          <text x="408" y="34" fill="var(--primary)" font-size="12.5" font-weight="700">0% 理想：174.5 万</text>

          <path d="M56,168 Q240,156 406,74" fill="none" stroke="var(--gold)" stroke-width="2.8" />
          <text x="408" y="76" fill="var(--gold-text)" font-size="12.5" font-weight="700">1% 年费：~129 万</text>

          <path d="M56,168 Q240,160 406,106" fill="none" stroke="var(--danger)" stroke-width="3" />
          <text x="408" y="110" fill="var(--danger)" font-size="12.5" font-weight="700">2% 高费：~95 万!</text>

          <rect x="414" y="130" width="246" height="72" rx="10" fill="rgba(224,93,93,0.14)" stroke="var(--danger)" stroke-width="1.6" />
          <text x="537" y="152" text-anchor="middle" fill="var(--danger)" font-size="12.5" font-weight="700">🚨 每年 2% 吞掉近半财富!</text>
          <text x="537" y="173" text-anchor="middle" fill="var(--text)" font-size="11.5">三方 1 折买 A 类仅 137 天反超 C 类</text>
          <text x="537" y="191" text-anchor="middle" fill="var(--primary)" font-size="11.5" font-weight="700">红利税：&lt;1月20% · 1月-1年10% · &gt;1年0%</text>

          <text x="236" y="198" text-anchor="middle" fill="var(--text-muted)" font-size="11.8">起点 10 万（第 0 年） → 复利 30 年（第 30 年终值）</text>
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
    'zhixing_invest_stockcheck_v1',
    'zhixing_invest_blindbox_v1',
    'zhixing_invest_elderlog_v1',
    'zhixing_invest_guide30_v1',
    'zhixing_invest_reportlab_v1',
    'zhixing_invest_antiscam_v1'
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
          本网站所有数据 100% 存储在你自己的设备本地，无任何隐私上传。电脑与手机之间同步学习进度（含 200 课打卡、全部笔记、暴雷雷达、每日微练、错题本、个人投资宪法与单股体检数据），只需导出一个 <code>.json</code> 文件发给另一台设备导入即可无缝接续！
        </p>
        <div class="backup-stats-grid">
          <div class="backup-stat"><strong>${st.doneLessons}</strong><span>已修大课</span></div>
          <div class="backup-stat"><strong>${st.wikiDone}</strong><span>已读词条</span></div>
          <div class="backup-stat"><strong>${st.noteChars}</strong><span>笔记字数</span></div>
          <div class="backup-stat"><strong>${st.dailyDays}</strong><span>微练天数</span></div>
          <div class="backup-stat"><strong>${st.blowups} / 16</strong><span>暴雷雷达</span></div>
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
        <div class="highlight-box" style="margin-top:14px; margin-bottom:0;">
          <strong>📱 安装到手机桌面（PWA 纯黑独立 App · 断网离线可读）：</strong>
          <p class="study-text" style="margin:6px 0 0;">• <strong>iPhone（Safari）</strong>：点底部「分享 ⬆️」→「添加到主屏幕」，即可变身全屏纯黑 App <strong>「知行认知」</strong>，地铁/飞机断网也能秒开 200 课与全部工具！<br/>• <strong>安卓（Chrome / Edge）</strong>：点右上角菜单「安装应用 / 添加到主屏幕」即可一键安装。</p>
          <div id="pwaInstallMount" style="margin-top:8px;"></div>
        </div>
      </div>`;
    if (window.__pwaDeferredPrompt) {
      const m = document.getElementById('pwaInstallMount');
      if (m) m.innerHTML = `<button type="button" class="btn btn-primary" onclick="triggerPwaInstall()">📲 一键安装「知行认知」到桌面</button>`;
    }
  };

  window.exportFullBackupJson = function () {
    const payload = {
      app: 'zhixing-invest-mindset-lab',
      version: '23.0',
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
