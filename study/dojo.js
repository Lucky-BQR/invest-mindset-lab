// ==================== 纯血投资道场交互引擎：实战模拟考场 + 个人投资宪法生成器 (v16.0) ====================
function createInvestDojo() {
  const h = escapeHtml;
  const CHARTER_KEY = 'zhixing_invest_charter_v1';
  const QUIZ_STAT_KEY = 'zhixing_invest_quiz_stat_v1';

  // 4 维核心能力 · 52 道纯投资硬核情景题库（四维各 13 题）
  const DIMS = ['商业与护城河', '财报与并购排雷', '估值与量化风控', '宏观周期与执行'];
  const BANK = [
    // 一、商业与护城河 (5)
    {
      id:'q1', dim:0, lesson:111,
      q:'两家重资产制造龙头五年 ROE 都从 12% 升至 25%。甲靠有息负债率从 30% 飙至 75%；乙负债率稳定在 23%，靠高附加值产品单价升级推高净利率（13%→20%）与周转率（52%→69%）且累计分红 64%。更优商业模式是？',
      opts:['两家 ROE 相同，谁 PE 更低买谁','乙的含金量远胜甲：杜邦由净利率×周转率双升驱动，不靠高杠杆且现金分红充沛','重资产制造一律不具备护城河，两者都不看'],
      ans:1,
      exp:'杜邦三因子中，低杠杆下靠净利率（产品定价与升级）与资产周转率双升驱动的 ROE，才是真正的全产业链制造护城河（见第 111 课）。'
    },
    {
      id:'q2', dim:0, lesson:112,
      q:'某社交与游戏护城河极深、三年净现比 1.44 的科技巨头，突然暴增 82% AI 资本开支导致单季自由现金流转负且回购减半。最理性的应对是？',
      opts:['老护城河强说明新投入必赚大钱，立刻给更高估值','单季自由现金流转负说明生意彻底崩盘，立刻清仓','区分存量造血与新增 CapEx ROI，把 AI 变现增量覆盖折旧进度与净回报列入追踪清单并要求更高安全边际'],
      ans:2,
      exp:'旧护城河保护存量单位经济，但绝不自动保证千亿新增资本开支的投资回报率（见第 112 课）。'
    },
    {
      id:'q3', dim:0, lesson:130,
      q:'高端白酒批价跌破 2,500 元经销商保本线并伴随十余个月社会囤积库存时，以下哪组信号最能说明渠道正在健康排毒出清？',
      opts:['报表端继续向经销商压货维持 15% 增长，哪怕终端价格继续倒挂','主动控货直面报表下滑、将渠道库存压回 2 个月健康水位且终端批价横盘企稳','只看静态 PE 比历史低就立刻满仓抄底'],
      ans:1,
      exp:'强囤货属性消费品存在显著社会库存周期，真正的底部需要渠道库存出清与批价企稳共振，而非滞后利润表平滑（见第 130 课）。'
    },
    {
      id:'q4', dim:0, lesson:131,
      q:'对比全球创新药 Biotech（全流程临床成药率 ~7.9% 且面临 2,360 亿美元行业专利悬崖）与平台型医疗器械龙头，核心差异在于？',
      opts:['医疗器械完全不受任何国内招标或集采政策影响','平台型器械无专利悬崖、产品生命周期超 10 年、研发效率约两倍且适用 SOTP 分部估值','早期 Biotech 确定性高于医疗器械，适合重仓单押'],
      ans:1,
      exp:'器械虽也受招标与去库短期波动，但无单一专利到期断崖且可跨产线全球化，早期创新药只宜极小仓位或指数分散（见第 131 课）。'
    },
    {
      id:'q5', dim:0, lesson:132,
      q:'翻开出海制造龙头的年报，哪一项硬财务特征最能证明它是“真全球化定价权王者”而非“低价内卷代工”？',
      opts:['境外营收占比高但境外毛利率比境内低 6 个百分点','境外毛利率连续多年高出境内 5–7 个百分点、OBM 自主品牌超 40% 且海外本地建厂+高分红','只看海外新闻宣传多不多，不看分地区毛利表'],
      ans:1,
      exp:'年报“分地区毛利率表”是出海照妖镜：宁德境外毛利高出境内 +7.44pct、美的海外 OBM 达 43% 并高分红注销回购，才是真出海溢价（见第 132 课）。'
    },

    // 二、财报与并购排雷 (5)
    {
      id:'q6', dim:1, lesson:103,
      q:'某公司年报显示账面有 185 亿货币资金（年利息收入仅 1.67 亿，利率 <1%），同时却背负 140 亿利率约 5% 的有息借款，每年白亏 4 亿利差。应如何判断？',
      opts:['现金覆盖有息债务，财务极其安全','触发典型“存贷双高”致命红灯，高度怀疑账面现金受限、被占用或造假，直接一票否决','只要利润表增长 20%，存贷结构小问题可忽略'],
      ans:1,
      exp:'理性企业绝不会长期让百亿现金吃 <1% 利息同时花 5% 借百亿债；康得新与永煤等重大造假均在此暴露（见第 103 课）。'
    },
    {
      id:'q7', dim:1, lesson:105,
      q:'某重资产龙头总市值 1,800 亿、年净利润 300 亿（表面 6 倍 PE），但身背 1,500 亿净有息负债。买下整家公司的“真实要价（EV）”及对应利润倍数是？',
      opts:['1,800 亿（6 倍），债主和买股票的股东无关','3,300 亿（11 倍），收购整家公司必须连同全部净负债一起接盘','300 亿（1 倍），用市值减去负债即可'],
      ans:1,
      exp:'真实要价 EV = 总市值 + 净有息负债 = 1,800 + 1,500 = 3,300 亿（11 倍而非表面 6 倍），专治高负债低 PE 幻觉（见第 105 课）。'
    },
    {
      id:'q8', dim:1, lesson:117,
      q:'上市公司公告拟以 764% 评估增值率跨界并购连亏标的，业绩补偿覆盖率仅 28.9%（低于 30%），且标的近一年净利正而经营现金流为负。按七维红线应？',
      opts:['跨界热门题材想象空间大，复牌追涨停','连续触发高溢价(>700%)、残缺对赌(<30%)与净利现金流背离多条红线，坚决一票否决','等涨停打开后再逢低买一点'],
      ans:1,
      exp:'投前审查七维红线明确将增值率 >300%/700%、补偿覆盖率 <47%/30% 与连续净利正现金流负列为最高危商誉爆雷信号（见第 117 课）。'
    },
    {
      id:'q9', dim:1, lesson:127,
      q:'按照港股老千股八条硬性排雷清单，仅凭哪两条极简硬规则就能先过滤掉绝大部分港股老千股？',
      opts:['只买股价低于 1 港元的低价仙股 + 频繁供股','过去十年 PB 从未超过 1 倍的一律删除 + 审计机构非“四大”的一律删除','只看当年突击派息率是否大于 15%'],
      ans:1,
      exp:'“十年 PB 从未破 1（永远低估从不反弹）+ 非四大审计”加上剔除突击分红/净利异常项，可挡掉绝大多数财技老千股（见第 127 课）。'
    },
    {
      id:'q10', dim:1, lesson:128,
      q:'一家总股本 100 亿股的科技公司宣布年度回购注销 1.5 亿股，但同期发放并归属 1.4 亿股 SBC（员工股权激励）。老股东真实净回购率约是多少？',
      opts:['+1.5%，老股东每股含金量大幅增厚 1.5%','仅约 +0.1%（(1.5−1.4)÷100），巨额回购绝大部分只是在替 SBC 稀释买单','+2.9%，回购和股权激励叠加利好'],
      ans:1,
      exp:'净回购率 = (回购注销 − SBC 新发归属) ÷ 期初总股本；必须对比期末与期初总股本并从自由现金流中扣除 SBC 成本（见第 128 课）。'
    },

    // 三、估值与量化风控 (5)
    {
      id:'q11', dim:2, lesson:106,
      q:'量化回撤标度律（“挖坑是 σ²，填坑是 μ”）揭示：若某宽基不加杠杆期望最大回撤为 25%，长期保持 2 倍杠杆时，不计利息其期望最大回撤会变成？',
      opts:['刚好 2 倍即 50%','大于 2 倍（约 2.16 倍即 54%+），因波动率平方拖累引发超线性回撤放大；3 倍杠杆更达 3.52 倍','小于 2 倍，因为收益也翻倍了'],
      ans:1,
      exp:'波动率拖累使杠杆下的期望最大回撤呈超线性放大（2x 约 2.16×、3x 约 3.52×），回撤约束本质上是波动率约束（见第 106 课）。'
    },
    {
      id:'q12', dim:2, lesson:119,
      q:'某可转债现价 168 元、转股价值（平价）135 元（溢价率 24.4%），平价已连续 14 日站稳 130 元（强赎线 15/30·130%）。此刻最危险的风险是？',
      opts:['几乎无风险，因为可转债永远有 100 元保底','即将触发强赎公告，24.4% 高转股溢价将在几天内暴力向 0 压缩并伴随固收转股砸盘，哪怕正股不跌也会暴亏近 20%','只要不卖出一直拿到期就能稳赚 168 元'],
      ans:1,
      exp:'高价高溢价转债远离债底，强赎公告会瞬间引爆溢价归零与抛压；且忘记在窗口期卖出/转股还会被按面值强行赎回（见第 119 课）。'
    },
    {
      id:'q13', dim:2, lesson:133,
      q:'卖出 1 手 100 元虚值 Put 收到 1,880 元权利金，但极端最大亏损高达 98,120 元（1 : 52）且 Gamma 恒为负。普通人使用卖 Put 的唯一安全铁律是？',
      opts:['利用券商保证金加 5 倍杠杆多收 5 倍租金摊薄成本','100% 足额现金备兑（账上留足全额接盘现金），且只针对本来就愿意在该行权价买入长持的好公司','专挑波动率最高的题材股卖 Put 赚最高权利金'],
      ans:1,
      exp:'加杠杆裸卖 Put 在黑天鹅暴跌时会因负 Gamma 加速亏损瞬间强平爆仓；100% 现金备兑是不可逾越的底线（见第 133 课）。'
    },
    {
      id:'q14', dim:2, lesson:134,
      q:'2022 年高通胀加息周期中，许多加杠杆风险平价组合（如丹麦 ATP 年亏 32.9%）遭遇重创，其核心三重反噬通道是？',
      opts:['风险平价把 90% 钱全买了科技股','股债相关性由负转正失去对冲 + 融资杠杆成本飙升 + 债市波动率大涨触发倒波动率模型在底部被动大砍债券仓位','债券到期违约归零'],
      ans:1,
      exp:'给低波债券加 3–4 倍杠杆极度依赖股债负相关与低融资成本；2022 范式反转同时击穿三条前提（见第 134 课）。'
    },
    {
      id:'q15', dim:2, lesson:135,
      q:'按塔勒布杠铃策略数学推导，哪两项硬条件决定了杠铃能否真正实现“低波动 + 反脆弱”？',
      opts:['两端相关性越高越好，且可以把 5 倍杠杆卖 Put 放进 10% 进攻端','安全端与进攻端相关系数须低于 ~0.24，且进攻端必须无杠杆、最大亏损物理封顶（绝不可放进亏损敞开的卖 Put）','把 100% 资金放进年化 7% 的高息非标中风险理财'],
      ans:1,
      exp:'只有 ρ < 0.24 杠铃波动才低于中风险资产；而卖 Put 最大损失敞开会击穿 10% 防火墙吞噬安全底座（见第 135 课）。'
    },

    // 四、宏观周期与执行 (5)
    {
      id:'q16', dim:3, lesson:122,
      q:'2000–2022 年美债实际利率（TIPS）对黄金解释力 R² 达 86.7%，但 2022 后实际利率飙升金价反创历史新高。背后接管定价的新双锚是？',
      opts:['纯情绪投机，没有任何基本面变化，应立刻重仓做空黄金','主权债务发散风险（DDRI 恶化、利息支出破万亿）叠加各国央行去美元化增持黄金（占比向 20%–30% 抬升）','黄金开始按季度派发高额现金股息'],
      ans:1,
      exp:'40 期滚动 R² 从高位骤降提示定价范式切换，信用对冲新双锚已接管单一实际利率旧锚（见第 122 课）。'
    },
    {
      id:'q17', dim:3, lesson:115,
      q:'研究电解铝、稀土等大宗资源周期品，为什么顶级投研把 80% 精力花在“供给硬约束 + 双锚定价”而非猜需求？',
      opts:['因为下游需求永远保持零增长','需求预测误差极大，而国内 4,500 万吨产能红线（97% 利用率）、全链配额与 5–7 年远月边际成本锚 + 近月升水（Backwardation）是刚性可核验的物理约束','因为资源股没有周期性，可以按成长股 25 倍 PE 估值'],
      ans:1,
      exp:'长期锚盯 5–7 年远月合约边际成本线，短期锚盯显性低库存与近月升水，远胜于拍脑袋猜需求故事（见第 115 课）。'
    },
    {
      id:'q18', dim:3, lesson:127,
      q:'内地个人通过港股通投资部分未预提 10% 企业所得税的中资红筹股（P 股），实际综合红利税率为什么会高达 28%？',
      opts:['因为香港交易所额外加收 8% 印花税','先代扣 10% 非居民企业所得税，再对剩余 90% 代扣 20% 个人所得税：10% + 90% × 20% = 28%','所有港股一律统一按 28% 征税'],
      ans:1,
      exp:'H 股与香港本地股通过港股通扣 20%，部分红筹股则因两层叠加达 28%，必须按税后股息率算账（见第 127 课）。'
    },
    {
      id:'q19', dim:3, lesson:136,
      q:'Barber & Odean 对 7.8 万个真实账户的大数据实证发现：最低换手组（2.4%）与最高换手组（>250%）毛收益同为 18.7%，扣费后净年化收益竟相差？',
      opts:['几乎无差异，仅差 0.3%','整整 7.1 个百分点（18.5% vs 11.4%），且卖出的旧股一年跑赢新买股 5.8%','高频组反而多赚 7.1%'],
      ans:1,
      exp:'过度自信驱动的高频换手与卖旧买新反向选择是散户头号收益黑洞，开通网银后换手飙升 70%→120% 更让收益从跑赢跌为跑输（见第 136 课）。'
    },
    {
      id:'q20', dim:3, lesson:126,
      q:'价值派左侧越跌越买时，哪一类股票被历史血泪教训（如花旗银行 60→1 美元、雷曼/贝尔斯登）划为“绝对禁止越跌越买”的禁区？',
      opts:['零有息负债、毛利 37%、现金分红充沛的消费或全链制造龙头','高杠杆、高度依赖短期融资拆借或高比例股权质押的“反身性资产”（股价暴跌会触发抽贷挤兑、直接摧毁内在价值）','宽基指数 ETF'],
      ans:1,
      exp:'非反身性好生意下跌扩大安全边际；但反身性高杠杆资产的价格下跌本身就是摧毁其信用的毒药，严禁左侧机械补仓（见第 126 课）。'
    },
    // v17.0 新增 8 道暴雷解剖、行业排雷与仓位回测硬核题（总题库 28 题，四维各 7 题）
    {
      id:'q21', dim:0, lesson:143,
      q:'一家科创软件/芯片公司利润表连续三年增长 35%，但翻开附注发现其“研发支出资本化率”高达 58%（同行龙头均坚持 100% 费用化），且经营现金流连年低于净利润。这说明？',
      opts:['说明该公司研发技术远超同行龙头，应给更高估值','高度疑似通过把研发费用藏进无形资产（开发支出）来人为注水当期利润，必须按 100% 费用化还原真实盈利','研发资本化率越高说明研发投入越有效率'],
      ans:1,
      exp:'高比例研发资本化会把当期费用递延为未来摊销，瞬间制造虚假高增长（乐视网即典型标本），看科技股必须先还原费用化重算净利（见第 143 课）。'
    },
    {
      id:'q22', dim:0, lesson:144,
      q:'某农林牧渔/水产养殖公司账面“消耗性生物资产”占总资产 42%、常年靠巨额政府补助维持净利润为正、扣非净利与经营现金流连年疲软。核心风险在于？',
      opts:['水产与林木属于稀缺自然资源，存货越多越值钱','消耗性生物资产极难由审计师逐一实物盘点且易叠加现金交易盲区（如獐子岛扇贝跑路），叠加靠补助撑利润属高危排雷对象','只要有政府补助说明永远不会亏损退市'],
      ans:1,
      exp:'农林牧渔的生物资产盘点黑箱与 PPP 垫资工程的负现金流均是经典行业雷区，必看扣非净利与真实经营现金流（见第 144 课）。'
    },
    {
      id:'q23', dim:1, lesson:139,
      q:'康得新账面躺着 150 亿货币资金却连 10 亿超短融都还不上、永煤账面 470 亿货币资金却突发违约，这两起事件教给我们看“货币资金”最致命的一课是？',
      opts:['只要合并报表货币资金远高于短期借款，就绝对不会资金链断裂','必须穿透核查“货币资金利息收益率（<1% 极危）”、“受限资金比例”、“集团资金归集协议”以及母公司口径可动用现金','只看外部信用评级 AAA 即可放心重仓'],
      ans:1,
      exp:'康得新 122 亿被大股东现金池归集归零、永煤资金沉淀在受限子公司，证明单看合并报表账面现金极易踩雷（见第 139 课）。'
    },
    {
      id:'q24', dim:1, lesson:142,
      q:'穿透一家高杠杆房企或城投类公司财报时，发现“少数股东权益占净资产高达 48%，但少数股东损益长期仅占净利润的 8%”，且应付票据（商票）两年暴增 3 倍。这最可能是？',
      opts:['少数股东大方让利给上市公司母公司股东','典型的表外【明股实债】与商票隐性融资信号——名义股权背后藏着刚性兑付高息债务，真实负债率远超报表数字','说明该公司对合作方议价能力极强'],
      ans:1,
      exp:'少数股东权益占比与损益占比长期严重背离是识别“明股实债”的经典照妖镜，叠加商票激增往往预示现金流紧绷（见第 142 课）。'
    },
    {
      id:'q25', dim:2, lesson:145,
      q:'在仓位管理中，为什么绝大多数顶级实战派从不使用理论上的“全凯利（1.0×f*）”，而坚持采用“半凯利（0.5×f*）”甚至 1/4 凯利？',
      opts:['因为凯利公式在数学上是错误的','全凯利对胜率估计误差极其敏感（高估 10% 就会变成毁灭性过度下注）；采用半凯利仅牺牲约 25% 理论增速，却能把净值方差狂砍 75%','半凯利可以保证永远不会出现任何亏损'],
      ans:1,
      exp:'真实市场里无人能精准知道真实胜率 p，半凯利以极小的理论收益折让换取大幅降低的波动与生存安全垫（见第 145 课）。'
    },
    {
      id:'q26', dim:2, lesson:147,
      q:'某量化大 V 展示一个“十年年化 48%、最大回撤 6%”的神奇策略，但被查出在 2024 年 1 月选股时直接调用了 2023 年年报净利润（实际 4 月底才发布），且数据库剔除了已退市股票。它踩了哪两大回测死穴？',
      opts:['没有任何问题，历史数据本来就应该用最完整的年报','同时踩中【未来函数（Look-ahead Bias）】与【幸存者偏差】，再叠加多参数过拟合，实盘上线必然原形毕露','只是佣金设低了 0.01% 的小误差'],
      ans:1,
      exp:'用尚未发布的财报做回测等于“拿着明天的报纸炒昨天的股”，剔除退市股更会虚增收益；必须按公告日 PIT 与样本外检验（见第 147 课）。'
    },
    {
      id:'q27', dim:3, lesson:146,
      q:'在 2021–2024 核心资产腰斩而红利/国债走牛、或 2015 疯牛暴涨暴跌的极端周期中，定期（半年/年）机械再平衡的核心威力体现在？',
      opts:['能让组合在单边超级大牛市里跑赢 100% 满仓龙头股','在泡沫暴涨期强迫你把超涨资产自动兑现落袋，在暴跌恐慌期自动把防御债/现金切入便宜筹码，大幅压缩回撤并杜绝追涨杀跌','完全不用关心底层资产相关性，哪怕把两只同涨同跌的科技股互相再平衡效果也一样'],
      ans:1,
      exp:'再平衡红利依赖低相关性资产的均值回归与强纪律约束，虽在单边极端牛市略逊满仓，却能显著防止牛熊过山车与人性割肉（见第 146 课）。'
    },
    {
      id:'q28', dim:3, lesson:149,
      q:'综合 2000 科网、2007 6124、2015 5178 与 2021 抱团大顶的历史复盘，当下列哪一组定量信号同时亮红灯时，最应该启动阶梯兑现利润与再平衡降风险？',
      opts:['市场成交极度低迷、新基金发行冰点无人问津、股债性价比 ERP 处于历史 90% 高位','股债性价比 ERP 跌破十年 10% 极低分位 + 成交拥挤度 ≥95% + 日光爆款基金频现 + 融资余额飙高且龙头垂直加速赶顶','仅凭某一天大盘跌了 1.5% 就立刻清仓'],
      ans:1,
      exp:'没人能卖在最高点那一天，但当 ERP 极低、拥挤度 ≥95%、新基狂热、两融高企与垂直加速等六大信号同时点亮时，必须果断按纪律收网（见第 149 课）。'
    },
    // v19.0 新增 8 道大师与资产专题硬核题（总题库 36 题，四维各 9 题）
    {
      id:'q29', dim:0, lesson:156,
      q:'分析长江电力等大型水电类债龙头时，为什么单看静态市盈率（PE）往往会低估其真实股东造血厚度？',
      opts:['因为水电站每年需要把全部利润拿去重新修一座新大坝','因为水电大坝与机组建成后维持资本开支极低，每年百亿非现金折旧实质留在账上（如 350 亿净利 + 180 亿折旧 = 530 亿自由现金流），且机组折旧到期后折旧归零直接释放纯利','因为水电永远不受流域来水枯丰与长债利率波动影响'],
      ans:1,
      exp:'水电的“净利润 + 折旧 − 维持性 CapEx”远厚于账面净利，且三峡机组在十四五/十五五陆续折旧到期将持续释放利润（见第 156 课）。'
    },
    {
      id:'q30', dim:0, lesson:158,
      q:'段永平在筛选重仓股时把“商业模式和企业文化”排在“低价格”之前，并定下八类不投红线。以下哪家公司最符合他的“商业模式与轻资本效率”标尺？',
      opts:['一家 5 倍 PE、靠大打价格战接代工订单、每年必须不停借债买新设备且董事长频繁跨界并购的制造厂','一家 10 倍 PE、强差异化用户黏性、极少追加固定资产却能持续吐出巨额自由现金流（如喜诗糖果/苹果）且文化本分的龙头','一家零护城河但近期概念极其火爆的亏损题材股'],
      ans:1,
      exp:'商业模式是骏马、企业文化是骑师，两者为必要前提；烂生意再便宜（如 Fresh Choice）时间越长越毁灭价值（见第 158、159 课）。'
    },
    {
      id:'q31', dim:1, lesson:151,
      q:'面对一只表面股息率高达 15% 的强周期股，避开“赚 5% 股息、亏 30% 股价”高股息陷阱的三条硬性排雷线是？',
      opts:['只要软件显示的股息率大于 10% 就直接全仓闭眼买','连续稳定分红 ≥ 5 年 + 分红率处于健康区间 30%–70%（防 >100% 借钱分红）+ 经营现金流/净利润 > 1（并用前瞻盈利替代后视镜股息率）','只买股价跌得最惨、PB 最低的周期股'],
      ans:1,
      exp:'股息率 = 分红 ÷ 股价，周期高点滞后分红叠加暴跌股价极易制造伪高息幻觉，必须过连续 5 年、30%–70% 分红率与现金流三道硬线（见第 151 课）。'
    },
    {
      id:'q32', dim:1, lesson:162,
      q:'2023 年硅谷银行（SVB）几乎没买垃圾次贷也没财务造假，却在 48 小时内遭 420 亿美元挤兑轰然倒闭。其致命财务结构死穴是？',
      opts:['因为美国国债发生了实质性违约拒付本金','极端“短存长投”期限错配：把 1,200 亿美元随时可取活期存款押进超长久期低息美债/MBS，暴力加息引爆百亿浮亏，抛售坐实 18 亿亏损后引爆单一风投客户群挤兑','因为硅谷银行给员工发了太多期权'],
      ans:1,
      exp:'零信用违约不等于零风险！资产负债期限错配与久期暴击同样能致命，家庭理财同样严禁拿短期要用的钱买长久期国债或高波股票（见第 162 课）。'
    },
    {
      id:'q33', dim:2, lesson:154,
      q:'花 100 元买一只特许收费权仅剩 10 年（到期资产清零）的高速公路 REITs，若未来 10 年每年稳定派息 10 元（表面分派率 10%），持有到期真实内部收益率（IRR）约是？',
      opts:['高达 10%，大幅跑赢所有国债与红利股','约 0%！特许经营权到期归零使存续期分红本质是“还本 + 付息”，10 年只领回 100 元本金，评估此类 REITs 必须算 IRR 而绝不可只看表面分派率','高达 100%，因为 10 年领回了 100 元'],
      ans:1,
      exp:'特许经营权 REITs 到期归零，高分派率里很大一块是折旧还本，必须按剩余期限和到期归零折现计算内部收益率 IRR（见第 154 课）。'
    },
    {
      id:'q34', dim:2, lesson:153,
      q:'某纳指科技 QDII ETF 因外汇额度用尽暂停申购，场内溢价飙升至 25%。按跨境 ETF 微观交易三档纪律红线（>0.5% / >3% / >8%），最理性的做法是？',
      opts:['限购说明极度稀缺，趁热打铁立刻市价全仓追买','坚决触发 >3% / >8% 溢价禁区绝不追买（高溢价统计平均仅维持 1.7 天，一旦回归哪怕指数涨 10% 也倒亏 8%–20%），改寻低溢价同类或场外按净值定投','每天追高买进等溢价涨到 80%'],
      ans:1,
      exp:'外汇限购使套利失灵催生纯泡沫高溢价，但必然以跌回净值收敛；严守 >0.5% 换场外、>3% 不买、>8% 禁追三档铁律（见第 153 课）。'
    },
    {
      id:'q35', dim:3, lesson:159,
      q:'巴菲特在 2019–2025 年间以 138 亿美元布局日本五大商社（涨至 235 亿），同时发行 1.3 万亿固定利率日元债融资。这笔操作最精妙的双重风控红利是？',
      opts:['单纯为了赌日元大幅升值赚外汇差价','既以约 1.35 亿美元/年极低固定债息撬动 8.12 亿美元/年商社股息（年净白赚 6.77 亿利差），又让日元资产与日元负债天然对冲锁定汇率风险','因为伯克希尔现金耗尽被迫借高息债'],
      ans:1,
      exp:'同币种固定利率低息负债匹配低估高息资产，同时锁死了利率波动与汇率贬值双风险，是跨国资本配置的巅峰案例（见第 159 课）。'
    },
    {
      id:'q36', dim:3, lesson:160,
      q:'哈利·布朗《永久投资组合》按 25% 股票 / 25% 长债 / 25% 黄金 / 25% 现金配置（52 年仅 7 年小亏、2008 仅亏 -0.7%），原版规定的再平衡触发带是？',
      opts:['每天收盘都要调一次仓，保证一分不差','每年检查一次，仅当任一类资产权重跌破 15% 或涨破 35% 时，才卖强补弱将四类全部重置回 25%','把过去三年表现最差的那一类资产直接清仓删掉'],
      ans:1,
      exp:'15%/35% 触发带既保持极低换手、允许牛市资产充分奔跑，又在极端偏离时强制高抛低吸加固四季防火墙（见第 160 课）。'
    },
    // v20.0 新增 8 道买方全栈尽调、治理、物种估值、危机处置与宏观硬核题（总题库 44 题，四维各 11 题）
    {
      id:'q37', dim:0, lesson:167,
      q:'对一家净利率 20%、成本随 2% 通胀温和上升的“收过路费”特许公司（如评级/交易所/核心枢纽），若它凭垄断定价权多提 +1% 超通胀价格（总提价 +3%），其当期净利润增幅约是多少？',
      opts:['仅仅增长 +1%，微不足道','增长约 +7%！超通胀提价的每一分钱几乎无新增边际成本，直接 100% 穿透落进净利润，这也是 Chris Hohn 在 10 倍 PE 抄底穆迪赚 10 倍的核心杠杆','净利润会因为提价立刻暴跌 -20%'],
      ans:1,
      exp:'20% 净利率企业在 2% 通胀下总提价 3%（超通胀 +1%），收入由 100 升至 103、成本由 80 升至 81.6，净利由 20 跃升至 21.4（+7%），超通胀定价权具有惊人利润乘数（见第 167 课）。'
    },
    {
      id:'q38', dim:0, lesson:169,
      q:'评估一家高成长 SaaS/订阅软件公司是否跑通“健康单位经济学与正向经营杠杆”，最核心的三道硬核定量标尺组合是？',
      opts:['只看用户注册总量和市销率（PS）是不是全市场最高','LTV/CAC ≥ 3 倍（获客回本 ≤12–18 月）+ 净留存率 NDR >105%–115% + Rule of 40（营收增速% + FCF 利润率% ≥40%），并同步警惕高毛利标准化与低毛利定制外包的本质区别','只要持续亏损烧钱买量，销售费用率涨得越快越好'],
      ans:1,
      exp:'SaaS 与平台成长期利润被前置费用扭曲，必须用 LTV/CAC、NDR、Rule of 40 及边际销售费用率拐点（如东鹏 15.56%→17.26%）穿透真实赚钱效率（见第 169 课）。'
    },
    {
      id:'q39', dim:1, lesson:163,
      q:'面对一家陌生上市公司厚达 300 页的年报，买方实战“三分钟六步排雷法”中，以下哪一组发现应当立即亮红灯一票否决（淘汰 80% 烂股）？',
      opts:['年报页数超过 200 页且公司过去十年坚持每年分红','非标审计意见、近三年净现比 <0.6、应收增速连续超营收 +15pct、存贷双高、(商誉+在建工程)/净资产 >40% 或大股东质押率 >70%','公司在年报管理层讨论与分析（MD&A）里坦诚指出当年行业面临“严重困难”'],
      ans:1,
      exp:'先用三分钟六步红线一刀切掉 80% 问题股，把宝贵时间留给真优质企业；而管理层在 MD&A 诚实暴露困难反而是极佳诚信与景气拐点信号（如圣农 2017 年报，见第 163 课）。'
    },
    {
      id:'q40', dim:1, lesson:165,
      q:'审查上市公司的员工股权激励（ESOP）草案时，哪一种条款设计最能证明这是“与小股东利益一致的真绑定”，而非“合法向内部人低价送钱”？',
      opts:['不设盈利门槛，仅以“成功上市”为唯一解锁条件，且由实控人个人占大头、价格按市场价 1 折发放','如海康威视式设计：长等待期分批解锁（40%/30%/30%），同时设置 ROE、营收增速与 EVA 三重硬考核，且当年未达标严禁滚入下年累加、直接作废回购注销','业绩逆风时管理层立即发公告把原考核门槛下修一半，确保全员顺利拿股'],
      ans:1,
      exp:'真激励必须绑定长期业绩、设多维净资产回报门槛且严格执行“不达标作废不累加”；挂钩上市、大折价实控人自肥或逆风下修门槛均属侵蚀小股东利益（见第 165 课）。'
    },
    {
      id:'q41', dim:2, lesson:170,
      q:'你用 SOTP（分部加总估值法）算出一家多元化控股集团的净资产加总值 1,000 亿，而当前市值仅 550 亿（打 5.5 折）。在动心抄底前，最必须防范哪一大经典陷阱？',
      opts:['完全没有陷阱，只要 SOTP 算出来打 5.5 折，半年内股价必定自动涨回 1,000 亿','必须防范“无催化剂的永久控股折价陷阱”：先对非上市股权狠打折、扣除总部管理费用折现，且必须核查是否存在实物派股、大规模注销回购或核心资产分拆等明确价值释放催化剂','直接把集团账面净现金乘以 20 倍 PE 加进总估值'],
      ans:1,
      exp:'缺乏资本配置意愿与价值释放催化剂的杂乱控股集团，市场常年给予 20%–40% 永久折价，单靠纸面 SOTP 算账很容易陷入多年价值陷阱（见第 170 课）。'
    },
    {
      id:'q42', dim:2, lesson:174,
      q:'某热门重组/翻倍大牛股在重大利好公告前 3 个月已提前暴涨 +65%，公告正式落地当天高开冲板后巨量回落收出长上影（或阴包阳）。结合事件驱动期望公式与历史统计，最理性的应对是？',
      opts:['利好终于石锤落地，立刻融资满仓追进去赌连拉五个涨停','提前涨幅 ≥40% 的事件公告日往往是典型“利好出尽卖点”（历史高位兑现首调 8%–15%、避雷针 15%–25%、阴包阳 30%–50%，如中车复牌跌 -9.32% 后腰斩 70%+），已有盈利须果断按纪律分批止盈、严禁追高','把券商软件卸载，等跌回成本价再卖'],
      ans:1,
      exp:'市场是高度前瞻的预期贴现机：凡前期涨幅 >40%/100% 且估值分位 >70% 的高位事件落地，期望收益 E = P×涨 − (1−P)×跌 已严重负偏，应果断落袋（见第 174 课）。'
    },
    {
      id:'q43', dim:3, lesson:172,
      q:'重仓优质白马股突然发中报不及预期一字跌停，买方实战“30 分钟五问 SOP”的核心处置逻辑是？',
      opts:['只要跌停说明肯定有内部人先跑了，开盘闭着眼市价全仓割肉离场','前 5 分钟先验是否涉及造假/违约诚信破产（是则清仓）；再按老唐五问（如 2018 腾讯版号冲击）与量级检验（如洋河 2025H1 净利 -45%/现金流 -70% 属量级证伪）区分一次性皮外伤与模式质变，非造假强制呆坐 48 小时重估','不管发生什么都立刻融资加倍抄底摊薄成本'],
      ans:1,
      exp:'跌停当天肾上腺素飙升最易误操作：造假违约零容忍清仓，外生短期冲击呆坐 48 小时或低估加仓，而营收现金流量级剧变则须客观重估底线（见第 172 课）。'
    },
    {
      id:'q44', dim:3, lesson:176,
      q:'运用中国宏观流动性框架判断大类资产轮动时，为什么说“央行降准降息（宽货币）”初期往往先涨国债与红利，而要等“社融企业中长贷与 M1–M2 剪刀差回升（宽信用）”股市顺周期才真正发力？',
      opts:['因为股票投资者从来不关注央行的利率政策','因为“宽货币”只保证银行间水多利率低（先推升债券与类债高息资产）；唯有当企业敢借中长贷、活期资金 M1 活化流向实体（M1 领先库存 3–4 季、信贷脉冲领先沪深 300 未来 1 年盈利增速），企业盈利周期才真正接棒起飞','因为宽货币时股票是被监管禁止上涨的'],
      ans:1,
      exp:'宽货币 ≠ 宽信用：水若淤积在银行间只利好债市；当企业中长贷与 M1–M2 拐头回升打通宽信用，才迎来社融复苏期的大级别盈利牛市（见第 176 课）。'
    },
    // v21.0 新增 8 道殿堂满级会计魔术、EPV/半衰期、套利费率与周期硬核题（总题库 52 题，四维各 13 题）
    {
      id:'q45', dim:0, lesson:188,
      q:'按哥伦比亚大学价值大师格林沃尔德的“三层估值金字塔”，当一家商贸龙头（如小商品城）的零增长盈利能力价值 EPV（485 亿）达到资产重置价值（189 亿）的 2.57 倍时，这说明？',
      opts:['说明它固定资产太少，没有任何安全边际','差额 296 亿元正是定量验证过的纯粹“无形特许经营权护城河净值”；若能以接近 EPV 地板价买入且增量 ROIC 显著高于 WACC，等于免费白拿未来全部成长','无论增量 ROIC 是否高于 WACC，只要营收高速增长都值得给 40 倍 PE'],
      ans:1,
      exp:'EPV 是刻意不含成长溢价的地板价，EPV 远大于资产重置成本直接印证了强护城河，且只有增量 ROIC > WACC 的成长才创造价值（见第 188 课）。'
    },
    {
      id:'q46', dim:0, lesson:189,
      q:'持续监测一家老牌制造巨头的护城河健康度时，以下哪组定量信号最明确提示“护城河正在进入半衰期变窄”，需要启动减仓或下修估值？',
      opts:['ROIC 连续十年稳居 22% 以上且毛利率温和上行','ROIC 十年阶梯下行逼近 10% 警戒线、ROIC/WACC 从 2.4x 降至 1.4x、或靠大幅砍掉必要研发与加杠杆来硬撑账面 ROE','仅仅因为过去两周股价回调了 6%'],
      ans:1,
      exp:'护城河不是永不磨损的水泥地（30 年前全球 20 强 13 家日企如今 0 家），必须用 ROIC 趋势、半衰期模型与杜邦质量定量监测（见第 189 课）。'
    },
    {
      id:'q47', dim:1, lesson:181,
      q:'一家 B2B 上市公司把传统“1 年内应收计提 5% 坏账”切换成“未逾期仅提 0.52%”迁徙率法，同时子公司动用一次性递延所得税抵扣 2.8 亿让 12 亿税前利润几乎零纳税。专业买方应如何处理？',
      opts:['既然符合会计准则就不必调整，直接按表观低 PE 重仓买入','横评同行前必须按 5% 标杆补扣少提坏账带来的纸面净利，并按常态 15%–25% 税率还原真实盈利，绝不把一次性抵税券外推为永久赚钱能力','因为有效税率低，反而应该给它更高的估值溢价'],
      ans:1,
      exp:'符合会计准则不等于盈利含金量相同：利亚德平达抵税 2.82 亿与海康切换迁徙率少提 3.8 亿均警示买方必须拉齐会计与常态税率口径（见第 181 课）。'
    },
    {
      id:'q48', dim:1, lesson:182,
      q:'关于资产负债表减值准备与在建工程的跨期暗门，以下哪一项陈述符合中国会计准则与排雷实务？',
      opts:['商誉与固定资产减值只要明年行情好转，都可以原路转回直接增厚净利润','长期资产（商誉/固定资产/无形资产）减值一经确认永不可转回，但“存货跌价准备”可合法转回直接冲减减值损失增厚利润（如中铝 14 亿）；在建工程资金连增但进度停滞属高危红灯','在建工程常年卡在 90% 不转固说明工程质量特别严谨'],
      ans:1,
      exp:'辨清存货跌价可转回（防洗大澡后伪爆发）、在建工程延迟转固躲折旧，以及母公司内部未实现利润（如茅台 186 亿反推 396 亿隐藏营收）是高阶财报必修课（见第 182 课）。'
    },
    {
      id:'q49', dim:2, lesson:194,
      q:'10 万元本金、底层资产年化 10% 复利 30 年，0 费率、1% 费率、2% 费率终值分别约为 174 万 / 129 万 / 95 万；同时主流三方平台买 A 类申购费 1 折（0.15%）对标年服务费 0.4% 的 C 类，持有超过多久 A 类就已经更省钱？',
      opts:['必须持有超过 5 年 A 类才比 C 类省钱','仅需持有约 4.5 个月（~137 天）A 类就全面反超 C 类（比银行 1.5% 原价的 3.75 年临界点缩短整整 10 倍），且务必避开 <7 天 ≥1.5% 惩罚性赎回费与 A 股持股 <1 月 20% 红利税','永远选 C 类最省钱，因为 0 申购费'],
      ans:1,
      exp:'0.15% ÷ 0.4% ≈ 0.375 年（约 137 天）！长期定投选 1 折 A 类超低费指数基金并持股满 1 年免红利税，是零风险年省 2%–5% 的免费午餐（见第 194 课）。'
    },
    {
      id:'q50', dim:2, lesson:193,
      q:'在 50/50 无偏随机游走的数学假设下，传统“跌一格买、涨一格卖”网格交易的长期含费数学期望值是多少？为什么不能拿衰退个股开网格？',
      opts:['数学期望高达年化 +25%，任何股票跌下来开网格都能稳赚','不计费用数学期望精确等于 0、计费后严格为负（单边破网亏损与踏空精确抵消震荡小利）！若用于衰退个股，单边阴跌会迅速打光子弹“破网”变成 100% 满仓深套','网距设得越窄（比如 0.3%）赚钱越快越安全'],
      ans:1,
      exp:'网格绝非圣杯，仅能在永不退市的宽基/高息 ETF 且满足波动 >20%、日成交 >5 亿、网距 >5×手续费与破网停手纪律下审慎辅助使用（见第 193 课）。'
    },
    {
      id:'q51', dim:3, lesson:184,
      q:'老唐亲口复盘苏宁 -16% 斩仓、分众客户结构误判与 2021 清仓茅台后暂存恒生/转债全亏等 5 大实盘错题，总结出的“买贵 vs 买错”与现金处置铁律是？',
      opts:['不管买贵还是买错都死扛十年不动，且清仓后拿回的大笔现金一分钟都不能闲着、必须立刻买一只二流股暂存','买贵了时间是朋友（靠复利消化），买错了时间是敌人（模式证伪果断斩仓）；高估止盈拿回的现金严禁发痒乱暂存，无好球宁可拿现金短债静候打击价','只要写下买点后错过一次翻倍就必须立刻加倍杠杆追回来'],
      ans:1,
      exp:'承认看错敢斩仓、不因现金闲置去买二流替代品、守住极低换手与单票上限，才是大师偶有失误仍能五年大幅跑赢大盘的核心护栏（见第 184 课）。'
    },
    {
      id:'q52', dim:3, lesson:196,
      q:'对照 2021–2026 原奶周期底部反转实录与曹名长“复苏三指标”，以下哪一组产业链证据最可靠地标志着强周期行业走完出清步入真反转？',
      opts:['PPI 刚跌了 20 个月、龙头还在借债大举扩产，仅凭小道消息赌政策明天救市','价格砸穿现金成本倒逼永久去产能（如去化 55 万头牛且 70% 为后备牛）、显性过剩指标骤降（喷粉 2 万→4,000 吨）、全行业 CapEx 连降且现货价历时数年首次同比转正','单凭行业市净率（PB）跌到 1.2 倍就立刻满仓押注负债率最高的三线亏损厂'],
      ans:1,
      exp:'牢记曹名长“PPI 曾连负 54 月第 43 月才改革”警示，用永久去产能、显性过剩排空、CapEx 收缩与毛利抬头四项物理证据确认真底（见第 196 课）。'
    }
  ];

  // 个人投资宪法默认配置
  const STOP_DOING_LIST = [
    '绝不融资加杠杆、绝不做空，100% 使用 5 年以上不用的长期闲钱',
    '绝不触碰“存贷双高”及连续净利润为正而经营现金流为负的财报疑点股',
    '绝不追炒评估增值率 >300% 且补偿覆盖率 <47% 的跨界高溢价并购股',
    '绝不碰过去十年 PB 从未破 1、非四大审计的港股老千股与 ST 退市低价转债',
    '绝不左侧越跌越买高杠杆、高质押的“反身性资产”',
    '绝不在成交集中度/换手率 ≥95% 极端拥挤或垂直加速赶顶时盲目追高',
    '绝不加保证金杠杆裸卖看跌期权（Sell Put），若用必 100% 现金足额备兑',
    '绝不凭情绪频繁“卖旧买新”，任何换股须经 48 小时冷却与十条检查清单'
  ];

  function defaultCharter() {
    return {
      owner: '知行投资者',
      horizon: '5–10 年长期闲钱（零杠杆）',
      circle: '低费率宽基指数、高分红低波门将（水电/红利/头部银行）、以及经深度财报验证的消费/全链制造/全球化科技龙头',
      stopDoing: [0, 1, 2, 3, 4, 5, 6, 7],
      alloc: { broad: 30, dividend: 25, equity: 20, bond: 15, gold: 10 },
      maxSingle: 20,
      maxIndustry: 35,
      dd1: 15,
      dd2: 25,
      maxTurnover: 30,
      motto: '先立不为清单，永远留在牌桌上；过程纪律重于短期输赢，把复利交给时间。',
      updatedAt: ''
    };
  }

  function loadCharter() {
    try {
      const raw = localStorage.getItem(CHARTER_KEY);
      if (raw) return { ...defaultCharter(), ...JSON.parse(raw) };
    } catch {}
    return defaultCharter();
  }

  function saveCharter(c) {
    c.updatedAt = new Date().toLocaleDateString('zh-CN');
    try { localStorage.setItem(CHARTER_KEY, JSON.stringify(c)); } catch {}
  }

  function loadQuizStat() {
    try {
      const raw = localStorage.getItem(QUIZ_STAT_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return { best: 0, runs: 0, lastScore: null };
  }

  function saveQuizStat(st) {
    try { localStorage.setItem(QUIZ_STAT_KEY, JSON.stringify(st)); } catch {}
  }

  let charter = loadCharter();
  let quizStat = loadQuizStat();
  let session = null;

  function startQuiz() {
    // 4 个维度各随机抽取 2 题 = 8 题全维平衡试卷
    const picked = [];
    for (let d = 0; d < 4; d++) {
      const pool = BANK.filter(q => q.dim === d).sort(() => Math.random() - 0.5);
      picked.push(...pool.slice(0, 2));
    }
    picked.sort(() => Math.random() - 0.5);
    session = { questions: picked, answers: {}, submitted: false };
  }

  function renderQuiz(headerFn, sectionFn, wrapFn, btnFn, primaryFn) {
    if (!session) startQuiz();
    const qs = session.questions;
    const answeredCnt = Object.keys(session.answers).length;
    const statLine = quizStat.runs
      ? `历史最高：${quizStat.best} 分 · 已完成 ${quizStat.runs} 场测评（${BANK.length} 题库）`
      : `每次从 ${BANK.length} 道纯投资硬核题库均衡抽取 8 题（四大能力各 2 题）`;

    let resultHtml = '';
    if (session.submitted) {
      let correct = 0;
      const dimHits = [0, 0, 0, 0];
      const dimTotals = [0, 0, 0, 0];
      qs.forEach((q, idx) => {
        dimTotals[q.dim]++;
        if (session.answers[idx] === q.ans) {
          correct++;
          dimHits[q.dim]++;
        }
      });
      const score = Math.round((correct / qs.length) * 100);
      const grade = score >= 90 ? '🏆 机构级投资定力（S 级）'
        : score >= 75 ? '🌟 稳健成熟投资者（A 级）'
        : score >= 60 ? '🟡 进阶打磨中（B 级，重点补强薄弱维度）'
        : '🔴 建议先按四阶段路线图夯实底层排雷与风控（C 级）';

      const radarRows = DIMS.map((name, i) => {
        const pct = dimTotals[i] ? Math.round((dimHits[i] / dimTotals[i]) * 100) : 0;
        return `<div style="margin-bottom:10px;">
          <div class="volume-progress-row" style="margin-bottom:5px;">
            <span>${h(name)}</span><strong>${dimHits[i]} / ${dimTotals[i]}（${pct}%）</strong>
          </div>
          <div class="volume-bar-track"><div class="volume-bar-fill" style="width:${pct}%;"></div></div>
        </div>`;
      }).join('');

      resultHtml = sectionFn('测评成绩单', `本次得分：${score} 分（答对 ${correct} / ${qs.length} 题）`,
        `<div class="highlight-box"><strong>${grade}</strong><p class="study-text" style="margin-top:6px;">下面展示你在四大核心投资能力上的实战命中率，错题已自动附带原理解析与对应精读大课链接：</p></div>
        <div style="margin:14px 0 18px;">${radarRows}</div>
        ${wrapFn(primaryFn('dojo-quiz-new', '🔄 再抽一套全新 8 题考卷') + btnFn('roadmap', '🧭 前往四阶段路线图补强') + btnFn('charter', '📜 写入我的投资宪法'))}`);
    }

    const qHtml = qs.map((q, idx) => {
      const chosen = session.answers[idx];
      const isRight = chosen === q.ans;
      const optsHtml = q.opts.map((opt, oi) => {
        let cls = 'choice-btn';
        if (session.submitted) {
          if (oi === q.ans) cls += ' selected';
          else if (oi === chosen && chosen !== q.ans) cls += ' dojo-wrong';
        } else if (oi === chosen) {
          cls += ' selected';
        }
        return `<button type="button" class="${cls}" data-study="dojo-ans/${idx}/${oi}" ${session.submitted ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${h(opt)}</button>`;
      }).join('');

      const expHtml = session.submitted
        ? `<div class="highlight-box ${isRight ? '' : 'warning'}" style="margin-top:10px;">
            <strong>${isRight ? '✅ 回答正确！' : `❌ 正确答案：${String.fromCharCode(65 + q.ans)}`}</strong>
            <p class="study-text" style="margin-top:4px;">${h(q.exp)}</p>
            <div class="kg-links-wrap" style="margin-top:8px; margin-bottom:0;">${btnFn('lesson/lesson' + q.lesson, `📖 回看第 ${q.lesson} 课深读 →`)}</div>
          </div>`
        : '';

      return `<div class="study-stop">
        <div class="info-kicker">第 ${idx + 1} / ${qs.length} 题 · ${h(DIMS[q.dim])}</div>
        <h3>${h(q.q)}</h3>
        <div class="scenario-options">${optsHtml}</div>
        ${expHtml}
      </div>`;
    }).join('');

    const footerActions = session.submitted
      ? wrapFn(primaryFn('dojo-quiz-new', '🔄 重新随机组卷（再测一次）') + btnFn('tools', '📐 打开 11 大量化工具台'))
      : wrapFn(primaryFn('dojo-quiz-submit', `交卷评分（已答 ${answeredCnt} / ${qs.length} 题）→`) + btnFn('dojo-quiz-new', '换一套题目'));

    return headerFn('quiz', '纯投资实战模拟考场', `学完 ${typeof LESSONS !== 'undefined' ? LESSONS.length : 200} 堂大课到底长进骨子里没有？随机抽取 8 道硬核真实投资情景题，一次性检验你的「商业护城河 · 财报排雷 · 量化风控 · 周期执行」四维真实战力！`, statLine) +
      resultHtml +
      sectionFn('实战考卷', session.submitted ? '逐题解析与溯源复盘' : '请凭独立判断作答（交卷后立出四维成绩单）', qHtml + footerActions);
  }

  function buildCharterMarkdown(c) {
    const a = c.alloc;
    const sum = Number(a.broad) + Number(a.dividend) + Number(a.equity) + Number(a.bond) + Number(a.gold);
    const stops = STOP_DOING_LIST.filter((_, i) => (c.stopDoing || []).includes(i));
    return [
      `# 《${c.owner || '个人'}的投资宪法（正式版）》`,
      `> 签署 / 修订日期：${c.updatedAt || new Date().toLocaleDateString('zh-CN')} ｜ 知行 · 投资认知实验室`,
      '',
      '## 第一条 · 资金性质与底线承诺',
      `- 本账户投入资金性质：**${c.horizon}**`,
      `- 永远把「留在牌桌上、不亏大钱」排在追求暴利之前。`,
      '',
      '## 第二条 · 我的能力圈白名单',
      c.circle || '（待补充）',
      '',
      '## 第三条 · 终身「不为清单」（触犯任一条即一票否决）',
      ...(stops.length ? stops.map((s, i) => `${i + 1}. ${s}`) : ['（尚未勾选不为清单）']),
      '',
      '## 第四条 · 战略资产配置基准（合计：' + sum + '%）',
      `- 全球/本土低费率宽基指数底座：**${a.broad}%**`,
      `- 高分红低波门将（水电/红利/大行）：**${a.dividend}%**`,
      `- 深度能力圈精选个股前锋：**${a.equity}%**`,
      `- 现金 / 短债 / TIPS 抗波动安全垫：**${a.bond}%**`,
      `- 黄金 / 抗通胀信用对冲资产：**${a.gold}%**`,
      '- 再平衡纪律：优先使用新增工资/分红现金流补仓低配资产，实现零摩擦逆人性再平衡。',
      '',
      '## 第五条 · 仓位硬上限与账户回撤总熔断闸',
      `- 单一标的持仓硬上限：**≤ ${c.maxSingle}%**`,
      `- 单一行业风险暴露硬上限：**≤ ${c.maxIndustry}%**`,
      `- 账户自高点回撤达 **-${c.dd1}%**：强制将总权益仓位降至 50% 以内，复盘检查；`,
      `- 账户自高点回撤达 **-${c.dd2}%**：强制降至 30% 以内并**停开新仓冷静反思至少一周**；`,
      `- 个人年度换手率自律红线：**≤ ${c.maxTurnover}%**（远离高频换手 7.1% 收益损耗）。`,
      '',
      '## 第六条 · 买前强制打卡与过程 A–E 复盘',
      '- 任何真金白银买入前，必须通过「十条防错检查清单」与量化工具实算；',
      '- 每次操作后按过程纪律打 A–E 分，绝不因坏纪律撞上好运气而沾沾自喜。',
      '',
      `> **终极座右铭**：${c.motto}`
    ].join('\n');
  }

  function renderCharter(headerFn, sectionFn, wrapFn, btnFn, primaryFn) {
    const c = charter;
    const a = c.alloc;
    const sum = Number(a.broad) + Number(a.dividend) + Number(a.equity) + Number(a.bond) + Number(a.gold);
    const sumWarn = sum === 100
      ? `✅ 当前配置合计正好 100%（权益类 ${Number(a.broad)+Number(a.dividend)+Number(a.equity)}% / 防御对冲类 ${Number(a.bond)+Number(a.gold)}%）`
      : `⚠️ 当前合计为 ${sum}%（建议微调滑块使总和恰好等于 100%）`;

    const stopsHtml = `<div class="study-checklist-list">${STOP_DOING_LIST.map((txt, i) => {
      const on = (c.stopDoing || []).includes(i);
      return `<label class="study-check-item ${on ? 'is-checked' : ''}">
        <input type="checkbox" data-charter-stop="${i}" ${on ? 'checked' : ''} />
        <div><strong>底线 ${i + 1}</strong><p>${h(txt)}</p></div>
      </label>`;
    }).join('')}</div>`;

    const allocSliders = [
      ['broad', '低费率宽基指数底座', a.broad],
      ['dividend', '高分红低波门将（水电/红利）', a.dividend],
      ['equity', '深度选股进攻前锋', a.equity],
      ['bond', '现金 / 短债 / TIPS 安全垫', a.bond],
      ['gold', '黄金 / 信用对冲资产', a.gold]
    ].map(([k, label, val]) => `<label class="control-item">
      <span class="control-top">${label}<span class="control-val"><span id="ch-val-${k}">${val}</span>%</span></span>
      <input type="range" min="0" max="80" step="5" value="${val}" data-charter-alloc="${k}" aria-label="${label}">
    </label>`).join('');

    const riskSliders = [
      ['maxSingle', '单票仓位硬上限', c.maxSingle, 5, 40, 5, '%'],
      ['maxIndustry', '单一行业暴露上限', c.maxIndustry, 15, 60, 5, '%'],
      ['dd1', '一级回撤降仓熔断线', c.dd1, 8, 25, 1, '%'],
      ['dd2', '二级回撤停手冷静线', c.dd2, 15, 35, 1, '%'],
      ['maxTurnover', '年度换手率自律红线', c.maxTurnover, 10, 100, 5, '%']
    ].map(([k, label, val, min, max, step, unit]) => `<label class="control-item">
      <span class="control-top">${label}<span class="control-val"><span id="ch-val-${k}">${val}</span>${unit}</span></span>
      <input type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-charter-num="${k}" aria-label="${label}">
    </label>`).join('');

    return headerFn('charter', '个人投资宪法生成器', '所有成熟投资者都在市场最平静时定好铁律，而不是在暴跌恐慌或暴涨狂热时临场改主意。亲手定制你的专属投资宪章，自动保存在本机，随时一键导出 Markdown 永久留存。', '成文纪律 × 物理熔断 × 终身守护') +
      sectionFn('01 · 基础承诺与能力圈白名单', '先定资金性质，画清能力圈边界',
        `<label for="ch-owner" class="study-label">签署人称呼</label>
        <input id="ch-owner" class="kg-search" type="text" data-charter-text="owner" value="${h(c.owner)}" />
        <label for="ch-horizon" class="study-label">投入资金性质与闲钱期限</label>
        <input id="ch-horizon" class="kg-search" type="text" data-charter-text="horizon" value="${h(c.horizon)}" />
        <label for="ch-circle" class="study-label">我的能力圈白名单（只买写在这里的资产）</label>
        <textarea id="ch-circle" class="note-area" data-charter-text="circle">${h(c.circle)}</textarea>
        <label for="ch-motto" class="study-label">刻在首页的个人投资座右铭</label>
        <input id="ch-motto" class="kg-search" type="text" data-charter-text="motto" value="${h(c.motto)}" />`) +
      sectionFn('02 · 终身「不为清单」', '勾选你的绝对一票否决红线', stopsHtml) +
      sectionFn('03 · 战略资产配比与回撤熔断闸', '用数字锁死配置比例与最坏情况防线',
        `<div class="controls-grid cols-2">${allocSliders}</div>
        <div class="highlight-box" id="ch-alloc-sum" style="margin:12px 0 18px;" aria-live="polite"><strong>${sumWarn}</strong></div>
        <div class="controls-grid cols-2">${riskSliders}</div>`) +
      sectionFn('04 · 正式版宪章实时预览与导出', '随时复制或下载为 Markdown 永久归档',
        `<pre id="ch-preview" class="dojo-charter-pre">${h(buildCharterMarkdown(c))}</pre>
        ${wrapFn(primaryFn('dojo-charter-export', '📥 一键导出《个人投资宪法.md》') + btnFn('dojo-charter-copy', '📋 复制宪法全文') + btnFn('checklist', '📋 去用买入检查清单') + btnFn('dojo-charter-reset', '恢复默认模板'))}`);
  }

  function updateCharterPreview() {
    const a = charter.alloc;
    const sum = Number(a.broad) + Number(a.dividend) + Number(a.equity) + Number(a.bond) + Number(a.gold);
    const sumBox = document.getElementById('ch-alloc-sum');
    if (sumBox) {
      sumBox.innerHTML = `<strong>${sum === 100
        ? `✅ 当前配置合计正好 100%（权益类 ${Number(a.broad)+Number(a.dividend)+Number(a.equity)}% / 防御对冲类 ${Number(a.bond)+Number(a.gold)}%）`
        : `⚠️ 当前合计为 ${sum}%（建议微调滑块使总和恰好等于 100%）`}</strong>`;
    }
    const pre = document.getElementById('ch-preview');
    if (pre) pre.textContent = buildCharterMarkdown(charter);
  }

  function handleInput(el) {
    if (el.dataset.charterText) {
      charter[el.dataset.charterText] = el.value;
      saveCharter(charter);
      updateCharterPreview();
      return true;
    }
    if (el.dataset.charterAlloc) {
      const k = el.dataset.charterAlloc;
      charter.alloc[k] = Number(el.value);
      const valEl = document.getElementById('ch-val-' + k);
      if (valEl) valEl.textContent = el.value;
      saveCharter(charter);
      updateCharterPreview();
      return true;
    }
    if (el.dataset.charterNum) {
      const k = el.dataset.charterNum;
      charter[k] = Number(el.value);
      const valEl = document.getElementById('ch-val-' + k);
      if (valEl) valEl.textContent = el.value;
      saveCharter(charter);
      updateCharterPreview();
      return true;
    }
    if (el.dataset.charterStop !== undefined) {
      const idx = Number(el.dataset.charterStop);
      const set = new Set(charter.stopDoing || []);
      if (el.checked) set.add(idx); else set.delete(idx);
      charter.stopDoing = [...set].sort((a, b) => a - b);
      el.closest('.study-check-item')?.classList.toggle('is-checked', el.checked);
      saveCharter(charter);
      updateCharterPreview();
      return true;
    }
    return false;
  }

  function handleClick(action, id, sub, rerender) {
    if (action === 'dojo-ans') {
      if (!session || session.submitted) return true;
      session.answers[Number(id)] = Number(sub);
      rerender();
      return true;
    }
    if (action === 'dojo-quiz-submit') {
      if (!session) return true;
      const answered = Object.keys(session.answers).length;
      if (answered < session.questions.length) {
        showToast(`还有 ${session.questions.length - answered} 题未作答，全部选完再交卷吧！`);
        return true;
      }
      session.submitted = true;
      let correct = 0;
      let wrongAdded = 0;
      session.questions.forEach((q, i) => {
        if (session.answers[i] === q.ans) {
          correct++;
          window.InvestMistakes?.resolveIfHit?.(q.id);
        } else {
          window.InvestMistakes?.record?.(q.id, session.answers[i]);
          wrongAdded++;
        }
      });
      const score = Math.round((correct / session.questions.length) * 100);
      quizStat.runs = (quizStat.runs || 0) + 1;
      quizStat.lastScore = score;
      quizStat.best = Math.max(quizStat.best || 0, score);
      saveQuizStat(quizStat);
      rerender();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast(wrongAdded ? `交卷成功！得分 ${score} 分（${wrongAdded} 道错题已自动收入错题本）` : `交卷成功！满分 ${score} 分 🏆`);
      return true;
    }
    if (action === 'dojo-quiz-new') {
      startQuiz();
      rerender();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('已随机抽取一套全新 8 题四维考卷！');
      return true;
    }
    if (action === 'dojo-charter-export') {
      const md = buildCharterMarkdown(charter);
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${charter.owner || '个人'}的投资宪法.md`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('已导出《个人投资宪法.md》！');
      return true;
    }
    if (action === 'dojo-charter-copy') {
      const md = buildCharterMarkdown(charter);
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(md).then(() => showToast('已复制《个人投资宪法》全文到剪贴板！')).catch(() => showToast('复制失败，请使用导出按钮'));
      }
      return true;
    }
    if (action === 'dojo-charter-reset') {
      charter = defaultCharter();
      saveCharter(charter);
      rerender();
      showToast('已恢复默认个人投资宪法模板');
      return true;
    }
    return false;
  }

  return { renderQuiz, renderCharter, handleInput, handleClick, getBank: () => ({ dims: DIMS, bank: BANK }), bankSize: BANK.length };
}
