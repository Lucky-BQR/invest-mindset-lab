// ==================== 全领域核心词条 ↔ 金融·经济知识体系双向桥接引擎 (v29.0) ====================
// 设计原则：100% 保留原有 24 大领域 574 个词条原文一字不删，纯增量构建：
// 1. 六大金融·经济母题透镜（跨 24 领域同构聚合）
// 2. 每个词条专属「金融·经济同构映射 / 投研实战坐标」
// 3. 574 词条 ↔ 40 卷 200 堂核心大课 ↔ 20 个实操工作台 双向直达
// 4. 跨学科词条 ↔ 纯投资金融核心词条 双向互证对照

const WIKI_FIN_THEMES = [
  { id: 'all', icon: '🌐', name: '全部母题', short: '全领域', desc: '完整浏览 24 大人类领域全部 574 个核心词条' },
  { id: 'macro', icon: '🌊', name: '宏观·货币与周期', short: '宏观与周期', desc: '央行流动性、利率汇率、通胀债务、库存产能出清与大历史周期律' },
  { id: 'moat', icon: '🏰', name: '护城河·商业与竞争', short: '护城河与商业', desc: '商业模式、定价权、规模/网络效应、产业链博弈与组织生态演化' },
  { id: 'valuation', icon: '🔍', name: '估值·财报与排雷', short: '估值与排雷', desc: '内在价值折现、三表勾稽、会计魔术穿透、信息去伪与暴雷法医识别' },
  { id: 'risk', icon: '🛡️', name: '配置·仓位与风控', short: '配置与风控', desc: '大类资产配伍、凯利与遍历性、反脆弱杠铃、衍生品套利与防清零冗余' },
  { id: 'mind', icon: '🧠', name: '泡沫·人性与心法', short: '泡沫与心性', desc: '市场先生、欲望投射、群体狂热、行为金融偏差、事上磨练与交易纪律' },
  { id: 'era', icon: '🚀', name: '科技·制度与复利底盘', short: '科技与底盘', desc: 'AI算力范式、地缘供应链、产权治理契约、超级学习与长寿精力复利' }
];

const WIKI_WORKBENCHES = {
  etflab:     { route: 'etflab',     icon: '📊', label: 'ETF与资产配置台' },
  macrolab:   { route: 'macrolab',   icon: '🌊', label: '宏观利率沙盘' },
  reportlab:  { route: 'reportlab',  icon: '🔍', label: '年报逐行拆' },
  valuation:  { route: 'valuation',  icon: '⚖️', label: '估值与买卖台' },
  stockcheck: { route: 'stockcheck', icon: '🏥', label: '单股全科体检台' },
  blowups:    { route: 'blowups',    icon: '💣', label: '16案暴雷博物馆' },
  checklist:  { route: 'checklist',  icon: '📋', label: '买前十条清单' },
  elderlog:   { route: 'elderlog',   icon: '📓', label: '埃尔德情绪日志' },
  tools:      { route: 'tools',      icon: '📐', label: '11大量化工具台' },
  blindbox:   { route: 'blindbox',   icon: '⏳', label: '15去名盲盒剧场' },
  dossiers:   { route: 'dossiers',   icon: '🧬', label: '15份十年病例' },
  industries: { route: 'industries', icon: '🧭', label: '12核心行业图鉴' },
  masters:    { route: 'masters',    icon: '🏛️', label: '8大宗师档案馆' },
  roundtable: { route: 'roundtable', icon: '🪑', label: '宗师心魔圆桌' },
  debates:    { route: 'debates',    icon: '⚖️', label: '154正反对读' },
  backtest:   { route: 'backtest',   icon: '📈', label: '回测沙盘' },
  charter:    { route: 'charter',    icon: '📜', label: '个人投资宪法' },
  antiscam:   { route: 'antiscam',   icon: '🚫', label: '10大反收割防线' },
  rules:      { route: 'rules',      icon: '📘', label: '交易规则手册' },
  world:      { route: 'world',      icon: '🌐', label: '跨学科问题探索' },
  plan:       { route: 'plan',       icon: '🧮', label: '家庭配置方案推演' }
};

// 格式: termId: [ '主母题[,副母题]', [关联大课编号...], ['工作台key'...], ['对照金融/经济词条ID'...], '金融·经济同构映射 / 投研实战坐标' ]
const WIKI_FINANCE_DATA = {
  // ==================== 1. 中医与传统医学 (30) ====================
  tcm_yinyang: ['macro,risk', [12, 38, 160], ['macrolab', 'etflab'], ['inv_allweather', 'inv_perm_portfolio'], '宏观经济与资本市场同样是寒热虚实交替的生态制约网（增长/衰退 × 通胀/通缩）；全天候与永久组合正是借股、债、金、现的生克制化对冲单一极端失衡。'],
  tcm_zangxiang: ['valuation,moat', [13, 61, 163], ['reportlab', 'stockcheck'], ['inv_dupont', 'inv_owner'], '看公司不能只盯表面产品器官，要按三张报表的“功能藏象”透视：利润表是面子，资产负债表是筋骨家底（肾精），现金流量表才是运化造血的后天脾胃。'],
  tcm_qixue: ['macro,valuation', [8, 14, 176], ['macrolab', 'reportlab'], ['inv_m2', 'inv_v20_credit_m1'], '宏观上“血/津液”是央行基础货币，“气”是实体信贷意愿与流通速度（M1）；企业层面净利润只是纸面营养，自由现金流才是真正推得动经营的气血。'],
  tcm_jingluo: ['macro,moat', [69, 82, 176], ['macrolab', 'industries'], ['inv_v20_credit_m1', 'e_moat'], '金融体系的银行间市场、社融信贷渠道与跨境清算网络就是经济体的十二正经与奇经水库；通道顺畅则流动性直达实体，经络淤塞则融资成本飙升。'],
  tcm_sanjiao: ['macro', [51, 176, 178], ['macrolab'], ['econ_liqtrap', 'inv_v20_credit_m1'], '央行宽货币（上焦）若遇中焦商业银行惜贷与居民缩表淤堵，就会演变成“上热下寒”的流动性陷阱——金融市场资金空转泛滥，实体微观企业却极度缺水。'],
  tcm_bagang: ['valuation', [16, 163, 164], ['stockcheck', 'reportlab'], ['inv_v20_ar_sop', 'inv_v20_buffett_4rule'], '买方尽调同样有“财报八纲”：辨表里（合并报表 vs 母子抵消/表外负债）、辨寒热（周期冰点 vs 景气过热）、辨虚实（纸面应收虚胖 vs 自由现金流充实）。'],
  tcm_liujing: ['macro,risk', [49, 53, 148], ['blowups', 'macrolab'], ['inv_liq_stampede', 'inv_svb_mismatch'], '金融危机如同外感病六经传变：从表层估值回调（太阳）→ 情绪亢奋破灭（阳明）→ 机构平仓摇摆（少阳）→ 流动性冻结与资产负债表衰退（太阴/少阴），截断越早伤本越轻。'],
  tcm_weiqi: ['macro,mind', [25, 148, 149], ['macrolab', 'elderlog'], ['inv_bubble_6signs', 'inv_liq_stampede'], '投机狂热泡沫恰似急性温热疫病：高杠杆与高换手最易在短期内“伤阴耗液”（抽干市场增量接盘资金），一旦流动性枯竭便会瞬间高热惊厥崩盘。'],
  tcm_junchen: ['risk', [56, 118, 197], ['etflab', 'backtest'], ['inv_formation', 'inv_v21_lynch_6type'], '与投资组合角色配伍完全同构：绝不是把十只同赛道猛药堆在一起，而是宽基/核心龙头作“君臣”主攻复利，红利/短债作“佐药”制回撤毒性，黄金/现金作“使药”调和周期。'],
  tcm_siqi: ['risk,macro', [72, 160, 197], ['etflab', 'macrolab'], ['inv_perm_portfolio', 'inv_v21_lynch_6type'], '每类资产都有鲜明的“寒热归经”：长久期成长股属温燥（喜降息宽信用）、长债属寒凉（喜通缩避险）、大宗资源与黄金走通胀经络；摸清资产药性才不会下错宏观药方。'],
  tcm_piwei: ['valuation,risk', [7, 14, 59], ['reportlab', 'plan'], ['inv_owner', 'inv_v21_div_freedom'], '对个人而言，稳定的场外职业现金流与储蓄率是投资心态不崩的“后天脾胃”；对企业而言，主营业务持续内生造血（OCF）是一切分红、回购与扩张的能量中枢。'],
  tcm_zhiweibing: ['risk,valuation', [4, 28, 138], ['checklist', 'charter'], ['inv_mos', 'inv_invest_charter'], '投资最大的亏损都在买入那一刻种下：“治未病”就是在下单前用安全边际、十条防错清单与零杠杆把致命本金损失扼杀在摇篮里，而非深套 -60% 后再求神仙救命。'],
  tcm_wuyun: ['macro', [71, 89, 177], ['macrolab'], ['h_kondratiev', 'inv_v20_kitchin_40'], '古老的宏观嵌套周期观：如同五运六气推演天地寒暑燥湿节律，经济体也受 42 个月基钦库存周期、10 年朱格拉产能周期与 60 年康波技术长波叠加牵引，顺天时者事半功倍。'],
  tcm_qingzhi: ['mind,era', [6, 11, 199], ['elderlog', 'roundtable'], ['inv_mrmarket', 'inv_v21_elder_log'], '满仓盯盘的暴怒、狂喜、焦虑与恐惧既直接摧毁身心气机，也是追涨杀跌亏损的总病根；埃尔德情绪日志就是给交易者把脉“七情内伤”的临床病历本。'],
  tcm_sizhen: ['valuation', [33, 141, 163], ['reportlab', 'blowups'], ['inv_v20_ar_sop', 'inv_v21_channel_push'], '买方草根调研与财报排雷讲究“四诊合参”：望财报三表气色、闻管理层MD&A潜台词、问上下游经销商单商真实动销、切海关报关与纳税现金流脉搏，绝不单信美化后的利润表。'],
  tcm_ziwu: ['macro,era', [25, 177, 199], ['macrolab', 'daily'], ['inv_v20_kitchin_40', 'inv_fatpitch'], '市场板块轮动与个人决策精力皆有节律：在行业无人问津的“冬夜”蓄养筹码、在景气高潮兑现，个人也应避开深夜前额叶疲惫期做冲动交易。'],
  tcm_jingfang: ['risk,valuation', [55, 157, 187], ['etflab', 'masters'], ['inv_bogle_lazy', 'inv_v21_netnet_cut'], '博格宽基三基金、格雷厄姆 Net-Net 与老唐三年估值法就像流传百年的“经方”——药味极简却直击复利本质，远胜迎合短期风口拼凑的复杂花哨“时方”量化拼盘。'],
  tcm_tanshi: ['valuation,macro', [16, 51, 140], ['blowups', 'reportlab'], ['inv_cip_prepay_hole', 'inv_re_offbs'], '企业长期不计提的逾期应收账款、积压存货与巨额商誉，恰似体内停聚的“痰湿瘀血”——最初只是经营放缓的产物，久置不化便会堵塞现金流并引爆致命减值惊雷。'],
  tcm_yingwei: ['risk', [56, 57, 135], ['etflab', 'plan'], ['inv_barbell_rho', 'inv_alloc'], '家庭财务城堡同样分“营卫二气”：应急现金与纯保障型保险是行于脉外的“卫气”（挡突发意外黑天鹅），低成本宽基与优质股权是行于脉中的“营气”（长期生息复利）。'],
  tcm_fuyang: ['macro', [51, 88, 176], ['macrolab', 'debates'], ['e_keynes_austria', 'econ_liqtrap'], '恰似宏观经济学里凯恩斯与奥地利学派的百年论战：经济萧条缩表期急需“扶阳救逆”（财政货币强刺激点火信用），过热泡沫期则需“滋阴降火”（加息缩表防虚火焚身）。'],
  tcm_qiji: ['macro,valuation', [61, 65, 179], ['reportlab', 'macrolab'], ['inv_opm', 'inv_v20_fcf_owc'], '商业运转不在静态存量而在“现金流周转升降”：采购—存货—销售—回款气机通畅（甚至负营运资本 OPM 先收款后发货），少量资本也能转出极高 ROIC。'],
  tcm_shuihuo: ['risk,mind', [30, 135, 160], ['etflab', 'charter'], ['inv_barbell_rho', 'inv_perm_portfolio'], '塔勒布杠铃策略与投资心性的东方写照：进攻端保持对时代创新的敏锐热忱（心火下温），防守端坚守极度克制的零杠杆现金底线（肾水上济），水火既济方能穿越牛熊。'],
  tcm_qijing: ['macro,risk', [68, 110, 148], ['etflab', 'macrolab'], ['inv_mos', 'inv_gold_ddri'], '奇经八脉像战略蓄洪湖泊：平时牛市看似无用（冗余现金与黄金储备），一旦十二正经遭遇流动性洪峰或股灾枯水期，立刻涵蓄溢流、补给救命本金。'],
  tcm_zhengxie: ['risk,valuation', [172, 173, 184], ['checklist', 'elderlog'], ['inv_v20_crash_sop', 'inv_v21_buy_wrong'], '持仓遇危机时完美遵循“急则治标、缓则治本”：若发现财务造假或高杠杆爆仓风险（邪实夺命）必须当机立断斩仓祛邪；若是优质龙头遇行业寒冬则安心守正气等复苏。'],
  tcm_tongbing: ['valuation', [20, 172, 184], ['stockcheck', 'valuation'], ['inv_trap', 'inv_v20_crash_sop'], '同是“股价腰斩 10 倍低 PE”，周期顶峰衰退股必须远离、而受短期外生冲击的宽护城河印钞机却可重仓（同病异治）；不同行业只要具备特许过路费病机皆可长持（异病同治）。'],
  tcm_ashi: ['valuation', [66, 139, 181], ['reportlab', 'blowups'], ['inv_double_high', 'inv_v21_mig_rate'], '财报附注里那些反常跳动的细微科目（利息收入远低于存款、在建工程进度卡死 95%、坏账迁徙率突降）就是企业造假的“阿是穴”痛点，一按下去立刻露馅。'],
  tcm_shiliao: ['risk,mind', [55, 146, 194], ['etflab', 'daily'], ['inv_bogle_lazy', 'inv_v21_fund_ac_tax'], '普通人致富不靠吃猛药博妖股，而靠“药食同源”式的日常习惯：低费率宽基与红利定投、省下每年 2% 费率摩擦，温和无痛却能养出三十年稳健财务体质。'],
  tcm_shuanghe: ['macro,risk', [24, 148, 172], ['blowups', 'macrolab'], ['inv_svb_mismatch', 'inv_v20_crash_sop'], '加息、汇率冲击、疫情与关税就像自然界常有的“风寒暑湿”外邪——正气充沛（零有息负债+充裕自由现金流）的好公司扛过去市占率更高，内虚高杠杆企业则一吹就倒。'],
  tcm_fangzheng: ['valuation,risk', [187, 197, 199], ['valuation', 'checklist'], ['inv_v21_lynch_6type', 'inv_crowding_score'], '破除主观臆测宏大叙事的良药：“有是证用是方”——只有当标的真正呈现出高净现比、高 ROIC 与极低估值拥挤度的定量“方证”，才按纪律扣动买入扳机。'],
  tcm_liuqun: ['risk', [56, 160, 197], ['etflab', 'tools'], ['inv_perm_portfolio', 'inv_v21_lynch_6type'], '如同经方用六大核心方群应对一切寒热虚实表里证候，成熟的买方工具箱也只需备齐宽基、红利现金牛、优质成长、国债现金、黄金商品与双低转债六类标准武器即可应对经济四季。'],

  // ==================== 2. 佛学与佛经 (25) ====================
  bud_sishengdi: ['mind', [6, 136, 138], ['elderlog', 'charter'], ['inv_turnover_drag', 'inv_invest_charter'], '散户亏损的“投资四圣谛”：苦（账户长期震荡亏钱）、集（病根在于贪快钱、怕踏空与确认偏见）、灭（拔除杠杆与赌性可获安宁复利）、道（严守能力圈、安全边际与投资宪法）。'],
  bud_bazhengdao: ['mind,risk', [28, 30, 138], ['charter', 'checklist'], ['inv_invest_charter', 'inv_duan_bizfirst'], '投资修行的“戒定慧”闭环：以《不为清单》与买前十条红线为“戒”（锁死下限），在暴涨暴跌噪音中坐怀不乱为“定”，穿透财报看清十年现金流本质为“慧”。'],
  bud_yuanqi: ['moat,valuation', [5, 47, 189], ['stockcheck', 'dossiers'], ['inv_v21_moat_half', 'econ_schumpeter'], '商业世界没有任何一家企业拥有永不衰败的独立“自性”：一切超额护城河皆由技术代际、渠道结构与消费者习惯等“因缘”和合而生，因缘改变时必须重算护城河半衰期。'],
  bud_sanfayin: ['macro,mind', [25, 32, 189], ['roundtable', 'debates'], ['inv_mrmarket', 'inv_v21_moat_half'], '市场行情与行业景气皆逃不出“诸行无常”，宏观与个股也无单一庄家能永久主宰（诸法无我）；认清波动与周期本是常态，才能在市场喧嚣中守住清凉定力。'],
  bud_wuyun: ['mind', [6, 36, 199], ['elderlog'], ['inv_mrmarket', 'inv_v21_elder_log'], '把盘中冲动交易拆解为五蕴慢动作：看见红绿K线（色）→ 产生刺痛或兴奋（受）→ 脑补暴富或崩盘故事（想）→ 手指冲动下单（行）；在“受”与“想”之间按下暂停键即破心魔。'],
  bud_shier: ['mind,macro', [49, 136, 148], ['elderlog', 'blowups'], ['inv_bubble_6signs', 'inv_liq_stampede'], '泡沫悲剧的十二因缘链：始于对商业本质的“无明”（不懂装懂）→ 接触暴涨神话（触/受）→ 升起贪婪渴望（爱）→ 满仓加杠杆执取（取/有）→ 终局爆仓毁灭。截断“无明”与“爱取”即断轮回。'],
  bud_weishi: ['mind', [6, 29, 199], ['elderlog', 'charter'], ['inv_disp_effect', 'inv_v21_elder_log'], '每一次侥幸赌赢妖股都会往潜意识“阿赖耶识”里种下一颗贪婪恶种，日后遇大牛市必翻倍反噬；唯有坚持只赚正道认知的钱、复盘排毒，才能净除错误交易习惯种子。'],
  bud_banruo: ['valuation,mind', [2, 14, 158], ['reportlab', 'masters'], ['inv_owner', 'inv_duan_bizfirst'], '投资里的“般若”不是预测明天涨跌的世俗小聪明，而是穿透“AI元宇宙/题材概念”等一切华丽名相标签，直指“十年后这家公司到底能不能赚回真金白银自由现金流”的终极洞察。'],
  bud_zhongguan: ['valuation,mind', [4, 32, 73], ['debates', 'valuation'], ['inv_second_level', 'inv_mos'], '顶级买方的中观二谛：既不落“实有边”（迷信白马股永远增长、无视 80 倍市盈率泡沫），也不落“断灭空”（认为股市全是赌场骗局），在承认不确定性中坚守安全边际与商业因果。'],
  bud_chan: ['mind', [32, 173, 184], ['blindbox', 'debates'], ['inv_v20_reset_swap', 'inv_second_level'], '“假设你今天空仓满手现金，现价还愿不愿意买回手里这只深套股？”——段永平与老唐的这句灵魂拷问就是投资禅宗公案，一棒击碎“等回本再卖”的成本锚定执念。'],
  bud_huayan: ['macro,system', [67, 77, 122], ['macrolab', 'world'], ['inv_us10y', 'inv_carry_unwind'], '全球金融市场恰如华严因陀罗宝珠巨网：日本央行一次微幅加息，会通过日元套息平仓瞬间映照并冲击美股科技巨头、黄金、人民币汇率与新兴市场流动性，牵一发而动全身。'],
  bud_yeli: ['mind,risk', [29, 136, 138], ['elderlog', 'charter'], ['inv_turnover_drag', 'inv_invest_charter'], '账户十年后的净值曲线，正是你过去三千个交易日所有“身口意”习惯（是否追高、是否看年报、是否频繁换手交摩擦税）累积而成的财务“业力”果报，丝毫不爽。'],
  bud_liudu: ['mind,risk', [10, 30, 157], ['charter', 'masters'], ['inv_sanhuyi_hen', 'inv_fatpitch'], '价值投资者的六度修行：正和创造价值（布施）、严守不为清单（持戒）、熬过三年熊市浮亏 -30%（忍辱）、持续深读年报（精进）、屏蔽盘中噪音（禅定）、看透生意本质（般若）。'],
  bud_wozhi: ['mind,valuation', [6, 91, 184], ['debates', 'elderlog'], ['inv_v21_buy_wrong', 'm_bayes'], '投资两大死穴：“我执”是死要面子不肯承认看错公司、亏损死扛到底；“法执”是把某一种静态指标（如低PE或过去有效的美林时钟）当成放之四海皆准的死教条，拒绝贝叶斯更新。'],
  bud_rulaizang: ['mind,era', [3, 40, 158], ['masters', 'charter'], ['inv_duan_bizfirst', 'inv_sanhuyi_hen'], '普通人不需要内幕消息或高频量化外挂才能致富——每个人本自具足“常识、耐心、本分与用闲钱买懂的好生意”这颗清净复利种子，只要拂去急功近利的尘垢就能开花结果。'],
  bud_sanguan: ['valuation,mind', [2, 4, 73], ['valuation', 'debates'], ['inv_mrmarket', 'inv_dcf'], '看股价的“空假中”三观：短期 K 线报价如幻无固定自性（空），但企业的产能、品牌与现金流规律真实运转（假），利用市场先生的虚幻报价低买高卖真实股权即是“中道”。'],
  bud_vipassana: ['mind', [10, 137, 199], ['elderlog'], ['inv_v21_elder_log', 'inv_disp_effect'], '面对大盘暴跌或踏空暴涨时修习“交易内观”：如实觉察自己心跳加速、手心出汗与想乱按买卖键的念头生灭，不评判、不跟随，等情绪浪头过去再对照事先写好的清单决策。'],
  bud_zhiguan: ['mind,valuation', [27, 163, 175], ['reportlab', 'elderlog'], ['inv_v20_watchlist', 'inv_v20_ar_sop'], '投研的“止观双运”：关掉行情软件、卸载荐股群噪音是“止”（收摄散乱心）；静下心逐行拆解十年年报自由现金流与竞争壁垒是“观”（澄明照见商业实相），缺一不可。'],
  bud_shiniutu: ['mind,era', [60, 102, 200], ['guide', 'charter'], ['inv_invest_charter', 'inv_v21_div_freedom'], '完美映射投资者从新手到宗师的心智十阶：初入市到处找代码（寻牛）→ 学财报估值（见迹/得牛）→ 在牛熊暴跌中严控贪嗔（牧牛）→ 知行合一靠股息从容生活（骑牛归家、入廛垂手）。'],
  bud_qixin: ['valuation,macro', [2, 25, 190], ['valuation', 'macrolab'], ['inv_mrmarket', 'inv_v21_tenbagger_q4'], '正如“一心开二门”，同一只股票也同时运行在两扇门里：企业内在现金流复利是沉稳渐进的“真如门”（EPS以年计），市场情绪与流动性估值波动是翻云覆雨的“生灭门”（PE以秒计）。'],
  bud_baifa: ['mind', [6, 36, 136], ['debates', 'elderlog'], ['psy_loss_aversion', 'inv_turnover_drag'], '唯识学精细拆解每个起心动念的“触、作意、受、想、思”，恰如芒格把投资误判拆解为 25 种心理倾向——把模糊的“心态不好”拆成可识别的具体认知偏差，才能精准设防。'],
  bud_jingtu: ['risk,mind', [55, 108, 146], ['etflab', 'plan'], ['inv_bogle_lazy', 'inv_rebal_bonus'], '绝大多数上班族单靠“自力”选股择时极难战胜市场；承认凡夫局限，借助国运经济增长与低费率宽基/红利指数规则化定投再平衡的“系统他力”，反而最稳妥抵达财务彼岸。'],
  bud_mandala: ['risk', [56, 100, 160], ['etflab', 'charter'], ['inv_perm_portfolio', 'inv_swensen_model'], '你的家庭资产配置架构就是一座财务“曼陀罗”：以核心人生目标与应急现金为圆心，向外对称展开权益、固收、商品黄金与跨境资产，在动荡世界中保持结构自洽与内心安定。'],
  bud_wuming: ['mind,risk', [3, 6, 148], ['antiscam', 'blowups'], ['inv_bubble_6signs', 'inv_turnover_drag'], '金融市场一切亏损的总根源皆是“无明”（越出能力圈瞎买）引发的“三毒”：牛市顶峰贪得无厌（贪）、熊市深套怨天尤人乱割肉（嗔）、轻信稳赚高息骗局（痴）。'],
  bud_fannao: ['mind,risk', [24, 29, 184], ['elderlog', 'blowups'], ['p_antifragile', 'inv_v21_buy_wrong'], '在反脆弱投资者眼中“暴跌与错题即菩提”：没有市场先生发疯暴跌的烦恼，哪来五折捡漏伟大公司的超额回报？每笔亏损只要诚实复盘写进错题本，就化作了未来十年的免死智慧。'],

  // ==================== 3. 道家与道教 (21) ====================
  tao_ziran: ['moat,mind', [2, 13, 158], ['masters', 'industries'], ['inv_duan_bizfirst', 'econ_principal'], '段永平“本分与平常心”的道家源头：尊重商业与企业的本然规律（好生意天生赚钱轻松，苦生意再怎么催熟补贴也难有自由现金流），顺应规律选马，绝不逆天强求。'],
  tao_wuwei: ['mind,risk', [10, 136, 193], ['backtest', 'masters'], ['inv_turnover_drag', 'inv_v21_grid_myth'], '投资里的“无为而无不为”正是芒格的“坐等艺术（Sit on your ass）”：砍掉做 T、追热点、频繁换手（7.8 万户实证年损 7.1%）等一切妄为折腾，只在罕见甜点球出现时重手一击。'],
  tao_fanzhe: ['macro,mind', [12, 25, 26], ['macrolab', 'valuation'], ['inv_bubble_6signs', 'inv_capex_bottom'], '“反者道之动”是周期投资与逆向布局的第一哲学总纲：高价本身就是高价的解药（引来疯狂扩产），极度悲观全行业亏损去产能的深渊，恰恰孕育着下一轮景气反转的起点。'],
  tao_qiwu: ['mind,valuation', [32, 70, 159], ['debates', 'masters'], ['inv_second_level', 'inv_v20_three_mkt'], '打破市场里“成长 vs 价值”“A股 vs 美股”的狭隘门户偏见：在终极现金流折现标尺下万物齐一，无论是高增长科技还是零增长高息煤炭，只要买价远低于未来现金流现值皆是好投资。'],
  tao_xinzhai: ['mind', [27, 137, 163], ['elderlog', 'reportlab'], ['inv_v20_watchlist', 'phi_epoche'], '阅读年报或面对大盘巨震前先修“心斋坐忘”：清空群聊小作文、券商目标价与自己的历史买入成本锚定，让大脑恢复“虚室生白”的空明状态，客观数字才会浮现真意。'],
  tao_xiaoyao: ['mind,era', [7, 37, 185], ['plan', 'charter'], ['inv_v21_div_freedom', 'inv_duan_bizfirst'], '融资加杠杆、靠短期暴涨博命的投资是“有待”（随时怕狂风停歇摔落）；用永不急用的闲钱持有年分红覆盖生活开支的优质股权，不看任何脸色与K线涨跌，才是真正的财务“逍遥无待”。'],
  tao_jingqishen: ['era,mind', [1, 30, 59], ['plan', 'elderlog'], ['lon_healthspan', 'inv_v21_div_freedom'], '个人财富大厦的“精气神”：本金储蓄与健康肉身是“精”（底盘），场外职业现金流与股息再投是“气”（动能），独立的买方认知与情绪定力是“神”（统帅），三宝充盈方能长久滚雪球。'],
  tao_neidan: ['valuation,moat', [14, 62, 64], ['reportlab', 'stockcheck'], ['inv_roic', 'inv_buyback'], '顶级企业靠内生自由现金流高效再投资与低位注销式回购（内丹自循环周天），越滚越强；而靠不停增发配股、高息举债并购续命的公司如同吞服剧毒金石“外丹”，终致暴雷。'],
  tao_taiji: ['macro,valuation', [61, 72, 100], ['macrolab', 'tools'], ['inv_dcf', 'inv_v20_kitchin_40'], '整座金融大厦同样是从“太极（未来自由现金流折现第一原理）”生出“两仪（分子企业盈利 EPS × 分母无风险利率与风险溢价 PE）”，再演化出复苏、过热、滞胀、衰退四象与百业周期。'],
  tao_ruoshui: ['mind,risk', [26, 99, 151], ['etflab', 'valuation'], ['inv_div_tr_index', 'inv_mos'], '顶级逆向价值资金“上善若水”：绝不去高估值人声鼎沸的山顶争锋，而是静静流向众人嫌弃、估值极低却现金流潺潺的“低处洼地”，靠时间复利滴水穿石。'],
  tao_xingming: ['era,risk', [30, 56, 138], ['plan', 'charter'], ['inv_invest_charter', 'lon_healthspan'], '投资必须“性命双修”：“修性”是打磨商业洞察与逆向心性，“修命”是守护家庭应急本金底线与身体健康寿命（复利公式里的年限 T）；只有心法没本金健康，或有钱无认知，皆难善终。'],
  tao_dongtian: ['risk,mind', [27, 56, 175], ['charter', 'plan'], ['inv_v20_watchlist', 'inv_perm_portfolio'], '在信息过载与市场喧嚣之外，为自己打造一座财务与精神的“洞天福地”：精简到 10 只以内的买方观察池、固若金汤的四笔钱配置与定期脱离屏幕的深度复盘仪式。'],
  tao_paoding: ['valuation,moat', [61, 163, 168], ['reportlab', 'industries'], ['inv_v20_ar_sop', 'inv_v20_toll_bridge'], '买方高手拆解 300 页年报与产业链恰如“庖丁解牛”：不和繁琐噪音硬碰硬，而是顺着三表勾稽骨缝（净现比、ROIC、负营运资本与定价权枢纽）三刀切入要害，游刃有余。'],
  tao_zhuangzhou: ['macro,mind', [73, 95, 198], ['debates', 'macrolab'], ['inv_second_level', 'inv_v21_pricing_power'], '恰合索罗斯“反身性”与凯恩斯选美博弈：市场参与者的主观预期（梦蝶）会通过资金买卖直接改变企业融资能力与真实基本面（物化），分清基本面实相与反身性幻觉方不迷失。'],
  tao_wuyong: ['risk,mind', [10, 24, 175], ['etflab', 'elderlog'], ['inv_mos', 'p_redundancy'], '账上留着的 20% 低息现金/短债在牛市里看似“浪费收益的无用之木”，但当百年一遇流动性股灾降临、遍地黄金打三折时，这笔“无用冗余”瞬间化作抄底翻盘的救命大用！'],
  tao_shouci: ['risk,mind', [31, 76, 186], ['masters', 'checklist'], ['inv_v21_klarman_8020', 'inv_mos'], '卡拉曼与格雷厄姆的绝对收益哲学正是“知雄守雌”：深谙进攻弹性之道，却主动放弃热门风口争先，永远先锁死下行清算底线与安全边际，从而立于不败之地。'],
  tao_yinfu: ['macro,risk', [9, 75, 196], ['macrolab', 'valuation'], ['inv_fatpitch', 'inv_v21_milk_cycle'], '“观天之道，执天之行”——平时静观宏观利率、产能出清与估值分位三大天机演化，绝不强行交易；一旦基本面拐点、极低估值与情绪冰点多因子共振（天人合发），果断重锤出击！'],
  tao_shouyi: ['moat,risk', [3, 158, 175], ['stockcheck', 'charter'], ['inv_duan_bizfirst', 'inv_v20_watchlist'], '无论是企业经营（聚焦单一核心主业做到极致，拒绝盲目多元化并购碎钞）还是个人持仓（抱朴守一，只重仓自己彻底看懂的少数印钞机与宽基），收敛精力才是最高复利。'],
  tao_chongqi: ['risk,macro', [38, 146, 160], ['etflab', 'backtest'], ['inv_rebal_bonus', 'inv_perm_portfolio'], '股与债、进攻成长与防守红利看似一阴一阳反向波动，通过定期“动态再平衡”让二者激荡互补（冲气以为和），反而能收获超越单一资产风险收益比的“再平衡红利”。'],
  tao_waidan: ['mind,valuation', [1, 40, 193], ['antiscam', 'masters'], ['inv_v21_grid_myth', 'inv_duan_bizfirst'], '散户最大的觉醒就是完成“从外丹到内丹的转向”：彻底放弃寻找神奇量化指标、内幕代码、做T秘籍等有毒“外丹”，转向修炼商业常识、情绪定力与场外造血的“内丹真功”。'],
  tao_xiaoguo: ['mind,risk', [22, 37, 125], ['valuation', 'charter'], ['inv_sell_pyramid', 'inv_v21_div_freedom'], '《金钱心理学》与卖出艺术的核心智慧——“知足不辱，知止不殆”：明确知道自己的财务自由够用线在哪里，在泡沫鼎盛期懂得以合理高估标准从容离场，绝不赌最后一口鱼尾。'],

  // ==================== 4. 世界宗教与神话 (19) ====================
  rel_axial: ['era,mind', [39, 100, 200], ['masters', 'world'], ['econ_principal', 'inv_duan_bizfirst'], '李录《文明、现代化、价值投资与中国》的宏大历史坐标：正如轴心时代奠定人类两千年精神底盘，现代科技与自由市场结合开启的“3.0 现代文明”是长期股市复利永续增长的底层引擎。'],
  rel_original_sin: ['mind,risk', [6, 28, 138], ['checklist', 'charter'], ['inv_invest_charter', 'psy_loss_aversion'], '行为金融学证实人类大脑出厂自带“投资原罪”（贪婪、恐惧、过度自信、锚定与盲从）；承认凡人无法靠临场自律成圣，必须靠成文的《投资宪法》与检查清单完成系统救赎。'],
  rel_theodicy: ['risk,mind', [24, 29, 35], ['debates', 'blindbox'], ['inv_invest_charter', 'inv_vol'], '市场经常出现“好公司短期暴跌、骗子庄股短期翻倍”的荒诞错位；理解短期随机性与结果不公，才能学会区分“好决策坏运气”与“坏决策好运气”，不被短期净值动摇正确体系。'],
  rel_protestant: ['era,macro', [1, 39, 185], ['plan', 'world'], ['inv_v21_div_freedom', 'law_coase_prop'], '韦伯揭示的现代资本主义复利基因：延迟满足、节俭储蓄、严守契约信用与理性记账（资本回报率核算），至今仍是优秀企业家文化与个人财富滚雪球的底层伦理基石。'],
  rel_hero_journey: ['mind,era', [38, 184, 200], ['guide', 'elderlog'], ['inv_v21_buy_wrong', 'psy_ptg'], '每位成熟投资者的成长都是一场真实“英雄之旅”：怀揣暴富梦入市（启程）→ 经历熊市深套与看错逻辑的至暗试炼（跨越深渊）→ 痛定思痛提炼出反脆弱原则（带回复利宝藏）。'],
  rel_atman: ['valuation,mind', [2, 40, 158], ['valuation', 'masters'], ['inv_dcf', 'inv_mrmarket'], '穿透“摩耶幻象”的股东本源观：分时图上跳动的红绿报价只是转瞬即逝的肉身表象，你所持有的那份“真实企业自由现金流索取权”才是与价值本体合一的不动真我。'],
  rel_tawhid: ['risk,law', [50, 148, 157], ['antiscam', 'charter'], ['inv_sanhuyi_hen', 'inv_liq_stampede'], '伊斯兰金融严禁高利贷（Riba）与纯赌博投机、强调风险共担与真实资产支撑，这与段永平/散户乙“绝不借钱融资炒股、买股票就是做实体合伙人”的反杠杆生存铁律殊途同归。'],
  rel_mysticism: ['mind', [10, 34, 175], ['elderlog', 'masters'], ['lrn_diffuse', 'inv_fatpitch'], '索罗斯的“背痛警报”与顶级买方的商业直觉并非玄学，而是十年精读上千份年报并高度专注内化后，潜意识模式识别对危险或极佳赔率发出的超快直觉共振。'],
  rel_secular: ['valuation,macro', [9, 66, 147], ['reportlab', 'backtest'], ['phil_falsify', 'inv_overfit_bias'], '投研的现代化就是一场彻底的“祛魅”：剥掉明星基金经理造神光环、技术K线玄学与宏大叙事画饼，一切回归可复核的三表自由现金流、ROIC 数据与概率证伪。'],
  rel_sufi: ['mind,era', [30, 40, 102], ['masters', 'charter'], ['psy_flow', 'inv_duan_bizfirst'], '巴菲特跳着踢踏舞去上班的境界：当研究商业与世界运转本身已经成为你纯粹热爱的心流游戏（而非痛苦熬时间换钱的工具），长期持有的耐心便不再需要咬牙硬撑。'],
  rel_talmud: ['mind,valuation', [6, 9, 138], ['debates', 'roundtable'], ['phil_inversion', 'inv_second_level'], '犹太《塔木德》“永远允许并激辩反方意见”的传统，正是本站「154 组正反双向对读」的灵魂：重仓任何标的前，必须亲自替空头写出 3 条最致命的做空理由，经得起驳难才敢下注。'],
  rel_vedanta: ['valuation,mind', [2, 25, 32], ['valuation', 'blindbox'], ['inv_mrmarket', 'inv_ev_true'], '在吠檀多视角下，二级市场的情绪溢价、会计利润粉饰与概念炒作皆如“摩耶（幻象）”；唯有剥离一切会计幻觉后的净现金与可持续真实造血力，才是究竟商业实相。'],
  rel_gita: ['mind', [29, 138, 199], ['elderlog', 'charter'], ['inv_invest_charter', 'phi_stoic'], '《薄伽梵歌》“专注行动本身，不执着行动果实”直指职业交易与投研的最高心法：你只能 100% 掌控研究深度、买点安全边际与仓位纪律（过程打 A 分），至于短期涨跌结果交给概率。'],
  rel_shaman: ['mind,macro', [41, 49, 149], ['blowups', 'antiscam'], ['inv_bubble_6signs', 'a_meme'], '哪怕在高度数字化的华尔街与现代股市，一旦进入狂热泡沫或恐慌崩盘，群体心智依然会瞬间退化回“原始部落图腾崇拜与巫术叙事”（迷信某赛道教主或神秘代码口诀），看破即免被收割。'],
  rel_grace: ['mind,era', [35, 39, 40], ['masters', 'debates'], ['m_survivor', 'inv_duan_bizfirst'], '巴菲特反复感恩的“卵巢彩票”与时代恩典：清醒认识到自己赚到的巨额复利很大程度得益于生在和平繁荣的时代与国运（Beta 恩典），而非全凭个人聪明，才能永葆谦卑不翻车。'],
  rel_gnostic: ['valuation,mind', [8, 41, 164], ['reportlab', 'antiscam'], ['econ_cantillon', 'inv_v20_buffett_4rule'], '普通人置身充满消费主义诱导、通胀稀释与卖方研报话术的“矩阵牢笼”中，唯有修得看懂货币稀释机制与企业真实资产回报的“财务灵知（Gnosis）”，才能赎回时间与人身自由。'],
  rel_prometheus: ['era,macro', [48, 52, 80], ['industries', 'dossiers'], ['h_kondratiev', 'inv_capex_fcf'], '每一轮盗取天火式的技术革命（铁路、互联网、AI大模型）都会彻底造福人类文明，但同时也会打开资本狂热过度开支与泡沫毁灭的潘多拉魔盒——算清谁真正留下自由现金流至关重要。'],
  rel_karma_yoga: ['era,mind', [7, 37, 185], ['plan', 'charter'], ['inv_v21_div_freedom', 'tao_xiaoguo'], '伊壁鸠鲁的“节制欲望即最高自由”与《金钱心理学》、散户乙心法完全一致：财务自由的门槛取决于你的日常开支欲望分母；砍掉虚荣炫耀消费，股息覆盖生活的临界点会提前十年到来！'],
  rel_sacred: ['mind,risk', [28, 138, 199], ['charter', 'elderlog'], ['inv_invest_charter', 'inv_rebal_bonus'], '把“季报复盘日、半年机械再平衡日、买前十条清单核验”设定为你不可亵渎的“神圣时间仪式”，就能把你从每天刷盘沉沦的世俗噪音时间里强行拔出来。'],

  // ==================== 5. 心理学与精神分析 (34) ====================
  psy_lacan_mirror: ['mind', [6, 35, 136], ['elderlog', 'debates'], ['inv_turnover_drag', 'm_survivor'], '牛市里顺风赚了几笔快钱的新手，极易把时代风口（Beta）在账户镜子里的投射误认为自己无所不能的“股神真我”（镜像误认），由此埋下日后重仓加杠杆毁灭的祸根。'],
  psy_lacan_rsi: ['macro,mind', [8, 53, 73], ['macrolab', 'blowups'], ['inv_liq_stampede', 'inv_ev_true'], '金融市场同时运行在拉康三界：题材故事与K线幻想属于“想象界”，货币法币、财报准则与期权合约属于“象征界”，而能源物理硬约束、现金流枯竭挤兑则是瞬间击穿一切幻象的残酷“实在界”！'],
  psy_lacan_other: ['mind', [40, 41, 198], ['roundtable', 'elderlog'], ['inv_mrmarket', 'inv_v21_pricing_power'], '巴菲特强调的“内部记分牌”正是对抗金融“大他者”（排名考核、媒体热榜、亲友攀比凝视）的解药；基金经理明知泡沫还抱团追高，正是被行业相对排名这个大他者绑架。'],
  psy_lacan_objet_a: ['mind', [25, 49, 153], ['antiscam', 'blowups'], ['inv_bubble_6signs', 'inv_qdii_prem_trap'], '永远画在明天的“颠覆式商业大饼 / 下一只十倍妖股”就是资本市场的“对象 a”：只要业绩还没证伪，匮乏空白就能激发无限想象溢价；一旦业绩落地兑现，魔力瞬间消失暴跌（利好出尽）。'],
  psy_jung_collective: ['mind,macro', [41, 49, 149], ['blowups', 'debates'], ['inv_bubble_6signs', 'a_meme'], '从 1637 郁金香、1720 南海泡沫到 2000 科网与当代题材狂潮，技术外衣变了四百年，但人类在泡沫与崩盘中反复上演的“淘金英雄、救世教主、末日逃亡”集体无意识原型分毫未改。'],
  psy_jung_shadow: ['mind', [6, 29, 199], ['elderlog', 'roundtable'], ['inv_v21_elder_log', 'inv_disp_effect'], '市场是最诚实的心理照妖镜：平时在生活里被压抑的贪婪、赌性、傲慢与匮乏恐惧（阴影），一旦进入匿名鼠标点击的交易账户就会全面接管行为；直面并记录阴影才是风控起点。'],
  psy_jung_anima: ['mind,valuation', [17, 66, 164], ['reportlab', 'blowups'], ['inv_duan_bizfirst', 'lin_euphemism'], '上市公司精美的 ESG 报告、发布会演讲与公关人设只是它的“人格面具（Persona）”；穿透附注关联交易、高管天价薪酬减持与熊市裁员吃相，才能看清管理层真实的商业底色。'],
  psy_jung_individuation: ['mind,era', [40, 138, 200], ['charter', 'masters'], ['inv_invest_charter', 'inv_duan_bizfirst'], '投资修行的终局就是一场“财务自性化”：彻底告别抄作业、听大V带单与盲从主流机构，结合自己的性格耐受度、现金流与能力圈，长出独属于你自己的《个人投资宪法》。'],
  psy_freud_id: ['mind,risk', [6, 28, 138], ['checklist', 'elderlog'], ['inv_invest_charter', 'inv_turnover_drag'], '交易时“本我”喊着满仓梭哈暴富，“超我”在亏钱后严苛自责内耗，唯有靠事前成文的仓位铁律、买前十条清单与客观概率思维，才能扶助理性“自我”稳坐驾驶舱。'],
  psy_freud_defense: ['mind', [6, 22, 173], ['elderlog', 'roundtable'], ['inv_disp_effect', 'inv_v20_reset_swap'], '散户深套后最致命的心理防御机制：“合理化”——本来是冲着短线投机追高被套，跌了 40% 后不肯认错，自动改口骗自己“我是做长期价值投资等分红”，把浅套生生熬成退市归零。'],
  psy_freud_transfer: ['mind', [41, 136, 199], ['antiscam', 'elderlog'], ['inv_turnover_drag', 'inv_v21_elder_log'], '把明星基金经理或财经大V理想化为全知全能的“慈父救世主”（移情），一旦回撤又由爱生恨割在最低点，并在每一轮牛市末端重复高位接盘（强迫性重复），唯有独立记账复盘可破。'],
  psy_attachment: ['mind,risk', [11, 56, 199], ['plan', 'elderlog'], ['inv_alloc', 'inv_v21_div_freedom'], '财务上的“焦虑型依恋”表现为一天看二十遍账户、涨跌 2% 就心慌乱动；“回避型”则是深套后装死不敢看年报。唯有预留足额应急现金（安全基地）才能建立健康的“安全型持仓心态”。'],
  psy_loss_aversion: ['mind', [6, 137, 173], ['valuation', 'elderlog'], ['inv_disp_effect', 'inv_v20_reset_swap'], '卡尼曼前景理论揭示的行为金融头号杀手：因亏 100 元的痛苦是赚 100 元快乐的 2 倍，散户普遍患上“拿不住翻倍牛股（涨 15% 就跑）、却死抱恶化烂股等回本”的处置效应。'],
  psy_social_proof: ['mind', [6, 26, 41], ['debates', 'antiscam'], ['inv_bubble_6signs', 'inv_second_level'], '芒格人类误判心理学核心双煞：在街头过马路“看大家往哪走”能保命，但在股市里“大家都抢日光基”恰恰是筹码最昂贵、潜在接盘侠耗尽的泡沫顶部；买入后更需达尔文反证法破除确认偏见。'],
  psy_dopamine: ['mind', [10, 136, 193], ['antiscam', 'elderlog'], ['inv_turnover_drag', 'inv_v21_grid_myth'], '为什么短线盯盘、做T和期权末日轮像老虎机一样让人戒不掉？因为随机不确定的涨跌跳动会引爆最高强度的多巴胺奖赏预测误差；而真正赚钱的长期价值复利恰恰是枯燥无多巴胺的。'],
  psy_flow: ['mind,era', [3, 40, 172], ['blindbox', 'masters'], ['inv_duan_bizfirst', 'inv_v20_reset_swap'], '连续熊市阴跌最易诱发投资者的“习得性无助”（在黎明前彻底绝望销户，错失随后整轮牛市）；而在自己真正热爱的能力圈里深研商业案例，则能进入不知疲倦的投研“心流”。'],
  psy_jouissance: ['mind', [50, 136, 148], ['elderlog', 'blowups'], ['inv_liq_stampede', 'inv_sellput_52'], '拉康“享乐（带着毁灭痛感的强迫快感）”精准解释了为什么赌徒型交易者在爆仓边缘反复满融豪赌：他们潜意识追逐的早已不是稳健赚钱，而是生死一线肾上腺素飙升的自毁式刺激。'],
  psy_signifier: ['valuation,mind', [20, 49, 109], ['debates', 'reportlab'], ['inv_pe_trap3', 'inv_dcf'], '资本市场的概念能指链（从“互联网+”到“元宇宙”再到“AI赋能”）会无限滑动炒作，唯有把“可持续自由现金流折现”设为不可动摇的“意义缝合点”，才不会被空洞题材卷走本金。'],
  psy_nomdupere: ['risk,mind', [28, 138, 145], ['charter', 'checklist'], ['inv_invest_charter', 'inv_kelly_half'], '《个人投资宪法》与仓位上限就是你账户里的“象征秩序边界（父亲之名）”：它冷酷地执行象征阉割——告诉你“不可能既要满仓暴利、又要零回撤、还要随时提现”，守住边界才不会坠入疯狂。'],
  psy_adler_sep: ['mind', [11, 40, 199], ['roundtable', 'elderlog'], ['inv_mrmarket', 'phi_stoic'], '第 11 课阿德勒投资心态基石：明天市场先生报什么价、邻居买妖股赚了多少，那是市场和他人的课题；企业三年后赚多少真钱、我买得便不便宜、仓位睡不睡得着，才是唯一属于我的课题！'],
  psy_dissonance: ['mind,valuation', [6, 184, 199], ['elderlog', 'debates'], ['inv_v21_buy_wrong', 'inv_disp_effect'], '重仓股财报爆出危险红灯（净现比转负、单商动销恶化）时大脑会极度认知失调；普通人选择“编理由替管理层洗地”，顶级买方选择诚实改写行动——承认看错、果断纠错离场。'],
  psy_spotlight: ['mind', [11, 26, 184], ['roundtable', 'elderlog'], ['inv_v21_buy_wrong', 'inv_second_level'], '很多人不敢止损认错、或不敢在众人嘲笑的冷门底部逆向买入，是因为高估了旁人对自己盈亏的关注（聚光灯错觉）；放下“怕被人笑话”的面子包袱，投资动作瞬间清爽理性。'],
  psy_pygmalion: ['macro,mind', [51, 73, 162], ['macrolab', 'blowups'], ['inv_svb_mismatch', 'econ_liqtrap'], '宏观经济与银行挤兑中最典型的自我实现预言：当所有人预期房价/物价下跌而推迟消费，通缩便真的降临；当储户预期硅谷银行会倒闭而手机提款，48 小时内健康流动性也瞬间枯竭。'],
  psy_anchoring: ['mind,valuation', [6, 137, 173], ['valuation', 'debates'], ['inv_disp_effect', 'inv_v20_reset_swap'], '从 300 元跌到 100 元绝不代表“便宜了”（那只是大脑被历史 52 周高点死死锚定）！若公司真实内在价值只值 40 元，100 元买入照样再亏 60%；估值永远只锚定未来自由现金流。'],
  psy_halo: ['valuation,mind', [33, 52, 114], ['blowups', 'dossiers'], ['inv_goodwill_moat', 'inv_trap'], '因为创始人是名校天才、或公司曾造出爆款硬件（光环效应），就自动脑补它跨界造车、搞多元化并购也一定赚大钱——乐视生态与无数伟大科技股买在 100 倍 PE 惨套十余年皆源于此。'],
  psy_ptg: ['mind,era', [29, 38, 184], ['elderlog', 'masters'], ['inv_v21_buy_wrong', 'p_antifragile'], '达利欧“痛苦 + 反思 = 进步”的心理学原型：一次刻骨铭心的回撤或看错，若没有摧毁本金（未加杠杆）且经过逐笔拆解重构，就会催化出免疫力倍增的“投资创伤后成长（PTG）”。'],
  psy_dunning: ['mind,risk', [3, 6, 136], ['quiz', 'checklist'], ['inv_turnover_drag', 'phil_inversion'], '牛市刚开户连财报三表都没读过的新手最敢满仓融资荐股（愚昧之山巅）；真正读透两百份年报与四百年崩盘史的老手，反而对市场充满敬畏、死守能力圈与安全边际。'],
  psy_zeigarnik: ['mind,risk', [28, 175, 199], ['elderlog', 'checklist'], ['inv_v20_watchlist', 'inv_v21_elder_log'], '悬而未决的持仓疑问会在大脑后台日夜耗电引发失眠乱操作；把“什么价格分批买、出现什么证伪条件立刻卖”白纸黑字写进观察池与埃尔德左页日志，大脑立刻卸载焦虑后台。'],
  psy_ego_dep: ['mind', [10, 137, 199], ['elderlog', 'charter'], ['inv_invest_charter', 'inv_turnover_drag'], '为什么白天盯盘四小时的人最容易在尾盘追高杀跌？因为高频盯盘耗尽了前额叶自控电量（决策疲劳）！把买卖决策留在周末精力充沛的非交易时段写死，盘中只做机械执行。'],
  psy_inner_child: ['mind,era', [11, 37, 101], ['elderlog', 'plan'], ['inv_v21_div_freedom', 'inv_invest_charter'], '《金钱心理学》深刻指出：早年极度匮乏感会让人成年后要么病态不敢花一分钱、要么急于靠高倍投机暴富证明自己；看清原生金钱脚本并温柔和解，才能拥有平静的长期财富观。'],
  psy_proj_ident: ['mind', [41, 49, 149], ['debates', 'blowups'], ['inv_bubble_6signs', 'a_meme'], '在泡沫狂欢群里，抱团多头把暴富幻觉投射给上市公司与卖方分析师，管理层在狂热股价激励下也真的去激进高价并购扩产迎合市场幻想——多方互相喂养幻觉直至泡沫炸裂。'],
  psy_compulsion: ['mind', [29, 136, 199], ['elderlog'], ['inv_v21_elder_log', 'inv_v21_buy_wrong'], '为什么有人十年经历了三轮牛熊，每次都在同一种题材妖股高潮期重仓接最后一棒？只要没把亏损模式拉到埃尔德复盘日志的灯光下彻底解剖，无意识的“强迫性重复”就会重演一辈子。'],
  psy_transference: ['mind', [41, 107, 164], ['masters', 'antiscam'], ['inv_v20_buffett_4rule', 'law_fiduciary'], '对明星基金经理、百亿私募或大V产生“权威移情”就会放弃独立尽调核查；记住即便巴菲特也有德克斯特鞋业与卡夫亨氏错题，永远只信经过自己交叉验证的商业逻辑与现金流数字。'],
  psy_lacan_desire: ['mind,moat', [41, 149, 168], ['debates', 'industries'], ['inv_v20_lux_labor', 'inv_bubble_6signs'], '一面看透顶奢商业模式（爱马仕卖的正是大他者阶层凝视下的符号欲望，拥有极致定价权），一面看破股市泡沫（别为了买周围人朋友圈都在晒的“性感热门股”而拿真金白银买单）。'],

  // ==================== 6. 东西方哲学与逻辑 (29) ====================
  phil_first_principles: ['valuation,moat', [2, 19, 158], ['valuation', 'masters'], ['inv_dcf', 'inv_duan_bizfirst'], '穿透一切金融术语包装的投资第一性原理只有两条：① 买股票就是买公司；② 一家公司值多少钱，唯一取决于它未来生命周期能产生的自由现金流折现总和，与市场怎么炒无关。'],
  phil_plato_cave: ['valuation,mind', [2, 4, 14], ['valuation', 'blindbox'], ['inv_mrmarket', 'inv_owner'], '二级市场每天闪烁的分时图、K线均线与媒体热点标题，只是洞穴石壁上晃动的“影子”；走出洞穴直视企业十年商业模式、竞争壁垒与真实自由现金流，才是看见价值的“太阳理型”。'],
  phil_kant: ['mind,valuation', [9, 61, 73], ['reportlab', 'debates'], ['phil_falsify', 'inv_pe_trap3'], '会计报表从来不是未经加工的“企业物自体”，而是经过会计准则（折旧年限、坏账计提、研发资本化）这副先验滤镜渲染出的现象；懂会计滤镜的扭曲边界，才不会被纸面利润欺骗。'],
  phil_hegel: ['macro,moat', [47, 73, 198], ['debates', 'macrolab'], ['inv_v21_pricing_power', 'econ_schumpeter'], '市场风格与产业演进遵循“正—反—合”辩证螺旋：如 A 股从游资题材（正）→ 核心资产极致抱团泡沫（反）→ 兼顾自由现金流分红与理性估值的买方新范式（合），切忌线性外推单一阶段。'],
  phil_nietzsche: ['mind,era', [26, 40, 138], ['charter', 'roundtable'], ['inv_invest_charter', 'inv_duan_bizfirst'], '当市场暴跌、旧信仰崩塌、众人陷入金融虚无主义时，真正的独立买方不随波逐流，而是凭内部记分牌建立自己的价值尺度——每一笔投资都要经得起“重来一百次也依然这样选”的检验。'],
  phil_heidegger: ['mind,era', [1, 30, 41], ['charter', 'plan'], ['inv_v21_div_freedom', 'lon_healthspan'], '散户盲目跟风炒作正是沉沦在海德格尔所说的“常人（大家都这么买）”麻木状态中；清醒意识到人生时间与健康复利年限的有限性（向死而生），才会珍惜本金、让财富真正服务本真生活。'],
  phil_sartre: ['mind,risk', [29, 138, 199], ['elderlog', 'charter'], ['inv_invest_charter', 'inv_v21_elder_log'], '市场上没有任何人拿枪逼你追高或加杠杆——“存在先于本质”意味着你必须为自己每一次按下买入/卖出键负 100% 的绝对责任，彻底戒掉怪大盘、怪政策、怪研报的受害者心态。'],
  phil_wittgenstein: ['valuation,mind', [3, 9, 164], ['reportlab', 'checklist'], ['inv_duan_bizfirst', 'lin_euphemism'], '能力圈铁律的哲学表达：“凡是能看懂商业模式与十年现金流的，都能用大白话算清楚；凡是算不清、看不懂的（圈外黑箱），必当保持沉默、坚决不投！”'],
  phil_foucault: ['mind,macro', [41, 116, 198], ['debates', 'antiscam'], ['inv_v21_pricing_power', 'inv_index_trap'], '华尔街与公募机构的季度相对排名考核、基准指数权重与卖方评级话语体系，就是一座隐形的“全景敞视规训监狱”——个人投资者最大的优势恰恰是不受短期排名规训、拥有跨周期耐心！'],
  phil_wangyangming: ['mind', [30, 78, 138], ['elderlog', 'charter'], ['phi_yangming_zhixing', 'inv_invest_charter'], '本站「知行认知」命名之魂：嘴上背熟“别人恐惧我贪婪”，真遇熊市跌 30% 却吓得割肉，在阳明先生看来就是“一分也没真知”；唯有把商业认知长成真金白银里的从容定力，方为知行合一。'],
  phil_inversion: ['risk,mind', [6, 28, 148], ['checklist', 'blowups'], ['inv_mos', 'inv_double_high'], '芒格一生最爱的思维铁锤：“如果我知道自己会在哪里死去，我就永远不去那个地方。”先封死高杠杆、存贷双高造假、高溢价追热、越出能力圈四条死路，剩下的自然是长期复利。'],
  phil_razors: ['valuation,mind', [9, 55, 164], ['checklist', 'reportlab'], ['inv_bogle_lazy', 'inv_v20_ar_sop'], '投研三大剃刀：奥卡姆剃刀（商业模式越简单越赚钱，需要十页PPT才绕明白的架构多半藏雷）；汉隆剃刀（别把管理层平庸瞎并购脑补成深谋远虑）；切斯特顿栅栏（废除风控红线前先想当初为何立它）。'],
  phil_falsify: ['valuation,risk', [9, 29, 147], ['elderlog', 'backtest'], ['inv_overfit_bias', 'inv_v21_elder_log'], '波普尔科学哲学在买方实战的直接落地：任何一笔买入逻辑若写不出“未来出现哪两个客观数据证明我看错了、必须无条件卖出”（可证伪条件），那就不是投资逻辑，而是盲目信仰！'],
  phi_stoic: ['mind,risk', [11, 29, 138], ['elderlog', 'charter'], ['psy_adler_sep', 'inv_invest_charter'], '斯多葛控制二分法是穿越熊市的最强防弹衣：明天美联储加不加息、大盘跌不跌停 100% 不可控（零内耗接纳）；我的仓位配比、买价安全边际、现金冗余与是否读书复盘 100% 可控（全力聚焦）。'],
  phi_hume: ['risk,macro', [24, 35, 147], ['backtest', 'blowups'], ['math_pareto_tail', 'inv_overfit_bias'], '塔勒布《黑天鹅》的哲学源头：“过去 1000 天房价/美股只涨不跌”绝不能在逻辑上证明第 1001 天不会崩盘（如 2008 次贷与 LTCM 覆灭）；敬畏归纳法的脆弱性，永远保留防黑天鹅冗余。'],
  phi_spinoza: ['macro,mind', [12, 38, 86], ['macrolab', 'masters'], ['inv_m2', 'e_cycle'], '达利欧《原则》视经济与市场为精密运转的自然机器：周期盛衰、债务出清与均值回归不是在针对谁，而是如同万有引力般的客观法则；不抱怨市场、认识并顺应经济必然性即是投资自由。'],
  phi_epoche: ['valuation,mind', [27, 163, 173], ['blindbox', 'reportlab'], ['inv_v20_reset_swap', 'inv_v20_ar_sop'], '本站「15 去名盲盒剧场」正是现象学“悬置（Epoché）”训练：把公司的明星名字、历史光环和舆论标签全部括起来隐去，强迫你纯粹回到毛利率、净现比、ROIC 与估值本身做客观判断。'],
  phi_aristotle4: ['moat,valuation', [13, 61, 158], ['stockcheck', 'industries'], ['inv_duan_bizfirst', 'inv_dupont'], '用“四因说”彻底解剖一家企业：质料因（核心资产、技术专利与供应链）、形式因（商业模式与收费机制）、动力因（企业家文化与激励相容制度）、目的因（真实解决的用户刚需与自由现金流）。'],
  phi_descartes: ['valuation,mind', [9, 141, 164], ['reportlab', 'blowups'], ['inv_v20_ar_sop', 'inv_owner'], '面对卖方研报一致吹捧的“十倍白马”，启动笛卡尔式普遍怀疑：把未经核实的行业预测与调整后Non-GAAP利润全部推倒，只留下真金白银入账的经营现金流与完税分红作为不可怀疑的支点！'],
  phi_utilitarian: ['moat,mind', [17, 138, 158], ['masters', 'charter'], ['inv_duan_bizfirst', 'law_fiduciary'], '为什么段永平说企业文化“本分”比聪明更重要？纯功利算计型管理层在利益足够大时可能造假掏空小股东；而严守康德义务论底线（绝不作恶、把用户与股东当目的而非韭菜手段）的公司才配十年重仓。'],
  phi_strawman: ['mind,valuation', [9, 32, 138], ['debates'], ['inv_second_level', 'm_bayes'], '多空辩论中最忌“稻草人谬误”（把谨慎派提示高估值风险歪曲成“看空国运”）与“滑坡谬误”（单季增速放缓 5% 就宣称公司即将破产归零）；锁定真实前提与边际数据才能理性定价。'],
  phi_rawls: ['risk,law', [56, 160, 165], ['etflab', 'plan'], ['inv_perm_portfolio', 'inv_v20_esop_test'], '用罗尔斯“无知之幕”设计家庭资产配置：假设你完全不知道未来十年是恶性通胀、长期通缩、科技繁荣还是地缘衰退，你设计出的全天候/永久组合才真正具备穿越未知的公平鲁棒性！'],
  phi_popper_open: ['mind,risk', [29, 38, 91], ['debates', 'elderlog'], ['inv_second_level', 'inv_v21_buy_wrong'], '优秀的投研体系与伟大企业（如微软纳德拉转型）都是“开放可错系统”：欢迎反面做空证据挑战、承认一切判断皆为待修正概率；封闭一言堂、听不得半句逆耳真话的组织与投资者离崩塌不远。'],
  phi_zhuang_ming: ['valuation', [55, 116, 154], ['reportlab', 'etflab'], ['inv_index_trap', 'inv_reits_irr'], '金融防坑必做“名实之辩”：名叫“人工智能宽基”可能重仓 65% 单一周期芯片（名实不副）；名叫“高分派率公募REITs”可能实质是特许经营权到期归零的本金返还；永远穿透名称查底层资产之“实”。'],
  phi_camus: ['mind,era', [30, 102, 199], ['elderlog', 'charter'], ['inv_v21_elder_log', 'inv_invest_charter'], '市场永远在牛熊泡沫与萧条间周而复始滚落，没有一劳永逸的终局；但清醒的投资者如幸福的西西弗斯——享受每天阅读商业史、记录日志、见证认知一点点精进的攀登过程本身。'],
  phi_yangming_zhixing: ['mind,risk', [28, 78, 199], ['elderlog', 'checklist'], ['inv_invest_charter', 'inv_v21_elder_log'], '投资就是最硬核的“事上磨练”道场：顺风牛市里人人像大师，唯有在真金白银回撤 25% 或众人晒单暴富的灼热红尘压力下，依然按纪律执行清单与定投，才算把认知炼成了真知。'],
  phi_wittgenstein_limit: ['valuation,mind', [3, 66, 164], ['checklist', 'reportlab'], ['inv_duan_bizfirst', 'lin_euphemism'], '你掌握的财务与商业概念精确度，直接决定了你能看清的财富世界边界：分不清“会计商誉与经济商誉”“波动率与永久性损失”“折旧与维护性CapEx”的人，看到的股市只能是一团混沌赌局。'],
  phi_kierkegaard_leap: ['risk,mind', [26, 91, 114], ['blindbox', 'valuation'], ['inv_fatpitch', 'm_bayes'], '任何商业投资都不可能等 100% 迷雾散尽（届时价格早已翻了三倍）；在用 80/20 法则查清核心底线并留足巨厚安全边际后，于市场最恐慌处怀着清醒责任感扣动扳机，即是理性的“买方之跃”。'],
  phi_handover: ['era,moat', [17, 101, 110], ['masters', 'plan'], ['law_trust', 'inv_duan_bizfirst'], '直接对应第 101/110 课巴菲特谢幕书与家族传承智慧：考察老牌企业必看接班人梯队与制度文化交棒是否平稳；个人财富传承亦当在头脑最清明时用极简宽基/信托机制与良好家风完成交接。'],

  // ==================== 7. 易学、象数与东方哲学 (14) ====================
  yj_sanyi: ['macro,valuation', [2, 12, 100], ['valuation', 'macrolab'], ['inv_dcf', 'inv_duan_bizfirst'], '投资大道完美契合“易之三义”：股价情绪、产业技术与宏观政策时刻在变（变易）；但“买股票就是买公司、价值等于未来自由现金流折现、人性贪婪恐惧”永恒不变（不易）；抓住不易，投资便归于至简（简易）。'],
  yj_shiweide: ['risk,mind', [21, 25, 197], ['valuation', 'checklist'], ['inv_crowding_score', 'inv_duan_bizfirst'], '买方出手的“时·位·德”三才铁律：当下处于行业周期与估值拥挤度的什么时机（时）？标的在产业链生态位与你组合阵型里处什么位置（位）？你对该生意的认知深度与闲钱定力配不配得上重仓（德）？'],
  yj_wujibifan: ['macro,mind', [25, 26, 196], ['macrolab', 'valuation'], ['inv_bubble_6signs', 'inv_v21_milk_cycle'], '周期股与市场情绪的剥复法则：全行业连亏四年、后备产能杀尽的至暗“剥卦”尽头，恰是供需反转“一阳来复”的黄金买点；而日光基频现、PE 百倍的极盛顶峰，早已有衰退之阴（姤卦）悄然潜伏。'],
  yj_tiyong: ['valuation,risk', [1, 55, 193], ['etflab', 'tools'], ['inv_duan_bizfirst', 'inv_v21_grid_myth'], '投资必须严辨“体用”：看懂企业商业模式、创造自由现金流与大类资产配置是“体”（根基）；ETF定投、双低转债、期权备兑只是辅助执行的“用”（工具）。若底层买的是垃圾资产（体弱），再花哨的网格做T之“用”也必亏。'],
  yj_hetu: ['risk,valuation', [61, 160, 200], ['etflab', 'reportlab'], ['inv_perm_portfolio', 'inv_dupont'], '河图主结构均衡之“体”（如同资产负债表与永久组合 25%×4 的对称防御底盘），洛书主动态流转之“用”（如同现金流量表周转与随估值偏离动态再平衡），静守结构、动顺现金流。'],
  yj_ganzhi: ['macro', [86, 89, 177], ['macrolab'], ['h_kondratiev', 'inv_v20_kitchin_40'], '六十甲子与 50–60 年康德拉季耶夫技术长波（康波：春生复苏→夏长繁荣→秋收衰退→冬藏萧条）惊人呼应；认清自己人生所处的宏观大甲子季节，绝不在周期寒冬末期盲目加杠杆扩产。'],
  yj_shengke: ['macro,risk', [67, 72, 160], ['macrolab', 'etflab'], ['inv_us10y', 'inv_allweather'], '大类资产间存在精密的“生克制化”：通胀生加息、加息克高估值长久期股债、衰退又克大宗商品而生国债牛市；单押一类资产如同五行偏枯，唯有多资产相生相克方能稳态长青。'],
  yj_changsheng: ['moat,valuation', [82, 189, 197], ['industries', 'valuation'], ['inv_v21_lynch_6type', 'inv_v21_moat_half'], '企业与行业皆逃不开“十二长生”生命周期（萌芽胎养 → 快速成长冠带临官 → 成熟巅峰帝旺 → 饱和衰病墓绝）；彼得·林奇强调一旦快速成长股步入“帝旺转衰”，必须立刻切换估值尺果断落袋！'],
  yj_xiangshu: ['valuation,risk', [19, 147, 163], ['reportlab', 'tools'], ['inv_v20_buffett_4rule', 'inv_duan_bizfirst'], '顶级买方必须“象数与义理双修”：既要用硬核定量数据算清 ROIC、净现比、EPV 地板与赔率（象数派），又要用商业常识洞察管理层品格文化与用户真实痛点（义理派），偏废其一必踩坑。'],
  yj_qiankun: ['risk,mind', [31, 135, 180], ['charter', 'etflab'], ['inv_barbell_rho', 'inv_formation'], '投资组合的乾坤之道：坤卦“厚德载物”是 75%–80% 现金、国债、宽基与红利现金牛构筑的不败大地底盘；乾卦“自强不息”是用 15%–20% 仓位锐意追踪时代顶尖科技与商业创新，守坤方能行乾。'],
  yj_qian: ['mind,risk', [6, 76, 186], ['checklist', 'masters'], ['inv_mos', 'inv_v21_klarman_8020'], '为什么《周易》唯有“谦卦”六爻皆吉？在充满黑天鹅的金融市场里，承认自己认知有限、预测会错（谦卑），因此在估值上打五折留足安全边际、在仓位上绝不融资满赌，无论牛熊六个阶段皆能平安获吉！'],
  yj_jiji: ['mind,moat', [44, 102, 189], ['dossiers', 'masters'], ['inv_v21_moat_half', 'inv_invest_charter'], '商业史上当一家巨头登上全球市值第一、媒体高呼“完美无敌（既济卦）”时，往往正是傲慢僵化与护城河衰减的起点；而像亚马逊坚持“永远是创业第一天（未济卦）”的企业与终身学习者，反而生生不息。'],
  yj_sancai: ['macro,moat', [39, 85, 190], ['industries', 'macrolab'], ['inv_v21_tenbagger_q4', 'inv_duan_bizfirst'], '十年十倍股诞生的“天地人三才共振”：天时（宏观时代大势与技术渗透率爆发期）× 地利（宽阔赛道、极佳供需格局与高转换成本生态位）× 人和（本分卓越的管理层与激励相容机制）。'],
  yj_jizhe: ['valuation,macro', [66, 149, 176], ['reportlab', 'blowups'], ['inv_v20_fcf_owc', 'inv_bubble_6signs'], '“知几其神乎”正是买方领先指标艺术：不等公司暴雷退市或泡沫崩盘才后知后觉，而是从运营资本 OWC 异动、单商动销背离、存贷双高苗头或 ERP 跌破 10% 分位等微弱“先几”中从容撤离或布局。'],

  // ==================== 8. 营养、代谢与长寿医学 (20) ====================
  lon_healthspan: ['era,risk', [1, 30, 60], ['plan', 'charter'], ['m_comp', 'inv_v21_div_freedom'], '复利公式 FV = P × (1+r)^T 里威力最大的变量是指数项“时间 T”：巴菲特 99% 的财富在 50 岁后滚出；守护 80 岁仍头脑清醒、行动自如的“健康寿命”，就是直接拉长你人生复利机器的运行年限！'],
  lon_insulin: ['macro,valuation', [51, 88, 176], ['macrolab', 'reportlab'], ['econ_liqtrap', 'inv_roic_wacc'], '长期靠央行大水漫灌或高额补贴刺激经济/企业，恰似长期高糖饮食引发“胰岛素抵抗”：起初一点信贷就能拉动高增长，到后期边际债务效率暴跌（ROIC < WACC），只留下沉重债务脂肪与增长疲态。'],
  lon_zone2: ['risk,mind', [1, 55, 146], ['etflab', 'guide'], ['inv_bogle_lazy', 'm_comp'], '宽基与红利低波长期定投就是财富界的“Zone 2 二区有氧”：心率平稳不刺激、从不让人一夜暴富喘不上气，但长期坚持却在底层悄然增厚现金流“线粒体底座”，跑赢 90% 冲刺拉伤的投机客。'],
  lon_vo2max: ['valuation,risk', [14, 15, 162], ['stockcheck', 'reportlab'], ['inv_roic', 'inv_owner'], '正如 VO2 Max（最大摄氧量）是预测人类极限存活率的第一硬核生理指标，“自由现金流创造力（FCF/营收）与全周期 ROIC”就是预测一家企业穿越经济萧条存活率与长期复利上限的第一核心指标！'],
  lon_sarcopenia: ['risk,era', [7, 56, 185], ['plan', 'etflab'], ['inv_v21_div_freedom', 'inv_owner'], '生息股权与硬核主业技能就是你财务身体的“骨骼肌”：中年后若不持续抗阻投入（储蓄转化为优质生息资产+打磨跨界技能），现金购买力就会像“肌少症”一样在通胀中逐年悄悄萎缩失能。'],
  lon_glymphatic: ['mind,era', [10, 29, 199], ['elderlog', 'daily'], ['psy_ego_dep', 'inv_v21_elder_log'], '高质量深度睡眠是投资者的物理风控基础设施：脑脊液夜间清理代谢垃圾才能让前额叶次日恢复冷静算力；无数灾难性的情绪化追涨杀跌，都发生在连续熬夜看美股后的“脑雾”状态。'],
  lon_inflammaging: ['risk,valuation', [8, 136, 194], ['tools', 'etflab'], ['inv_v21_fund_ac_tax', 'inv_turnover_drag'], '每年 3% 的温和通胀、2% 的主动基金高管理费与 7% 的高频换手摩擦，就像体内无声燃烧的“慢性低度炎症”——单看一天毫无痛感，复利侵蚀三十年却能悄悄吃掉你 60% 以上的终值财富！'],
  lon_omega3: ['risk,mind', [27, 137, 160], ['etflab', 'charter'], ['inv_alloc', 'ai_shannon'], '现代人刷到的 99% 财经快讯与情绪热搜就像严重超标的“促炎 Omega-6 劣质油脂”，让账户躁动发炎；主动补充经典投资原著、一手年报与低相关对冲资产，才是抗炎护脑的“高纯度 Omega-3”。'],
  lon_mtor_ampk: ['macro,moat', [12, 62, 161], ['macrolab', 'dossiers'], ['inv_cap_alloc', 'inv_capex_bottom'], '健康企业与经济体必须兼具两把开关：景气顺风期激活 mTOR（高回报资本开支扩张增长），寒冬逆风期主动切换 AMPK（砍掉低效冗余业务、降本还债回购“细胞自噬”），只懂盲目扩张不自噬必成肿瘤爆雷。'],
  lon_gut_micro: ['moat,mind', [5, 17, 168], ['stockcheck', 'elderlog'], ['inv_duan_bizfirst', 'b_redqueen'], '商业生态圈（上下游供应商与经销商）就像企业的“肠道菌群”：像好市多、苹果与胖东来那样让生态伙伴共同赚钱滋养“肠道屏障”，企业才能长期免疫外邪；榨干上下游的企业终将引发系统反噬。'],
  lon_cortisol: ['mind,risk', [10, 21, 106], ['elderlog', 'plan'], ['inv_vol_mdd', 'inv_mismatch'], '判断你仓位和杠杆是不是过重的生理金标准：如果你的持仓让你夜里醒来忍不住查外盘、白天皮质醇持续飙升焦虑易怒，说明你的风险敞口已经越过了身心安全边际，必须立刻降仓至“睡得着觉线”！'],
  lon_vitd: ['risk,valuation', [56, 68, 195], ['etflab', 'checklist'], ['inv_v21_fund_ac_tax', 'inv_gold_ddri'], '红利免税规划（持股满1年0%红利税）、低折申购费与恰当的黄金/短债配置，就像容易被忽视却至关重要的“D3、K2与镁”——成本极低，却能精准把现金流钙质引向复利骨骼、防止财务血管硬化。'],
  lon_heat_cold: ['risk,mind', [1, 24, 135], ['blindbox', 'backtest'], ['p_antifragile', 'inv_barbell_rho'], '正是塔勒布“毒物兴奋效应（Hormesis）”的医学实证：年轻本金尚小时用无杠杆闲钱亲历一次 -25% 熊市波动（适度冷热暴露），能激活强大的心理“热休克蛋白”，避免中年大资金入市时一遇风浪就崩溃。'],
  lon_blood_bio: ['valuation', [15, 16, 164], ['stockcheck', 'reportlab'], ['inv_v20_buffett_4rule', 'inv_v20_ar_sop'], '正如体检用 ApoB、HbA1c、hs-CRP 五把硬标尺一眼看穿代谢底牌，买方给单股体检也只盯五把核心硬尺：ROIC（>12%）、三年净现比（>1）、净有息负债/FCF、毛利率稳定性与估值历史分位。'],
  lon_prog_overload: ['era,risk', [3, 60, 175], ['guide', 'blindbox'], ['inv_v20_watchlist', 'lrn_deliberate'], '能力圈拓展与仓位管理必须遵循“渐进超负荷”：绝不从零基础直接重仓复杂衍生品（瞬间韧带撕裂爆仓），而是用“1000股跟踪法 → 30天路线图 → 深度年报拆解”循序渐进增厚认知肌腱。'],
  lon_proprioception: ['risk,mind', [21, 106, 199], ['elderlog', 'tools'], ['inv_vol_mdd', 'inv_kelly_half'], '很多老股民经历过暴跌后依然对风险麻木乱加仓，是因为缺乏财务“本体感觉”（不清楚单票权重、组合相关性与极端压力测试下的真实最大回撤幅度）；量化工具台就是重建仓位本体感知的平衡仪。'],
  lon_fascia_comp: ['macro,valuation', [53, 61, 142], ['reportlab', 'blowups'], ['inv_re_offbs', 'inv_carry_unwind'], '三张财务报表与全球金融体系被“会计筋膜链”紧密相连：主业造血无力（核心髋部失能）的公司若强撑高利润，压力必然通过应收账款暴增、在建工程挂账或表外明股实债（腰膝过度代偿）爆发剧痛！'],
  lon_eccentric_tendon: ['risk,mind', [26, 126, 146], ['valuation', 'etflab'], ['inv_sell_pyramid', 'inv_rebal_bonus'], '牛市顺风上涨（向心收缩）谁都会赚，真正重塑长期超额收益“肌腱强度”的是熊市下跌过程中的“离心控制”——严守左侧分档纪律从容减速接货、不恐慌失控坠落，才能在周期反弹时爆发出惊人弹性。'],
  lon_glycemic_var: ['risk,valuation', [1, 106, 145], ['backtest', 'tools'], ['math_geometric', 'inv_vol_mdd'], '正如餐后血糖暴涨暴跌的“过山车振幅”最伤血管，净值曲线暴涨 +80% 再腰斩 -50%（实际仅剩 0.9）的“波动率损耗”也最吃复利！低波动稳健复利的几何均值远胜大起大落的刺激过山车。'],
  lon_leucine_thresh: ['risk,valuation', [21, 145, 175], ['tools', 'checklist'], ['inv_fatpitch', 'inv_v20_watchlist'], '仓位配置也有“亮氨酸触发阈值”：买 50 只一知半解的股票每只配 1%，选对十倍股也无法推动总净值（未跨过有效阈值）；而把研究深度跨过安全阈值后的核心机会均衡分配在 5–10 个高确定席位，复利合成效率最高。'],

  // ==================== 9. 认知科学与超级学习术 (14) ====================
  lrn_feynman: ['mind,valuation', [3, 158, 163], ['checklist', 'reportlab'], ['inv_duan_bizfirst', 'inv_invest_charter'], '彼得·林奇与巴菲特的“蜡笔测试”正是投资版费曼学习法：如果你不能在两分钟内用大白话向十岁小孩讲清这家公司靠什么赚钱、为什么对手抢不走、十年后还需不需要它，说明你还没真懂，严禁重仓！'],
  lrn_active_recall: ['mind,era', [29, 138, 199], ['blindbox', 'quiz'], ['inv_v21_elder_log', 'inv_invest_charter'], '只刷投资干货文章划线收藏是最典型的“假努力”；合上研报，去「模拟考场」「去名盲盒」亲手做判断，或在每课末尾空白框里主动默写出核心逻辑与个人案例，认知内化效率飙升 3 倍以上。'],
  lrn_spaced: ['era,mind', [28, 60, 175], ['daily', 'guide'], ['inv_v20_watchlist', 'inv_invest_charter'], '人性在牛市巅峰极易遗忘熊市惨痛教训（集体记忆遗忘曲线）；通过本站「每日 5 分钟」错题重刷与每季定期复核持仓逻辑，在遗忘临界点持续强化排雷铁律，才能把防错纪律刻进长期肌肉记忆。'],
  lrn_metacog: ['mind', [6, 36, 199], ['elderlog', 'roundtable'], ['inv_second_level', 'inv_v21_elder_log'], '顶级交易者与普通散户的分水岭正是“元认知监控”：在手指即将追涨或恐慌割肉的前一秒，能瞬间灵魂出窍站在天花板上审视自己——“我此刻是靠数据推理，还是被杏仁核与群聊FOMO劫持了？”'],
  lrn_deliberate: ['era,valuation', [29, 163, 199], ['blindbox', 'reportlab'], ['inv_v21_elder_log', 'inv_v20_ar_sop'], '炒股二十年天天盯K线只是“低水平机械重复”；真正的买方刻意练习是：选陌生真实十年年报/去名盲盒 → 写下定量估值与证伪条件 → 对照后续真实经营结果与导师复盘高频纠偏。'],
  lrn_chunking: ['valuation,era', [15, 61, 163], ['reportlab', 'stockcheck'], ['inv_dupont', 'inv_v20_ar_sop'], '为什么老手 30 分钟就能看穿 300 页年报？因为他们把零散的几十个会计科目压缩成了“净现比、杜邦三因子、自由现金流、OPM 负营运资本、存贷双高”这几个高密度认知组块，一眼扫过去立刻识别异常！'],
  lrn_dual_coding: ['era,valuation', [1, 5, 100], ['tools', 'reportlab'], ['inv_mos', 'inv_dupont'], '正是本站坚持“直觉故事 + 动态交互实验室/高阶SVG原理图”的认知科学底层依据：把枯燥的复利、安全边际桥梁承重、五维护城河雷达同时编码进视觉与逻辑双通道，关键危机时刻一秒浮现脑海。'],
  lrn_transfer: ['mind,era', [9, 75, 100], ['world', 'debates'], ['inv_v21_moat_half', 'p_antifragile'], '查理·芒格多元思维格栅的心理学核心机制就是“远迁移”：把核物理的半衰期迁移来算护城河衰减、把工程学的冗余安全系数迁移来做估值打折、把中医治未病迁移来做财报排雷，实现跨维降维打击。'],
  lrn_cog_load: ['mind,risk', [27, 137, 175], ['checklist', 'charter'], ['inv_invest_charter', 'inv_v20_watchlist'], '同时跟踪 80 只股票、订阅 30 个财经群会让大脑工作记忆瞬间超载瘫痪；用“五颗子弹法则”把每家公司浓缩为 ≤5 个决定生死的核心变量、把观察池砍到 15 只以内，减负即是增智。'],
  lrn_generation: ['mind,era', [29, 138, 199], ['elderlog', 'blindbox'], ['inv_invest_charter', 'inv_v21_buy_wrong'], '别人喂给你的股票代码和目标价（被动接收），跌 15% 你就会怀疑动摇割肉；唯有你自己亲手从年报里算出来、在猜想档案里一字一句推导出来的价值底线（生成效应），暴跌 40% 你依然敢笑着加仓！'],
  lrn_tree: ['valuation,era', [1, 2, 200], ['guide', 'valuation'], ['inv_dcf', 'inv_duan_bizfirst'], '学投资最忌还没立住“买股票就是买公司、现金流折现、安全边际”这根主树干，就满世界去捡期权希腊字母、波段战法、宏观小道消息这些碎树叶——先把本站前 6 卷主干扎进土里，200 课枝叶自然井然有序。'],
  lrn_diffuse: ['mind', [10, 27, 175], ['elderlog', 'charter'], ['inv_fatpitch', 'inv_turnover_drag'], '华尔街最昂贵的错误往往诞生在紧盯屏幕的亢奋专注压力下；巴菲特之所以定居奥马哈小镇散步看书，正是给大脑留出远离报价噪音的“发散模式”，让跨行业的大格局洞见自然涌现。'],
  lrn_interleave: ['era,valuation', [46, 124, 168], ['industries', 'dossiers'], ['inv_v20_lux_labor', 'inv_hydro_depr'], '买方建立商业审美的神技正是“跨物种穿插横评”：把比亚迪与长江电力放在一起比资本开支（第124课），把爱马仕、LVMH与美团放在一起比人力杠杆与定价权（第168课），好生意的特征一对比便纤毫毕现！'],
  lrn_beginner: ['mind,moat', [44, 47, 102], ['dossiers', 'masters'], ['econ_schumpeter', 'inv_v21_buy_wrong'], '专家最容易死于傲慢的经验主义路径依赖（如柯达轻视数码、老手用旧周期地图套新范式）；像纳德拉重塑微软那样永葆“空杯初心”，对新商业物种既不盲信泡沫也不傲慢闭眼，方为终身赢家。'],

  // ==================== 10. 数学与概率统计 (22) ====================
  m_comp: ['risk,valuation', [1, 104, 194], ['tools', 'backtest'], ['inv_v21_fund_ac_tax', 'inv_div_tr_index'], '投资世界的第一数学法则：指数爆炸威力全部集中在第 10–20 年之后，而复利唯一的死穴是中途大幅回撤清零（亏 50% 需涨 100% 回本）与每年 2% 的隐形费率摩擦损耗。'],
  m_power: ['moat,risk', [33, 55, 82], ['etflab', 'industries'], ['inv_bogle_lazy', 'inv_v21_tenbagger_q4'], '股市长期总回报服从极端幂律（美股百年净增值由不到 4% 的超级赢家贡献）：如果你没把握精准抓中那 4% 的龙头，买入自动囊括并优胜劣汰的宽基指数就是最聪明的幂律捕手。'],
  m_bayes: ['mind,valuation', [29, 91, 108], ['blindbox', 'elderlog'], ['inv_v21_buy_wrong', 'inv_v20_crash_sop'], '买方研究绝不是“立誓死忠某只股票”，而是设定先验胜率后，每逢季报动销、政策或技术变局出现新证据时冷静更新后验概率——商业模式一旦证伪立刻降仓认错，毫不恋战。'],
  m_kelly: ['risk', [21, 108, 145], ['tools', 'backtest'], ['inv_kelly_half', 'inv_vol_mdd'], '连接概率赔率与仓位管理的数学桥梁：即使面对赢面 70% 的天赐好局，满仓加杠杆连赌也必在一次小概率黑天鹅中破产；实盘采用“半凯利”砍掉 75% 波动方差才是最优生存解。'],
  m_ergodic: ['risk', [1, 93, 148], ['backtest', 'tools'], ['inv_kelly_half', 'inv_liq_stampede'], '金融风控最震撼的底层公理：100 个平行宇宙的平均暴利，救不了只有一条资金时间线的你！只要策略里存在哪怕 1% 的爆仓归零节点（高倍配资、裸卖期权），时间越长破产概率越趋近 100%。'],
  m_simpson: ['valuation', [27, 66, 166], ['reportlab', 'cases'], ['inv_v20_sotp_disc', 'inv_v21_channel_push'], '拆解集团财报与宏观数据的防骗利器：某消费公司合并毛利率逆势提升，可能只是低毛利业务萎缩更快（结构权重错觉），分业务拆开看反而每条产品线毛利率都在恶化！'],
  m_survivor: ['valuation,risk', [35, 55, 147], ['backtest', 'antiscam'], ['inv_overfit_bias', 'inv_bogle_lazy'], '你看到的所有“十年百倍私募神话、满仓单吊暴富帖、回测神策略”，背后都躺着成千上万已销户退市却不再发声的阵亡样本；投前先查阵亡墓地（暴雷博物馆），才不会把幸存彩票当普适规律。'],
  m_asymm: ['risk,valuation', [4, 94, 187], ['valuation', 'tools'], ['inv_v21_netnet_cut', 'inv_cbond'], '帕伯莱“正面我赢大钱，反面我亏小钱”的买方精髓：在极度低估的 EPV/清算地板价或双低可转债附近下注（下行封底），同时白拿行业周期均值回归与企业成长的看涨期权（上行敞口）。'],
  m_godel: ['risk,mind', [9, 54, 147], ['debates', 'blowups'], ['inv_overfit_bias', 'inv_mos'], '没有任何一套量化交易模型或估值公式能自洽完备地包揽金融市场全部未来（LTCM 诺奖模型正是死于模型之外的流动性坍塌）；承认模型的内生不完备性，靠巨厚安全边际兜底未知。'],
  m_chaos: ['macro,risk', [24, 77, 193], ['macrolab', 'backtest'], ['inv_v21_grid_myth', 'math_pareto_tail'], '宏观短期走势与明日 K 线是典型的混沌非线性系统（微小地缘事件引发蝴蝶效应），企图精确预测下周涨跌做 T 纯属徒劳；但拉长到十年，企业盈利称重机却呈现清晰可握的确定性。'],
  math_clt: ['risk,valuation', [57, 147, 191], ['tools', 'backtest'], ['inv_v21_arb_rules', 'math_pareto_tail'], '保险公司精算浮存金与巴菲特分散 15 笔独立低风险套利事件，靠的是大数定律稳收正期望；但千万警惕股市极端崩盘并不服从独立正态中心极限定理（危机时全市场相关性骤升至 1）！'],
  math_convexity: ['risk', [94, 121, 135], ['tools', 'etflab'], ['inv_barbell_rho', 'inv_cta_crisis'], '正凸性（双低转债、CTA危机Alpha、有安全垫的困境反转股）喜爱波动，负凸性（高杠杆、裸卖虚值 Put 1:52）惧怕波动；检查你组合的收益曲线是向上弯还是向下弯，决定股灾时你是捡钱还是爆仓。'],
  math_markov: ['mind,valuation', [23, 173, 184], ['valuation', 'elderlog'], ['inv_v20_reset_swap', 'inv_disp_effect'], '“无记忆性”正是破除沉没成本的数学铁锤：这只股票未来一年涨还是跌，只取决于它当下的竞争力、现金流与估值状态，与你是 200 元买进深套还是 50 元买进翻倍毫无半毛钱关系！'],
  math_montecarlo: ['risk', [56, 99, 147], ['backtest', 'plan'], ['inv_reits', 'inv_perm_portfolio'], '退休提领（4%法则）与家庭配置绝不能只按“年均回报 8%”线性算账：若刚退休前三年就遭遇连续暴跌（收益序列风险），本金会提前耗尽；用蒙特卡洛压力测试最坏路径仍能存活才算合格配置。'],
  math_baserate: ['valuation,mind', [36, 91, 131], ['checklist', 'industries'], ['inv_patent_cliff', 'inv_ma_redline'], '卡尼曼“外部视角”排雷神技：听创始人吹嘘“我们这起跨界高溢价并购/新药研发必成”前，先查历史基础概率——全球 IND 创新药成药率仅 ~7.9%、A 股高溢价跨界并购商誉暴雷率超七成！'],
  math_pigeonhole: ['macro,valuation', [61, 136, 198], ['reportlab', 'debates'], ['inv_turnover_drag', 'inv_double_high'], '会计恒等式与零和博弈的刚性必然：全市场投资者加总扣除佣金印花税后必然跑输企业真实盈利总和（抽屉原理锁死高频博弈整体必输）；资产端虚增了利润，就必然在应收/存货/在建工程某个抽屉里塞满假资产！'],
  math_geometric: ['risk', [1, 93, 106], ['tools', 'backtest'], ['inv_vol_mdd', 'inv_rebal_bonus'], '投资复利永远按“几何平均 ≈ 算术平均 − 方差/2”结算：波动率 σ 每扩大一倍，波动损耗就按平方放大 4 倍！控制回撤不只为了心态舒服，更是在数学上直接提高长期复合年化回报率。'],
  math_berkson: ['valuation,mind', [20, 116, 147], ['stockcheck', 'debates'], ['inv_pe_trap3', 'inv_factor_decay'], '在“二级市场还能留存交易的股票池”里看，有时会发现“故事性感度”与“当前静态盈利”呈负相关（因为既性感又暴利的公司早涨上了天被筛出低估池）；识破筛选门槛造成的伪相关才不会错选烂股。'],
  math_log: ['valuation,macro', [1, 100, 171], ['backtest', 'tools'], ['m_comp', 'inv_v20_three_mkt'], '看茅台、苹果或宽基指数二十年长牛图，若用普通算术坐标会把早期十倍涨幅压成一条平线、把近期正常 15% 回调放大成悬崖崩盘；唯有切换对数坐标，才能看清真实的长期复合增长斜率。'],
  math_pareto_tail: ['risk,macro', [24, 54, 148], ['blowups', 'backtest'], ['inv_liq_stampede', 'inv_sellput_52'], '按正态分布算“一万年才发生一次”的单日暴跌，在真实股市里每隔五到十年就会准时上演！永远按“肥尾世界”设计零杠杆与现金防线，绝不用高斯钟形曲线赌身家。'],
  math_bayes_net: ['valuation,macro', [9, 27, 176], ['debates', 'macrolab'], ['inv_factor_decay', 'inv_v20_credit_m1'], '量化与宏观分析中最防踩坑的因果网：两只不同行业资产看似三年负相关，可能只是共同受“美联储低利率”这一隐藏父节点支配；一旦通胀加息触发父节点反转（如2022股债双杀），伪对冲瞬间失灵！'],
  math_order: ['valuation', [19, 103, 186], ['valuation', 'tools'], ['inv_tang_3yr', 'inv_v21_klarman_8020'], '凯恩斯与巴菲特“宁要模糊的正确，不要精确的错误”：算 DCF 无需精确到小数点后两位，用费米估算抓准行业总空间×稳态市占率×净利率数量级，一眼看出市值只有合理价值的四折才值得出手。'],

  // ==================== 11. 物理学与宇宙工程 (19) ====================
  p_entropy: ['moat,valuation', [5, 47, 189], ['stockcheck', 'dossiers'], ['inv_v21_moat_half', 'econ_schumpeter'], '自由竞争市场默认服从“商业熵增定律”：超额利润必然引来资本蜂拥模仿，把高 ROIC 逐渐拉平至社会平均资金成本；唯有拥有强网络效应、心智特许权与进化文化的企业能持续输入负熵抵御衰败。'],
  p_critical: ['macro,risk', [53, 110, 148], ['blowups', 'macrolab'], ['inv_neg_equity', 'inv_liq_stampede'], '金融崩盘与周期反转从不是匀速线性发生的：高比例股权质押、融资盘或房产负资产在临界线之上风平浪静，一旦价格多跌 1% 击穿平仓阈值，立刻发生从固态流动性到气态踩踏的剧烈“相变”！'],
  p_redundancy: ['risk', [4, 56, 162], ['checklist', 'plan'], ['inv_mos', 'inv_svb_mismatch'], '格雷厄姆“造承重 3 万磅的桥只开 1 万磅卡车”的工程学原型；同时更要警惕“财务金属疲劳”——高负债企业扛过了前三次小衰退不代表没事，现金流微裂纹累积到第四次紧缩可能瞬间脆性断裂。'],
  p_leverage: ['risk,era', [42, 50, 106], ['tools', 'antiscam'], ['inv_vol_mdd', 'inv_duan_bizfirst'], '纳瓦尔把杠杆彻底分清优劣：软件代码、媒体内容与无息浮存金/OPM 是“无需许可、不会爆仓的正面阿基米德杠杆”；而券商融资融券与短期借贷则是放大波动损耗、随时夺走支点的致命财务杠杆。'],
  p_resonance: ['macro,mind', [49, 75, 190], ['macrolab', 'valuation'], ['inv_davis', 'inv_bubble_6signs'], '芒格“Lollapalooza 效应”与“戴维斯双击/双杀”皆是物理共振：当宽货币降息、行业库存出清、盈利爆发与估值扩张同频叠加时，股价产生十倍共振；反之多杀空共振也能震塌百亿杠杆基金。'],
  p_antifragile: ['risk', [24, 135, 150], ['etflab', 'backtest'], ['inv_barbell_rho', 'sys_robust_af'], '穿透牛熊的终极组合结构：高杠杆赌徒是“脆弱的”（一跌即碎），纯存死期是“耗损的”，而“手握充足现金短债 + 零杠杆优质现金牛 + 少量高赔率正凸性筹码”则是越遇股灾暴跌、拿到的便宜货越多越富有的“反脆弱机器”！'],
  p_relativity: ['valuation,macro', [67, 70, 129], ['macrolab', 'valuation'], ['inv_us10y', 'inv_v20_three_mkt'], '资产定价没有绝对真空静止系，全看“参考系引力场”：15 倍市盈率在 5% 美债无风险利率引力场下显得平庸，在 1.5% 国债低利率引力场下却是高息洼地；跨境投资更需校准本币购买力参考系。'],
  p_quantum: ['macro,mind', [73, 116, 198], ['debates', 'backtest'], ['inv_factor_decay', 'inv_v21_pricing_power'], '金融市场的“测不准原理”：物理世界观测电子不改变电子本性，但当一个超额量化因子或低估套利机会被全市场机构观测并涌入交易时，观测与拥挤资金本身就会立刻坍缩消灭该超额收益（因子衰减）！'],
  p_least_action: ['moat,risk', [43, 55, 136], ['industries', 'etflab'], ['inv_bogle_lazy', 'inv_turnover_drag'], '商业与人性的“最小作用量”：产品上谁能帮用户省掉最多心智摩擦（如微信支付、苹果生态），谁就拥有最深护城河；投资执行上把宽基自动定投设为默认最小阻力路径，最容易坚持三十年。'],
  phy_maxwell: ['valuation,mind', [27, 163, 186], ['reportlab', 'checklist'], ['inv_v21_klarman_8020', 'ai_shannon'], '超额收益（战胜市场熵增）不是凭空变出来的：买方分析师就像“商业麦克斯韦妖”，通过耗费心智算力去阅读枯燥附注、交叉核验单商动销，把被市场错杀的好资产与伪成长垃圾精准分拣开来。'],
  phy_escape: ['moat,era', [1, 45, 185], ['tools', 'plan'], ['inv_v21_div_freedom', 'm_comp'], '个人财富与平台型企业都有“逃逸速度”临界点：互联网双边网络跨过临界规模后飞轮自转；个人生息资产税后年分红一旦跨过家庭刚性年开支（股息自由临界点），便彻底摆脱“手停口停”的生存引力！'],
  phy_critmass: ['moat,macro', [45, 82, 149], ['industries', 'dossiers'], ['e_moat', 'inv_v20_unit_econ'], '网络效应平台（社交、交易所、双边集市）早期烧钱冷启动极难，一旦用户密度突破“临界质量”便触发链式垄断裂变；看平台股财报关键盯它是否已跨过临界点进入边际获客成本骤降的收获期。'],
  phy_lightcone: ['valuation,risk', [147, 174, 176], ['backtest', 'macrolab'], ['inv_lookahead_bias', 'inv_v20_event_exp'], '严格界定信息传导的“因果光锥”：① 回测策略严禁偷看当时尚未披露的财报数据（未来函数越出过去光锥）；② 宏观信贷脉冲（社融M1）向实体库存与企业盈利传导存在 2–4 个季度的物理时滞。'],
  phy_safety_factor: ['risk,valuation', [4, 76, 186], ['valuation', 'checklist'], ['inv_mos', 'inv_tang_3yr'], '价值投资“安全边际”最正宗的工程物理源头：算出企业合理内在价值 100 亿后，坚持按 50–60 亿（约 2 倍安全系数）才出手买入，多留出的空间专门用来吸收宏观意外、行业逆风与你自己的估算误差。'],
  phy_feedback_amp: ['macro,risk', [50, 73, 148], ['blowups', 'etflab'], ['inv_liq_stampede', 'inv_rebal_bonus'], '被动指数追涨、融资强平与风险平价加杠杆都是典型的“正反馈热失控放大器”（越涨越买、越跌越强平）；而你账户里的“股债定期机械再平衡”则是给财富机器装上关键的“负反馈散热阻尼器”。'],
  phy_conservation: ['valuation,macro', [61, 128, 192], ['reportlab', 'tools'], ['inv_sbc_netrep', 'inv_v21_basis_cc'], '金融界严守“价值与风险守恒定律”：风险从不会凭空消失，只会转移（如高额 SBC 股权激励省了现金工资却稀释了老股东权益；备兑开仓赚了权利金却封顶了暴涨收益），凡宣称高收益零风险必藏暗坑！'],
  phy_friction: ['risk,valuation', [129, 136, 194], ['tools', 'etflab'], ['inv_turnover_drag', 'inv_v21_fund_ac_tax'], '直接对应第 136/194/195 课“隐形损耗总账本”：印花税、佣金、买卖滑点、1.5% 主动基金管理费、20% 短期红利税与跨境换汇摩擦，就是日夜磨损复利飞轮的物理摩擦力——砍掉摩擦等于零风险年赚 3%–5%！'],
  phy_half_life: ['moat,mind', [27, 137, 189], ['stockcheck', 'dossiers'], ['inv_v21_moat_half', 'eng_lindy'], '双重投研硬核应用：① 信息层面，放弃半衰期仅 24 小时的盘中消息，研读半衰期十年的年报与百年经典；② 估值层面，直接对应第 189 课《护城河半衰期定量模型》（按 ROIC 斜率测算竞争优势衰减率 f = 72/T）。'],
  phy_gyroscope: ['moat,risk', [14, 155, 156], ['stockcheck', 'etflab'], ['inv_hydro_depr', 'inv_coal_longterm'], '水电大坝、核心运营商、长协能源与成瘾性日常消费龙头，就像高速旋转的现金流“陀螺仪”——高频刚需复购赋予其强大的经营角动量，即便遭遇宏观侧面猛烈撞击也能迅速稳住分红底盘。'],

  // ==================== 12. 生物学与神经医学 (18) ====================
  b_evolution: ['moat,macro', [44, 47, 168], ['industries', 'dossiers'], ['econ_schumpeter', 'inv_v20_lux_labor'], '商业丛林不奖励“历史块头最大的恐龙”（如昔日诺基亚、柯达、日企20强），只奖励精准卡位独特“商业生态位”（如小商品城、工业气体、顶奢稀缺位）并随技术环境快速演化的物种。'],
  b_redqueen: ['moat,valuation', [18, 83, 111], ['industries', 'stockcheck'], ['inv_roic_wacc', 'inv_capex_fcf'], '巴菲特纺织厂教训与某些高资本开支制造业的宿命：全行业拼命贷款买新设备降低 20% 成本，结果同行全买后产品立刻降价 20%——企业跑断了腿（红皇后内卷），好处全归下游客户，股东自由现金流为零！'],
  b_pathdep: ['moat,risk', [43, 82, 135], ['industries', 'dossiers'], ['e_moat', 'inv_barbell_rho'], '商业上“路径依赖”造就了操作系统、微信关系链、企业ERP与EDA芯片软件极高的客户转换成本护城河；创新投资上则应借鉴生物演化的“低成本多路小步试错”，绝不在技术路线未定前孤注一掷。'],
  b_hormesis: ['risk,mind', [1, 24, 161], ['blindbox', 'dossiers'], ['p_antifragile', 'inv_capex_bottom'], '适度行业寒冬与小周期回调对优质龙头是极佳的“毒物兴奋效应”：不仅没有杀死零杠杆龙头（如茅台2013塑化剂、优秀制造龙头逆势洗牌），反而帮它清退了高杠杆中小对手，出清后市占率与定价权双升！'],
  b_epigenetics: ['moat,mind', [17, 44, 166], ['dossiers', 'masters'], ['inv_duan_bizfirst', 'inv_v20_one_five'], '同一家公司的专利与资产底盘（DNA序列）没变，但换一位掌舵人或改写考核激励机制（如微软纳德拉文化重塑、央国企“一利五率”考核转向），就能打开全新的现金流与ROE“基因表达开关”！'],
  b_gutbrain: ['mind,era', [10, 30, 199], ['elderlog'], ['lon_gut_micro', 'inv_v21_elder_log'], '情绪定力不全是“意志力道德问题”，也深受睡眠、饮食炎症与脑肠轴血清素稳态支配；重大调仓前先检查自己身心是否处在平和低应激生理态，是极其科学的交易卫生习惯。'],
  b_neuroplast: ['era,mind', [1, 6, 60], ['guide', 'blindbox'], ['lrn_deliberate', 'inv_invest_charter'], '没人天生下来就有“买方股东大脑”（人类出厂默认是追涨杀跌的狩猎采集脑）；但通过 200 课刻意训练与去名盲盒反复回路强化，神经可塑性会帮你修剪掉赌徒冲动突触、长出巴菲特式的条件反射。'],
  b_autophagy: ['moat,valuation', [62, 64, 170], ['reportlab', 'dossiers'], ['inv_cap_alloc', 'inv_buyback'], '伟大的资本配置型 CEO 懂得定期启动企业“细胞自噬”：果断剥离低 ROIC 的边缘亏损子业务、砍掉无效官僚开支，把回收的现金流用于注销式回购与高回报核心主业，防止组织臃肿衰老。'],
  bio_mitochondria: ['valuation,moat', [14, 15, 169], ['reportlab', 'stockcheck'], ['inv_owner', 'inv_v20_unit_econ'], '看成长股不能只看营收规模虚胖，要看它最小商业单元（单店模型、单客 LTV/CAC、单品毛利）这颗“细胞线粒体”能不能真实净产自由现金流 ATP；单店亏损靠烧钱扩店只会加速失血休克。'],
  bio_circadian: ['macro,mind', [12, 25, 177], ['macrolab', 'elderlog'], ['inv_v20_kitchin_40', 'inv_mrmarket'], '经济库存周期（约42个月）与市场情绪四季就像精密的昼夜生物钟：在行业盛夏正午贪恋不走、或在寒冬深夜以为永远不会天亮，都是违背周期节律的认知失调。'],
  bio_homeostasis: ['risk,macro', [12, 146, 160], ['etflab', 'macrolab'], ['inv_rebal_bonus', 'e_cycle'], '自由市场价格机制（高价抑制需求刺激供给）与你投资组合的“50/50 阈值再平衡纪律”，本质上都是精妙的“负反馈内稳态系统”——自动纠偏极端泡沫与极端恐慌，维持长期生存稳态。'],
  bio_amygdala: ['mind,risk', [6, 138, 172], ['elderlog', 'checklist'], ['inv_v20_crash_sop', 'inv_invest_charter'], '跌停板与股灾满屏飘绿时，杏仁核会在 0.1 秒内物理切断前额叶逻辑算力，逼你割在地板上；第 172 课“突发暴跌非造假强制呆坐 48 小时 SOP”正是专门等杏仁核激素退潮的物理隔离阀！'],
  bio_prefrontal: ['mind,risk', [28, 36, 138], ['checklist', 'charter'], ['inv_invest_charter', 'psy_ego_dep'], '延迟满足、三年现金流折现与逆向买入全靠极其耗能的前额叶皮层；因此一切投资宪法、买前十条清单与分档打击价，都必须在周末非交易时段前额叶满电时提前写死。'],
  bio_immune: ['macro,risk', [24, 148, 172], ['blowups', 'macrolab'], ['inv_liq_stampede', 'sys_cobra'], '许多股灾踩踏与企业猝死并非死于最初的小利空病毒，而是死于市场杠杆强平或政策/管理层恐慌一刀切引发的“流动性细胞因子风暴（免疫过度反应）”；识别情绪过激错杀正是逆向买方的暴利源泉！'],
  bio_exaptation: ['moat,era', [45, 48, 113], ['dossiers', 'industries'], ['inv_fragment_reuse', 'econ_scale_scope'], '顶级商业史上的“功能借用”奇迹：亚马逊为自用搭建的后台弹性算力意外演化成印钞机 AWS 云；英伟达给游戏渲染画面的 GPU 架构完美复用到 AI 矩阵并行训练，成就万亿护城河！'],
  bio_myelin: ['era,mind', [28, 60, 199], ['blindbox', 'quiz'], ['inv_v20_ar_sop', 'inv_v21_elder_log'], '当你把“3分钟年报排雷六步（净现比、存贷双高、应收增速、商誉在建、股权质押）”在几十份财报上反复练到髓鞘增厚，以后扫一眼问题公司就会产生生理级的本能警觉，想被割韭菜都难。'],
  bio_bdnf: ['era,mind', [30, 60, 102], ['daily', 'guide'], ['inv_invest_charter', 'inv_bogle_lazy'], '规律有氧运动分泌的 BDNF 配合跨学科穿插阅读，是保持买方大脑到 70 岁依然敏锐不僵化的生理秘诀——身体锻炼与认知阅读共同构筑终身投资者的复利双引擎。'],
  bio_punctuated: ['macro,moat', [24, 48, 190], ['backtest', 'dossiers'], ['inv_v21_tenbagger_q4', 'inv_fatpitch'], '股票回报与产业颠覆完全遵循“间断平衡”：好公司股价 80% 的时间都在枯燥横盘蓄势（平衡期），全部超额涨幅往往集中在短短 10%–15% 的业绩爆发与估值重估窗口（间断跃迁）——频繁做T必踏空闪电劈下的时刻！'],

  // ==================== 13. 商业、经济与金融史 (20) ====================
  e_oppcost: ['valuation,risk', [23, 67, 157], ['valuation', 'etflab'], ['inv_us10y', 'inv_v20_reset_swap'], '芒格与段永平的投资总标尺：无风险国债收益率与稳赚高股息宽基就是你一切个股投资的“最低机会成本门槛”；如果看一家复杂公司没有把握长期大幅跑赢国债与沪深300/红利，根本没必要买它！'],
  e_moat: ['moat', [5, 82, 189], ['stockcheck', 'industries'], ['inv_goodwill', 'inv_v21_moat_half'], '连接微观经济学与价值投资的核心桥梁：唯有品牌心智特许权、高转换成本、双边网络效应与结构性低成本能挡住竞争对手分食超额 ROIC；买前用五维护城河雷达打分，买后按年追踪半衰期。'],
  e_jevons: ['macro,moat', [48, 80, 109], ['industries', 'cases'], ['inv_capex_fcf', 'ai_scaling'], '极其反直觉的科技投资定律：大模型推理单价暴跌 90%，并不会让算力芯片与电力需求萎缩，反而因 AI Agent 渗透进千行百业引爆总算力与总耗电量呈十倍级“杰文斯暴增”！'],
  e_gresham: ['valuation,moat', [20, 127, 166], ['blowups', 'antiscam'], ['inv_hk_scam8', 'econ_lemons'], '缺乏严格退市与诚信惩罚的市场若任由财务造假、老千合股配股横行，不造假不画饼的老实企业反而会在融资估值上吃亏（劣币驱逐良币）；买方必须用严苛的净现比与分红硬尺主动筛选良币。'],
  e_commons: ['moat,macro', [18, 71, 92], ['industries', 'debates'], ['inv_supply_cap', 'g_prisoner'], '缺乏准入壁垒与产能约束的制造业（如无牌照限制的大宗扩产），每家企业理性扩产抢份额的结局就是全行业产能严重过剩、利润归零（公地悲剧）；反之行政产能红线（如电解铝4500万吨）则把公地变成了印钞特许权！'],
  e_cycle: ['macro', [12, 71, 196], ['macrolab', 'industries'], ['inv_capex_bottom', 'inv_v21_milk_cycle'], '霍华德·马克斯《周期》与第 196 课原奶标本的底层铁律：“高价本身就是高价的解药，低价本身就是低价的解药”——暴利必诱发巨额 CapEx 埋下过剩种子，全行业深度亏损杀掉后备产能必孕育反转暴利。'],
  e_keynes_austria: ['macro', [8, 51, 88], ['macrolab', 'debates'], ['inv_m2', 'inv_gold_ddri'], '看懂近百年央行救市与资产通胀的总剧本：每次危机各国必走凯恩斯路线印钞化债托底（利好稀缺硬资产、黄金与垄断股权），但也如奥地利学派警告般扭曲利率信号、积累下一轮更大的主权债务周期（DDRI）。'],
  e_bretton: ['macro', [8, 68, 86], ['macrolab'], ['inv_gold_ddri', 'inv_real_rate'], '1971 年布雷顿森林体系解体是现代个人必须学投资的历史分水岭：自人类彻底进入无锚纯信用法币时代起，全球广义货币长期温和扩张成为不可逆宿命，纯持现金等于慢性割肉，优质生息股权与黄金成为跨代方舟。'],
  econ_schumpeter: ['moat,era', [47, 80, 189], ['dossiers', 'industries'], ['inv_v21_moat_half', 'inv_v21_buy_wrong'], '熊彼特“创造性破坏”是对宽基指数最大的祝福（指数自动踢出死掉的柯达诺基亚、纳入英伟达苹果），却是个股死扛者的最大噩梦——重仓个股必须时刻警惕技术范式颠覆，买错商业模式绝不死扛！'],
  econ_lemons: ['valuation,moat', [17, 127, 167], ['blowups', 'reportlab'], ['inv_v20_toll_bridge', 'inv_hk_scam8'], '阿克洛夫“柠檬市场”既解释了为什么老千股扎堆的市场整体估值极度打折，也揭示了顶级商业模式密码——谁能帮市场消除信息不对称并提供信用背书（如穆迪评级、强势品牌、平台担保），谁就能稳收高毛利过路费！'],
  econ_triffin: ['macro', [68, 69, 86], ['macrolab'], ['inv_gold_ddri', 'inv_us10y'], '特里芬难题直接推演出第 68/122 课的“黄金新双锚（DDRI主权债务发散+全球央行购金）”：美国双赤字滚雪球与美元武器化必然持续侵蚀储备法币信用，使黄金与跨国硬核现金流资产具备战略配置价值。'],
  econ_trilemma: ['macro', [69, 70, 129], ['macrolab', 'cases'], ['inv_carry_unwind', 'inv_v20_three_mkt'], '读懂港股、日股与 A 股宏观温差的必修铁律：香港采用联系汇率（固定汇率+资本自由流动）等于放弃独立货币政策，流动性直接受美联储利率潮汐牵引；A 股则保留资本管制换取独立降息空间。'],
  econ_liqtrap: ['macro', [51, 176, 178], ['macrolab'], ['inv_v20_credit_m1', 'inv_div_tr_index'], '日本 1990 年后资产负债表衰退的经典映射：当私人部门忙于还债缩表不愿借钱时，零利率也推不动通胀与总需求（M2高而M1冰冷）；此环境下高股息现金牛、出海龙头与长债往往跑出长期超额。'],
  econ_cantillon: ['macro,era', [7, 8, 56], ['macrolab', 'plan'], ['inv_m2', 'inv_alloc'], '残酷却真实的财富分配真相：在货币信贷扩张周期中，只靠死工资储蓄现金的人处在坎蒂隆传导链最末端（默默承担购买力稀释），而持有优质股权、核心资产的人站在水源上游享受名义资产重估。'],
  econ_baumol: ['moat,macro', [8, 81, 168], ['industries', 'stockcheck'], ['inv_v20_lux_labor', 'inv_v20_toll_bridge'], '鲍莫尔成本病深刻揭示了两面商业真相：① 高端医疗、教育与顶奢手工价格长期跑赢 CPI；② 高度依赖海量人工履约的苦生意（重人力平台/传统服务业）工资成本刚性上涨却难提效率，长期净利率天花板极低！'],
  econ_elasticity: ['moat,valuation', [5, 18, 167], ['stockcheck', 'valuation'], ['inv_v20_toll_bridge', 'inv_goodwill'], '巴菲特判断护城河的第一试金石就是“需求价格缺乏弹性”：如果一家公司明天全线提价 10%，客户哪怕骂两句依然不得不买、销量几乎不掉（如喜诗糖果、高端白酒、交易所、核心工业软件），它就是抗通胀印钞机！'],
  econ_smiling: ['moat,era', [43, 79, 132], ['industries', 'dossiers'], ['inv_overseas_gm', 'inv_heavy_moat'], '产业链投资选股地图：避开微笑曲线底端既无技术专利又无品牌的“苦命纯组装代工”（毛利率 5%、夹在上下游中间受气），重仓左端卡脖子技术/核心设备（ASML/EDA）或右端强品牌与自主出海 OBM 龙头！'],
  econ_scale_scope: ['moat', [5, 82, 113], ['industries', 'stockcheck'], ['inv_heavy_moat', 'inv_fragment_reuse'], '成本护城河的双引擎：福耀玻璃与宁德时代靠极致“规模经济”摊薄固定研发制造费率；腾讯、美团与海康威视（4200组件复用）靠“范围经济”在同一底座或流量池上叠加新业务，边际获客与研发成本趋近于零。'],
  econ_vel: ['macro', [8, 51, 176], ['macrolab'], ['inv_m2', 'inv_v20_credit_m1'], '破除“央行一印钱明天就恶性通胀”的初级误区：MV = PQ 中若居民企业信心不足导致货币流通速度 V 暴跌（钱全存定期不消费不投资，M1/M2剪刀差走负），即使 M2 庞大也会呈现低通胀乃至通缩体感。'],
  econ_principal: ['macro,moat', [39, 100, 166], ['debates', 'world'], ['law_coase_prop', 'inv_duan_bizfirst'], '亚当·斯密价格信号机制告诉我们：长期看，只有真正帮消费者省钱、省时间或创造愉悦价值的企业才能持续获利；靠补贴扭曲价格或行政保护温室长出的伪繁荣，一旦回归市场竞争必原形毕露。'],

  // ==================== 14. 博弈论与军事战略 (17) ====================
  g_prisoner: ['moat', [18, 83, 92], ['industries', 'debates'], ['e_commons', 'inv_roic_wacc'], '直接对应第 92 课《为什么商业价格战停不下来？》：在产品同质化、退出壁垒高的行业（如光伏组件、网约车补贴战、航空公司），单家企业不降价就丢份额、全员降价则集体亏损——买方选股第一原则就是远离囚徒困境赛道！'],
  g_zerosum: ['mind,risk', [1, 39, 193], ['debates', 'backtest'], ['inv_v21_grid_myth', 'inv_sanhuyi_hen'], '彻底分清金融市场里的两场游戏：期货合约、短线做T与概念博傻是扣除手续费后的“负和博弈”（必有对手盘输钱）；长期持有优秀企业股权分享生产力增长与分红复利，则是与全社会共赢的“正和博弈”。'],
  g_signal: ['valuation,moat', [17, 64, 165], ['reportlab', 'checklist'], ['inv_buyback', 'inv_v20_esop_test'], '诺奖信号传递理论是检验管理层诚意的照妖镜：发一纸“承诺不减持/看好未来”公告是零成本廉价口水（Cheap Talk）；唯有掏出几十亿真金白银在低位“回购并永久注销股份”或高门槛解锁，才是不可伪造的硬核看多信号！'],
  g_ooda: ['moat,risk', [45, 172, 184], ['dossiers', 'checklist'], ['inv_v20_crash_sop', 'inv_v20_unit_econ'], '商业竞争中，快时尚与互联网敏捷巨头靠极速 OODA 反馈环打垮迟钝科层巨头；持仓风控中，面对突发业绩证伪（非短期波动），买方“观察数据→修正贝叶斯判断→果断处置”的闭环绝不拖泥带水。'],
  g_lanchester: ['moat,risk', [21, 82, 111], ['industries', 'tools'], ['inv_heavy_moat', 'inv_kelly_half'], '产业格局上，行业第一名当市占率达第二名两倍以上时，研发与渠道火力呈“平方级碾压”（马太效应通吃利润）；个人资金配置上，在研究极度透彻的罕见甜点球上适度集中核心火力，远胜撒胡椒面买 80 只平庸股。'],
  g_asymm: ['moat,risk', [43, 83, 94], ['industries', 'dossiers'], ['inv_barbell_rho', 'inv_v21_klarman_8020'], '商业上避开与巨头正面拼烧钱的“胆小鬼对撞博弈”（双方都不退让直至两败俱伤现金流烧干）；个人投资者面对高频量化机构时，绝不在毫秒级短线战场硬刚，而是退到机构考核期无法容忍的“三年跨周期低估侧翼”降维取胜！'],
  g_sunzi: ['risk,mind', [4, 28, 186], ['checklist', 'charter'], ['inv_mos', 'inv_fatpitch'], '《孙子兵法》“胜兵先胜而后求战，败兵先战而后求胜”正是格雷厄姆安全边际的兵学精魂：真正的赚钱在买入前做完排雷与五折估值那一刻就已经锁定了胜局；同时预留现金冗余应对战场上必有的“战争摩擦”。'],
  game_pig: ['risk,moat', [55, 158, 198], ['etflab', 'masters'], ['inv_bogle_lazy', 'inv_v20_reduce_calc'], '散户在资本市场最顶级的“智猪搭便车智慧”：① 买低费率宽基指数，免费搭全球数万名顶尖科学家与全市场主动研究员定价的便车；② 买入与大股东利益高度一致、高分红高回购的龙头，搭优秀企业家奋斗的便车。'],
  game_pareto: ['moat,risk', [56, 118, 168], ['etflab', 'plan'], ['inv_alloc', 'inv_swensen_model'], '马科维茨现代投资组合“有效前沿”的博弈经济学底色：单押高波动单一资产往往处于次优区；通过引入低相关或负相关大类资产（股+国债+黄金），可以在不降低预期收益的前提下大幅砍掉组合回撤（纯帕累托改进）！'],
  game_titfortat: ['moat', [18, 92, 130], ['industries', 'debates'], ['g_prisoner', 'inv_liquor_inv'], '双寡头行业（如高端白酒双雄、两乐、航空制造双巨头）之所以能长期维持高毛利而不陷入恶性价格战，靠的正是重复博弈下的默契均衡：平时温和提价共生，谁敢恶意挑起恶性倾销立刻对等反制，从而维持高利润秩序。'],
  game_backward: ['valuation,risk', [19, 125, 188], ['valuation', 'plan'], ['inv_tang_3yr', 'inv_sell_pyramid'], '老唐三年估值法与终局思维就是标准的“逆向归纳法”：先站在 3–5 年后的商业终局倒推这家公司届时稳态能赚多少自由现金流、市场至少值多少市值，再折算回今天：只有现价低于三年后合理价值的半价，当下第一步才值得买！'],
  game_mechdesign: ['moat,law', [17, 165, 166], ['reportlab', 'checklist'], ['inv_v20_esop_test', 'l_agency'], '考察上市公司治理从不听高管表忠心，只看“机制设计是否激励相容”：管理层核心财富是来自公司长期 ROE/自由现金流达标与高股息分红，还是来自低门槛期权套现与关联交易吸血？制度对齐，股东才能安睡。'],
  game_center: ['valuation,moat', [61, 163, 186], ['reportlab', 'stockcheck'], ['inv_v21_klarman_8020', 'inv_v20_ar_sop'], '卡拉曼 80/20 研究法与买方抓主要矛盾的“重心法则”：一家公司可能有三百页财报细节，但决定它生死估值的“唯一战略重心”往往只有一两条（如茅台的批价与品牌信仰、水电的来水折旧与分红、SaaS的净留存率），打穿重心即看透全局。'],
  game_indirect: ['risk,valuation', [48, 159, 186], ['industries', 'masters'], ['inv_jp_shosha_arb', 'inv_v21_klarman_8020'], '正面抢 80 倍市盈率的当红AI妖股代价惨烈；顶级买方总走“间接路线”：① 淘金热不赌谁挖到金子，去买确定性最高的“算力/电力/铜矿卖水人”（第48课）；② 或像巴菲特发低息日元债买高息日本商社，从侧翼无风险锁利。'],
  game_minimax: ['risk', [4, 76, 155], ['checklist', 'valuation'], ['inv_coal_longterm', 'inv_v21_netnet_cut'], '买方压力测试的“极大极小铁律”：买任何周期或资源现金牛前，先拿该行业过去十年最惨冰点年份（如 2015 煤炭寒冬、极端加息年）压测它会不会亏损爆雷——在最坏结局里依然能分红活得好好的，才敢重仓。'],
  game_winner_curse: ['valuation,mind', [49, 117, 171], ['blowups', 'antiscam'], ['inv_ma_redline', 'inv_qdii_prem_trap'], '资本市场三大经典“赢者诅咒”：① 上市公司竞标高溢价跨界并购，抢赢的往往背上百亿商誉减值炸弹（第117课）；② IPO热门新股首日爆炒与 40% 高溢价 QDII 抢筹；③ 拍卖式热门题材龙头封板接最后一棒。'],
  game_shelling: ['macro,mind', [68, 95, 198], ['macrolab', 'debates'], ['inv_gold_ddri', 'inv_v21_pricing_power'], '凯恩斯“选美博弈”与人类货币锚的本质：黄金之所以历经五千年仍是各国央行乱世终极储备，整数关口与核心宽基龙头之所以成为机构抱团共识，正因为它们是全球资金无需事先商量就能默契汇合的“谢林聚点”！'],

  // ==================== 15. 系统论与复杂性科学 (16) ====================
  s_feedback: ['macro,moat', [45, 73, 176], ['macrolab', 'dossiers'], ['inv_capex_bottom', 'inv_liq_stampede'], '商业飞轮（亚马逊低价→流量→供应商→更低成本）与债务踩踏螺旋是“正反馈”；供需价格均值回归是“负反馈”；而猪周期10个月、矿山扩产5–8年的“时间滞后”，正是制造一切暴涨暴跌周期震荡的总导演！'],
  s_second: ['mind,macro', [32, 95, 96], ['debates', 'cases'], ['inv_second_level', 'sys_cobra'], '直接对应第 32/96 课霍华德·马克斯第二层次思维：一阶思维看“降息利好股市就买”，二阶思维追问“央行是不是因为看到经济即将严重衰退才被迫紧急降息？且当前估值是否早已透支了三次降息预期？”'],
  s_emergence: ['macro,moat', [77, 80, 100], ['world', 'industries'], ['econ_principal', 'ai_transformer'], '千万个自利交易者通过买卖报价“涌现”出宏观市场价格发现功能；伟大企业作为“耗散结构”，必须持续向外界吐故纳新（引入新人才、新研发、淘汰僵尸部门），一旦封闭吃老本便会迅速熵增僵死。'],
  s_goodhart: ['valuation,moat', [66, 165, 181], ['reportlab', 'blowups'], ['inv_v20_esop_test', 'inv_v21_channel_push'], '企业管理与财报造假的头号定律：一旦董事会只考核“当年账面营收与归母净利”，高管就会立刻通过年底向经销商压货、放宽应收坏账计提、研发资本化来刷爆指标——买方必须交叉核验难以作弊的自由现金流与完税额！'],
  s_conway: ['moat,valuation', [44, 113, 170], ['dossiers', 'industries'], ['inv_fragment_reuse', 'inv_v20_sotp_disc'], '看科技与制造企业能否转型成功必看组织架构（康威定律）：部门山头林立、各自为战的科层大厂做不出统一协同的生态产品（常沦为永久控股折价拼盘），唯有底层中台打通、组织敏捷对齐的公司才能跑出高范围经济。'],
  s_bottleneck: ['moat,macro', [53, 79, 80], ['industries', 'blowups'], ['inv_supply_cap', 'inv_svb_mismatch'], '高德拉特瓶颈理论（TOC）是产业链暴利捕手：整条 AI 或半导体产业链的总产能取决于最卡脖子的唯一环节（如极紫外光刻机 ASML、先进封装 CoWoS、高带宽内存 HBM 或电网变压器），整条链的超额毛利必向最紧瓶颈集中！'],
  sys_leverage: ['mind,moat', [38, 138, 166], ['charter', 'masters'], ['inv_invest_charter', 'inv_duan_bizfirst'], '梅多斯“系统十二杠杆点”揭示：天天微调买卖几个百分点的价格参数是最低级的杠杆；改写企业的治理激励规则（高阶杠杆），以及彻底重塑你自己的“买股票即买公司”底层心智范式（最高第1杠杆点），才能一劳永逸改写财富命运！'],
  sys_soc: ['macro,risk', [53, 148, 149], ['blowups', 'macrolab'], ['inv_liq_stampede', 'inv_bubble_6signs'], '巴克“沙堆自组织临界模型”彻底终结了股灾归因迷思：当市场估值达百倍、融资杠杆叠满（沙堆坡度已达临界态），随便一条无关紧要的小利空（一粒普通沙子）就能触发史诗级崩盘——真凶是高估值高杠杆沙堆本身，而非那粒沙子！'],
  sys_scale_free: ['macro,moat', [53, 82, 148], ['industries', 'blowups'], ['e_moat', 'inv_carry_unwind'], '两面金融启示：① 商业上，占据无标度网络超级枢纽（Hub）的结算网、社交网与操作系统拥有赢家通吃的幂律护城河；② 宏观风控上，全球清算大行或核心做市枢纽（如雷曼、LTCM）一旦受击，会瞬间瘫痪整张全球流动性网络。'],
  sys_ashby: ['risk,mind', [9, 38, 160], ['etflab', 'world'], ['inv_allweather', 'inv_perm_portfolio'], '阿什比必要多样性定律从控制论上证明了：面对通胀、通缩、繁荣、滞胀、地缘冲突等高度多变的宏观环境，单一押注某赛道或单一指标的简陋组合必在环境切换时崩溃；唯有全天候多元资产与跨学科思维格栅具备足够控制多样性。'],
  sys_cobra: ['macro,moat', [66, 96, 183], ['cases', 'blowups'], ['inv_v21_channel_push', 's_goodhart'], '政策与商业考核里的“眼镜蛇反噬”：总部为了冲刺上市给加盟商高额开店补贴，结果催生出一大批专骗补贴、三个月就倒闭的假门店；宏观上限价管制往往消灭供给，反而制造出更严重的短缺黑市。'],
  sys_robust_af: ['risk', [24, 135, 160], ['etflab', 'checklist'], ['p_antifragile', 'inv_barbell_rho'], '给你的每一笔资产做光谱定位：高杠杆题材股是“脆弱极”（遇震荡即死）；低负债必需消费与国债是“强韧中枢”（抗震稳健）；手握现金预备队在恐慌中折价收割股权与双低正凸性资产，则是越震荡越增值的“反脆弱极”。'],
  sys_hysteresis: ['macro,moat', [51, 130, 172], ['dossiers', 'blowups'], ['inv_liquor_inv', 'econ_liqtrap'], '极其重要的商业与宏观非线性特征——“磁滞不可逆性”：① 消费品牌一旦因食品安全丑闻或疯狂降价甩卖砸穿品牌心智，哪怕日后恢复原品质也回不到原溢价；② 居民经历资产负债表重创后，即使利率降回零，风险偏好也需多年才能修复。'],
  sys_network_cascade: ['macro,risk', [53, 54, 148], ['blowups', 'macrolab'], ['inv_liq_stampede', 'inv_svb_mismatch'], '2008 次贷危机、2015 场外配资连环强平与 2022 英国养老金 LDI 危机的共同拓扑结构：缺乏仓位防火墙隔离的担保链与衍生品交叉质押，会让局部违约像高压电网跳闸过载一样瞬间引爆全市场无差别抛售。'],
  sys_carrying: ['moat,valuation', [82, 83, 197], ['industries', 'valuation'], ['inv_v21_lynch_6type', 'inv_pe_trap3'], '破除“线性外推成长股陷阱”的生态铁律：渗透率从 5% 到 30% 是逻辑斯蒂 S 曲线最肥美的陡峭爆发段；一旦行业渗透率跨过 50%–60% 逼近生态承载力天花板，增速必然断崖放缓，此时若仍按 50 倍历史高 PE 买入必遭戴维斯双杀！'],
  sys_cybernetics: ['risk,mind', [29, 146, 199], ['elderlog', 'etflab'], ['inv_rebal_bonus', 'inv_v21_elder_log'], '成熟的个人投资体系本身就是一台维纳控制论闭环机器：设定《投资宪法》目标配比 → 执行买入 → 定期感知估值偏离与基本面误差 → 靠动态再平衡与埃尔德复盘日志执行负反馈纠偏，永不失控脱轨。'],

  // ==================== 16. 历史、政治与社会学 (17) ====================
  h_kondratiev: ['macro,era', [48, 80, 89], ['macrolab', 'industries'], ['e_cycle', 'ai_scaling'], '直接对应第 89 课《康波周期：60年技术长波》：每一轮康波主升浪由底层通用技术革命（蒸汽→电力→信息→AI算力）驱动生产力跃迁，而在旧技术红利耗尽、新范式转换的萧条期，严控债务杠杆、握紧现金流与黄金是守富铁律。'],
  h_thucydides: ['macro,moat', [83, 86, 87], ['macrolab', 'industries'], ['geo_friendshoring', 'inv_overseas_gm'], '大国兴衰交替期的“修昔底德摩擦”直接改写了全球供应链定价逻辑（从效率最低成本转向安全备份与产能出海）；而在缺乏技术壁垒的传统行业，竞争者无节制涌入吃光利润恰是商业版“马尔萨斯内卷陷阱”。'],
  h_weakties: ['moat,era', [33, 59, 82], ['industries', 'cases'], ['e_moat', 'ant_dunbar'], '费雪“闲聊调研法”与职业机会获取的社会网络密码：天天混在同一个同质化炒股群（强连接）只会互相强化偏见；跨行业的一线工程师、经销商与老同学（弱连接）往往能提供最早、最真实的产业链拐点一手情报。'],
  h_matthew: ['moat,valuation', [45, 66, 139], ['stockcheck', 'blowups'], ['e_moat', 'inv_v20_buffett_4rule'], '商业双定律：① 具有网络效应与规模优势的赛道遵循“马太效应”（龙头通吃行业 80% 利润）；② 财报诚信遵循“蟑螂/破窗效应”——巴菲特铁律“厨房里绝不会只有一只蟑螂”，发现管理层第一处会计粉饰或违规担保破窗，立刻一票否决清仓！'],
  h_paradigm: ['moat,era', [47, 48, 122], ['dossiers', 'macrolab'], ['econ_schumpeter', 'inv_gold_ddri'], '无论是商业技术（功能机→智能手机、CPU→GPU并行计算）还是宏观定价（2022年后美债实际利率与黄金脱钩切换至DDRI新范式），在库恩“范式转移”发生时，死守旧教材公式的权威往往亏得最惨。'],
  h_bureaucracy: ['moat,valuation', [17, 44, 46], ['dossiers', 'stockcheck'], ['inv_duan_bizfirst', 'ant_fiction'], '双面社会学透视：① 企业做大后极易滑入推诿僵化的“科层制铁笼”（SG&A管理费用率飙升、创新窒息）；② 顶级消费品牌（如茅台、爱马仕、苹果）的终极护城河，本质上是成功在亿万消费者心中建构了稳固的“想象共同体”身份共识。'],
  h_bourdieu: ['era,moat', [42, 59, 168], ['plan', 'industries'], ['inv_v20_lux_labor', 'inv_duan_bizfirst'], '个人财富复利是三种资本的飞轮转化：用跨学科阅读与专业深耕积累“文化资本”，用本分守信积累“社会资本（声誉）”，最终低摩擦变现为源源不断的场外“经济资本”，再投入宽护城河生息股权完成终身复利。'],
  his_huang: ['macro,valuation', [88, 166, 194], ['tools', 'reportlab'], ['inv_v21_fund_ac_tax', 's_goodhart'], '财政史“黄宗羲定律”在企业与基金费率上的映射：部分机构或平台名义上免除了某项显性小费用，却在托管费、销售服务费、换手冲击成本或隐性抽成上层层叠加新负担；审计总摩擦成本必须穿透看“全口径净到手率”！'],
  his_tacitus: ['valuation,moat', [17, 127, 139], ['blowups', 'antiscam'], ['inv_hk_scam8', 'inv_cash_pool_trap'], '资本市场的“塔西佗死刑”：一家上市公司只要有过一次财务造假、扇贝跑路、违规掏空资金池或大折价老千配股前科，其市场公信力即永久破产——此后哪怕账面仅 4 倍 PE、天天发利好公告，买方也必须终身拉黑零容忍！'],
  his_olson: ['macro,law', [87, 127, 165], ['reportlab', 'debates'], ['l_agency', 'inv_v21_arb_rules'], '奥尔森《集体行动的逻辑》精准解释了公司治理暗礁：成千上万分散的小散户极易因搭便车而放弃投票维权，而持股集中、利益高度一致的控股大股东或管理层小集团却能轻易推动低门槛期权或合股挤出条款——选股必查大股东治理记录！'],
  his_parkinson: ['moat,valuation', [17, 62, 164], ['reportlab', 'dossiers'], ['inv_v20_buffett_4rule', 'inv_cap_alloc'], '企业盛极而衰的组织病：顺境账上钱太多时，平庸管理层必犯“帕金森定律”（总部大楼越盖越奢华、无效中层与PPT部门疯狂繁殖，SG&A占毛利突破30%警戒线）并瞎搞跨界并购（被提拔到能力圈外的不胜任区）。'],
  his_middle_inc: ['macro,moat', [39, 90, 132], ['macrolab', 'industries'], ['inv_overseas_gm', 'econ_smiling'], '国家与制造企业共同面临的跃迁大考：当低廉人力成本红利消退后，不能向微笑曲线两端（核心硬科技研发与全球自主品牌 OBM 出海，如第132课美的/宁德时代）跃升的企业，必将在中间代工夹层中陷入利润枯竭陷阱。'],
  his_fukuyama: ['macro,era', [86, 87, 90], ['macrolab', 'industries'], ['geo_multipolar', 'inv_overseas_gm'], '在全球化从“平坦单一市场”转向多文明圈博弈的时代，中国企业出海不再是简单低价倾销，而必须深谙不同文明圈的本土政商文化、合规底线与本地化产能合资策略，方能赚取跨文化高毛利。'],
  his_iron_cage: ['mind,era', [7, 37, 185], ['plan', 'charter'], ['inv_v21_div_freedom', 'tao_xiaoyao'], '我们努力学习价值投资与打造股息被动现金流的终极人生目的，从来不是为了变成守财奴，而是为了赎回人生选择权——让你有底气推开现代职场无意义内耗的“韦伯理性铁笼”，只做真正有价值与热爱的事业！'],
  his_granovetter: ['moat,macro', [18, 83, 168], ['industries', 'stockcheck'], ['b_redqueen', 'inv_roic_wacc'], '格尔茨“内卷化”直击劣质商业模式要害：全行业加班加点把包装、营销话术与补贴规则卷出花来，但总蛋糕没变大、单位资本回报率 ROIC 一路跌破资金成本 WACC——买方一见“高投入零增量回报”的内卷赛道立刻绕道！'],
  his_collective: ['macro,mind', [49, 50, 149], ['blowups', 'masters'], ['inv_bubble_6signs', 'inv_liq_stampede'], '加尔布雷思说“金融记忆的保质期不超过二十年”：亲历过 2008 或 2015 爆仓痛楚的一代人退场后，从未见过熊市残酷的新一代投资者又会高喊“这次不一样”冲进十倍杠杆；精读第八卷四百年金融崩盘史就是给自己接种跨代免疫疫苗。'],
  his_anomie: ['mind,macro', [37, 41, 138], ['charter', 'antiscam'], ['inv_invest_charter', 'inv_bubble_6signs'], '宏观增速换挡与社会转型期最易出现涂尔干所说的“失范焦虑”——旧刚兑信仰打破后，浮躁人群极易病急乱投医冲进资金盘骗局或百倍妖股赌命；此时一张锚定现金流常识的《个人投资宪法》就是乱世定海神针。'],

  // ==================== 17. 法学、治理与制度 (16) ====================
  l_agency: ['valuation,moat', [17, 62, 165], ['reportlab', 'checklist'], ['inv_cap_alloc', 'inv_v20_esop_test'], '现代股份制企业头号隐患就是“委托-代理冲突”：职业经理人拿着股东的钱去搞天价并购建商业帝国（输了股东买单，赢了高管拿巨额奖金）；核查管理层持股比例、注销回购诚意与高门槛薪酬挂钩是买方必做功课。'],
  l_coase: ['moat,macro', [39, 166, 167], ['debates', 'industries'], ['law_coase_prop', 'inv_v20_one_five'], '科斯定理深刻解释了企业的边界与制度红利：为什么有的集团内部交易扯皮成本比外部市场还高（导致综合集团SOTP折价）？为什么产权与排污配额/产能指标一旦清晰确权交易，原本亏损的资源行业立刻变身稀缺现金牛？'],
  l_compat: ['moat,risk', [17, 138, 165], ['reportlab', 'charter'], ['inv_v20_esop_test', 'game_mechdesign'], '无论评估基金产品（管理人是不是跟投自家基金、旱涝保收收固定高管理费还是靠长期业绩共赢）还是上市公司股权激励，只信“切蛋糕者最后拿”的激励相容铁律，绝不考验人性道德。'],
  l_contract: ['valuation,moat', [17, 158, 191], ['reportlab', 'cases'], ['inv_duan_bizfirst', 'inv_v21_arb_rules'], '因为商业契约永远存在“不完备性”（合同写不尽十年里所有技术剧变与危机意外），所以段永平才把“企业文化与掌舵人本分底色”排在价格前面——和一个总想钻合同漏洞占小股东便宜的实控人合伙，写再厚的条款也会被掏空！'],
  l_moral: ['risk,macro', [53, 142, 162], ['blowups', 'antiscam'], ['inv_svb_mismatch', 'inv_re_offbs'], '2008 次贷危机与无数高息理财暴雷的标准法经济学剧本：募资端吸引最敢赌的劣质借款人（逆向选择），放贷打包机构因有他人兜底而毫无风控疯狂加杠杆（道德风险），靠钻表外监管缝隙套利最终引发系统崩盘。'],
  l_presumption: ['valuation,risk', [66, 139, 164], ['reportlab', 'blowups'], ['inv_v20_ar_sop', 'inv_double_high'], '法庭审判讲“无罪推定”（宁纵勿枉），但买方投研排雷恰恰必须反过来奉行**“财务有罪推定”**！因为全市场有五千只股票可选，只要财报出现存贷双高、审计师频繁更换或附注语焉不详等疑点，无需等证监会立案实锤，直接一票否决拉黑！'],
  law_llc: ['risk,era', [2, 39, 98], ['valuation', 'tools'], ['inv_barbell_rho', 'math_convexity'], '现代股票投资最大的制度红利正是“有限责任”：只要你**绝不借钱融资、绝不裸卖空/裸卖期权**，买普通股天然自带看涨期权式的“亏损严格封顶（最多亏光投入该股的1倍本金），而上行收益十倍百倍永不封顶”的非对称正凸性！'],
  law_trust: ['risk,era', [56, 101, 152], ['plan', 'etflab'], ['inv_etf_iopv_fee', 'phi_handover'], '信托财产独立性不仅是家族财富跨代隔离经营债务风险的法律护盾，也是你手中每一只公募 ETF / 基金的安全基石——基金资产托管在独立银行专户，即便基金公司或券商倒闭，你名下的底层基金份额也 100% 受法律隔离保护！'],
  law_ip: ['moat,valuation', [81, 131, 167], ['industries', 'valuation'], ['inv_patent_cliff', 'inv_v20_toll_bridge'], '看创新药与硬科技公司必须精算“知识产权临时垄断期”：专利保护期内毛利率高达 90%，但一旦 20 年期满跨过“专利悬崖”（第131课），仿制药涌入可令营收一年暴跌 80%！唯有持续研发管线或品牌生态转换成本能接力专利墙。'],
  law_poison: ['valuation,risk', [66, 141, 147], ['blowups', 'backtest'], ['inv_lookahead_bias', 'inv_v20_ar_sop'], '投研与量化回测中的“毒树之果”：① 如果一家公司底层营收流水本身是刷单伪造的（毒树，如瑞幸22亿虚增），由它推算出的高ROE与低PEG估值全都是不可采信的毒果；② 掺入了未来函数的回测神曲线一律作废；③ 严禁触碰违法内幕交易毒果。'],
  law_proportional: ['risk,mind', [21, 126, 172], ['checklist', 'elderlog'], ['inv_v20_crash_sop', 'inv_kelly_half'], '风控动作必须符合“比例原则”：不能因为行业出现一次普通季度波动就把满仓五折好公司全盘恐慌清仓（拿大炮打蚊子错失十年复利），也不能在发现实质财务造假时只温吞减仓 5%（拿苍蝇拍挡灰犀牛）；按冲击量级匹配仓位手术！'],
  law_common_civil: ['macro,valuation', [70, 127, 171], ['debates', 'cases'], ['inv_v20_three_mkt', 'inv_hk_scam8'], '直接影响 A/港/美三地股市生态（第70/127/171课）：美股普通法系下集体诉讼天价赔偿与做空机制极严厉，造假者倾家荡产；港股虽属普通法但对离岸架构老千配股限制宽松（靠买方自审八条红线排雷）；懂不同法域规则才不会跨市场水土不服。'],
  law_fiduciary: ['valuation,risk', [17, 107, 152], ['etflab', 'masters'], ['inv_duan_bizfirst', 'inv_v21_fund_ac_tax'], '芒格痛批许多华尔街中介违背“信义义务”（靠劝客户频繁换手与卖高费率产品赚佣金，而非替客户增值）；无论是挑选指数基金管理人还是上市公司董事会，是否把小股东当真正合伙人履行信义义务是一票否决底线。'],
  law_piercing: ['valuation', [139, 141, 142], ['reportlab', 'blowups'], ['inv_re_offbs', 'inv_cash_pool_trap'], '买方财报法医的“穿透式尽调（刺破合并报表外壳）”：安然利用数千个表外特殊目的实体 SPE 藏债、问题房企利用合联营少数股东权益藏“明股实债”、集团资金池抽干上市公司存款——看财报必穿透关联方与表外担保附注！'],
  law_default: ['valuation,risk', [119, 186, 187], ['blowups', 'valuation'], ['inv_v21_klarman_8020', 'inv_cb_doublelow'], '直接对应第 119/186 课破产重整与信用排雷：买高收益债/低价问题转债或困境股前，必须背熟《破产法》清偿顺位！普通股排在所有员工欠薪、税款、抵押债与转债债权人之后，一旦资不抵债破产重整，老股东权益往往直接清零！'],
  law_coase_prop: ['macro,era', [8, 39, 86], ['macrolab', 'world'], ['inv_v21_arb_rules', 'geo_resource_nat'], '跨国投资与长期复利的制度底盘：唯有在产权界定清晰、法治可预期、不随意没收或恶性摊薄私有股权的制度土壤上，十年期的 DCF 现金流折现才有意义；遇到资源民族主义强征或 2000万合1 恶意挤出小股东的法域暗礁必须严防。'],

  // ==================== 18. 艺术、美学与传播叙事 (16) ====================
  a_peakend: ['moat,mind', [43, 136, 168], ['industries', 'elderlog'], ['inv_v20_lux_labor', 'inv_disp_effect'], '商业与心理双刃剑：① 消费与服务品牌（如苹果开箱、迪士尼烟花、好市多无条件退货结尾）靠极致“峰值与终值体验”锁定超高复购；② 投资者记忆也受峰终定律欺骗——只记住某只妖股涨停峰值快感，忘了整年震荡阴跌的总账亏损！'],
  a_gestalt: ['risk,mind', [55, 138, 175], ['etflab', 'charter'], ['inv_bogle_lazy', 'inv_invest_charter'], '个人投资系统的“包豪斯极简美学（形式追随功能）”：砍掉十几个花里胡哨的看盘指标和几十只杂乱碎股，让你的持仓结构像格式塔设计一样——四笔钱分区清晰、股债核心突出、留出充足现金呼吸白边，一眼看去清爽有序。'],
  a_wabisabi: ['mind,risk', [4, 19, 186], ['valuation', 'charter'], ['inv_mos', 'inv_v21_klarman_8020'], '治愈“精确完美强迫症”的东方投资美学：真实市场里永远买不到最低那一分钱、卖不到最高那一分钱、算不出精准到分的 DCF（侘寂：接纳模糊与不完美）；组合里永远不塞满 100% 仓位与杠杆，留出 15%–20% 现金安全垫即是“留白生机”。'],
  a_sublime: ['mind,macro', [24, 49, 148], ['blowups', 'masters'], ['inv_liq_stampede', 'p_antifragile'], '康德所说的“崇高敬畏感”：当你站在零杠杆、足额现金储备的坚固悬崖安全栏后，俯瞰百年一遇金融海啸（如2008或2020熔断）巨浪拍岸时，内心不再是渺小被吞噬的恐慌，而是对市场自然伟力的敬畏与从容拾贝的清醒。'],
  a_meme: ['macro,mind', [41, 49, 149], ['debates', 'blowups'], ['inv_bubble_6signs', 'psy_lacan_desire'], '诺奖得主席勒《叙事经济学》核心：每一轮超级资产泡沫（郁金香、南海、元宇宙、Meme妖股）本质上都是一场高传染性“叙事模因”病毒大流行！买方要学会识别“故事传播达顶峰（人人拿它当饭桌社交货币）而现金流尚未兑现”的逃顶信号。'],
  a_montage: ['valuation,mind', [27, 66, 164], ['reportlab', 'antiscam'], ['lin_euphemism', 'inv_v20_ar_sop'], '警惕上市公司路演PPT里的“财经蒙太奇剪辑术”：把毫不相干的“国家万亿行业远景镜头”与“自家亏损边缘小业务镜头”剪接在一起，诱导散户自动脑补出“十倍龙头”幻觉；拆穿蒙太奇只需单看分部真实营收与自由现金流！'],
  med_medium: ['mind,era', [27, 36, 137], ['elderlog', 'charter'], ['inv_turnover_drag', 'ai_shannon'], '麦克卢汉“媒介即讯息”解释了为什么移动互联网时代散户换手率更高：天天刷 15 秒财经短视频和实时弹窗行情软件，媒介形式本身就在把你的大脑改造成“秒级冲动反射弧”；坚持在电脑/纸面完整精读 PDF 原版年报，媒介本身就在帮你筛选长线定力！'],
  med_spiral: ['mind,macro', [26, 41, 149], ['debates', 'roundtable'], ['inv_bubble_6signs', 'inv_second_level'], '市场极端顶部与极端底部形成的核心舆论机制：牛市 6000 点时看空提示风险的人会被群嘲骂到闭嘴（沉默的螺旋），于是满屏只剩一致看多死多头；反之熊市深渊看多价值的人也集体失声——当全网只剩一种极端声音时，反转已近在咫尺！'],
  med_echo: ['mind,valuation', [6, 27, 91], ['debates', 'elderlog'], ['inv_second_level', 'inv_bubble_6signs'], '算法推荐时代最大的投研陷阱：一旦你重仓了某只股票并搜过两篇看多文，全网算法就会每天精准喂你十篇吹捧它的死多头爽文（信息茧房）！破茧唯一办法是主动来本站「154 正反对读」，强迫自己先读通最犀利的反方做空逻辑。'],
  med_golden: ['risk,valuation', [56, 135, 160], ['etflab', 'tools'], ['inv_barbell_rho', 'inv_rebal_bonus'], '优秀资产配置与估值买点的比例和谐感：格雷厄姆推崇股债在 25%–75% 之间随估值摆动（中枢 50/50），老唐推崇合理价值打五到六折（~0.6 黄金安全垫）入场，塔勒布杠铃以约 80/20 划分极度安全底盘与正凸性进攻，皆暗合自然抗风险最优比例。'],
  med_defam: ['moat,valuation', [34, 46, 168], ['industries', 'blindbox'], ['inv_duan_bizfirst', 'phi_epoche'], '彼得·林奇“在日常生活里发现十倍股”的审美眼光正是“陌生化效应”：别人每天喝矿泉水、用快递、逛超市熟视无睹，买方却能突然跳出习惯麻木，像外星人第一次看到一样惊叹——“咦？这瓶两块钱的水居然不用打广告就能拿 30% 净利率？！”'],
  med_3act: ['moat,valuation', [43, 44, 196], ['dossiers', 'blindbox'], ['inv_capex_bottom', 'inv_v21_lynch_6type'], '困境反转十倍股（如 1997 濒死苹果、2014 微软转型、周期出清龙头）都是教科书级的商业“三幕剧”：第一幕旧稳态被打破暴跌，第二幕漫长痛苦的削减CapEx/清库存/换帅重塑（最佳潜伏期），第三幕经营杠杆爆发迎来盈利与估值戴维斯双击！'],
  med_kitsch: ['valuation,mind', [17, 140, 164], ['blowups', 'reportlab'], ['lin_euphemism', 'inv_cip_prepay_hole'], '一眼识破资本市场的“商业刻奇（Kitsch 媚俗煽情）”：凡是在致股东信或发布会上不谈 ROIC、不谈净现比、不谈错题教训，却满篇煽情高呼“为梦想窒息、情怀改变世界、生态化反”赚散户热泪的管理层（如昔日乐视），99% 正在后台疯狂减持套现！'],
  med_less_more: ['risk,mind', [55, 137, 175], ['etflab', 'charter'], ['inv_bogle_lazy', 'inv_v20_watchlist'], '投资水平与持仓复杂度成反比（少即是多）：新手账户里有 35 只基金和股票、屏幕挂满 12 条均线指标；宗师阶段往往只剩“极简宽基/红利底盘 + 3–5 家看透骨髓的印钞机 + 五颗子弹核心跟踪指标”，越少越锋利。'],
  med_aura: ['moat,era', [46, 109, 168], ['industries', 'stockcheck'], ['inv_v20_lux_labor', 'inv_goodwill'], '本雅明“灵晕（Aura）”精准定义了 AI 零边际复制时代最值钱的商业护城河：凡是能被算法无限批量复制的数字平庸品必迅速贬值；而拥有百年历史沉淀与产地独占的原浆名酒、手工顶奢、真实线下稀缺体验与高信任个人品牌，因不可复制的“灵晕”反而溢价倍增！'],
  med_framing: ['mind,valuation', [27, 36, 137], ['cases', 'debates'], ['psy_anchoring', 'inv_pe_trap3'], '财经媒体与卖方每天都在用“议程设置”牵着散户鼻子走：天天把某热门板块推上头条，让你误以为“不买这板块就错失整个时代”；关掉热点热搜榜，按自己的 300 页年报清单主动设置你自己的投研议程，才是买方独立的第一步。'],

  // ==================== 19. AI、计算与信息论 (19) ====================
  ai_shannon: ['mind,valuation', [27, 91, 137], ['reportlab', 'cases'], ['inv_v20_ar_sop', 'inv_v20_event_exp'], '香农信息论直接揭示了市场定价密码：① 天天重复的共识老生常谈信息熵为零（早已 Price-in 进股价）；唯有大幅偏离市场一致预期的“预期差（超预期财报/产能突变）”才携带高信息量改写价格；② 投研第一要务是砍掉 99% 盘中噪音提升信噪比。'],
  ai_turing: ['valuation,risk', [3, 98, 186], ['checklist', 'valuation'], ['inv_duan_bizfirst', 'inv_v21_klarman_8020'], '“P vs NP（难找答案 vs 易验答案）”的买方妙用：去预测下个月哪家小公司能逆袭成十倍黑马是极难求解的 NP 难题；但反过来，用巴菲特四把财务硬尺“检验一家已胜出的龙头是不是好生意、当前价格是不是打五折”却是极易快速核验的 P 问题！'],
  ai_transformer: ['moat,valuation', [61, 80, 163], ['industries', 'reportlab'], ['inv_capex_fcf', 'ai_scaling'], '两层映射：① 产业上，Transformer 引爆了第 80/109 课的全球算力芯片、HBM内存与电力基础设施资本开支超级周期；② 投研思维上，读年报不能逐句孤立死读，要开启“全局自注意力机制”——把表内货币资金、表外担保、附注税率与管理层减持同时交叉计算关联权重！'],
  ai_scaling: ['era,moat', [48, 79, 80], ['industries', 'dossiers'], ['inv_capex_fcf', 'e_jevons'], '看懂当代美股与全球科技巨头资本开支军备竞赛的核心定律：Scaling Law 迫使云巨头陷入“不投千亿买算力怕掉队出局、投了千亿短期折旧吞噬自由现金流”的战略博弈（第109/112课），买方须持续紧盯算力投入能否转化为真实应用端现金流回报。'],
  ai_flywheel: ['moat,era', [42, 45, 80], ['industries', 'plan'], ['e_moat', 'inv_duan_bizfirst'], '在 AI 应用层选股要警惕“套壳伪护城河”（通用大模型底座迅速水电化降价），真正宽阔的护城河在于嵌入企业核心工作流的转换成本与独家闭环反馈数据飞轮；对个人而言，跨界认知广度 × AI 工具杠杆正是新时代最强的场外现金流放大器。'],
  ai_bandit: ['risk,era', [21, 175, 197], ['tools', 'etflab'], ['inv_v20_watchlist', 'inv_v21_lynch_6type'], '强化学习“多臂老虎机（探索 vs 利用）”完美解决能力圈拓展与重仓矛盾：用 90%–95% 资金严格“利用（Exploit）”已彻底验证的宽基、红利与核心能力圈印钞机稳收复利；同时拨出 <5%（或1000股观察仓）低成本“探索（Explore）”新行业，绝不拿身家主仓去冒险探索！'],
  ai_align: ['moat,law', [17, 152, 165], ['reportlab', 'antiscam'], ['l_agency', 'inv_v20_esop_test'], 'AI 的“目标对齐难题”与金融界“委托代理冲突”100% 同构：券商App、高频投顾与不良管理层的底层目标函数往往是“最大化你的交易佣金或高管套现”，而非“最大化你的十年净值”！选任何工具与合伙人前，先做底层激励目标函数对齐审计。'],
  ai_rag: ['valuation,era', [9, 163, 164], ['reportlab', 'checklist'], ['inv_v20_ar_sop', 'phil_falsify'], '顶级买方大脑从不靠模糊印象拍脑袋（极易产生记忆幻觉），而是像 RAG 架构一样工作：遇到任何投资争论，先去本站 1739 份一手材料库或巨潮/SEC 原始年报附注中精准检索一字不差的原始表格证据，再基于铁证推理结论！'],
  ai_agent: ['era,moat', [42, 80, 169], ['industries', 'tools'], ['inv_v20_unit_econ', 'ai_flywheel'], 'AI 从聊天玩具迈向自主执行任务的 Agent 智能体，正在彻底改写 SaaS 软件行业的估值底层（第169课）：从“按人头席位（Per-Seat）收费”转向“按交付结果（Outcome-Based）收费”，谁掌握垂直行业闭环工具链谁将重夺定价权。'],
  ai_backprop: ['mind,risk', [29, 38, 199], ['elderlog', 'blindbox'], ['inv_v21_elder_log', 'inv_v21_buy_wrong'], '为什么你的投资认知能逐年进化？全靠“误差反向传播”！每一次预测价值与三年后真实业绩/市场结果的偏差（Loss），通过埃尔德左右页复盘日志一路反向追查到最初是哪个估值假设或情绪权重出了错，微调一次认知权重，十年后便是宗师级神经网络。'],
  ai_overfit: ['risk,valuation', [35, 147, 193], ['backtest', 'debates'], ['inv_overfit_bias', 'inv_v21_grid_myth'], '直接对应第 147 课《回测过拟合陷阱》：如果一个量化策略需要调 8 个神奇均线参数才能在过去五年 A 股赚年化 40%，那它只是把历史随机噪音死记硬背了下来，实盘样本外必亏得一塌糊涂！真正伟大的法则（低估+高ROIC+分散低费率）参数极简且跨百年跨国通用。'],
  ai_rlhf: ['moat,valuation', [66, 96, 166], ['reportlab', 'cases'], ['s_goodhart', 'inv_v21_channel_push'], '机器学习里的“奖励黑客（Reward Hacking）”正是上市公司财务粉饰的精准写照：当市场只按季度 EPS 增速给高估值奖励时，管理层就会像卡 Bug 刷分的 AI 一样，靠压货、削减必要研发费用或改变坏账折旧假设来“黑入”利润指标，牺牲企业长期生命力。'],
  ai_hallucination: ['valuation,era', [9, 27, 163], ['reportlab', 'checklist'], ['inv_v20_ar_sop', 'inv_lookahead_bias'], '用 AI 辅助投研的第一保命纪律：大模型遇到冷门财报数字时极易一本正经地编造市盈率、毛利率甚至假巴菲特语录（概率续写幻觉）！可以用 AI 启发跨界视角与拆解逻辑框架，但凡涉及财务数字、估值分母与交易规则条款，必须 100% 核对原始年报与交易所公告！'],
  ai_zkp: ['valuation,moat', [14, 151, 185], ['reportlab', 'stockcheck'], ['inv_div_tr_index', 'inv_v21_div_freedom'], '散户乙名言“吹牛皮是要交税的”正是商业版“零知识证明”：作为外部小股东，你无需钻进公司保险柜查每一张机密合同，只要看它是否连续十年真金白银向全体股东派发高额现金分红并足额缴纳完税——真现金分红本身就是不可伪造的盈利能力数学证明！'],
  ai_bft: ['valuation,risk', [27, 141, 183], ['reportlab', 'blowups'], ['inv_v21_channel_push', 'inv_v20_ar_sop'], '资本市场天然是一个充满“拜占庭叛徒节点”（夸大其词的卖方、美化报表的管理层、带节奏的庄家小作文）的网络；买方的“拜占庭容错共识算法”就是多源独立交叉验证——企业报表、海关出口数据、税务局完税、上下游竞争对手口径四方对得上，才采信为真！'],
  ai_mdl: ['valuation,mind', [9, 55, 164], ['reportlab', 'checklist'], ['phil_razors', 'inv_duan_bizfirst'], '信息论版奥卡姆剃刀：解释一家公司为什么赚钱如果只需要一句话（如“大家过年请客必喝茅台且无可替代”），它的商业模型描述长度极短、泛化生命力极强；如果需要用五十个晦涩新概念和十层关联架构才能解释它怎么赚钱，多半是庞氏骗局或伪商业模式！'],
  ai_jagged: ['era,mind', [3, 42, 109], ['industries', 'checklist'], ['inv_duan_bizfirst', 'ai_hallucination'], '既看清 AI 商业落地节奏（锯齿状前沿意味着有些高薪白领分析被瞬间替代，而看似简单的线下物理履约却极难替代，重塑各行业护城河），也清醒认识投资者自身能力圈的“锯齿状”——你在本职工程领域是专家，绝不代表跨进陌生医药期货也能自动正确！'],
  ai_moore_wall: ['era,moat', [48, 79, 83], ['industries', 'cases'], ['inv_hydro_depr', 'inv_coal_longterm'], '直接打通科技股与能源公用事业股的硬核桥梁（第48/80/83/156课）：大模型撞上“内存墙与能耗墙”，一方面让 HBM 高带宽存储与先进封装成为算力咽喉，另一方面让稳定廉价的绿电、水电、核电与电网设备从传统公用事业摇身变为 AI 时代的刚性物理底座！'],
  ai_compute_law: ['mind,valuation', [10, 36, 186], ['checklist', 'elderlog'], ['inv_v21_klarman_8020', 'inv_fatpitch'], 'AI 最新范式证明“遇到重大难题时多分配推理思考时间（Test-Time Compute），准确率呈数量级跃升”；人类买方交易同理——盘中 3 秒钟拍脑袋下单是零算力直觉赌博，强制启动“买前十条清单 + 24小时冷静推理验证”，就是给你的真金白银开启深度思考模式！'],

  // ==================== 20. 语言学与符号学 (16) ====================
  lg_sign: ['valuation,macro', [8, 20, 171], ['valuation', 'macrolab'], ['inv_m2', 'inv_v20_three_mkt'], '金融防幻觉基石：股票代码、纸币面额与“市盈率数字”都只是人为约定的“能指外壳”，背后对应的真实购买力与企业十年自由现金流才是“所指实质”——绝不要因为拆股1送10股价从100元变10元（能指变小），就误以为公司变便宜了！'],
  lg_sapir: ['mind,valuation', [1, 61, 200], ['guide', 'reportlab'], ['inv_owner', 'inv_roic_wacc'], '萨丕尔-沃夫假说解释了为什么学完这 574 个词条你会换一双眼睛看世界：脑子里只有“庄家、主力、洗盘、金叉”词汇的人，看到的股市永远是赌场；当你掌握了“ROIC、净现比、负营运资本、遍历性、护城河半衰期”这套买方语言，你才能真正看见商业复利大陆！'],
  lg_metaphor: ['mind', [2, 157, 193], ['masters', 'debates'], ['inv_sanhuyi_hen', 'inv_duan_bizfirst'], '你底层采用哪一个“概念隐喻”，直接决定你的投资死活：把股市隐喻成“厮杀战场/赌场”的人，必然天天满身戾气盯盘做T最终阵亡；像散户乙和段永平那样把买股票隐喻成“养下蛋老母鸡 / 种果树守收成”的人，暴跌时只会高兴能多买几只便宜母鸡！'],
  lg_pragmatics: ['valuation', [17, 163, 164], ['reportlab', 'blowups'], ['inv_v20_ar_sop', 'lin_euphemism'], '读年报 MD&A（管理层讨论与分析）和央行货币政策报告必须懂“语用学潜台词”：当一贯平实的管理层突然大量使用修饰性形容词、避谈核心单品销量而改谈“生态赋能”，或审计师出具“带有强调事项段的无保留意见”，言外之意就是拉响了最高级别排雷警报！'],
  lg_deconstruct: ['valuation,mind', [32, 66, 164], ['debates', 'reportlab'], ['inv_second_level', 'inv_pe_trap3'], '用德里达“解构主义”拆解卖方研报与主流共识：任何一篇高喊“永续高增长白马”的研报内部都藏着自我瓦解的矛盾前提（例如假设一家公司连续20年增速30%，算下来届时营收将超过全国GDP）——揪出文本内部隐含的荒谬假设，一秒戳破泡沫估值！'],
  lg_baudrillard: ['moat,mind', [46, 49, 168], ['industries', 'blowups'], ['inv_v20_lux_labor', 'inv_bubble_6signs'], '鲍德里亚《消费社会》一箭双雕：① 商业分析上，帮你彻底看懂顶奢（爱马仕）、潮玩与高端白酒为何能脱离物理原料成本赚取 80%–90% 符号溢价毛利；② 投资防坑上，警惕没有任何真实业务、纯靠白皮书和K线滤镜编织的“金融拟像空气币/概念壳股”！'],
  lin_speech_act: ['macro,valuation', [67, 162, 165], ['macrolab', 'reportlab'], ['inv_us10y', 'inv_v20_reduce_calc'], '金融市场里最强大的“以言行事（说话即直接改写现实）”：德拉吉一句“不惜一切代价捍卫欧元”或美联储主席的“前瞻性指引”无需动用一分钱就能瞬间压平国债利差；但对上市公司口头“战略合作/增持意向”公告，买方必须严格区分口头表态与已交割真金白银！'],
  lin_chomsky: ['valuation,era', [61, 100, 180], ['reportlab', 'guide'], ['inv_dcf', 'inv_dupont'], '商业世界虽然有五千家千差万别的上市公司（无数表层句子），但底层共享着同一套“商业普遍深层语法”（投入资本 → 创造产品差异化价值 → 收回超越资金成本 WACC 的自由现金流）；吃透三表勾稽与 DCF 深层语法，拿到任何陌生新行业年报都能迅速读懂！'],
  lin_barthes: ['moat,mind', [46, 130, 168], ['industries', 'antiscam'], ['inv_v20_lux_labor', 'inv_goodwill'], '罗兰·巴特“二级神话符号”既是顶级消费品经济商誉的印钞机（把钻石和婚姻永恒绑定、把名酒和商务尊重绑定，从而获得无须巨额有形资产的提价特权），也是理财骗局的惯用伎俩（把庞氏高息盘嫁接上“精英私享、财富自由”二级神话收割中产）。'],
  lin_diff: ['valuation,mind', [20, 73, 190], ['debates', 'valuation'], ['inv_v21_tenbagger_q4', 'inv_second_level'], '市场对“核心资产”“成长股”“红利股”的定义从不是僵死不变的，总在与其他资产的比价差异（ERP股债利差）和对未来现金流的不断推延预期中动态流转；切忌刻舟求剑把五年前的市场标签焊死在今天已经变质的标的上。'],
  lin_drift: ['valuation,mind', [5, 116, 164], ['checklist', 'etflab'], ['inv_index_trap', 'inv_goodwill_moat'], '金融圈最危险的“概念通胀与语义漂移”：当连炒短线题材的游资都自称“价值投资”、连净利率 2% 的代工厂都自称拥有“宽广护城河”、连单行业押注基金都取名“核心宽基”时，买方必须立刻把概念还原回硬核定量指标（ROIC>15%、净现比>1），拒绝被贬值词汇忽悠！'],
  lin_grice: ['valuation,moat', [17, 163, 164], ['reportlab', 'masters'], ['inv_duan_bizfirst', 'inv_v20_ar_sop'], '巴菲特致股东信之所以被奉为全球买方圭臬，正因为严守格莱斯四准则（把失误放第一页讲透、数据清晰不绕弯）；反之，凡是年报故意违反合作原则——堆砌几十页晦涩生造黑话、关键坏账亏损一笔带过的管理层，大概率正在掩盖难以启齿的经营窟窿！'],
  lin_power: ['mind,risk', [55, 152, 194], ['antiscam', 'etflab'], ['inv_bogle_lazy', 'inv_v21_fund_ac_tax'], '传统华尔街与高费率理财机构最擅长施展布尔迪厄所说的“符号暴力”——故意发明一整套普通人听不懂的拗口金融衍生品黑话，让你自惭形秽以为“理财太深奥只能交 2% 管理费求专家管”；博格指数革命一举戳穿皇帝新衣：极简低费率宽基长期打败 85% 华尔街专家！'],
  lin_rhetoric: ['valuation,mind', [9, 141, 164], ['reportlab', 'antiscam'], ['inv_v20_ar_sop', 'inv_ma_redline'], '拆解一切商业路演与研报的三把手术刀：骗子与泡沫股最爱猛攻 Pathos（煽动错过暴富焦虑与宏大情怀）并借名人站台伪造 Ethos（虚假信誉背书），唯独缺少 Logos（经得起交叉验证的单位经济模型与现金流铁证）；买方永远只认 Logos + 十年诚信历史记录！'],
  lin_euphemism: ['valuation', [66, 163, 164], ['reportlab', 'blowups'], ['inv_v20_ar_sop', 'inv_cip_prepay_hole'], '直接对应第 163/164 课《年报 MD&A 防忽悠解码词典》：财报里写“战略性投入期”翻译过来常是“烧钱失血亏惨了”；写“优化渠道库存结构”常是“终端卖不动经销商压货爆仓了”；写“商誉减值一步到位轻装上阵”实则是“当年高价瞎并购的钱彻底打水漂洗大澡了”！'],
  lin_zipf: ['moat,era', [3, 82, 186], ['industries', 'guide'], ['m_power', 'inv_v21_klarman_8020'], '齐夫幂律在商业与学习中的双重统治力：① 互联网流量、应用商店下载与消费品牌心智呈齐夫分布（第1名吃掉第2名两倍、第3名三倍以上的注意力利润）；② 投研学习同样如此——死磕透前 20% 最核心的财务与估值母词条，就能解决 80% 以上的实战防雷决策！'],

  // ==================== 21. 软件架构、工程与产品设计 (14) ====================
  eng_cohesion: ['risk,moat', [56, 170, 197], ['etflab', 'stockcheck'], ['inv_formation', 'inv_v20_sotp_disc'], '顶级资产配置与企业架构同守“高内聚、低耦合”：① 你的家庭“四笔钱”（应急现金、稳健固收、宽基红利、高弹进攻）职责纯粹高内聚、相关性极低（低耦合，一处受冲击绝不牵连生活底盘）；② 聚焦主业高内聚的企业估值远胜业务杂乱纠缠的多元化集团（SOTP折价）。'],
  eng_cap: ['risk,macro', [56, 69, 138], ['etflab', 'macrolab'], ['econ_trilemma', 'inv_alloc'], '正如分布式系统逃不出 CAP 定理、国际宏观逃不出蒙代尔不可能三角，任何金融资产也逃不出**“投资不可能三角（高收益、低波动/高安全、高流动性）”**——存款安全流动但收益低，优质股权收益高流动好但必承受短期波动；凡宣称三者兼得的理财产品 100% 是庞氏骗局！'],
  eng_idempotency: ['risk,mind', [28, 138, 146], ['checklist', 'charter'], ['inv_invest_charter', 'inv_rebal_bonus'], '把你的买前检查与调仓规则设计成“幂等系统”：面对同一份年报和同一个市场估值水平，无论你今天看一遍、还是盘中被大V噪音刺激后再看十遍，按定量估值锚与再平衡阈值算出的操作结论完全一致，彻底杜绝因情绪抖动重复追单或乱改仓位！'],
  eng_breaker: ['risk', [138, 148, 172], ['charter', 'elderlog'], ['inv_invest_charter', 'inv_v20_crash_sop'], '把高可用工程三板斧直接写进《个人投资宪法》：① **限流**（单笔新增买入不超过总资金 10%，严禁一把梭哈）；② **熔断**（发现财务造假立刻无条件清仓切断传染；组合回撤触警报线暂停一切冲动加仓）；③ **降级**（情绪失控或熬夜疲惫期主动关闭交易权限，只保留宽基定投核心服务）！'],
  eng_techdebt: ['valuation,moat', [16, 105, 142], ['reportlab', 'blowups'], ['inv_ev_true', 'inv_re_offbs'], '企业经营里的“财务债与商业欠账”和软件技术债一模一样：为了冲短期季度利润而克扣研发、压榨供应商、向经销商透支压货或搞表外明股实债，表面看当期跑得飞快，实则在底层欠下高息复利技术债，两三年后必以毛利崩塌或债务违约推倒重来！'],
  eng_mvp: ['risk,era', [3, 175, 199], ['blindbox', 'checklist'], ['inv_v20_watchlist', 'ai_bandit'], '拓展新行业能力圈的精益 MVP 打法：绝不闭门幻想三年后一把满仓重注陌生赛道，而是先用“去名盲盒模拟 + 占总资产 <0.5% 的 1000 股实盘观察仓（MVP）”逼自己连续跟踪四个季度年报季报，验证商业逻辑真能跑通现金流后再逐步迭代升仓。'],
  eng_pokayoke: ['risk,mind', [28, 157, 185], ['checklist', 'charter'], ['inv_sanhuyi_hen', 'inv_invest_charter'], '最高级的风控从不考验临场意志力，而是丰田式“物理防呆（Poka-Yoke）”：像散户乙那样**压根不开通融资融券和期权裸卖权限**（从物理接口上让你永远不可能爆仓！）、把三年内买房看病的钱存进独立隔离账户、下单前强制过十条勾选闸门，想犯致命大错都犯不了！'],
  eng_abstraction: ['valuation,risk', [53, 116, 153], ['etflab', 'reportlab'], ['inv_index_trap', 'inv_pe_trap3'], '金融工具处处遵循“抽象泄漏定律”：平时买 ETF、看 PE 分位或买风险平价基金感觉像一键傻瓜黑盒，一旦遇到极端行情（QDII外汇额度锁死溢价 42%、成分股大面积亏损致 PE 分位失真、股债相关性突变），黑盒抽象立刻泄漏！真买方必须看懂底层一二级申赎与会计构成。'],
  eng_backpressure: ['risk,macro', [65, 130, 175], ['industries', 'reportlab'], ['inv_liquor_inv', 'inv_v21_channel_push'], '顶级消费品龙头（如优秀年份的高端名酒或爱马仕）深谙供应链“背压机制”：一旦感知终端动销放缓、渠道库存水位升高，总部主动控量停货降速，绝不硬往经销商缓冲区塞货撑爆渠道价格体系；个人接收财经信息亦需开启背压，拒绝噪音灌爆大脑。'],
  eng_premature: ['mind,risk', [1, 55, 195], ['guide', 'etflab'], ['inv_bogle_lazy', 'inv_v21_klarman_8020'], '新手最常犯的“过早优化”：本金才五万、连三张财报都没读顺、场外工资储蓄率还没提上来，就每天花四小时纠结“汇率对冲磨损 0.1%、网格步长设 1.8% 还是 2.1%”——先抓准“场外攒本金 + 低费宽基/五折印钞机 + 零杠杆”这 95% 的大方向，别在 1% 枝节上空耗生命！'],
  eng_single_point: ['risk', [56, 93, 148], ['checklist', 'etflab'], ['inv_alloc', 'm_ergodic'], '家庭财富架构排雷第一铁律——彻底消灭“单点故障（SPOF）”：如果你的全部身家、你的工资收入来源和你的房产全都押在同一个行业甚至同一家公司上（如某房企员工满仓自家股票加买自家期房），一旦该行业入冬就是人生全局瘫痪！收入与核心持仓必须跨行业解耦备份。'],
  eng_jtbd: ['moat,valuation', [2, 5, 47], ['industries', 'stockcheck'], ['inv_duan_bizfirst', 'econ_schumpeter'], '克里斯坦森“待办任务（JTBD）”是预判技术颠覆护城河的神器：用户雇佣柯达胶卷的真实任务不是“买化学银盐塑料片”，而是“留存分享美好记忆”（所以智能手机瞬间消灭胶卷）；看清用户雇佣该产品的底层不变任务，才能分辨谁是十年不怕颠覆的真护城河！'],
  eng_unix: ['risk,era', [55, 113, 160], ['etflab', 'tools'], ['inv_bogle_lazy', 'inv_fragment_reuse'], '组合构建的“Unix 哲学”：不要去买规则繁复、层层嵌套收费的结构化理财拼盘大黑盒；而是用几个职责极其纯粹透明的低费率基础原子工具（沪深300 ETF + 红利低波 ETF + 国债/短融 + 黄金 ETF）自由管道组合，既透明可控又省下巨额每年管理费！'],
  eng_lindy: ['moat,mind', [31, 46, 189], ['masters', 'dossiers'], ['phy_half_life', 'inv_goodwill'], '塔勒布最推崇的“林迪时间过滤器”：① 选书不追畅销榜快餐，只精读活了 30–80 年依然闪光的格雷厄姆、巴菲特致股东信与《穷查理宝典》；② 选长期底仓偏爱已经存活了上百年、历经两次世界大战与无数经济危机仍被消费者热爱的“林迪型消费/金融特许权生意”（可口可乐、茅台、穆迪）！'],

  // ==================== 22. 地缘政治与全球秩序 (14) ====================
  geo_heartland: ['macro,era', [71, 86, 87], ['macrolab', 'industries'], ['inv_supply_cap', 'inv_coal_longterm'], '海权与陆权大博弈直接重塑全球大宗资源与供应链定价：海权通道主导全球低成本海运贸易繁荣，而欧亚大陆腹地握有能源、关键矿产与陆路战略纵深；大国博弈加剧期，本土自主可控能源（神华煤炭/水电）与资源矿产的战略安全溢价显著抬升。'],
  geo_rimland: ['macro,moat', [70, 90, 132], ['macrolab', 'industries'], ['inv_overseas_gm', 'geo_friendshoring'], '东亚、东南亚、南亚与西欧沿海“边缘地带”聚集了全球最密集的制造业集群与消费人口；跟踪中国高端制造龙头（家电、新能源、工程机械、电子链）向东南亚、中东、拉美边缘工业带产能辐射与 OBM 品牌扎根，是看懂未来十年出海阿尔法的地理坐标。'],
  geo_chokepoint: ['macro,risk', [71, 87, 122], ['macrolab', 'cases'], ['inv_clock_stagflation', 'inv_commodity_dual'], '苏伊士运河、红海曼德海峡、霍尔木兹海峡与马六甲海峡一旦受地缘冲突受阻，绕行好望角不仅让油轮集装箱运距暴增（直接引爆航运运价弹性），更会通过能源供给冲击触发全球“输入型滞胀”，打破传统股债相关性！'],
  geo_petrodollar: ['macro', [8, 68, 86], ['macrolab'], ['inv_gold_ddri', 'inv_us10y'], '理解过去五十年全球美元潮汐（美联储加息抽干新兴市场、降息推升全球资产）与近年“石油美元松动→多币种本币结算+各国央行狂买黄金”的百年货币大变局（直接对应第68/86/122课全球宏观定价范式大切换）。'],
  geo_security_dil: ['macro,moat', [79, 87, 109], ['industries', 'macrolab'], ['inv_clock_stagflation', 'inv_supply_cap'], '地缘“安全困境”投射到产业界就是关税壁垒升级与半导体/AI算力/关键矿产的“冗余备份建设”：全球从追求极致单一最低成本（Just-in-Time）全面转向安全备份优先（Just-in-Case），抬升了全球长期通胀中枢，也催生了国产替代硬科技设备材料的历史机遇。'],
  geo_friendshoring: ['moat,macro', [90, 111, 132], ['industries', 'cases'], ['inv_overseas_gm', 'inv_heavy_moat'], '面对跨国关税与友岸外包重构，真正顶级的中国制造龙头（如福耀玻璃提前赴美建厂、宁德时代与美的全球本土化布局）早已把“中国卖全球”升级为“全球造卖全球”，把地缘壁垒反手变成了淘汰中小出口对手的极高准入护城河！'],
  geo_softpower: ['moat,era', [43, 46, 90], ['industries', 'dossiers'], ['inv_goodwill', 'inv_overseas_gm'], '国家有软实力，企业更有“品牌文化软实力”：硬实力是工厂产能与成本控制，软实力则是苹果、爱马仕、泡泡玛特或顶级游戏IP让人不比价主动排队的文化审美共鸣——中国制造出海从 OEM 代工迈向 OBM 高毛利品牌，核心就是补齐文化叙事软实力。'],
  geo_deterrence: ['moat,macro', [18, 86, 92], ['debates', 'industries'], ['game_titfortat', 'inv_cash_debt'], '商业巨头间的“核威慑均衡”：手握两千亿净现金储备的行业霸主（如苹果、腾讯、顶级现金牛），这笔巨额净现金本身就是最强战略威慑——让潜在挑战者深知“挑起恶性补贴价格战必先被拖死”，从而不战而屈人之兵，稳守高毛利格局！'],
  geo_buffer: ['risk,macro', [56, 87, 110], ['plan', 'macrolab'], ['inv_mos', 'inv_neg_equity'], '国家靠辽阔内需、能源粮食自给构筑抵御封锁的“战略纵深”；家庭与企业财务同样必须构筑“资产负债表战略缓冲带”——三年不动用的生活费现金垫、高首付权益缓冲与多元低相关资产，让你在任何外部裁员或股灾封锁下拥有从容反击的纵深！'],
  geo_arbitrage: ['risk,era', [70, 129, 159], ['etflab', 'masters'], ['inv_jp_shosha_arb', 'inv_v20_three_mkt'], '跨市场买方的“全球估值与货币地缘套利”：① 同一家优质中国公司若在港股比 A 股折价 40% 且扣完 20% 红利税后股息率仍显著更高，便可跨市场择优配置（第70/171课）；② 巴菲特发超低息日元债买高分红日本五大商社（第159课），更是教科书级跨国利率套利！'],
  geo_sanction: ['macro,risk', [68, 86, 122], ['macrolab', 'etflab'], ['inv_gold_ddri', 'inv_perm_portfolio'], '2022 年欧美冻结俄外汇储备与 SWIFT 武器化，是改写当代大类资产定价的里程碑事件：它直接打破了“美债=全球所有央行绝对零风险底仓”的旧假设，驱动新兴市场央行持续战略增持无对手方违约风险的实物黄金（第68/122课），确立黄金长周期新底座。'],
  geo_multipolar: ['macro,risk', [69, 86, 160], ['macrolab', 'etflab'], ['inv_swensen_model', 'inv_perm_portfolio'], '达利欧《变化中的世界秩序》核心预警：在单极秩序向多极秩序转换的动荡十年里，押注单一国家单一法币计价的债券或股票面临更高的地缘尾部风险；通过本土核心优质股权 + 适度跨市场宽基 + 黄金储备的多极化配置，方能稳坐钓鱼台。'],
  geo_tech_sovereign: ['era,moat', [48, 79, 80], ['industries', 'dossiers'], ['ai_moore_wall', 'inv_fragment_reuse'], '科技主权与算力独立博弈让半导体设备材料、EDA、先进制程代工、国产操作系统与算力基建具备了超越普通商业周期的战略刚需底盘；但买方实操仍须严守估值纪律——分清谁真有不可替代硬技术突破、谁只是蹭国产替代概念骗补助的伪科技（第143课排雷）！'],
  geo_resource_nat: ['macro,valuation', [71, 87, 115], ['industries', 'macrolab'], ['inv_supply_cap', 'inv_commodity_dual'], '直接对应第 87/115 课资源股供给约束与跨境排雷：印尼禁镍原矿、非洲与拉美锂铜矿资源国频繁加征暴利税或强制国有化参股，一方面抬升了全球矿产长期边际供给成本（利好存量资源价格），另一方面警示买出海矿企必须高度分散单一高危国别政治敞口！'],

  // ==================== 23. 人类学与大历史文明 (14) ====================
  ant_fiction: ['macro,moat', [8, 46, 68], ['macrolab', 'industries'], ['inv_m2', 'inv_goodwill'], '赫拉利“共同虚构故事”一语道破金融与商业最高机密：纸币、上市公司法人、信用评级与茅台/爱马仕的品牌溢价，全都是几十亿智人共同相信的“主体间真实故事”！故事共识越稳固千年不破（黄金、顶级心智品牌），护城河就越坚不可摧；共识一旦坍塌（庞氏币/造假股）一夜归零。'],
  ant_wheat: ['mind,era', [7, 30, 37], ['plan', 'elderlog'], ['inv_v21_div_freedom', 'inv_turnover_drag'], '警惕“股票驯化了投资者”的现代农业陷阱：你买股票学理财，本是为了让资产替你打工、换取人生时间自由；如果你因为满仓加杠杆或买了一堆烂股，变成每天盯盘六小时、夜夜失眠看外盘、周末还在刷消息的“K线农奴”，你就彻底本末倒置被股票驯化了！'],
  ant_gift: ['mind,valuation', [6, 152, 164], ['antiscam', 'debates'], ['law_fiduciary', 'inv_v21_fund_ac_tax'], '芒格人类误判心理学重度警告“互惠倾向陷阱”：为什么免费领鸡蛋的养生讲座、券商理财经理逢年过节送礼寒暄、卖方邀请上市公司高管豪华调研，最后总能让人买下高费率垃圾产品或写出吹捧研报？看清人性互惠潜意识，凡涉及真金白银决策一律只看冷冰冰的数据条款！'],
  ant_guns: ['macro,moat', [39, 70, 85], ['macrolab', 'industries'], ['inv_v20_three_mkt', 'geo_buffer'], '戴蒙德“长时段地理与禀赋决定论”教买方先看大气候土壤再选种子：人口体量、统一大市场纵深、工程师红利与全产业链配套集群，决定了哪些国家能孕育出巨无霸消费互联网与超级制造龙头（李录第39课核心逻辑），顺着禀赋优势选行业事半功倍。'],
  ant_dunbar: ['moat,risk', [17, 82, 175], ['industries', 'checklist'], ['inv_v20_watchlist', 'e_moat'], '邓巴数（150人认知上限）的双重投研推论：① 个人大脑能真正深度跟踪搞懂商业细节的公司上限绝不超过 15–20 家（观察池贵精不贵多）；② 企业员工一旦突破 150 人和 1500 人关口，靠人情刷脸管理必崩，必须看它是否建立起强大的企业文化与数字化制度护城河。'],
  ant_writing: ['valuation,era', [61, 163, 199], ['reportlab', 'elderlog'], ['inv_v20_ar_sop', 'inv_v21_elder_log'], '从苏美尔泥板账本到现代复式记账法，会计记账本身就是人类商业文明的基石语言！不懂三张财务报表就冲进股市，犹如文盲上战场；而坚持为你自己的每一笔交易写下白纸黑字的“买入逻辑与证伪泥板契约”（埃尔德日志），则是克服大脑篡改记忆的唯一文明武器。'],
  ant_nomad: ['risk,moat', [31, 135, 197], ['etflab', 'masters'], ['inv_barbell_rho', 'inv_formation'], '资本市场里同样并存着“农耕文明”与“游牧文明”：收息现金牛、水电运营商与宽基定投是深耕肥沃河谷的“农耕压舱石”（旱涝保收、复利稳健）；困境反转、事件套利与时代科技突破则是机动捕捉高赔率水草的“精锐骑兵”——以农耕为80%大本营、配20%轻骑兵，攻守兼备！'],
  ant_ritual: ['mind,risk', [28, 138, 199], ['checklist', 'elderlog'], ['inv_invest_charter', 'inv_v20_crash_sop'], '人类大脑需要庄重的“通过仪式”来切换心智模式：把“填完买前十条防错清单 + 写完埃尔德左页入场日志 + 强制静置 24 小时”设为真金白银下单前雷打不动的成人礼仪式，就能瞬间把冲动散户脑切换成冷静严肃的机构投委会模式！'],
  ant_taboo: ['risk,mind', [1, 28, 138], ['charter', 'antiscam'], ['inv_invest_charter', 'inv_duan_bizfirst'], '长寿部落靠绝对不可触碰的“禁忌（Taboo）”免于灭族；寿星级投资者靠段永平式的**《不为清单》绝对禁忌**免于爆仓破产——① 绝不借钱加杠杆炒股；② 绝不裸做空；③ 绝不碰有造假老千前科的公司；④ 绝不买看不懂商业模式的风口。禁忌不是束缚，而是免死护身符！'],
  ant_meme_evo: ['mind,macro', [41, 49, 136], ['antiscam', 'debates'], ['a_meme', 'inv_turnover_drag'], '为什么短视频里“三天抓涨停战法”的传播速度永远是“读十年年报买宽基慢慢变富”的一万倍？因为文化模因演化只筛选“最刺激多巴胺、最好复制传播”，绝不筛选“最帮你赚钱”！凡是让你听了热血沸腾恨不得立刻满仓的暴富模因，99% 是专吃宿主的金融寄生病毒。'],
  ant_axial_city: ['moat,macro', [58, 82, 85], ['industries', 'macrolab'], ['e_moat', 'econ_scale_scope'], '杰弗里·韦斯特《规模》揭示的超线性法则：① 人口与财富长期持续向核心一线都市圈聚集（第58/85课房产与人口慢变量底色）；② 互联网双边网络平台（如微信、头部交易平台）近似“数字超级城市”（用户翻倍、连接价值超线性暴增），而传统科层重资产企业则受次线性老化规律制约，需时刻防官僚衰退。'],
  ant_anthropocene: ['era,macro', [80, 83, 89], ['industries', 'macrolab'], ['inv_capex_fcf', 'inv_bubble_6signs'], '站在人类世能源转型（光伏电网储能、绿色电气化）与 AGI 通用人工智能技术奇点交汇的第六轮康波前夜：一方面用开放心态理解算力与能源基础设施的十年级产业大潮，另一方面牢记再伟大的时代奇点（如1929电力汽车、2000互联网）也不能免除买贵泡沫破裂的估值万有引力！'],
  ant_cooperation: ['moat,macro', [39, 82, 167], ['world', 'industries'], ['inv_v20_toll_bridge', 'law_llc'], '现代股份公司与全球证券交易所正是人类“十亿陌生人跨洲精密协作”的巅峰杰作：你无需亲自去贵州酿酒、去海上钻井、去写操作系统代码，只需通过法治产权与二级市场，就能合法成为全球最顶尖企业家与工程师团队的股东合伙人，共享人类协作红利！'],
  ant_meaning: ['mind,era', [30, 37, 200], ['charter', 'plan'], ['inv_v21_div_freedom', 'inv_invest_charter'], '直接呼应第 30/200 课终章哲学：金钱只是支持你编织人生“意义之网”（健康、挚爱家人、精神自由、创造本分价值）的坚实画布，绝不是生命本身；当你的生活早已充满低物质消耗却极高精神富足的意义之网时，任何市场暴涨诱惑与暴跌恐慌都再也无法动摇你分毫。'],

  // ==================== 24. 投资与金融核心词条体系坐标 (130) ====================
  inv_dcf: ['valuation', [2, 14, 19], ['valuation', 'tools'], ['phil_first_principles', 'yj_sanyi'], '全站估值总锚：分子看企业十年自由现金流持续性（商业模式与护城河），分母看 10 年期国债无风险利率与机会成本；一切 PE/PB/PEG 皆为 DCF 的简化近似。'],
  inv_mos: ['risk,valuation', [4, 76, 186], ['valuation', 'checklist'], ['phy_safety_factor', 'tcm_zhiweibing'], '风控第一铁律：算出保守内在价值后再打五到六折买入，既兜底宏观黑天鹅与个人估算盲区，又直接锁定价值回归时的超额赔率。'],
  inv_mrmarket: ['mind,valuation', [4, 10, 25], ['blindbox', 'elderlog'], ['psy_adler_sep', 'bud_sanguan'], '把二级市场报价彻底降维成“提供流动性的情绪化邻居”：只在市场先生极度恐慌甩卖或极度狂热高价收购时才理他，其余 95% 时间专注看企业经营。'],
  inv_owner: ['valuation', [13, 14, 61], ['reportlab', 'stockcheck'], ['tcm_qixue', 'bio_mitochondria'], '穿透会计利润幻觉的终极照妖镜：紧盯三年累计“经营现金流净额 − 购建固定无形资产支出”，无需巨额维持性资本开支就能滚出真金的才是轻资产印钞机。'],
  inv_roic: ['valuation,moat', [15, 62, 63], ['reportlab', 'stockcheck'], ['lon_vo2max', 'b_autophagy'], '衡量企业留存 1 元利润能否创造 >1 元市值的核心标尺：常态 ROIC 长期稳定 >15% 且无需高杠杆驱动，才是经得起时间检验的真复利机器。'],
  inv_trap: ['valuation,risk', [20, 114, 184], ['stockcheck', 'blowups'], ['tcm_tongbing', 'econ_schumpeter'], '排雷必查：低市盈率可能是“周期顶点暴利幻觉”或“技术被颠覆的夕阳马车”；买低估值前必先确认五年后它的产品是否依然不可替代。'],
  inv_alloc: ['risk', [38, 56, 160], ['etflab', 'plan'], ['tcm_junchen', 'game_pareto'], '决定长期投资成败 80% 以上的顶层架构：利用权益、国债、黄金与现金间的低相关性构建全天候防线，彻底告别单一赛道满仓赌命。'],
  inv_vol: ['risk,mind', [1, 24, 106], ['backtest', 'elderlog'], ['m_ergodic', 'lon_glycemic_var'], '彻底重构风险定义：只要零杠杆、闲钱长持宽护城河资产，股价下跌 30% 只是账面报价打折而非真风险；高杠杆强平与财务造假退市才是永久性本金毁灭。'],
  inv_fatpitch: ['mind,risk', [3, 10, 175], ['checklist', 'valuation'], ['tao_wuwei', 'tao_yinfu'], '巴菲特与泰德·威廉姆斯的击球艺术：平时靠买方观察池静静等待，绝不为无聊而挥棒；直到能力圈内极品好生意跌进五折甜点区才重仓扣扳机。'],
  inv_mismatch: ['risk,macro', [53, 56, 162], ['plan', 'blowups'], ['eng_single_point', 'p_redundancy'], '从硅谷银行 48 小时猝死到个人熊市底部被迫割肉的总病根：严禁拿三年内要用的买房看病钱或短期借贷资金买长久期波动股权，长钱长配永不被将军！'],
  inv_m2: ['macro', [8, 51, 176], ['macrolab'], ['econ_vel', 'econ_cantillon'], '看清货币购买力长期稀释与短期信用冷暖的双重机制：长周期用优质生息股权跑赢广义货币扩张，中周期紧盯社融与 M1-M2 剪刀差感知实体信用脉搏。'],
  inv_roic_wacc: ['valuation,moat', [63, 111, 188], ['reportlab', 'valuation'], ['b_redqueen', 'his_granovetter'], '戳穿“营收暴增却毁灭股东财富”的试金石：任何 ROIC < 资金成本 WACC 的激进扩产，规模越大亏空价值越快；唯有高 ROIC 特许权扩张才创造正净值。'],
  inv_dupont: ['valuation,moat', [15, 61, 111], ['reportlab', 'stockcheck'], ['tcm_zangxiang', 'lrn_chunking'], '把 ROE 拆成茅台模式（高净利率）、沃尔玛模式（高周转）与银行地产模式（高杠杆）：优先重仓靠前两者驱动的低杠杆高 ROE 生意，严防高杠杆催肥的脆弱 ROE。'],
  inv_goodwill: ['moat,valuation', [5, 74, 117], ['reportlab', 'stockcheck'], ['lin_barthes', 'med_aura'], '严辨一字之差的云泥之别：不靠有形厂房就能持续提价印钞的心智护城河是无价的“经济商誉”；资产负债表上高溢价并购留下的百亿“会计商誉”则是减值定时炸弹！'],
  inv_opm: ['moat,valuation', [65, 130, 179], ['reportlab', 'industries'], ['tcm_qiji', 'p_leverage'], '产业链上下游绝对统治力的财务铁证：预收合同负债 + 应付无息货款远超应收与存货，不用借银行一分钱就能免费用上下游资金滚大生意（如顶级名酒、苹果、好市多）。'],
  inv_buyback: ['valuation,moat', [62, 64, 128], ['reportlab', 'valuation'], ['g_signal', 'b_autophagy'], '股东回报的复利加速器：在股价低于内在价值时用自由现金流回购并永久注销（注意必须扣除 SBC 股权激励新发稀释！），让留存股东躺赢提升每股含金量。'],
  inv_davis: ['valuation,macro', [20, 34, 190], ['valuation', 'blindbox'], ['p_resonance', 'med_3act'], '超额收益的乘数引擎与估值杀手：在行业低谷低 PE 潜伏好公司享盈利与估值双升（双击）；切忌在景气顶点按高增速 + 60 倍 PE 买入，一旦增速放缓即遭残酷双杀。'],
  inv_cap_alloc: ['valuation,moat', [62, 114, 158], ['reportlab', 'masters'], ['l_agency', 'lon_mtor_ampk'], '十年跨度下 CEO 资本配置手艺决定股东一半以上回报：主业高回报时投主业、无好项目且股价低估时注销回购、股价高估时大方分红，坚决抵制虚荣跨界瞎并购。'],
  inv_double_high: ['valuation', [16, 103, 139], ['reportlab', 'blowups'], ['tcm_ashi', 'l_presumption'], 'A 股财报法医排雷第一红灯：货币资金充裕却大举高息借债、存款利息率 <1%，十有八九现金早被集团资金池挪用或属伪造存单（康美、康得新总教训），见之秒删！'],
  inv_us10y: ['macro,valuation', [12, 67, 178], ['macrolab', 'valuation'], ['p_relativity', 'bud_huayan'], '巴菲特口中“牵引一切资产估值的地心引力”：10 年期美债收益率每跳升 100bp，全球长久期无盈利科技股与新兴市场流动性即承重压，跨市场估值必先校准此锚。'],
  inv_real_rate: ['macro', [68, 69, 122], ['macrolab', 'etflab'], ['e_bretton', 'econ_trilemma'], '看透实际借贷负担与贵金属机会成本的核心宏观变量：名义利率减去通胀预期即为实际利率；负实际利率与主权信用裂痕共振时，黄金与实物硬资产迎来高光。'],
  inv_allweather: ['risk,macro', [38, 72, 160], ['etflab', 'macrolab'], ['tcm_yinyang', 'sys_ashby'], '达利欧桥水放弃预测宏观单边走势的构造智慧：把风险预算均衡分配在增长升/降 × 通胀升/降四个宏观象限资产上，确保任何极端宏观黑天鹅下组合绝不伤筋动骨。'],
  inv_sellput: ['risk', [98, 133, 192], ['tools', 'checklist'], ['law_llc', 'math_convexity'], '段永平与巴菲特唯一常用的期权姿势：前提必须是“本来就想在行权价全款买下这家好公司且备足 100% 现金”，绝不加杠杆裸卖——把期权还原为收保费的限价打折买单。'],
  inv_cbond: ['risk,valuation', [97, 119, 191], ['tools', 'backtest'], ['math_convexity', 'm_asymm'], '中国市场独有的正凸性利器：剔除破产违约烂债后，在 100–110 元债底保护区分散配置低溢价率可转债，熊市有债底抗跌，牛市随正股上攻并享下修期权红利。'],
  inv_reits: ['risk,valuation', [99, 154, 185], ['etflab', 'plan'], ['math_montecarlo', 'phi_zhuang_ming'], '打造家庭被动现金流管道的重要拼图：认清永续产权类（保租房/商业）与到期归零特许经营权类（高速/能源须算 IRR）的本质差异，搭配红利宽基构建永续收息底盘。'],
  inv_second_level: ['mind,valuation', [26, 32, 95], ['debates', 'blindbox'], ['s_second', 'bud_zhongguan'], '区分平庸散户与超额买方的分水岭：永远多问一句“当前市场一致预期是什么？股价隐含了多乐观的假设？我的判断凭什么比市场共识更接近三年后的真相？”'],
  inv_tang_3yr: ['valuation', [19, 103, 184], ['valuation', 'reportlab'], ['game_backward', 'phy_safety_factor'], '极具实操抓手的本土买方估值铁尺：严卡“真利润、可持续、低维持CapEx”三门槛，以三年后自由现金流按无风险利率定锚、半价买入，彻底治好拍脑袋追涨杀跌。'],
  inv_cash_debt: ['valuation', [16, 103, 139], ['reportlab', 'blowups'], ['inv_double_high', 'law_piercing'], '三分钟年报排雷必核项：用“年度利息收入 ÷ 平均货币资金”算真实存款收益率，再用“有息负债利息支出”核对融资成本，一正一反即可揪出 90% 的假现金地雷。'],
  inv_ev_true: ['valuation', [16, 105, 163], ['valuation', 'stockcheck'], ['eng_techdebt', 'psy_lacan_rsi'], '杜绝“高负债低 PE 错觉”：买下整家公司必须替它还债（EV = 市值 + 有息债 − 超额自由现金）；账上躺满净现金的公司真实估值比表面 PE 便宜得多，高债公司则贵得多！'],
  inv_pe_trap3: ['valuation,risk', [20, 107, 116], ['etflab', 'valuation'], ['eng_abstraction', 'sys_carrying'], '看指数估值表前必做的三道防伪核查：周期股暴赚期低 PE 实为顶点、成分股亏损剔除与否可令 PE 相差数倍、指数大调样后切忌盲目刻舟求剑套十年前历史分位。'],
  inv_vol_mdd: ['risk', [21, 106, 145], ['tools', 'backtest'], ['math_geometric', 'lon_cortisol'], '量化揭示杠杆为何是复利毒药：持有期越长自然遇到的期望最大回撤越深，而 2–3 倍杠杆会让最大回撤超线性暴增直至击穿强平线，零杠杆控波才是长寿秘诀。'],
  inv_bogle_lazy: ['risk', [55, 108, 152], ['etflab', 'backtest'], ['tcm_jingfang', 'eng_unix'], '普通人无需盯盘即可战胜 80% 专业机构的终极底牌：用费率 <0.2% 的宽基指数 + 红利 + 国债构建极简三基金底盘，把省下的全部时间投入本职事业与健康生活。'],
  inv_neg_equity: ['macro,risk', [53, 58, 110], ['plan', 'macrolab'], ['p_critical', 'geo_buffer'], '家庭资产负债表防崩铁律：无论是买房按揭还是企业举债，一旦资产价格跌幅击穿权益首付安全垫，风险便呈悬崖式非线性恶化；永远拒绝低首付高杠杆赌单边上涨。'],
  inv_formation: ['risk', [56, 107, 197], ['etflab', 'plan'], ['tcm_junchen', 'eng_cohesion'], '组合管理的足球主帅思维：水电/红利作门将后卫稳住分红底线与熊市心态，宽基核心龙头作中场推进，高赔率成长/困境反转作前锋博弹性，攻守均衡永不崩盘。'],
  inv_heavy_moat: ['moat,valuation', [13, 111, 132], ['dossiers', 'stockcheck'], ['econ_smiling', 'econ_scale_scope'], '打破“重资产一定差”的刻板教条：像福耀玻璃这样自研核心设备、掌控上游硅砂、产品 ASP 年年升级且全球就近锁死车企的垂直重资产霸主，恰恰让轻资产对手根本跨不过门槛！'],
  inv_capex_fcf: ['valuation,moat', [14, 109, 112], ['reportlab', 'dossiers'], ['ai_scaling', 'b_redqueen'], '审视当代科技巨头（腾讯/美股云四强）的核心标尺：平日净现比 >1.2 印证存量极品商业模式；当遇 AI 算力军备竞赛 CapEx 翻倍时，严密追踪新增资本开支能否跑出正增量 ROIC。'],
  inv_fragment_reuse: ['moat,valuation', [79, 113, 143], ['dossiers', 'reportlab'], ['econ_scale_scope', 's_conway'], '长尾定制化 ToB 赛道的破局密码：靠数千标准化软硬件组件复用吃下高毛利定制市场，但财务端必须严控 G 端/大B端应收账款账期拉长与坏账迁徙率放松风险。'],
  inv_goodwill_moat: ['moat,valuation', [5, 114, 189], ['masters', 'dossiers'], ['psy_halo', 'lin_drift'], '从巴菲特运通大捷与德克斯特鞋业惨败提炼的铁律：护城河只看“客户愿不愿意多付钱或离不开”，一旦面临海外低成本降维替代或商超自有品牌平替，百年老字号也会迅速归零。'],
  inv_commodity_dual: ['macro,valuation', [71, 115, 155], ['industries', 'macrolab'], ['geo_chokepoint', 'e_cycle'], '资源周期股不靠拍脑袋猜宏观 GDP：用 5–7 年远月期货价格看清全球边际矿山成本底，再用近远月升贴水（Backwardation 现货紧缺 vs Contango 库存过剩）卡准库存周期节奏。'],
  inv_supply_cap: ['macro,moat', [71, 87, 115], ['industries', 'stockcheck'], ['e_commons', 's_bottleneck'], '研究周期资源股的“重供给、轻需求”法则：需求受情绪波动难测，但行政产能天花板（电解铝红线）、环保配额与十年矿山建设周期是铁板钉钉的护城河，供给锁死即造就高分红现金牛！'],
  inv_erp_drp: ['macro,valuation', [67, 116, 146], ['macrolab', 'etflab'], ['p_relativity', 'inv_us10y'], '大类资产股债轮动的定量温度计：当沪深 300 股债性价比 ERP 升至近十年 80%–90% 极高分位（或红利股息率远超 10Y 国债收益率 300bp+）时，分批把债券切入股权胜率极高。'],
  inv_factor_decay: ['valuation,risk', [116, 147, 198], ['backtest', 'debates'], ['p_quantum', 'ai_overfit'], '对一切“神奇量化单因子”保持清醒：海外动量因子在 A 股水土不服，且任何公开超额因子被资金拥挤交易后都会发生显著样本外衰减；唯有低估值 + 高自由现金流质量具备底层经济生命力。'],
  inv_index_trap: ['risk,valuation', [55, 116, 151], ['etflab', 'checklist'], ['phi_zhuang_ming', 'eng_abstraction'], '买指数 ETF 前必掀开引擎盖看前十大权重与编制规则：确认它是真正行业均衡的宽基，还是单一周期赛道占比超 50% 的“伪宽基”，以及红利指数是否因容量上限稀释了高股息纯度。'],
  inv_ma_redline: ['valuation', [66, 117, 140], ['reportlab', 'blowups'], ['game_winner_curse', 'l_agency'], '看到上市公司搞高溢价跨界并购先拉响一级防空警报：逐条核对增值率（>300%危险）、业绩对赌覆盖率与标的历史经营现金流，宁可错过十个并购故事，绝不踩一颗百亿商誉雷！'],
  inv_swensen_model: ['risk', [56, 118, 160], ['etflab', 'plan'], ['bud_mandala', 'game_pareto'], '机构级资产配置的个人极简落地版：以权益资产提供长期抗通胀增长引擎，辅以国债与抗通胀资产对冲衰退与滞胀，并善用每月新增工资储蓄流自动补齐低配资产实现无损再平衡。'],
  inv_crowding_score: ['risk,mind', [25, 118, 149], ['valuation', 'tools'], ['yj_shiweide', 'med_spiral'], '防追高接盘的四维定量仪表：再好的赛道，一旦换手率与成交额占比冲上全市场 ≥95% 历史极值分位，说明所有潜在买盘均已满仓在车上，此时绝不凑热闹，静待拥挤度退潮。'],
  inv_cb_doublelow: ['risk,valuation', [97, 119, 191], ['tools', 'checklist'], ['inv_cbond', 'law_default'], '可转债实战攻守精髓：分散持有价格低+转股溢价率低的合规转债组合吃正凸性，但一旦触发强赎倒计时或正股面临退市信用违约风险，必须铁律撤离，绝不硬扛溢价归零三杀。'],
  inv_bond_duration: ['macro,risk', [97, 120, 162], ['macrolab', 'etflab'], ['inv_svb_mismatch', 'inv_us10y'], '买债绝不等于稳赚不亏：20 年期超长国债在利率上行 100bp 时账面可暴跌近 15%–20%（硅谷银行爆雷元凶）；家庭稳健底仓优先短久期国债/货基，并用 10Y-1Y 利差观测宏观复苏预期。'],
  inv_cta_crisis: ['risk,macro', [121, 135, 160], ['backtest', 'etflab'], ['math_convexity', 'p_antifragile'], '理解多策略组合里的“危机消防员”：CTA 趋势策略平时在震荡市难免小幅磨损，但在股债双杀或大宗暴涨暴跌的极端危机长单边行情中能爆发正凸性危机 Alpha，关键在熬住平时磨损。'],
  inv_gold_ddri: ['macro,risk', [68, 122, 160], ['macrolab', 'etflab'], ['econ_triffin', 'geo_sanction'], '穿透 2022 年后“美债利率飙升黄金却屡创新高”的范式之谜：当发达国家主权债务发散（DDRI恶化）遇上地缘制裁去美元化，全球央行购金接棒实际利率成为黄金长周期定价新底座。'],
  inv_carry_unwind: ['macro,risk', [69, 122, 148], ['macrolab', 'blowups'], ['bud_huayan', 'sys_scale_free'], '全球跨市场暴跌的隐形导火索：万亿级借低息日元买高估值美股/新兴资产的套息盘一旦遇日美利差收窄，强平潮会引发跨资产无差别流动性抽水——再次印证零杠杆持仓才能免疫跨洋踩踏。'],
  inv_clock_stagflation: ['macro', [72, 122, 177], ['macrolab', 'etflab'], ['geo_chokepoint', 'inv_v20_kitchin_40'], '别再死背教科书美林时钟：在供给侧刚性约束（能源矿产瓶颈、逆全球化关税）与巨额财政发债时代，微滞胀与库存短周期经常打破传统股债跷跷板，配置上必须纳入资源红利与黄金对冲。'],
  inv_bank_nim_prov: ['valuation', [84, 123, 142], ['reportlab', 'industries'], ['inv_bank_npl_dev', 'tcm_sizhen'], '解剖银行股四把手术刀：看负债端低成本活期护城河（招行核心优势）、看净息差企稳拐点、穿透新生成不良在地产/信用卡间的真实迁移，以及超额拨备覆盖率能否厚实兜底周期风浪。'],
  inv_rd_cap_ap: ['valuation,moat', [111, 124, 143], ['reportlab', 'dossiers'], ['inv_rd_cap_water', 'eng_techdebt'], '制造业龙头利润含金量双核查：像比亚迪将百亿研发几乎 100% 费用化说明表内利润极扎实无注水；同时紧盯巨额供应链应付账款与票据周转变化对经营现金流的边际拉扯。'],
  inv_hydro_depr: ['valuation,moat', [99, 124, 156], ['reportlab', 'industries'], ['phy_gyroscope', 'ai_moore_wall'], '长江电力等顶级水电现金牛的终极财务魅力：无需买原材料（江水免费），大坝百年物理寿命远超会计折旧年限——折旧期满后巨额折旧费直接变身纯自由现金流与永续高分红类债底座！'],
  inv_sell_pyramid: ['risk,mind', [22, 125, 126], ['valuation', 'checklist'], ['tao_xiaoguo', 'lon_eccentric_tendon'], '完整交易闭环的出场与加仓铁律：仅在“逻辑证伪、基本面恶化、极端泡沫或发现更高赔率标的”四标准下卖出；低估优质非反身性资产可左侧分四档接货，高杠杆反身性资产严禁越跌越补！'],
  inv_hk_scam8: ['valuation,risk', [70, 127, 141], ['checklist', 'blowups'], ['e_gresham', 'his_tacitus'], '港股淘金保命符：在无涨跌幅限制且配股供股宽松的港股市场，先用“十年PB从未破1、非四大审计、常年不分红、频繁合股改名”八把铁筛秒删 90% 老千陷阱，只聚焦高息央国企与真互联网消费龙头。'],
  inv_hk_divtax: ['valuation,risk', [70, 127, 194], ['tools', 'etflab'], ['phy_friction', 'geo_arbitrage'], '港股通吃息必算的“税后真实到手股息率”：H 股扣 20% 红利税、部分红筹股综合扣 28%（企业税10%+个人税20%），跨 A/H 比价必须统一换算成税后净到手分红率再比高低！'],
  inv_sbc_netrep: ['valuation', [64, 128, 165], ['reportlab', 'valuation'], ['phy_conservation', 'l_agency'], '看美股与中概互联网科技股财报必扣的隐形大账：不要被“百亿回购公告”迷惑，必须从回购额中扣掉当年发给高管员工的 SBC 股权激励新股价值，算出“真净回购注销率”才是股东实得！'],
  inv_liquor_inv: ['moat,macro', [46, 130, 183], ['industries', 'dossiers'], ['eng_backpressure', 'sys_hysteresis'], '消费周期穿透术：高端白酒报表营收往往滞后于终端真实动销 2–3 个季度（渠道蓄水池缓冲）；买方必须跨过表内数字，直接跟踪终端一批价保本线、社会渠道库存月数与预收合同负债（OWC）拐点。'],
  inv_overseas_gm: ['moat,macro', [90, 132, 183], ['industries', 'dossiers'], ['econ_smiling', 'geo_friendshoring'], '检验中国制造是否真升级为全球巨头的硬指标：不是去海外打骨折亏本赚外汇，而是像宁德时代、美的、优秀工程机械那样在海外拿到比国内高出 5–10 个百分点的超额毛利率与自主品牌定价权。'],
  inv_patent_cliff: ['valuation,moat', [81, 131, 170], ['industries', 'valuation'], ['law_ip', 'math_baserate'], '医药健康赛道分物种估值铁律：单一重磅创新药必算专利到期悬崖与临床成药基础概率（防单品归零风险）；而多产线平台型医疗器械龙头迭代平滑无悬崖，更适合用分部加总 SOTP 稳健定价。'],
  inv_sellput_52: ['risk', [98, 133, 192], ['tools', 'blowups'], ['math_pareto_tail', 'psy_jouissance'], '给所有想靠“裸卖虚值期权稳定月入3%”的人敲响丧钟：1:52 的极端负凸性与负 Gamma 意味着平时连赢三十次小保费，只要遇上一次肥尾闪崩就会单日爆仓归零！卖 Put 唯一合法前提是 100% 现金备兑接好股。'],
  inv_risk_parity: ['risk,macro', [72, 134, 160], ['etflab', 'macrolab'], ['math_bayes_net', 'phy_feedback_amp'], '2022 全球股债双杀给量化配置上的深刻一课：按历史低波动给债券加 3–4 倍杠杆的风险平价策略，一旦遭遇高通胀加息令“股债负相关”底层假设崩塌，高杠杆本身就会变成顺周期砍仓踩踏机器。'],
  inv_barbell_rho: ['risk', [24, 135, 150], ['etflab', 'tools'], ['p_antifragile', 'tcm_shuihuo'], '塔勒布反脆弱配置的实操落地：80%–85% 极度稳健（现金短债+高息压舱石，锁死零毁灭风险）+ 15%–20% 无杠杆高赔率正凸性资产（两端相关性 <0.24），彻底抛弃看似温和实则藏尾部大雷的垃圾债/高息理财。'],
  inv_turnover_drag: ['mind,risk', [10, 136, 195], ['backtest', 'elderlog'], ['tao_wuwei', 'phy_friction'], '7.8 万真实账户铁证如山：散户亏钱头号元凶不是选股差，而是手痒高频换手（每年白交 7.1% 摩擦税且卖牛留熊）！降低换手率至每年 <10%–20%，你的投资水平当场跨越全市场前 15%。'],
  inv_disp_effect: ['mind', [6, 137, 173], ['elderlog', 'valuation'], ['psy_loss_aversion', 'psy_anchoring'], '拔除“拔掉鲜花浇灌野草”的人性顽疾：用“现价重置测试”与“三步卖出法”治好赚十个点就跑、亏五十个点装死的处置效应，绝不被历史 52 周最高价或自己的买入成本价绑架。'],
  inv_invest_charter: ['risk,mind', [28, 60, 138], ['charter', 'elderlog'], ['bud_bazhengdao', 'eng_breaker'], '从业余散户晋升成熟买方的成人礼：趁市场风平浪静时亲手写死 ≤10 条《个人投资宪法》（闲钱属性、单票上限、五颗子弹核心指标、买前清单与过程 A–E 评分），用制度把情绪关进笼子。'],
  inv_cash_pool_trap: ['valuation', [16, 139, 163], ['reportlab', 'blowups'], ['law_piercing', 'his_tacitus'], '康美 300 亿与集团暴雷案血泪结晶：但凡上市公司与控股母公司签有“集团财务公司资金归集协议”且账面存贷双高、利息率异常低迷，一律视同账面现金已归零，直接拉入终身黑名单！'],
  inv_rd_cap_water: ['valuation', [66, 124, 143], ['reportlab', 'blowups'], ['inv_rd_cap_ap', 'ai_rlhf'], '科技与医药股财报排雷必查附注：对比同行“研发支出资本化比例”——同行皆 100% 费用化扣减当期利润，唯独某公司把 40%–60% 研发费塞进无形资产美化当期净利（如昔日乐视），必有猫腻！'],
  inv_cip_prepay_hole: ['valuation', [66, 140, 182], ['reportlab', 'blowups'], ['tcm_tanshi', 'lin_euphemism'], '虚增利润终究要在资产负债表找地方藏赃：常年挂账不转固的巨额在建工程、打给不明关联方的预付账款与其他应收款，就是财务造假最经典的三大藏污黑洞，一查一个准。'],
  inv_bank_npl_dev: ['valuation', [84, 123, 142], ['reportlab', 'industries'], ['inv_bank_nim_prov', 's_goodhart'], '透视银行不良贷款真假的温度计：死盯“逾期 90 天以上贷款 ÷ 不良贷款余额（不良偏离度）”——严格审慎的好银行偏离度常 <70%–80% 且拨备覆盖率 >300%–400%，松懈藏雷银行则偏离度逼近或破 100%。'],
  inv_re_offbs: ['valuation,risk', [58, 142, 163], ['reportlab', 'blowups'], ['law_piercing', 'lon_fascia_comp'], '高杠杆重资产行业表外藏债识破术：当“少数股东权益占净资产比例”与“少数股东损益占净利润比例”长期严重背离（相差 20–30 个百分点以上），立刻警觉这是包装成股权的表外刚性明股实债！'],
  inv_bio_asset_risk: ['valuation', [66, 144, 163], ['blowups', 'reportlab'], ['l_presumption', 'law_poison'], '为什么老手对农林牧渔水产造假慎之又慎？因为海底扇贝、深山林木等消耗性生物资产盘点极难、现金免税交易难溯源（獐子岛标本）；非全产业链透明龙头且无持续真金分红佐证者一律回避。'],
  inv_kelly_half: ['risk', [21, 145, 150], ['tools', 'backtest'], ['m_kelly', 'm_ergodic'], '把数学凯利公式安全落地到模糊商业世界的铁律：因人类天然高估自己的选股胜率，实盘仓位永远不超过理论凯利值的一半（半凯利）并设单票 20%–30% 硬上限，砍掉 75% 净值颠簸且彻底杜绝破产！'],
  inv_rebal_bonus: ['risk', [56, 146, 160], ['etflab', 'backtest'], ['tao_chongqi', 'phy_feedback_amp'], '唯一定律级“自动高抛低吸机器”：设定股债/多资产目标配比与 ±5%（或 15%/35% 带）偏离阈值，牛市股票狂涨超标自动卖股买债锁利、股灾暴跌超标自动卖债抄底便宜股权，机械反人性赚取波动红利。'],
  inv_overfit_bias: ['risk,valuation', [35, 147, 193], ['backtest', 'antiscam'], ['ai_overfit', 'm_survivor'], '拆穿一切卖课“年化50%量化神图”的两把锤子：问它参数有几个（参数越多越是背历史噪音过拟合）、问它股票池包不包含当年已退市ST暴雷股（剔除死股的幸存者回测毫无实战价值）！'],
  inv_lookahead_bias: ['valuation,risk', [147, 163, 199], ['backtest', 'blindbox'], ['phy_lightcone', 'law_poison'], '历史复盘与量化回测最隐蔽的自欺陷阱：站在 2026 年已知结局的后视镜里看 2016 年买茅台腾讯觉得“闭眼都敢满仓”；唯有去「15 去名盲盒」和埃尔德“一次一根K线”前向盲测，才能练出无未来函数的真本事！'],
  inv_liq_stampede: ['macro,risk', [54, 148, 162], ['blowups', 'macrolab'], ['sys_soc', 'sys_network_cascade'], '金融危机最残酷的微观真相：踩踏高峰期根本没人看市盈率，好资产反而因流动性好被杠杆爆仓盘优先甩卖换现（如2020.3黄金美股同跌）；只要你不背一分钱杠杆且握有现金，别人爆仓踩踏之日就是你人生财富跃迁之时！'],
  inv_bubble_6signs: ['macro,mind', [25, 125, 149], ['valuation', 'macrolab'], ['yj_wujibifan', 'a_meme'], '牛市巅峰保住胜利果实的六盏定量红灯：当 ERP 跌穿十年 10% 极低位、换手拥挤度 >95%、日光基百亿秒光、两融创新高、斜率垂直加速且菜市场大妈都在荐股时，分批兑现切回短债红利，绝不恋战！'],
  inv_div_tr_index: ['risk,valuation', [99, 151, 185], ['etflab', 'backtest'], ['tao_ruoshui', 'ai_zkp'], '红利长牛的数学复利底座：必须看含分红再投的“全收益指数”（十年每年多滚约 4pct），并死守“连续分红 ≥5 年 + 分红率 30%–70% 适中 + 净现比 >1”三道护栏，精准绕开强周期景气顶点的伪高股息陷阱。'],
  inv_etf_iopv_fee: ['risk,valuation', [55, 152, 194], ['etflab', 'tools'], ['phy_friction', 'law_trust'], 'ETF 实操省钱细节满级规范：优先挑管理+托管综合费率 ≤0.2% 的千亿宽基/旗舰红利 ETF，盘中下单前必瞥一眼 IOPV 折溢价率（溢价 >0.5% 不追、用限价单防滑点），十年稳省近 10% 无谓损耗。'],
  inv_qdii_prem_trap: ['risk,valuation', [129, 153, 191], ['etflab', 'antiscam'], ['eng_abstraction', 'psy_lacan_objet_a'], '跨境 ETF 血泪铁律：一旦海外 QDII 因外汇额度告急限制申购，场内价格会脱离真实净值 IOPV 炒出 15%–42% 荒谬高溢价；严守“溢价 >3% 停买、>5%–10% 果断止盈换平价替代品”红线，绝不当溢价坍塌冤大头！'],
  inv_reits_irr: ['valuation,risk', [99, 154, 167], ['valuation', 'tools'], ['phi_zhuang_ming', 'inv_reits'], '公募 REITs 防坑核心算术：高速公路、环保发电等特许经营权到期无偿移交资产归零，每年 9% 现金分派里一大半是退还你的本金！买前必算扣除本金消耗后的真实内部收益率 IRR（要求显著高于长债利率）才可下手。'],
  inv_coal_longterm: ['valuation,macro', [115, 155, 157], ['industries', 'stockcheck'], ['game_minimax', 'inv_supply_cap'], '传统能源从强周期股蜕变为高息现金牛的定价范式：当新增煤矿/油田资本开支收敛、高比例长协价锁死盈利下限且资产负债表堆满净现金时，用十年最差年份冰点利润做分红压测即可锁定极厚安全垫。'],
  inv_telecom_75div: ['valuation,risk', [151, 156, 179], ['industries', 'etflab'], ['phy_gyroscope', 'inv_hydro_depr'], '资本开支周期拐点孕育的类债收息珍宝：运营商跨过 5G 建设 CapEx 高峰后折旧见顶、自由现金流充沛释放并兑现 75%+ 高派息率，尤其在港股大幅折价时成为家庭组合极稳的“收息守门员”。'],
  inv_sanhuyi_hen: ['mind,valuation', [104, 157, 185], ['masters', 'plan'], ['lg_metaphor', 'eng_pokayoke'], '最接地气也最震撼的本土平民价值投资典范：彻底戒掉看K线猜差价，用 ROE/PB 挑能持续下金蛋的好母鸡，靠“零融资 + 高股息复投 + 只因显著机会成本换股”把时间熬成坚不可摧的财富护城河。'],
  inv_duan_bizfirst: ['moat,mind', [2, 17, 158], ['masters', 'checklist'], ['tao_ziran', 'l_contract'], '段永平投资体系浓缩精魂：商业模式（护城河与现金流）和企业文化（本分诚信）是一票否决的 1，价格只是后面的 0；哪怕再便宜的烂生意或心术不正的管理层，时间越久越毁灭价值，坚决归入八类不投！'],
  inv_jp_shosha_arb: ['risk,macro', [69, 159, 191], ['masters', 'macrolab'], ['game_indirect', 'geo_arbitrage'], '巴菲特跨国资本配置的教科书封神之作：不赌日元汇率涨跌，直接在本土发超低固定利率长期日元债，转身买入低 PB、高自由现金流、持续涨分红回购的日本五大商社，纯锁定每年超 6% 的无汇率敞口净息差！'],
  inv_perm_portfolio: ['risk,macro', [56, 72, 160], ['etflab', 'backtest'], ['tcm_liuqun', 'bud_mandala'], '哈利·布朗穿越半个世纪滞胀、萧条与泡沫的极简奇迹：25% 股票 + 25% 长债 + 25% 现金短债 + 25% 黄金，触碰 15%/35% 阈值才机械再平衡——放弃牛市暴富虚荣，换取任何年代最大回撤约 10% 左右的极致安宁。'],
  inv_capex_bottom: ['macro,valuation', [71, 161, 196], ['industries', 'reportlab'], ['yj_wujibifan', 'e_cycle'], '周期股左侧抄底拒绝拍脑袋猜底，死认三条硬核供给侧出清铁证：① 行业 CapEx/营收跌穿历史 -1SD；② 在建工程与固资增速大幅低于营收增速；③ 龙头预收合同负债率先抬头——供给杀透，复苏必至！'],
  inv_svb_mismatch: ['risk,macro', [53, 120, 162], ['blowups', 'macrolab'], ['p_redundancy', 'sys_network_cascade'], '硅谷银行 48 小时猝死写给所有机构与个人的墓志铭：哪怕买的底层资产是零违约的美国国债，只要你用随时会被提走的短期负债去配长久期资产（期限错配），一次激进加息就能在社交媒体时代引爆秒级数字挤兑！'],
  inv_v20_ar_sop: ['valuation', [61, 163, 181], ['reportlab', 'checklist'], ['tao_paoding', 'lrn_chunking'], '把 300 页年报读薄为 30 分钟买方标准动作：先过 3 分钟排雷六红线（非标审计、净现比<0.6、应收暴增、存贷双高、商誉在建>40%、高质押）秒筛垃圾，再精拆核心分部毛利、自由现金流去向与附注异动。'],
  inv_v20_buffett_4rule: ['valuation,moat', [5, 66, 164], ['reportlab', 'stockcheck'], ['lon_blood_bio', 'h_matthew'], '巴菲特筛出百年印钞机的四把定量标尺：净利率常年 >20%、销售管理费占毛利 <30%、低利息负担、低资产负债率；最后必翻财报附注“承诺及或有事项”排查未决重大诉讼与对外担保鱼雷。'],
  inv_v20_esop_test: ['valuation,moat', [17, 128, 165], ['reportlab', 'checklist'], ['game_mechdesign', 'l_compat'], '一眼看穿股权激励是“利益绑定”还是“合法抢钱”：凡以半价白送高管、业绩考核仅要求微增 5% 甚至亏钱也能顺延解锁的皆为吸血鬼；唯有分期长锁定期 + ROE/现金流/营收高硬槛不达标即作废才是真良心！'],
  inv_v20_reduce_calc: ['valuation,risk', [165, 171, 174], ['tools', 'checklist'], ['his_olson', 'lin_speech_act'], '面对大股东或风投大额减持公告不慌不盲信：用“拟减持总股数 ÷ (日均成交量 × 4%)”算清真实筹码消化交易天数；区分财务投资人到期被动退出与实控人高位清仓跑路，绝不轻信无约束力的口头锁仓口号。'],
  inv_v20_one_five: ['macro,valuation', [151, 155, 166], ['industries', 'reportlab'], ['b_epigenetics', 'l_coase'], '重塑 A/H 股央国企估值逻辑的制度分水岭：考核指挥棒从盲目做大营收规模转向“一利五率（重 ROE 与营业现金比率）”叠加市值管理与分红硬约束，直接驱动垄断资源与公用事业龙头蜕变为高派息股东友好型资产。'],
  inv_v20_toll_bridge: ['moat,valuation', [18, 167, 188], ['industries', 'stockcheck'], ['econ_elasticity', 'econ_lemons'], '商业金字塔尖的皇冠物种：信用评级、核心交易所、垄断枢纽机场与商贸生态城——不投重资产扩产就能每年顺着通胀零成本提价 3%–5%，经营杠杆直接把微幅提价放大为双位数净利润持续复利！'],
  inv_v20_lux_labor: ['moat,valuation', [46, 168, 169], ['industries', 'dossiers'], ['psy_lacan_desire', 'econ_baumol'], '深刻辨析两类护城河的利润率宿命：爱马仕卖稀缺身份符号（越涨价越抢、零边际履约负担，净利率30%）；重人力本地生活平台虽规模壁垒深厚，但受百万骑手刚性人工（鲍莫尔成本病）与民生责任约束，估值必给稳态折扣。'],
  inv_v20_unit_econ: ['valuation,moat', [82, 169, 190], ['reportlab', 'industries'], ['bio_mitochondria', 'phy_critmass'], '给成长期平台与软件公司做CT扫描：拨开总营收迷雾，单算获客回本周期（CAC Payback ≤18月）、客户终身价值比（LTV/CAC ≥3x）、老客净留存率（NDR >110%）与 Rule of 40，识别真规模效应与烧钱买流水假繁荣。'],
  inv_v20_sotp_disc: ['valuation', [131, 170, 188], ['valuation', 'reportlab'], ['eng_cohesion', 's_conway'], '多元综合控股集团估值必防“纸面富贵陷阱”：分部加总（SOTP）算出来旗下股权与大楼值 2000 亿，若管理层既不分拆派股（如腾讯派京东美团）也不大额回购分红，市场就会常年给它打 6–7 折永久控股折价！'],
  inv_v20_three_mkt: ['macro,valuation', [70, 127, 171], ['macrolab', 'etflab'], ['p_relativity', 'law_common_civil'], '穿透 A 股、港股、美股同股不同价的微观资金底牌：看清上证综指失真与沪深 300 全收益十年稳健复利真相，利用港股流动性折价捡高税后股息现金牛、借鉴美股净回购逻辑审视全球科技龙头。'],
  inv_v20_crash_sop: ['risk,mind', [172, 184, 199], ['checklist', 'elderlog'], ['bio_amygdala', 'tcm_zhengxie'], '持仓突发业绩暴雷跌停时的 30 分钟急救手术单：① 5 分钟查是否涉及财务造假/诚信违约（若是，不计价格挂跌停清仓）；② 若非造假，用老唐五问区分全行业暂时遇冷还是护城河永久坍塌；③ 强制关软件冷静 48 小时重算三年估值。'],
  inv_v20_reset_swap: ['mind,valuation', [23, 173, 184], ['valuation', 'elderlog'], ['bud_chan', 'math_markov'], '深套 -40% 破局的唯一理性外科手术：彻底遮住账户成本价，假设此刻手里是等额现金——如果原股商业模式已坏，或同处于历史大底的另一极品龙头确定性赔率高出一倍，立刻用股数比价锚果断同底换仓升级资产质量！'],
  inv_v20_event_exp: ['risk,valuation', [95, 174, 191], ['tools', 'valuation'], ['ai_shannon', 'phy_lightcone'], '事件驱动与止盈的冷血概率算术：重磅利好落地前若股价早已翻倍透支预期，公告当日往往就是“利好出尽”量化暴跌起点；翻倍趋势牛股或强周期 ETF 结合移动回撤止盈线保护既得胜利果实。'],
  inv_v20_watchlist: ['risk,mind', [28, 175, 199], ['checklist', 'charter'], ['ant_dunbar', 'eng_mvp'], '顶级买方的日常作战室：把全市场五千只股票浓缩进 10–15 家烂熟于心的精品观察池，平时事先算好并写死“理想五折击球价”，并用 <0.5% 微型 1000 股实盘哨兵仓保持季报体感，暴跌来临时从容按表接货。'],
  inv_v20_credit_m1: ['macro', [12, 176, 177], ['macrolab'], ['tcm_sanjiao', 'econ_vel'], '本土宏观择时最硬核的领先信号链：不听空洞口号，紧盯“新增社融拐点 + M1 同比及 M1-M2 剪刀差”——当企业活期存款 M1 触底回升，说明实体真金白银开始备货扩产，往往领先 PPI 与沪深 300 盈利拐点 2–3 个季度！'],
  inv_v20_kitchin_40: ['macro', [72, 177, 196], ['macrolab', 'industries'], ['tcm_wuyun', 'bio_circadian'], '完美适配中国工业与消费脉搏的 42 个月基钦库存罗盘：分清“被动去库（需求回暖库存降·最佳复苏买点）→ 主动补库（量价齐升景气旺）→ 被动补库（滞销积压防见顶）→ 主动去库（杀价清库守红利现金）”四阶段轮动。'],
  inv_v20_curve_inv: ['macro,risk', [67, 120, 178], ['macrolab', 'etflab'], ['inv_bond_duration', 'inv_gold_ddri'], '跨国宏观一级防空警报：2Y–10Y 美债收益率倒挂及其随后的“陡峭化解除”往往对应实体信贷紧缩与衰退兑现；而面对高债务时代罕见的“股债汇三杀”滞胀冲击波，短久期现金与黄金是最硬避风港。'],
  inv_v20_fcf_owc: ['valuation,macro', [65, 130, 179], ['reportlab', 'macrolab'], ['yj_jizhe', 'tcm_qiji'], '看懂中国股市进入“2.2 万亿真金分红大时代”的底层跃迁：全 A 资本开支收敛推动自由现金流历史性大拐点；微观排摸消费拐点则紧盯“运营资本变动 OWC 由正转负”（经销商重新抢先打预付款）的精准先验春江水暖信号！'],
  inv_v21_mig_rate: ['valuation', [66, 181, 183], ['reportlab', 'blowups'], ['tcm_ashi', 's_goodhart'], '高阶财报法医必杀技：绝不直接横比两家公司的表内净利润，先翻附注对比“1 年内及逾期应收账款坏账计提比例”——把利用新准则迁徙率放宽到 0.5%–3% 的激进计提统一按保守标准（5%）拉齐还原，一秒挤掉数亿纸面水分！'],
  inv_v21_dt_pulse: ['valuation', [61, 163, 181], ['reportlab', 'valuation'], ['m_simpson', 'phil_kant'], '剔除单季税率障眼法的估值基本功：看到单季净利润暴增或暴跌，先看利润表“所得税费用 / 利润总额（有效税率）”——动用历史亏损抵税券或海外分红一次性预提税都是不可持续脉冲，估值一律还原回常态 15%/25% 税率！'],
  inv_v21_cip_delay: ['valuation', [66, 140, 182], ['reportlab', 'blowups'], ['inv_cip_prepay_hole', 'tcm_tanshi'], '识破跨期利润调节的两道暗门：翻在建工程附注表看“预算投入超 95% 却连续两年工程进度停滞不转固”（躲折旧或藏假账直接标红）；看周期股利润大增年必核“资产减值损失”是否靠前期存货跌价大额转回撑场面。'],
  inv_v21_hidden_prof: ['valuation,moat', [46, 130, 182], ['reportlab', 'dossiers'], ['tao_paoding', 'inv_liquor_inv'], '顶级消费龙头财报的“合并抵消蓄水池”穿透术：对比母公司报表与合并报表产销差及递延所得税资产新增额，即可精准倒推出母公司已发往销售子公司、尚未在合并层确认的百亿级隐藏真实业绩垫！'],
  inv_v21_channel_push: ['valuation,moat', [130, 141, 183], ['reportlab', 'industries'], ['ai_bft', 'eng_backpressure'], '戳穿消费股与出口股“压货假高增”的三叉戟：把营收增长拆成“新增经销商数量 vs 老经销商单店真实同店动销”（单商下滑靠疯狂招商铺货必迎断崖崩盘）；外销股同步交叉核验海关编码出口额、免抵退税额与第三方回款比例。'],
  inv_v21_buy_wrong: ['mind,risk', [22, 172, 184], ['elderlog', 'masters'], ['bud_wozhi', 'm_bayes'], '老唐实盘错题镌刻的生死铁律：好公司买贵一点顶多输两年时间；一旦证实“看错了商业模式护城河（如零售渠道被电商颠覆、竞争格局恶化）”，时间会变成每天吞噬价值的死敌——忘掉沉没成本立刻斩仓，且严禁手痒乱买平庸替代品！'],
  inv_v21_div_freedom: ['mind,risk', [7, 157, 185], ['plan', 'masters'], ['tao_xiaoyao', 'phy_escape'], '普通人最踏实的人生财务终局锚点：不盯虚幻浮盈市值，只算“组合每年稳稳到手的税后现金分红 ≥ 家庭全年刚性生活总开支”；配合“连两融权限都不开 + 低物欲真富足”，从此股市涨跌皆成添砖加瓦的风景。'],
  inv_v21_klarman_8020: ['valuation,risk', [76, 186, 187], ['masters', 'valuation'], ['yj_qian', 'game_center'], '治好投研信息焦虑的卡拉曼法则：花前 20% 精力死磕决定生死的 80% 核心商业与资产负债表真相，绝不陷入虚假精确预测；对无法看清的剩余 20% 迷雾，统一交给五折安全边际与破产抵押清偿优先顺位去兜底。'],
  inv_v21_netnet_cut: ['valuation,risk', [31, 186, 187], ['valuation', 'tools'], ['m_asymm', 'tcm_jingfang'], '格雷厄姆与帕伯莱的深度清算折价标尺：把账面现金按100%、应收85%、存货与厂房≤60%严苛打折后扣光全部负债，若仍高于当前总市值（买现金白送整座盈利工厂）且公司不烧钱流血，分散买入即享极高非对称安全赔率。'],
  inv_v21_epv_floor: ['valuation,moat', [19, 167, 188], ['valuation', 'tools'], ['inv_roic_wacc', 'game_backward'], '哥伦比亚学派格林沃尔德“三层估值金字塔”：先算资产清算重置底，再假设零增长算出可持续盈利能力价值 EPV（税后常态EBIT ÷ WACC）；若现价仅贴近 EPV 地板且 EPV 远超资产重置价值（证明强特许权），等于零成本白送未来全部成长！'],
  inv_v21_moat_half: ['moat,valuation', [5, 114, 189], ['stockcheck', 'dossiers'], ['bud_yuanqi', 'phy_half_life'], '把定性护城河升级为定量动态监测：每年追踪企业核心 ROIC 与 ROIC/WACC 斜率，一旦发现靠砍研发营销硬撑 ROE、低成本替代品入侵或 ROIC 连续滑向 10% 警戒线，立即按半衰期衰减率下调估值倍数乃至清仓离场。'],
  inv_v21_tenbagger_q4: ['valuation,moat', [34, 190, 197], ['valuation', 'industries'], ['yj_sancai', 'bud_qixin'], '买前必给每笔持仓贴清“收益四象限身份证”：是博中小市值高增速戴维斯双增、困境反转双击，还是稳态大白马赚每年 12% 业绩分红？绝不拿着 10 倍稳态收息股做三年十倍梦，更绝不拿着纯情绪投机股谈十年价值长持！'],
  inv_v21_arb_rules: ['risk,law', [159, 191, 192], ['checklist', 'blowups'], ['law_coase_prop', 'math_clt'], '事件套利实战防暗礁铁律：天下没有无缘无故的白捡价差——下手前必翻交易所与公司章程逐字核清“转债是否已入转股期、跨境私有化是否有大股东超级投票权强行合股挤出条款、审批时间成本与分散度上限”。'],
  inv_v21_basis_cc: ['risk', [98, 133, 192], ['tools', 'backtest'], ['phy_conservation', 'inv_sellput'], '衍生品增强的严苛定量纪律：期现吃贴水须算足年化基差与极端年回撤；宽基 ETF 备兑开仓（Covered Call）坚持 100% 现货底仓、专卖 30 天内虚值认购收割加速衰减的 Theta 时间价值，并按 95% 行权价纪律展期风控。'],
  inv_v21_grid_myth: ['risk,mind', [136, 193, 195], ['backtest', 'debates'], ['tao_wuwei', 'ai_overfit'], '用冷血数学彻底粉碎“做T与个股网格稳赚神话”：随机游走下网格单边破网深套与牛市早早卖飞踏空的期望损失，精确等于震荡赚到的碎银子，扣完手续费后数学期望严格为负！好公司拿住不动远胜聪明反被聪明误的波段网格。'],
  inv_v21_fund_ac_tax: ['risk,valuation', [55, 152, 194], ['etflab', 'tools'], ['phy_friction', 'lon_inflammaging'], '一年白捡 3%–5% 零风险确定收益的“低摩擦审计三铁律”：① 远离综合年费 >1.5% 的主动基（30年吞掉近半财富），切入 0.2% 宽基/红利 ETF；② 长持选 1 折申购 A 类、严禁 <7 天惩罚性赎回；③ 个股吃息务必持股满 1 年享 0% 免税红利！'],
  inv_v21_milk_cycle: ['macro,valuation', [71, 161, 196], ['industries', 'dossiers'], ['e_cycle', 'yj_wujibifan'], '2021–2026 原奶周期全链出清活标本：印证曹名长周期底部反转三步曲——绝不在行业刚亏一年、龙头还在扩产时早早抄底，耐心等到全行业深度亏损连杀 70% 后备母牛产能、喷粉显性库存排空、原奶价格同比转正那一刻迎来全链业绩暴击！'],
  inv_v21_lynch_6type: ['risk,valuation', [34, 190, 197], ['stockcheck', 'etflab'], ['tcm_junchen', 'yj_changsheng'], '彼得·林奇买方组合分类管理大师课：给持仓明确贴上缓慢、稳健（抗跌防弹衣）、快速（十倍摇篮）、周期（卡准出清时点）、困境反转与隐蔽资产六类标签，按“2稳健+4快速+4困境/周期”动态平衡，快增转稳增时果断切换估值尺。'],
  inv_v21_pricing_power: ['macro,mind', [70, 137, 198], ['macrolab', 'debates'], ['phil_hegel', 'game_shelling'], '看清过去十年 A 股边际定价资金的四次大迁徙（北向白马 → 公募赛道 → 险资红利与微盘哑铃 → 被动宽基 ETF 巨浪）：不被旧牛市的后视镜赛道锚定，顺应被动宽基扩容与真自由现金流分红时代的大潮。'],
  inv_v21_elder_log: ['mind,risk', [29, 138, 199], ['elderlog', 'blindbox'], ['phi_yangming_zhixing', 'ai_backprop'], '全站「知行合一」的终极工程闭环：在下单前用埃尔德左页锁死“基本面逻辑 + 证伪卖点 + 当下情绪温度”，卖出后在右页诚实按过程纪律打 A–E 分；配合“一次一根K线”前向盲测，把每一次实战得失锻造成不可夺走的终身复利本能！']
};

// ==================== 双向图谱索引与渲染引擎 ====================
(function () {
  const THEME_MAP = new Map(WIKI_FIN_THEMES.map(t => [t.id, t]));
  let bridgeCache = null;

  function ensureBridgeIndex() {
    if (bridgeCache) return bridgeCache;
    const allTerms = typeof getAllWikiTerms === 'function' ? getAllWikiTerms() : [];
    if (!allTerms.length) return null;

    const termMap = new Map(allTerms.map(t => [t.id, t]));
    const reverseCross = new Map(); // finTermId -> Set<crossTermId>
    const lessonTerms = new Map();  // lessonNum (1..200) -> { fin: Set, cross: Set }
    for (let i = 1; i <= 200; i++) {
      lessonTerms.set(i, { fin: new Set(), cross: new Set() });
    }

    // 1. 吸收 study/cases.js 中已有的案例 (lessons <-> terms) 关联
    if (typeof studyCases === 'function') {
      try {
        studyCases().forEach(c => {
          const ls = Array.isArray(c.lessons) ? c.lessons : [];
          const ts = Array.isArray(c.terms) ? c.terms : [];
          ts.forEach(tid => {
            const tObj = termMap.get(tid);
            if (!tObj) return;
            const isFin = tObj.domainId === 'invest' || tObj.domainId === 'econ';
            ls.forEach(lnum => {
              const bucket = lessonTerms.get(Number(lnum));
              if (bucket) (isFin ? bucket.fin : bucket.cross).add(tid);
            });
          });
        });
      } catch {}
    }

    // 2. 构建 574 词条的正向与反向映射
    const byTerm = new Map();
    allTerms.forEach(t => {
      const raw = WIKI_FINANCE_DATA[t.id];
      const themeIds = raw ? String(raw[0]).split(',').map(s => s.trim()).filter(Boolean) : ['valuation'];
      const lessons = raw && Array.isArray(raw[1]) ? [...raw[1]] : [1, 9];
      const tools = raw && Array.isArray(raw[2]) ? [...raw[2]] : ['valuation'];
      const refTerms = raw && Array.isArray(raw[3]) ? raw[3].filter(id => termMap.has(id)) : [];
      const lens = raw && raw[4] ? raw[4] : t.detail;
      const isFinDomain = t.domainId === 'invest' || t.domainId === 'econ';

      lessons.forEach(lnum => {
        const bucket = lessonTerms.get(Number(lnum));
        if (bucket) (isFinDomain ? bucket.fin : bucket.cross).add(t.id);
      });

      // 建立跨学科 <-> 金融/经济词条的双向互指
      refTerms.forEach(targetId => {
        const target = termMap.get(targetId);
        if (!target) return;
        if (!isFinDomain && (target.domainId === 'invest' || target.domainId === 'econ')) {
          if (!reverseCross.has(targetId)) reverseCross.set(targetId, new Set());
          reverseCross.get(targetId).add(t.id);
        } else if (isFinDomain && target.domainId !== 'invest' && target.domainId !== 'econ') {
          if (!reverseCross.has(t.id)) reverseCross.set(t.id, new Set());
          reverseCross.get(t.id).add(targetId);
        }
      });

      byTerm.set(t.id, {
        themeIds,
        primaryTheme: THEME_MAP.get(themeIds[0]) || WIKI_FIN_THEMES[1],
        themes: themeIds.map(id => THEME_MAP.get(id)).filter(Boolean),
        lessons: [...new Set(lessons)].sort((a, b) => a - b),
        tools: tools.map(k => WIKI_WORKBENCHES[k]).filter(Boolean),
        refTerms,
        lens,
        isInvest: t.domainId === 'invest',
        isFinDomain
      });
    });

    // 3. 补齐每个投资/经济词条的跨学科同构词条列表（优先显式反向引用，不足则用同课跨界词条补足）
    allTerms.forEach(t => {
      const info = byTerm.get(t.id);
      if (!info) return;
      if (info.isFinDomain) {
        const crossSet = new Set(reverseCross.get(t.id) || []);
        info.refTerms.forEach(rid => {
          const rt = termMap.get(rid);
          if (rt && rt.domainId !== 'invest' && rt.domainId !== 'econ') crossSet.add(rid);
        });
        if (crossSet.size < 3) {
          info.lessons.forEach(lnum => {
            const b = lessonTerms.get(lnum);
            if (b) b.cross.forEach(cid => { if (crossSet.size < 5) crossSet.add(cid); });
          });
        }
        info.crossTerms = [...crossSet].slice(0, 6);
        info.finTerms = info.refTerms.filter(rid => {
          const rt = termMap.get(rid);
          return rt && (rt.domainId === 'invest' || rt.domainId === 'econ') && rid !== t.id;
        });
      } else {
        info.finTerms = info.refTerms.filter(rid => {
          const rt = termMap.get(rid);
          return rt && (rt.domainId === 'invest' || rt.domainId === 'econ');
        });
        info.crossTerms = [];
      }
    });

    // 4. 确保 200 堂课每一课都同时拥有「核心金融词条」与「跨界思维模型」（若某课偏少，从同卷相邻课智能补齐）
    if (typeof LESSONS !== 'undefined' && Array.isArray(LESSONS)) {
      const volBuckets = new Map();
      LESSONS.forEach(l => {
        const num = Number(String(l.id).replace('lesson', ''));
        if (!volBuckets.has(l.vol)) volBuckets.set(l.vol, { fin: new Set(), cross: new Set() });
        const vb = volBuckets.get(l.vol);
        const lb = lessonTerms.get(num);
        if (lb) {
          lb.fin.forEach(id => vb.fin.add(id));
          lb.cross.forEach(id => vb.cross.add(id));
        }
      });
      LESSONS.forEach(l => {
        const num = Number(String(l.id).replace('lesson', ''));
        const lb = lessonTerms.get(num);
        const vb = volBuckets.get(l.vol);
        if (!lb || !vb) return;
        if (lb.fin.size < 2) {
          for (const id of vb.fin) {
            lb.fin.add(id);
            if (lb.fin.size >= 3) break;
          }
        }
        if (lb.cross.size < 2) {
          for (const id of vb.cross) {
            lb.cross.add(id);
            if (lb.cross.size >= 3) break;
          }
        }
      });
    }

    bridgeCache = { termMap, byTerm, lessonTerms };
    return bridgeCache;
  }

  function getTermFinanceBridge(termId) {
    const idx = ensureBridgeIndex();
    return idx ? idx.byTerm.get(termId) || null : null;
  }

  function getLessonObj(num) {
    if (typeof LESSONS === 'undefined' || !Array.isArray(LESSONS)) return null;
    return LESSONS.find(l => l.id === 'lesson' + num) || null;
  }

  function getLessonWikiBridge(lessonIdOrNum) {
    const idx = ensureBridgeIndex();
    if (!idx) return { finTerms: [], crossTerms: [] };
    const num = typeof lessonIdOrNum === 'number'
      ? lessonIdOrNum
      : Number(String(lessonIdOrNum).replace('lesson', ''));
    const bucket = idx.lessonTerms.get(num);
    if (!bucket) return { finTerms: [], crossTerms: [] };
    const finTerms = [...bucket.fin].map(id => idx.termMap.get(id)).filter(Boolean).slice(0, 6);
    const crossTerms = [...bucket.cross].map(id => idx.termMap.get(id)).filter(Boolean).slice(0, 6);
    return { finTerms, crossTerms };
  }

  // 从词条弹窗一键跳往某堂核心大课，并记录返回锚点
  function jumpWikiToLesson(lessonNum, fromTermId) {
    const prevView = typeof currentViewName !== 'undefined' ? currentViewName : 'graph';
    window.__wikiReturnContext = {
      termId: fromTermId,
      prevView
    };
    if (typeof closeWikiModal === 'function') closeWikiModal();
    if (typeof switchView === 'function') switchView('lesson' + lessonNum);
  }

  // 从课程顶部一键返回刚才阅读的词条弹窗
  function returnToWikiTerm() {
    const ctx = window.__wikiReturnContext;
    window.__wikiReturnContext = null;
    if (!ctx) return;
    if (ctx.prevView === 'graph' && typeof switchView === 'function') {
      switchView('graph');
    }
    if (ctx.termId && typeof openWikiTerm === 'function') {
      openWikiTerm(ctx.termId);
    }
  }

  // 渲染词条弹窗内的「金融·经济同构映射 & 无框杂志式双栏导览」
  function renderModalFinanceBridge(termId) {
    const idx = ensureBridgeIndex();
    const info = idx?.byTerm.get(termId);
    const term = idx?.termMap.get(termId);
    if (!info || !term) return '';
    const h = typeof escapeHtml === 'function' ? escapeHtml : s => String(s);

    const themeText = info.themes.map(th => `${th.icon} ${h(th.short)}`).join(' · ');

    const peerLinks = (!info.isFinDomain ? info.finTerms : info.crossTerms)
      .map(pid => {
        const pt = idx.termMap.get(pid);
        if (!pt) return '';
        const shortName = pt.name.split('（')[0];
        const domShort = pt.domainName.split(/[、与·（]/)[0];
        const label = info.isFinDomain ? `${pt.domainIcon} ${domShort}·${shortName}` : shortName;
        return `<button type="button" class="ui-inline-ref" onclick="openWikiTerm('${pt.id}')">${h(label)}</button>`;
      })
      .filter(Boolean)
      .join('<span class="ui-dot">·</span>');

    const lessonRows = info.lessons.map(lnum => {
      const l = getLessonObj(lnum);
      const numStr = l ? l.num : String(lnum);
      const rawTitle = l ? l.title.replace(/^第.+?课：/, '') : `第 ${lnum} 课`;
      const cleanTitle = rawTitle.length > 22 ? rawTitle.slice(0, 21) + '…' : rawTitle;
      return `
        <button type="button" class="wiki-ed-row" onclick="window.WikiFinanceBridge.jumpWikiToLesson(${lnum}, '${term.id}')" title="${h(l ? l.title : rawTitle)}">
          <span class="wer-left"><em class="wer-num">L${h(numStr)}</em><span>${h(cleanTitle)}</span></span>
          <span class="wer-go">↗</span>
        </button>`;
    }).join('');

    const toolRows = info.tools.map(tb => `
      <button type="button" class="wiki-ed-row" onclick="window.Study?.open('${tb.route}')">
        <span class="wer-left"><span class="wer-ic">${tb.icon}</span><span>${h(tb.label)}</span></span>
        <span class="wer-go">→</span>
      </button>`
    ).join('');

    const heading = info.isInvest
      ? '🏛️ 投研体系坐标与实战勾稽'
      : '💰 金融·经济同构映射';

    const peerLabel = !info.isFinDomain ? '对照金融词条：' : '跨界同构模型：';

    return `
      <div class="kg-detail-section wiki-fin-bridge-box">
        <div class="wiki-fin-bridge-head">
          <h4>${heading}</h4>
          <span class="wiki-fin-meta-tag">${themeText}</span>
        </div>
        <p class="wiki-fin-lens-text">${h(info.lens)}</p>
        ${peerLinks ? `<div class="wiki-inline-peers"><span class="wip-label">${peerLabel}</span>${peerLinks}</div>` : ''}
      </div>

      <div class="wiki-editorial-index">
        <div class="wei-col">
          <div class="wei-head">📖 关联核心大课</div>
          <div class="wei-list">${lessonRows}</div>
        </div>
        <div class="wei-col">
          <div class="wei-head">🧭 实操工作台验证</div>
          <div class="wei-list">${toolRows}</div>
        </div>
      </div>
    `;
  }

  // 渲染 200 堂课程页面内的「双栏书页式词条与跨界思维谱」（彻底告别胶囊按钮堆）
  function renderLessonWikiSection(lessonId) {
    const idx = ensureBridgeIndex();
    if (!idx) return '';
    const { finTerms, crossTerms } = getLessonWikiBridge(lessonId);
    if (!finTerms.length && !crossTerms.length) return '';
    const h = typeof escapeHtml === 'function' ? escapeHtml : s => String(s);
    const doneSet = typeof wikiDone !== 'undefined' ? wikiDone : new Set();

    const renderLedgerCol = (title, list, showDomain) => {
      if (!list.length) return '';
      const renderRow = t => {
        const isDone = doneSet.has(t.id);
        const domShort = t.domainName.split(/[、与·（]/)[0];
        const nameShort = t.name.split('（')[0];
        const subMeta = showDomain ? `${t.domainIcon} ${domShort}` : t.group;
        return `
          <button type="button" class="lwb-ledger-row ${isDone ? 'is-mastered' : ''}" onclick="openWikiTerm('${t.id}')" title="${h(t.summary)}">
            <span class="llr-name">${h(nameShort)}${isDone ? ' <i class="llr-done">✓</i>' : ''}</span>
            <span class="llr-meta">${h(subMeta)} <em class="llr-arr">→</em></span>
          </button>`;
      };
      const topItems = list.slice(0, 4).map(renderRow).join('');
      const restItems = list.length > 4
        ? `<details class="lwb-more"><summary>展开其余 ${list.length - 4} 项关联概念</summary><div class="lwb-ledger-list">${list.slice(4).map(renderRow).join('')}</div></details>`
        : '';
      return `
        <div class="lwb-col">
          <div class="lwb-col-head">${title}</div>
          <div class="lwb-ledger-list">${topItems}</div>
          ${restItems}
        </div>`;
    };

    return `
      <div class="study-extra lesson-wiki-bridge-card">
        <div class="lwb-header">
          <div>
            <span class="step-label" style="margin-bottom:3px;">ENCYCLOPEDIA LEDGER · 概念与跨界思维索引</span>
            <h3>本课核心词条与跨学科同构模型</h3>
          </div>
          <button type="button" class="ui-text-action" onclick="switchView('graph')">浏览全库 574 词条 →</button>
        </div>
        <div class="lwb-ledger-grid">
          ${renderLedgerCol('💰 金融与经济核心词条', finTerms, false)}
          ${renderLedgerCol('🌐 跨学科底层思维模型', crossTerms, true)}
        </div>
      </div>
    `;
  }

  // 生成「跨界金融·商业投研深挖」专属 AI Prompt
  function buildFinanceDeepDivePrompt(termId) {
    const idx = ensureBridgeIndex();
    const term = idx?.termMap.get(termId);
    const info = idx?.byTerm.get(termId);
    if (!term || !info) return '';

    const lessonTitles = info.lessons.map(n => {
      const l = getLessonObj(n);
      return l ? l.title : `第 ${n} 课`;
    }).join('、');

    const peerNames = (info.isFinDomain ? info.crossTerms : info.finTerms)
      .map(id => idx.termMap.get(id))
      .filter(Boolean)
      .map(t => `「${t.domainName} · ${t.name}」`)
      .join('、');

    return [
      `请作为我的买方投资导师与跨学科认知教练，将【${term.domainName} · ${term.group}】的核心词条：「${term.name}」（出处/代表：${term.source}）与我的金融、经济学及价值投资知识体系做一次深度融通拆解。`,
      `已知本站线索：\n- 词条原意：${term.summary}\n- 投研同构坐标：${info.lens}\n- 关联课程：${lessonTitles}${peerNames ? `\n- 互证词条：${peerNames}` : ''}`,
      `请按以下 5 步带我彻底打通：\n1. 【底层结构同构】剥离表面术语，讲透为什么「${term.name}」与上述金融/经济规律在底层因果机制上是同一件事？\n2. 【宏观或产业印证】结合一轮真实的宏观经济周期（如利率潮汐、通胀通缩、库存/产能出清）或产业链竞争格局做具体推演；\n3. 【A/港/美股商业标本】举 2 个真实上市公司（一正一反：一个印钞机护城河案例、一个暴雷或价值毁灭反例），说明怎么用这个视角看财报与生意；\n4. 【跨界类比的失效边界】严厉指出生搬硬套这个概念到股市里最容易踩的“伪类比盲点”是什么（什么前提下它会失效）？\n5. 【知行落地检验单】帮我把它提炼成 1 条可写进《个人投资宪法》或买前检查清单的定量/定性实操自检问题。`
    ].join('\n\n');
  }

  function copyFinanceDeepDivePrompt(termId) {
    const prompt = buildFinanceDeepDivePrompt(termId);
    if (!prompt) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(prompt).then(() => {
        if (typeof showToast === 'function') {
          showToast('💰 已复制「跨界投研深挖指令」！粘贴给 AI 即可打通金融实战');
        }
      }).catch(() => {
        if (typeof showToast === 'function') showToast('复制失败，请手动复制');
      });
    } else if (typeof showToast === 'function') {
      showToast('当前环境不支持一键复制');
    }
  }

  window.WIKI_FIN_THEMES = WIKI_FIN_THEMES;
  window.WIKI_WORKBENCHES = WIKI_WORKBENCHES;
  window.WikiFinanceBridge = {
    themes: WIKI_FIN_THEMES,
    workbenches: WIKI_WORKBENCHES,
    getTermBridge: getTermFinanceBridge,
    getLessonBridge: getLessonWikiBridge,
    renderModalBridge: renderModalFinanceBridge,
    renderLessonSection: renderLessonWikiSection,
    buildFinancePrompt: buildFinanceDeepDivePrompt,
    copyFinancePrompt: copyFinanceDeepDivePrompt,
    jumpWikiToLesson,
    returnToWikiTerm,
    invalidate: () => { bridgeCache = null; }
  };
})();
