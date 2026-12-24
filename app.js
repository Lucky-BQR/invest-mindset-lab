// ==================== 全局配置与课程元数据 ====================
const STORAGE_KEY = 'zhixing_invest_mindset_v1';
const THEME_KEY = 'zhixing_invest_theme';

const EXTRA_COURSES = [
  ...(window.EXTRA_COURSES_PART1 || []),
  ...(window.EXTRA_COURSES_PART2 || []),
  ...(window.EXTRA_COURSES_VOL6 || []),
  ...(window.EXTRA_COURSES_VOL7_9 || []),
  ...(window.EXTRA_COURSES_VOL10_12 || []),
  ...(window.EXTRA_COURSES_VOL13_14 || []),
  ...(window.EXTRA_COURSES_VOL15_16 || []),
  ...(window.EXTRA_COURSES_VOL17 || []),
  ...(window.EXTRA_COURSES_VOL18 || []),
  ...(window.EXTRA_COURSES_VOL19_20 || []),
  ...(window.EXTRA_COURSES_VOL21_24 || []),
  ...(window.EXTRA_COURSES_VOL25_28 || []),
  ...(window.EXTRA_COURSES_VOL29_32 || []),
  ...(window.EXTRA_COURSES_VOL33_34 || []),
  ...(window.EXTRA_COURSES_VOL35_36 || []),
  ...(window.EXTRA_COURSES_VOL37_38 || []),
  ...(window.EXTRA_COURSES_VOL39_40 || [])
];

const EXTRA_COURSE_MAP = {};
EXTRA_COURSES.forEach(c => { EXTRA_COURSE_MAP[c.id] = c; });

const VOLUMES_META = [
  { vol: 1, tag: 'VOL. 01', roman: 'I', shortTitle: '价值投资六大基石', title: '第一卷 · 价值投资六大基石（01–06 课）', sub: '复利、买公司、能力圈、安全边际、护城河与人性弱点，配 7 个经典交互实验室。' },
  { vol: 2, tag: 'VOL. 02', roman: 'II', shortTitle: '财富格局与宏观视野', title: '第二卷 · 财富格局与宏观视野（07–12 课）', sub: '现金流四象限、货币史与通胀暗流、逻辑防错、坐赢纪律、阿德勒心态与利率周期。' },
  { vol: 3, tag: 'VOL. 03', roman: 'III', shortTitle: '看懂商业与财报排雷', title: '第三卷 · 看懂商业与财报排雷（13–18 课）', sub: '轻重商业模式、自由现金流照妖镜、杜邦 ROE、资产负债表排雷、管理层与定价权。' },
  { vol: 4, tag: 'VOL. 04', roman: 'IV', shortTitle: '估值直觉与仓位风控', title: '第四卷 · 估值直觉与仓位风控（19–24 课）', sub: 'DCF 毛估估、低估值陷阱、凯利仓位、卖出三原则、机会成本与黑天鹅反脆弱。' },
  { vol: 5, tag: 'VOL. 05', roman: 'V', shortTitle: '周期博弈与投资修行', title: '第五卷 · 周期博弈与投资修行（25–30 课）', sub: '市场情绪四季、逆向布局、信息降噪、买入检查清单、决策复盘与人生终极归宿。' },
  { vol: 6, tag: 'VOL. 06', roman: 'VI', shortTitle: '传世名著精读馆', title: '第六卷 · 世界级传世名著精读馆（31–42 课）', sub: '一书一课精读 12 本巅峰神作：格雷厄姆、马克斯、费雪、林奇、塔勒布、卡尼曼、豪泽尔、达利欧、李录、巴菲特、勒庞与纳瓦尔。' },
  { vol: 7, tag: 'VOL. 07', roman: 'VII', shortTitle: '百年巨头商业兴衰史', title: '第七卷 · 商业史与百年巨头兴衰（43–48 课）', sub: '深度剖析苹果、微软、亚马逊、可口可乐与茅台、诺基亚与柯达之死、英伟达算力卖水人。' },
  { vol: 8, tag: 'VOL. 08', roman: 'VIII', shortTitle: '四百年金融崩盘警示录', title: '第八卷 · 金融史与泡沫崩盘警示录（49–54 课）', sub: '用历史当学费：郁金香与南海泡沫、1929大萧条、日本三十年、2000互联网泡沫、2008次贷与LTCM覆灭。' },
  { vol: 9, tag: 'VOL. 09', roman: 'IX', shortTitle: '家庭配置与人生实战', title: '第九卷 · 个人资产配置与人生实战（55–60 课）', sub: '宽基指数躺赢逻辑、家庭资产四笔钱、保险避坑、房产租售比、场外现金流杠杆与个人宪法。' },
  { vol: 10, tag: 'VOL. 10', roman: 'X', shortTitle: '财报深度与资本配置', title: '第十卷 · 财报深度与资本配置硬核课（61–66 课）', sub: '三表勾稽密码、CEO 资本配置五条出路、ROIC vs WACC 真假增长、注销式回购、负营运资本与财务诡计排雷。' },
  { vol: 11, tag: 'VOL. 11', roman: 'XI', shortTitle: '全球大类资产与宏观定价', title: '第十一卷 · 全球大类资产与宏观定价深度（67–72 课）', sub: '10年期美债锚、黄金实际利率与央行购金、美元潮汐、A/港/美股基因对比、资源 Capex 周期与美林时钟。' },
  { vol: 12, tag: 'VOL. 12', roman: 'XII', shortTitle: '顶级大师与复杂系统', title: '第十二卷 · 顶级大师思想与复杂系统深度（73–78 课）', sub: '索罗斯反身性、巴菲特经济商誉、芒格 Lollapalooza 叠加效应、卡拉曼绝对收益、复杂系统涌现与十年知行。' },
  { vol: 13, tag: 'VOL. 13', roman: 'XIII', shortTitle: '六大超级产业深度解剖', title: '第十三卷 · 产业解剖与未来十年超级赛道（79–84 课）', sub: '半导体硅周期、AI 四层价值分层、创新药与医疗耗材、互联网网络效应、新能源电力格局与银行保险浮存金。' },
  { vol: 14, tag: 'VOL. 14', roman: 'XIV', shortTitle: '地缘人口与大国兴衰', title: '第十四卷 · 地缘政治、人口结构与大国兴衰大周期（85–90 课）', sub: '人口结构慢变量、达利欧500年世界秩序、效率转安全地缘博弈、债务大周期化债、60年康波与全球化出海。' },
  { vol: 15, tag: 'VOL. 15', roman: 'XV', shortTitle: '博弈论与硬核决策科学', title: '第十五卷 · 博弈论、概率论与硬核决策科学（91–96 课）', sub: '贝叶斯动态概率、囚徒困境与纳什均衡、遍历性与时间复利、正凸性不对称赔率、凯恩斯选美与二阶效应。' },
  { vol: 16, tag: 'VOL. 16', roman: 'XVI', shortTitle: '金融工具与高阶财富哲学', title: '第十六卷 · 金融工具进阶与高阶财富哲学（97–102 课）', sub: '债券久期与可转债、期权卖Put本质、REITs永续收息农场、百课四维总图、家族财富传承与无限游戏终章。' },
  { vol: 17, tag: 'VOL. 17 · 实战特辑Ⅰ', roman: 'XVII', featured: true, shortTitle: '估值标度与排雷实录', title: '第十七卷 · 实战特辑Ⅰ：估值标度、排雷与阵型实录（103–110 课）', sub: '三年自由现金流估值、存贷双高排雷、股息十年回本、EV 真实要价、回撤标度律、估值分位陷阱、AI 算账期与巴菲特谢幕书。' },
  { vol: 18, tag: 'VOL. 18 · 实战特辑Ⅱ', roman: 'XVIII', featured: true, shortTitle: '公司解剖与并购因子', title: '第十八卷 · 实战特辑Ⅱ：公司深度解剖、资源周期与并购因子（111–118 课）', sub: '福耀 ROE 五连升、腾讯 AI CapEx、海康组件复用、运通/德克斯特/卡夫四案、稀土/铝双锚、ERP 因子、并购七维红线与斯文森配置。' },
  { vol: 19, tag: 'VOL. 19 · 实战特辑Ⅲ', roman: 'XIX', featured: true, shortTitle: '转债久期与宏观定价', title: '第十九卷 · 实战特辑Ⅲ：固收可转债、CTA 与全球宏观定价（119–122 课）', sub: '可转债双低与强赎违约排雷、长债久期与 10Y-1Y/30Y-10Y 利差、CTA 危机 Alpha 凸性、黄金 DDRI 新双锚、日元套息反转与滞胀破时钟。' },
  { vol: 20, tag: 'VOL. 20 · 实战特辑Ⅳ', roman: 'XX', featured: true, shortTitle: '龙头横评与买卖执行', title: '第二十卷 · 实战特辑Ⅳ：千亿龙头横评与买卖仓位执行实录（123–126 课）', sub: '招商银行四维财报透视、比亚迪 vs 长江电力双极对照、卖出四标准与泡沫定量前兆、左侧分档 vs 右侧金字塔及反身性抄底禁区。' },
  { vol: 21, tag: 'VOL. 21 · 实战特辑Ⅴ', roman: 'XXI', featured: true, shortTitle: '港美股跨境与回购税', title: '第二十一卷 · 实战特辑Ⅴ：港美股跨境与回购税费实录（127–129 课）', sub: '港股老千股八条定量排雷、港股通 20% vs 红筹 28% 红利税、扣除 SBC 股权激励的净回购率真相与跨境 5.81% 预扣摩擦。' },
  { vol: 22, tag: 'VOL. 22 · 实战特辑Ⅵ', roman: 'XXII', featured: true, shortTitle: '消费医药与出海龙头', title: '第二十二卷 · 实战特辑Ⅵ：消费、医药与全球化出海龙头解剖（130–132 课）', sub: '高端白酒批价保本线与社会库存出清、创新药 2,360 亿专利悬崖与医疗器械 SOTP 估值、宁德时代 +7.44pct 境外毛利溢价与美的 OBM。' },
  { vol: 23, tag: 'VOL. 23 · 实战特辑Ⅶ', roman: 'XXIII', featured: true, shortTitle: '期权杠铃与风险平价', title: '第二十三卷 · 实战特辑Ⅶ：期权卖 Put、风险平价与杠铃实战（133–135 课）', sub: '卖 Put 1:52 负 Gamma 爆仓边界与 100% 现金备兑、风险平价 2022 股债双杀三重反噬、塔勒布杠铃 0.24 相关性阈值与正凸性落地。' },
  { vol: 24, tag: 'VOL. 24 · 实战特辑Ⅷ', roman: 'XXIV', featured: true, shortTitle: '行为金融与投资宪法', title: '第二十四卷 · 实战特辑Ⅷ：行为金融量化实证与投研复盘系统（136–138 课）', sub: '7.8 万户高频换手 7.1% 收益鸿沟、Odean 处置效应与 52 周高点锚定、五颗子弹信息降噪、个人投资宪法成文与 A–E 过程复盘闭环。' },
  { vol: 25, tag: 'VOL. 25 · 实战特辑Ⅸ', roman: 'XXV', featured: true, shortTitle: '经典暴雷法医解剖', title: '第二十五卷 · 实战特辑Ⅸ：A/港/美股经典暴雷解剖室（139–141 课）', sub: '康美 300 亿消失与康得新 122 亿归零、乐视/天神商誉与预付黑洞、瑞幸 22 亿流水/安然表外 SPE 与浑水草根调研手册。' },
  { vol: 26, tag: 'VOL. 26 · 实战特辑Ⅹ', roman: 'XXVI', featured: true, shortTitle: '多行业财报排雷术', title: '第二十六卷 · 实战特辑Ⅹ：多行业财报排雷深度实案（142–144 课）', sub: '银行 1.67% 临界不良与保险 ±50bp 利差损、房企三道红线与明股实债、科技研发资本化与半导体库存、PPP 垫资与生物资产黑箱。' },
  { vol: 27, tag: 'VOL. 27 · 实战特辑Ⅺ', roman: 'XXVII', featured: true, shortTitle: '仓位再平衡与回测', title: '第二十七卷 · 实战特辑Ⅺ：仓位管理、动态再平衡与回测科学（145–147 课）', sub: '凯利公式与半凯利方差砍 75% 生存法则、50/50 股债再平衡红利与第 5 年定投钝化、过拟合/幸存者偏差与夏普 >2.5 未来函数排雷。' },
  { vol: 28, tag: 'VOL. 28 · 实战特辑Ⅻ', roman: 'XXVIII', featured: true, shortTitle: '极端危机与 150 课终章', title: '第二十八卷 · 实战特辑Ⅻ：极端危机求生与穿越牛熊实录（148–150 课 · 150 课终章）', sub: 'LTCM/2015 配资爆仓超 80%/2020 黄金同跌流动性踩踏、2000/2007/2015/2021 泡沫六大定量前兆与 150 课反脆弱财富机器终极圆桌。' },
  { vol: 29, tag: 'VOL. 29 · 实战特辑ⅩⅢ', roman: 'XXIX', featured: true, shortTitle: 'ETF 红利与 QDII 溢价', title: '第二十九卷 · 实战特辑ⅩⅢ：ETF 微观构造、红利全景与 QDII 排雷（151–153 课）', sub: '红利指数全景横评与全收益 +4pct 真相、高股息陷阱三硬线、0.4% 费率十年差 9.1 万、QDII 限购与 42% 极端高溢价三档红线。' },
  { vol: 30, tag: 'VOL. 30 · 实战特辑ⅩⅣ', roman: 'XXX', featured: true, shortTitle: 'REITs 与水电能源现金牛', title: '第三十卷 · 实战特辑ⅩⅣ：公募 REITs、能源现金牛与公用事业折旧红利（154–156 课）', sub: '特许经营权 REITs 到期归零“还本付息”与 IRR 标尺、中国神华 630–730 元长协与中国海油 CapEx 收敛、长江电力 530 亿真金流与折旧红利。' },
  { vol: 31, tag: 'VOL. 31 · 实战特辑ⅩⅤ', roman: 'XXXI', featured: true, shortTitle: '散户乙段永平巴菲特实录', title: '第三十一卷 · 实战特辑ⅩⅤ：散户乙、段永平与巴菲特重仓复盘（157–159 课）', sub: '散户乙“老母鸡下蛋”与老窖换神华实盘、段永平商业模式>文化>价格与八类不投、巴菲特日本五大商社 1.3 万亿固定日元债套利封神。' },
  { vol: 32, tag: 'VOL. 32 · 实战特辑ⅩⅥ', roman: 'XXXII', featured: true, shortTitle: '永久组合出清与 SVB 危机', title: '第三十二卷 · 实战特辑ⅩⅥ：永久组合 52 年实证、产能出清与 SVB 挤兑（160–162 课）', sub: '哈利·布朗永久组合 25%×4 与 15%/35% 带及 A 股 ETF 实测、CapEx/营收 −1SD 供给侧出清拐点、硅谷银行 48 小时 420 亿挤兑期限错配铁律。' },
  { vol: 33, tag: 'VOL. 33 · 实战特辑ⅩⅦ', roman: 'XXXIII', featured: true, shortTitle: '买方尽调与治理暗战', title: '第三十三卷 · 实战特辑ⅩⅦ：年报精读 SOP、股权激励与治理暗战（163–166 课）', sub: '30 分钟解剖 300 页年报与三分钟六步排雷、卖方研报去伪与未决诉讼鱼雷、真假股权激励与减持消化公式、央国企一利五率与关联交易。' },
  { vol: 34, tag: 'VOL. 34 · 实战特辑ⅩⅧ', roman: 'XXXIV', featured: true, shortTitle: '特殊商业物种与三地估值', title: '第三十四卷 · 实战特辑ⅩⅧ：特许过路费、SaaS 单位经济与三地估值（167–171 课）', sub: '收过路费超通胀提价杠杆与小商品城 EPV、顶奢/工业气体/重人力平台悖论、SaaS LTV/CAC 与 Rule of 40、SOTP 折价陷阱与 A/港/美定价差。' },
  { vol: 35, tag: 'VOL. 35 · 实战特辑ⅩⅨ', roman: 'XXXV', featured: true, shortTitle: '持仓危机与观察池手术', title: '第三十五卷 · 实战特辑ⅩⅨ：暴雷跌停 SOP、深套换股与翻倍止盈（172–175 课）', sub: '突发业绩雷跌停 30 分钟五问处置树、忘记成本重置视角与同底比价换股、事件期望公式 E 与高位利好出尽卖点、买方观察池与 1000 股跟踪法。' },
  { vol: 36, tag: 'VOL. 36 · 实战特辑ⅩⅩ', roman: 'XXXVI', featured: true, shortTitle: '宏观周期与 180 课终章', title: '第三十六卷 · 实战特辑ⅩⅩ：社融库存周期、全 A 现金流拐点与宗师终章（176–180 课）', sub: '社融 M1–M2 与信贷脉冲、美林时钟失灵与 42.6 月基钦库存罗盘、2Y–10Y 倒挂与滞胀三杀、全 A 自由现金流与消费 OWC 拐点及 180 课宗师总纲。' },
  { vol: 37, tag: 'VOL. 37 · 实战特辑ⅩⅪ', roman: 'XXXVII', featured: true, shortTitle: '会计魔术与实盘错题录', title: '第三十七卷 · 实战特辑ⅩⅪ：高阶会计魔术、交叉排雷与大师实盘错题（181–185 课）', sub: '应收迁徙率与递延税脉冲、在建工程延迟转固与茅台隐藏利润反推、单商动销穿铺货假繁荣、老唐 5 大亏损错题与散户乙股息自由临界点。' },
  { vol: 38, tag: 'VOL. 38 · 实战特辑ⅩⅫ', roman: 'XXXVIII', featured: true, shortTitle: '冷门原著与 EPV 半衰期', title: '第三十八卷 · 实战特辑ⅩⅫ：卡拉曼安全边际、EPV 地板与护城河半衰期（186–190 课）', sub: '卡拉曼 80/20 法则与困境债、帕伯莱白送厂房与 Net-Net 清算尺、小商品城 EPV 地板价、美的 ROIC 半衰期衰减模型与十倍股四象限。' },
  { vol: 39, tag: 'VOL. 39 · 实战特辑ⅩⅩⅢ', roman: 'XXXIX', featured: true, shortTitle: '套利备兑与暗坑数学证伪', title: '第三十九卷 · 实战特辑ⅩⅩⅢ：事件套利、50ETF 备兑与做 T 费率黑洞（191–195 课）', sub: '巴菲特 25% 套利闸与转股期/合股挤出暗礁、IC/IM 贴水与 50ETF 备兑开仓、做 T/网格负期望证伪、30 年基金费率黑洞与红利税三档。' },
  { vol: 40, tag: 'VOL. 40 · 实战特辑ⅩⅩⅣ', roman: 'XL', featured: true, shortTitle: '周期标本与 200 课终章', title: '第四十卷 · 实战特辑ⅩⅩⅣ：原奶出清标本、定价权迁徙与 200 课满级总纲（196–200 课）', sub: '2021–2026 原奶周期与曹名长复苏三指标、林奇六类股配比、A 股定价权四迁与 Brinson 实证、埃尔德左右页日志及 200 课殿堂满级大典。' }
];

const LESSONS = [
  { id: 'lesson1', num: '01', vol: 1, title: '第一课：财富的真相与复利的魔法', source: '《复利的智慧》《大道》', desc: '理解第 10 年复利分水岭与不亏大钱铁律。' },
  { id: 'lesson2', num: '02', vol: 1, title: '第二课：买股票就是买公司', source: '《大道：段永平投资问答录》', desc: '穿透 K 线，用股东视角看懂生意。' },
  { id: 'lesson3', num: '03', vol: 1, title: '第三课：能力圈与“不懂不做”', source: '《投资至简》《大道》', desc: '画清边界，用现金流视角检验真假懂。' },
  { id: 'lesson4', num: '04', vol: 1, title: '第四课：市场先生与安全边际', source: '《穿过迷雾》《投资至简》', desc: '用安全边际实现进可攻、退可守。' },
  { id: 'lesson5', num: '05', vol: 1, title: '第五课：好生意的标准与护城河', source: '《投资至简》《穿过迷雾》', desc: '五维护城河雷达给企业做商业体检。' },
  { id: 'lesson6', num: '06', vol: 1, title: '第六课：逆向思考与人性弱点', source: '《穷查理宝典》', desc: '识破人类误判心理学，总是反过来想。' },
  { id: 'lesson7', num: '07', vol: 2, title: '第七课：现金流象限与资产真相', source: '《富爸爸财务自由之路》', desc: '看懂 ESBI 现金流四象限与真假资产的唯一判准，测算你的财务自由覆盖率。' },
  { id: 'lesson8', num: '08', vol: 2, title: '第八课：货币的真相与通胀暗流', source: '《货币未来：从金本位到区块链》', desc: '揭开存量-增量比与软通货陷阱，亲手模拟 30 年通胀如何悄悄吞噬现金。' },
  ...EXTRA_COURSES.map(c => ({
    id: c.id,
    num: c.num,
    vol: c.vol,
    title: `第${c.num}课：${c.title}`,
    source: c.source,
    desc: c.lead
  }))
];

// ==================== 主题系统（默认纯黑护眼模式） ====================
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
  renderMoatRadar();
  renderInflationLab();
  if (typeof drawKnowledgeGraph === 'function') {
    drawKnowledgeGraph();
    if (typeof renderKgDetail === 'function' && typeof kgState !== 'undefined') {
      renderKgDetail(kgState.selectedId);
      if (kgState.mode === 'wall' && typeof renderKgWall === 'function') renderKgWall();
    }
  }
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

// ==================== 全局状态与持久化 ====================
function buildDefaultState() {
  const notes = {};
  LESSONS.forEach(l => { notes[l.id] = ''; });
  return { completed: {}, notes };
}

function loadState() {
  const base = buildDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw);
    const mergedNotes = { ...base.notes, ...(parsed.notes || {}) };
    return {
      completed: parsed.completed || {},
      notes: mergedNotes
    };
  } catch {
    return base;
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

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

// ==================== 视图切换与移动端抽屉 ====================
let currentViewName = 'home';

function switchView(viewName) {
  currentViewName = viewName;
  document.querySelectorAll('.view').forEach(el => el.classList.remove('active'));
  let target = document.getElementById(`view-${viewName}`);
  if (!target && EXTRA_COURSE_MAP[viewName]) {
    renderDynamicLesson(viewName);
    target = document.getElementById('view-dynamic-lesson');
  }
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-btn').forEach(btn => {
    const isCourseTab = btn.dataset.view === 'courses' && (viewName === 'courses' || viewName.startsWith('lesson') || viewName === 'volume');
    btn.classList.toggle('active', btn.dataset.view === viewName || isCourseTab);
  });

  // 星图页自动切换影院级宽屏容器
  const mainContainer = document.querySelector('.container');
  if (mainContainer) {
    mainContainer.classList.toggle('wide-mode', viewName === 'graph');
  }

  // 同步移动端底部五栏 Tab 状态
  const tabHome = document.getElementById('tab-home');
  const tabCourses = document.getElementById('tab-courses');
  const tabStudy = document.getElementById('tab-study');
  const tabGraph = document.getElementById('tab-graph');
  const tabNotes = document.getElementById('tab-notes');
  if (tabHome && tabCourses && tabNotes) {
    tabHome.classList.toggle('active', viewName === 'home');
    tabCourses.classList.toggle('active', viewName === 'courses' || viewName.startsWith('lesson') || viewName === 'volume');
    if (tabStudy) tabStudy.classList.toggle('active', viewName === 'study');
    if (tabGraph) tabGraph.classList.toggle('active', viewName === 'graph');
    tabNotes.classList.toggle('active', viewName === 'notes');
  }

  closeCourseSheet();
  renderMobileSheetList();

  if (viewName === 'notes') {
    renderNotesSummary();
    if (typeof renderBackupCenter === 'function') renderBackupCenter();
  } else if (viewName === 'graph' && typeof initKnowledgeGraph === 'function') {
    initKnowledgeGraph();
  } else if (viewName === 'courses') {
    renderCoursesHall();
  }
  if (viewName === 'home') {
    renderBookshelf();
    renderHeroCockpit();
    syncDashboardKPIs();
  }
  window.Study?.onView(viewName, target);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openCourseSheet() {
  renderMobileSheetList();
  const bd = document.getElementById('sheetBackdrop');
  const sh = document.getElementById('courseSheet');
  if (bd) bd.classList.add('open');
  if (sh) sh.classList.add('open');
}

function closeCourseSheet() {
  const bd = document.getElementById('sheetBackdrop');
  const sh = document.getElementById('courseSheet');
  if (bd) bd.classList.remove('open');
  if (sh) sh.classList.remove('open');
}

function renderMobileSheetList() {
  const list = document.getElementById('mobileSheetList');
  if (!list) return;
  list.innerHTML = VOLUMES_META.map(vm => {
    const groupLessons = LESSONS.filter(l => l.vol === vm.vol);
    const itemsHtml = groupLessons.map(l => {
      const isDone = Boolean(appState.completed[l.id]);
      const isCur = currentViewName === l.id;
      return `
        <button class="sheet-course-btn ${isCur ? 'active' : ''}" onclick="switchView('${l.id}')">
          <div>
            <span class="sheet-course-num">LESSON ${l.num}</span>
            <span class="sheet-course-title">${escapeHtml(l.title.replace(/^第.+?课：/, ''))}</span>
          </div>
          <span class="badge ${isDone ? 'badge-done' : 'badge-live'}">${isDone ? '已完成 ✓' : (isCur ? '当前阅读' : '进入 →')}</span>
        </button>
      `;
    }).join('');
    return `<div class="sheet-vol-title">${escapeHtml(vm.title)}</div>${itemsHtml}`;
  }).join('');
}

// ==================== 首页 Hero 原生黑金三大铁律交互图谱舱 + 首页单行精选4卷 & 独立40卷藏书楼大厅 ====================
let activeVolumeNum = 1;
let heroLensIdx = 0;

function pickHeroLens(idx) {
  heroLensIdx = Number(idx) || 0;
  renderHeroCockpit();
}

function renderHeroCockpit() {
  const box = document.getElementById('heroInteractiveStage');
  if (!box) return;

  const tabs = [
    { label: '① 十年复利雪坡', lesson: 'lesson1', cta: '去第 1 课拉复利滑块 →' },
    { label: '② 6 折安全边际', lesson: 'lesson4', cta: '去第 4 课测黑天鹅承重 →' },
    { label: '③ 大亏回本陷阱', lesson: 'lesson1', cta: '去测回撤杀伤力计算器 →' }
  ];
  const cur = tabs[heroLensIdx] || tabs[0];

  let svgStage = '';
  let caption = '';

  if (heroLensIdx === 0) {
    svgStage = `
      <svg viewBox="0 0 420 192" role="img" aria-label="长坡厚雪复利曲线 vs 中途大亏50%断崖对照图">
        <defs>
          <linearGradient id="hcGreenArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--primary)" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="var(--primary)" stop-opacity="0.01"/>
          </linearGradient>
        </defs>
        <line x1="34" y1="42" x2="392" y2="42" stroke="var(--border)" stroke-dasharray="3 4"/>
        <line x1="34" y1="96" x2="392" y2="96" stroke="var(--border)" stroke-dasharray="3 4"/>
        <line x1="34" y1="152" x2="392" y2="152" stroke="var(--border-strong)"/>
        <!-- 第10年分水岭 -->
        <line x1="178" y1="24" x2="178" y2="152" stroke="var(--gold)" stroke-width="1.3" stroke-dasharray="4 4"/>
        <text x="184" y="34" font-size="10.5" font-weight="700" fill="var(--gold-text)">第 10 年起飞分水岭</text>
        <!-- 稳健复利主曲线 -->
        <path d="M 34,146 C 125,143 245,118 388,26 L 388,152 L 34,152 Z" fill="url(#hcGreenArea)"/>
        <path d="M 34,146 C 125,143 245,118 388,26" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round"/>
        <circle cx="388" cy="26" r="4.5" fill="var(--primary)"/>
        <text x="380" y="19" text-anchor="end" font-size="11" font-weight="800" fill="var(--primary)">稳健复利 · 16.4 倍</text>
        <!-- 中途腰斩断崖虚线 -->
        <path d="M 34,146 C 95,144 140,136 178,125 L 194,142 C 258,136 325,118 388,88" fill="none" stroke="var(--danger)" stroke-width="2.1" stroke-dasharray="5 4"/>
        <circle cx="186" cy="134" r="3.8" fill="var(--danger)"/>
        <text x="386" y="130" text-anchor="end" font-size="10.5" font-weight="700" fill="var(--danger)">一次 -50% 大亏 · 收益蒸发过半</text>
        <text x="34" y="172" font-size="10.5" fill="var(--text-light)">第 0 年</text>
        <text x="178" y="172" text-anchor="middle" font-size="10.5" fill="var(--gold-text)">前10年平淡蓄力</text>
        <text x="392" y="172" text-anchor="end" font-size="10.5" fill="var(--text-light)">第 20 年</text>
      </svg>`;
    caption = '复利真正的秘密不在暴利，而在熬过前 10 年的平淡，并终身避开那一次腰斩悬崖。';
  } else if (heroLensIdx === 1) {
    svgStage = `
      <svg viewBox="0 0 420 192" role="img" aria-label="内在价值斜线与市场先生情绪钟摆安全边际图">
        <line x1="32" y1="142" x2="388" y2="46" stroke="var(--primary)" stroke-width="2.6" stroke-dasharray="7 5"/>
        <text x="386" y="36" text-anchor="end" font-size="11" font-weight="800" fill="var(--primary)">企业内在价值（随现金流稳步抬升）</text>
        <path d="M 32,130 Q 104,28 174,118 T 300,140 T 388,38" fill="none" stroke="var(--gold)" stroke-width="2.8" stroke-linecap="round"/>
        <circle cx="104" cy="70" r="5" fill="var(--danger)"/>
        <rect x="46" y="36" width="116" height="21" rx="10.5" fill="var(--danger-soft)" stroke="var(--danger-border)"/>
        <text x="104" y="50" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--danger)">狂热泡沫区 · 坚决不追</text>
        <circle cx="288" cy="138" r="6" fill="var(--primary)"/>
        <rect x="210" y="151" width="156" height="23" rx="11.5" fill="var(--primary-soft)" stroke="var(--primary-soft-border)"/>
        <text x="288" y="166" text-anchor="middle" font-size="10.5" font-weight="800" fill="var(--primary)">★ 6 折恐慌错杀区（厚安全垫）</text>
      </svg>`;
    caption = '盯住“市场先生”的皮夹子而非脑瓜子：用 60 万买价值 100 万的好生意，就算算错 30% 依然不亏。';
  } else {
    svgStage = `
      <svg viewBox="0 0 420 192" role="img" aria-label="亏损幅度与回本所需涨幅非线性放大对照图">
        ${[
          { y: 34, loss: '跌 -20%', need: '需涨 +25%', w1: 56, w2: 70, col: 'var(--primary)' },
          { y: 84, loss: '跌 -50%', need: '需涨 +100%（翻1倍）', w1: 110, w2: 175, col: 'var(--gold)' },
          { y: 134, loss: '跌 -75%', need: '需涨 +300%（翻3倍！）', w1: 150, w2: 285, col: 'var(--danger)' }
        ].map(r => `
          <text x="24" y="${r.y + 13}" font-size="11.5" font-weight="800" fill="var(--text)">${r.loss}</text>
          <rect x="86" y="${r.y}" width="${r.w2}" height="20" rx="6" fill="${r.col}" opacity="0.22" stroke="${r.col}" stroke-width="1.2"/>
          <rect x="86" y="${r.y}" width="${r.w1}" height="20" rx="6" fill="${r.col}" opacity="0.82"/>
          <text x="${94 + r.w2}" y="${r.y + 14}" font-size="11" font-weight="800" fill="${r.col}">${r.need}</text>
        `).join('')}
        <text x="24" y="177" font-size="10.5" fill="var(--text-light)">巴菲特第一铁律：永远不要亏大钱；第二铁律：永远记住第一条。</text>
      </svg>`;
    caption = '亏损与回本极度不对称：亏 50% 要涨 100% 才能回原点，防住一次归零胜过抓十只牛股。';
  }

  box.innerHTML = `
    <div class="hcc-top">
      <span class="hcc-kicker">✦ 认知直觉沙盘 · 点选切换铁律</span>
      <div class="hcc-tabs" role="tablist">
        ${tabs.map((t, i) => `<button type="button" class="hcc-tab ${i === heroLensIdx ? 'is-active' : ''}" onclick="pickHeroLens(${i})">${t.label}</button>`).join('')}
      </div>
    </div>
    <div class="hcc-stage">${svgStage}</div>
    <div class="hcc-foot">
      <p>${escapeHtml(caption)}</p>
      <button type="button" class="hcc-link" onclick="switchView('${cur.lesson}')">${cur.cta}</button>
    </div>
  `;
}

function renderVolumeCardHtml(vm) {
  const volLessons = LESSONS.filter(l => l.vol === vm.vol);
  const doneCnt = volLessons.filter(l => Boolean(appState.completed[l.id])).length;
  const pct = volLessons.length ? Math.round((doneCnt / volLessons.length) * 100) : 0;
  return `
    <article class="volume-card ${vm.featured ? 'volume-card-featured' : ''}" onclick="openVolumePage(${vm.vol})">
      <span class="volume-roman" aria-hidden="true">${vm.roman}</span>
      <div>
        <div class="volume-card-top">
          <span class="volume-tag">${vm.tag} · ${volLessons.length} 课</span>
        </div>
        <h3>${escapeHtml(vm.shortTitle)}</h3>
        <p>${escapeHtml(vm.sub)}</p>
      </div>
      <div class="volume-progress-wrap">
        <div class="volume-progress-row">
          <span>已修习 ${doneCnt} / ${volLessons.length} 课</span>
          <strong>${doneCnt === volLessons.length ? '已通关 ✓' : '翻阅本卷 →'}</strong>
        </div>
        <div class="volume-bar-track">
          <div class="volume-bar-fill" style="width: ${pct}%;"></div>
        </div>
      </div>
    </article>
  `;
}

// 首页仅渲染精选第一行（前 4 卷基石）
function renderBookshelf() {
  const grid = document.getElementById('bookshelfGrid');
  if (!grid) return;
  grid.innerHTML = VOLUMES_META.slice(0, 4).map(renderVolumeCardHtml).join('');
}

// 独立一级模块：🏛️ 藏书楼 40 卷大厅（支持秒搜、阵营筛选与清爽每页 12 卷分页）
let coursesHallFilter = 'all'; // 'all' | 'classic' | 'special' | 'progress'
let coursesHallQuery = '';
let coursesHallPage = 1;

function setCoursesHallFilter(flt, btnEl) {
  coursesHallFilter = flt || 'all';
  coursesHallPage = 1;
  document.querySelectorAll('.courses-filter-seg .rep-seg-btn').forEach(b => b.classList.toggle('is-active', b === btnEl));
  renderCoursesHall();
}

function onCoursesHallSearch(val) {
  coursesHallQuery = String(val || '');
  coursesHallPage = 1;
  renderCoursesHall();
}

function setCoursesHallPage(p, scroll = false) {
  coursesHallPage = Number(p) || 1;
  renderCoursesHall();
  if (scroll) {
    document.getElementById('view-courses')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderCoursesHall() {
  const grid = document.getElementById('coursesHallGrid');
  if (!grid) return;

  const q = coursesHallQuery.trim().toLowerCase();
  const filtered = VOLUMES_META.filter(vm => {
    const volLessons = LESSONS.filter(l => l.vol === vm.vol);
    const doneCnt = volLessons.filter(l => Boolean(appState.completed[l.id])).length;
    if (coursesHallFilter === 'classic' && vm.vol > 16) return false;
    if (coursesHallFilter === 'special' && vm.vol <= 16) return false;
    if (coursesHallFilter === 'progress' && doneCnt === 0) return false;
    if (!q) return true;
    const lessonText = volLessons.map(l => `${l.title} ${l.source} ${l.desc}`).join(' ');
    const hay = `${vm.tag} ${vm.shortTitle} ${vm.title} ${vm.sub} ${lessonText}`.toLowerCase();
    return hay.includes(q);
  });

  const topEl = document.getElementById('coursesHallPagerTop');
  const botEl = document.getElementById('coursesHallPagerBottom');

  if (!filtered.length) {
    if (topEl) topEl.innerHTML = '';
    if (botEl) botEl.innerHTML = '';
    grid.innerHTML = `<div style="grid-column: 1 / -1; text-align:center; padding:48px 20px; color:var(--text-muted); background:var(--surface); border:1px dashed var(--border-strong); border-radius:16px;">未找到匹配的卷宗，换个搜索词或切换上方分类试试吧～</div>`;
    return;
  }

  const pageSize = 12;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  if (coursesHallPage > totalPages) coursesHallPage = totalPages;
  const curPage = Math.max(1, coursesHallPage);
  const visibleVols = filtered.slice((curPage - 1) * pageSize, curPage * pageSize);

  const buildPager = isBottom => totalPages <= 1 ? '' : `
    <div class="wiki-pager-bar" style="margin-bottom:${isBottom ? '0' : '16px'};">
      <div class="wpager-info">
        匹配 <strong>${filtered.length}</strong> 卷 · 第 <strong>${curPage} / ${totalPages}</strong> 页
      </div>
      <div class="wpager-controls">
        <button type="button" class="wpager-btn" ${curPage <= 1 ? 'disabled' : ''} onclick="setCoursesHallPage(${curPage - 1}, ${isBottom})">← 上一页</button>
        <div class="wpager-nums">
          ${Array.from({ length: totalPages }, (_, i) => i + 1).map(p =>
            `<button type="button" class="wpager-num ${p === curPage ? 'active' : ''}" onclick="setCoursesHallPage(${p}, ${isBottom})">${p}</button>`
          ).join('')}
        </div>
        <button type="button" class="wpager-btn" ${curPage >= totalPages ? 'disabled' : ''} onclick="setCoursesHallPage(${curPage + 1}, ${isBottom})">下一页 →</button>
      </div>
    </div>
  `;

  if (topEl) topEl.innerHTML = buildPager(false);
  if (botEl) botEl.innerHTML = buildPager(true);
  grid.innerHTML = visibleVols.map(renderVolumeCardHtml).join('');
}

function switchWingTab(wing, idx, btnEl) {
  const box = document.querySelector(`.wing-directory[data-wing="${wing}"]`);
  if (!box) return;
  box.querySelectorAll('.wing-tab').forEach(b => b.classList.toggle('is-active', b === btnEl));
  box.querySelectorAll('.wing-dir-panel').forEach(p => {
    p.classList.toggle('is-active', Number(p.dataset.wingPanel) === idx);
  });
}
window.switchWingTab = switchWingTab;

function openVolumePage(volNum) {
  activeVolumeNum = volNum;
  const vm = VOLUMES_META.find(v => v.vol === volNum);
  const mount = document.getElementById('volumePageMount');
  if (!vm || !mount) return;

  const volLessons = LESSONS.filter(l => l.vol === volNum);
  const doneCnt = volLessons.filter(l => Boolean(appState.completed[l.id])).length;
  const pct = volLessons.length ? Math.round((doneCnt / volLessons.length) * 100) : 0;
  const prevVol = volNum > 1 ? volNum - 1 : null;
  const nextVol = volNum < VOLUMES_META.length ? volNum + 1 : null;

  const cardsHtml = volLessons.map(l => {
    const isDone = Boolean(appState.completed[l.id]);
    return `
      <article class="course-card available" onclick="switchView('${l.id}')">
        <div>
          <div class="course-top">
            <span class="course-num">LESSON ${l.num}</span>
            <span class="badge ${isDone ? 'badge-done' : 'badge-live'}" id="badge-${l.id}">${isDone ? '已完成 ✓' : '可精读'}</span>
          </div>
          <h3>${escapeHtml(l.title.replace(/^第.+?课：/, ''))}</h3>
          <p>${escapeHtml(l.desc)}</p>
        </div>
        <div class="course-meta">
          <span title="取材：${escapeHtml(l.source)}">取材：${escapeHtml(l.source)}</span>
          <strong>进入学习 →</strong>
        </div>
      </article>
    `;
  }).join('');

  mount.innerHTML = `
    <div class="volume-page-head">
      <div class="volume-page-top">
        <button class="back-link" style="margin-bottom:0;" onclick="switchView('courses')">← 返回 40 卷藏书楼大厅</button>
        <div class="volume-page-nav">
          ${prevVol ? `<button class="btn btn-secondary" style="padding:7px 14px; font-size:13px;" onclick="openVolumePage(${prevVol})">← 上一卷</button>` : ''}
          ${nextVol ? `<button class="btn btn-primary" style="padding:7px 14px; font-size:13px;" onclick="openVolumePage(${nextVol})">下一卷 →</button>` : ''}
        </div>
      </div>
      <div class="eyebrow">${vm.tag} · 共 ${volLessons.length} 堂深度精读</div>
      <h1 class="volume-page-title">${escapeHtml(vm.title)}</h1>
      <p class="volume-page-sub">${escapeHtml(vm.sub)}</p>
      <div class="volume-progress-row">
        <span>本卷进度：已修习 ${doneCnt} / ${volLessons.length} 课（${pct}%）</span>
        <strong>${doneCnt === volLessons.length ? '本卷圆满通关 🎉' : '点击下方任意课程开始'}</strong>
      </div>
      <div class="volume-bar-track">
        <div class="volume-bar-fill" style="width: ${pct}%;"></div>
      </div>
    </div>
    <div class="roadmap-grid">${cardsHtml}</div>
  `;

  switchView('volume');
}

// ==================== 动态渲染第 09–30 课完整精读视图 ====================
function selectDynamicQuiz(lessonId, idx) {
  const course = EXTRA_COURSE_MAP[lessonId];
  if (!course || !course.step2.quiz) return;
  document.querySelectorAll('#dynQuizOptions .choice-btn').forEach((b, i) => b.classList.toggle('selected', i === idx));
  const fb = document.getElementById('dynQuizFeedback');
  if (fb) {
    fb.textContent = course.step2.quiz.options[idx].feedback;
    fb.classList.add('show');
  }
}

function renderDynamicLesson(lessonId) {
  const mount = document.getElementById('dynamicLessonMount');
  const c = EXTRA_COURSE_MAP[lessonId];
  if (!mount || !c) return;

  const idx = LESSONS.findIndex(l => l.id === lessonId);
  const prevLesson = idx > 0 ? LESSONS[idx - 1] : null;
  const nextLesson = idx >= 0 && idx < LESSONS.length - 1 ? LESSONS[idx + 1] : null;
  const isDone = Boolean(appState.completed[lessonId]);
  const noteVal = appState.notes[lessonId] || '';

  const bannerHtml = c.banner ? `
    <div class="lesson-banner"><img src="${c.banner}" alt="${escapeHtml(c.title)}" /></div>
    <p class="img-caption">${escapeHtml(c.bannerCaption || '')}</p>
  ` : '';

  const colsClass = c.step2.cards.length === 4 ? 'cols-4' : (c.step2.cards.length === 2 ? 'cols-2' : 'cols-3');
  const cardsHtml = c.step2.cards.map(card => `
    <div class="info-card ${card.tone ? 'tone-' + card.tone : ''}">
      <span class="info-kicker">${escapeHtml(card.kicker)}</span>
      <h4>${escapeHtml(card.title)}</h4>
      <p>${escapeHtml(card.text)}</p>
    </div>
  `).join('');

  const quizHtml = c.step2.quiz ? `
    <div class="lab-box">
      <div class="lab-header">
        <div class="lab-title">${escapeHtml(c.step2.quiz.title)}</div>
        <span class="lab-tag">${escapeHtml(c.step2.quiz.tag)}</span>
      </div>
      <div class="scenario-card">
        <div class="scenario-quote">${escapeHtml(c.step2.quiz.prompt)}</div>
        <div class="scenario-options cols-2" id="dynQuizOptions">
          ${c.step2.quiz.options.map((opt, i) => `<button class="choice-btn" onclick="selectDynamicQuiz('${lessonId}', ${i})">${escapeHtml(opt.label)}</button>`).join('')}
        </div>
        <div class="scenario-feedback" id="dynQuizFeedback"></div>
      </div>
    </div>
  ` : '';

  const quotesHtml = (c.step2.quotes || []).map(q => `
    <div class="quote-card">
      <div class="quote-text">${escapeHtml(q.text)}</div>
      <div class="quote-source">
        <span>—— ${escapeHtml(q.author)}</span>
        <span>${escapeHtml(q.source)}</span>
      </div>
    </div>
  `).join('');

  const matchedArchives = mentorArchives.filter(a => a.lessonId === lessonId);
  const archivesHtml = matchedArchives.map(renderMentorArchiveCard).join('');

  mount.innerHTML = `
    <div class="lesson-header">
      <button class="back-link" onclick="openVolumePage(${c.vol})">← 返回${escapeHtml(c.volName)}目录</button>
      <div class="eyebrow">LESSON ${c.num} · ${escapeHtml(c.volName)} · 取材自${escapeHtml(c.source)}</div>
      <h1 class="lesson-title">${escapeHtml(c.title)}</h1>
      <p class="lesson-lead">${escapeHtml(c.lead)}</p>
      ${bannerHtml}
    </div>

    <div class="step-block">
      <div class="step-label">STEP 01 · 直觉故事</div>
      <h2>${escapeHtml(c.step1.title)}</h2>
      ${c.step1.paragraphs.map(p => `<p>${p}</p>`).join('')}
      ${typeof renderLessonSvgDiagram === 'function' ? renderLessonSvgDiagram(lessonId) : ''}
      <div class="highlight-box">${c.step1.highlight}</div>
    </div>

    <div class="step-block">
      <div class="step-label">STEP 02 · 核心逻辑与原著精粹</div>
      <h2>${escapeHtml(c.step2.title)}</h2>
      <div class="info-grid ${colsClass}">${cardsHtml}</div>
      ${quizHtml}
      ${quotesHtml ? `<h3 style="font-family: var(--font-serif); font-size: 18px; color: var(--primary); margin-top: 24px;">经典原著金句摘录</h3><div class="quote-grid">${quotesHtml}</div>` : ''}
    </div>

    <div class="step-block">
      <div class="step-label">STEP 03 · 正反案例对照</div>
      <h2>${escapeHtml(c.step3.title)}</h2>
      <div class="compare-grid">
        <div class="compare-card good">
          <h4>${escapeHtml(c.step3.goodTitle)}</h4>
          <ul>${c.step3.goodItems.map(it => `<li>${escapeHtml(it)}</li>`).join('')}</ul>
        </div>
        <div class="compare-card bad">
          <h4>${escapeHtml(c.step3.badTitle)}</h4>
          <ul>${c.step3.badItems.map(it => `<li>${escapeHtml(it)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>

    <div class="step-block">
      <div class="step-label">STEP 04 · 认知内化与复盘</div>
      <h2>${escapeHtml(c.step4.title)}</h2>
      <div class="question-list">
        ${c.step4.questions.map((q, i) => `<div class="question-item"><strong>思考 ${i + 1}：</strong>${escapeHtml(q)}</div>`).join('')}
      </div>
      <textarea id="note-${lessonId}" class="note-area" placeholder="${escapeHtml(c.step4.placeholder)}">${escapeHtml(noteVal)}</textarea>
      <div class="lesson-footer-actions">
        <span class="save-hint" id="saveHint-${lessonId}">笔记会自动保存在本机</span>
        <div style="display: flex; gap: 10px; flex-wrap: wrap;">
          ${prevLesson ? `<button class="btn btn-secondary" onclick="switchView('${prevLesson.id}')">← 上一课</button>` : ''}
          <button class="btn btn-gold" onclick="copyNote('${lessonId}')">复制笔记去和 AI 讨论</button>
          <button class="btn btn-primary" id="doneBtn-${lessonId}" onclick="toggleLessonDone('${lessonId}')">${isDone ? '已完成（点击取消打卡）' : `✓ 打卡完成第 ${c.num} 课`}</button>
          ${nextLesson ? `<button class="btn btn-secondary" onclick="switchView('${nextLesson.id}')">下一课 →</button>` : `<button class="btn btn-secondary" onclick="switchView('notes')">查看全部笔记与档案 →</button>`}
        </div>
      </div>
    </div>
    <div id="mentor-archive-${lessonId}">${archivesHtml}</div>
  `;

  // 绑定动态生成的笔记框自动保存事件
  const area = document.getElementById(`note-${lessonId}`);
  const hint = document.getElementById(`saveHint-${lessonId}`);
  if (area) {
    area.addEventListener('input', () => {
      appState.notes[lessonId] = area.value;
      saveState();
      if (hint) {
        const now = new Date();
        const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        hint.textContent = `已自动保存于 ${t}`;
      }
    });
  }
}

function syncDashboardKPIs() {
  const doneCount = LESSONS.filter(l => Boolean(appState.completed[l.id])).length;
  document.querySelectorAll('#kpiLessons').forEach(el => {
    el.textContent = `${doneCount} / ${LESSONS.length} 课`;
  });

  if (typeof loadWikiStorage === 'function') loadWikiStorage();
  const doneCnt = typeof wikiDone !== 'undefined' ? wikiDone.size : 0;
  const totalTerms = typeof getAllWikiTerms === 'function' ? getAllWikiTerms().length : 454;
  document.querySelectorAll('#kpiModels').forEach(el => {
    el.textContent = `${doneCnt} / ${totalTerms} 词条`;
  });

  document.querySelectorAll('#kpiArchives').forEach(el => {
    el.textContent = `${mentorArchives.length} 份复盘`;
  });

  const s = window.Study?.getStats?.();
  if (s) {
    document.querySelectorAll('[data-kpi="study"]').forEach(el => {
      el.textContent = `${s.cases} 案例 · ${s.debates} 对读`;
    });
    document.querySelectorAll('[data-kpi="materials"]').forEach(el => {
      el.textContent = `${s.materials} 材料 · ${mentorArchives.length} 复盘`;
    });
  }
}

function updateReadProgressBar() {
  const bar = document.getElementById('readProgressBar');
  if (!bar) return;
  const doc = document.documentElement;
  const scrollTop = window.scrollY || doc.scrollTop || 0;
  const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
  const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
  bar.style.width = `${pct.toFixed(1)}%`;
}

// ==================== 进度与笔记系统 ====================
function syncProgressUI() {
  const doneCount = LESSONS.filter(l => Boolean(appState.completed[l.id])).length;
  const progressText = document.getElementById('progressText');
  if (progressText) {
    progressText.textContent = `${doneCount}/${LESSONS.length}`;
  }
  renderMobileSheetList();
  renderBookshelf();
  renderCoursesHall();
  syncDashboardKPIs();

  LESSONS.forEach(l => {
    const isDone = Boolean(appState.completed[l.id]);
    const badge = document.getElementById(`badge-${l.id}`);
    const btn = document.getElementById(`doneBtn-${l.id}`);
    if (badge) {
      badge.textContent = isDone ? '已完成 ✓' : '已上线 · 可精读';
      badge.className = isDone ? 'badge badge-done' : 'badge badge-live';
    }
    if (btn) {
      btn.textContent = isDone ? '已完成（点击取消打卡）' : `✓ 打卡完成第${l.num}课`;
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
  LESSONS.forEach(l => {
    const area = document.getElementById(`note-${l.id}`);
    const hint = document.getElementById(`saveHint-${l.id}`);
    if (!area) return;
    area.value = appState.notes[l.id] || '';
    area.addEventListener('input', () => {
      appState.notes[l.id] = area.value;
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
  const lesson = LESSONS.find(l => l.id === lessonId);
  const title = lesson ? lesson.title : lessonId;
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

let notesFilterOnlyWritten = true;
let notesDraftPage = 1;

function switchNotesSubTab(key, btnEl) {
  document.querySelectorAll('.notes-four-tabs .rep-seg-btn').forEach(b => b.classList.toggle('is-active', b === btnEl));
  document.querySelectorAll('#view-notes .notes-subpanel').forEach(p => {
    p.classList.toggle('is-active', p.id === 'notesPanel-' + key);
  });
}

function setNotesDraftFilter(onlyWritten) {
  notesFilterOnlyWritten = Boolean(onlyWritten);
  notesDraftPage = 1;
  renderNotesSummary();
}

function setNotesDraftPage(p) {
  notesDraftPage = Number(p) || 1;
  renderNotesSummary();
}

function renderNotesSummary() {
  const box = document.getElementById('notesSummary');
  if (!box) return;

  const writtenList = LESSONS.filter(item => Boolean((appState.notes[item.id] || '').trim()) || Boolean(appState.completed[item.id]));
  const sourceList = notesFilterOnlyWritten ? writtenList : LESSONS;
  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(sourceList.length / pageSize));
  if (notesDraftPage > totalPages) notesDraftPage = totalPages;
  const curPage = Math.max(1, notesDraftPage);
  const slice = sourceList.slice((curPage - 1) * pageSize, curPage * pageSize);

  const filterHeader = `
    <div class="wiki-pager-bar" style="margin-bottom:4px;">
      <div class="wpager-info">
        已记录/打卡 <strong>${writtenList.length}</strong> 课（全站共 ${LESSONS.length} 课）
      </div>
      <div class="wpager-controls">
        <button type="button" class="wpager-btn ${notesFilterOnlyWritten ? 'is-selected' : ''}" onclick="setNotesDraftFilter(true)">只看已写/已修习 (${writtenList.length})</button>
        <button type="button" class="wpager-btn ${!notesFilterOnlyWritten ? 'is-selected' : ''}" onclick="setNotesDraftFilter(false)">浏览全部 200 课 (分页)</button>
      </div>
    </div>
  `;

  const pagerHtml = totalPages > 1 ? `
    <div class="wiki-pager-bar">
      <div class="wpager-info">第 <strong>${curPage} / ${totalPages}</strong> 页</div>
      <div class="wpager-controls">
        <button type="button" class="wpager-btn" ${curPage <= 1 ? 'disabled' : ''} onclick="setNotesDraftPage(${curPage - 1})">← 上一页</button>
        <button type="button" class="wpager-btn" ${curPage >= totalPages ? 'disabled' : ''} onclick="setNotesDraftPage(${curPage + 1})">下一页 →</button>
      </div>
    </div>
  ` : '';

  const emptyHint = !slice.length ? `
    <div style="background: var(--bg); border: 1px dashed var(--border-strong); border-radius: 12px; padding: 20px; text-align: center; color: var(--text-muted); font-size: 14px;">
      目前暂未写下新草稿（你之前沉淀的 6 份深度思考笔记在「🎓 导师复盘档案」分栏里）。也可点右上角「浏览全部 200 课」按页查看。
    </div>
  ` : '';

  const cardsHtml = slice.map(item => {
    const content = (appState.notes[item.id] || '').trim();
    const isDone = appState.completed[item.id] ? '已完成 ✓' : '学习中';
    const bodyText = content ? escapeHtml(content) : '还没有写下思考笔记，去课程末尾记录一下你的感悟吧。';
    return `
      <div onclick="switchView('${item.id}')" style="background: var(--bg); border: 1px solid var(--border); border-radius: 12px; padding: 16px 18px; cursor: pointer;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; gap:10px; flex-wrap:nowrap;">
          <strong style="color: var(--primary); font-family: var(--font-serif); font-size: 15.5px; min-width: 0;">${item.title}</strong>
          <span class="badge ${appState.completed[item.id] ? 'badge-done' : 'badge-live'}" style="flex-shrink:0;">${isDone}</span>
        </div>
        <p style="font-size: 14px; color: ${content ? 'var(--text)' : 'var(--text-light)'}; white-space: pre-wrap;">${bodyText}</p>
      </div>
    `;
  }).join('');

  box.innerHTML = filterHeader + emptyHint + cardsHtml + pagerHtml;
}

// ==================== 导师复盘档案数据（持续迭代沉淀） ====================
const mentorArchives = [
  {
    id: 'lesson1-20261219',
    lessonId: 'lesson1',
    lessonTitle: '第一课：财富的真相与复利的魔法',
    date: '2026-12-19 · 深度复盘沉淀',
    studentNotes: [
      '年初定投白酒中途一度跌到 -28%，坚持下来现在收益已经转正。',
      '个人“不为清单”三条红线：不黄赌毒、不用算命作为职业变现、不糟蹋生命。',
      '为什么人们总被高收益吸引而非控制回撤：因为认知不够、经历不足，没有亲身经历过就不会有直观的感性感知。'
    ],
    mentorPoints: [
      {
        title: '一、分清“定投微笑曲线”与“十年期指数复利”',
        paragraphs: [
          '在 -28% 时没崩盘割肉、熬到收益翻红，说明你已亲身体验过“微笑曲线”，具备了难得的抗波动定力。',
          '关键盲点提醒：这次翻红的真正功臣不只是“定投”动作，而是底层资产（头部白酒）本身具备强现金流与高护城河。如果定投的是走下坡路的烂公司，越补仓陷得越深。工具只能平滑情绪，底层资产十年后的生命力才是复利的根基。'
        ],
        formula: '复利真正起飞 = 抗周期好资产 × 十年以上时间跨度 × 绝不中途清零'
      },
      {
        title: '二、立住了“人生本分”，再配一层“财务防护盾”',
        paragraphs: [
          '“不用算命作为职业变现”是非常通透的本分观——把命理当作自省文化可以，但绝不靠利用人性脆弱与焦虑来收割变现，与段永平“赚本分钱、睡得着觉”高度契合。“不糟蹋生命”更是抓住了本质：健康与清醒的心力才是人生最大的复利本金。',
          '延伸建议：在人生红线下面，再挂一条财务专属“不为清单”（绝不借钱加杠杆、绝不碰讲不清底层逻辑的高息局）。人生红线护命，财务红线护钱，双保险。'
        ]
      },
      {
        title: '三、不交“天价学费”也能长出感性痛感',
        paragraphs: [
          '你一针见血点破了人类大脑的出厂设置：天生对“暴富故事”充满感性刺激，对“亏 50% 需涨 100%”的理性数学毫无痛感。',
          '芒格给出的破局之道是“用别人的惨痛教训当自己的学费”：趁现在不急着大资金下场，用小仓位体验波动、做模拟实验、精读原著与写复盘笔记，就是在用极低成本提前买下别人要花半辈子本金才买得起的“免死金牌”。'
        ]
      }
    ]
  },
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
  },
  {
    id: 'lesson3-20261219',
    lessonId: 'lesson3',
    lessonTitle: '第三课：能力圈与“不懂不做”',
    date: '2026-12-19 · 深度复盘沉淀',
    studentNotes: [
      '自我评估：觉得自己只是一个普通写代码的前端，懂的事情其实很少很少。',
      '心里痒但说不清的机会：AI 赚钱、AI 跑付等概念，目前说不清楚底层逻辑，也没有盲目采取任何行动。',
      '未来 3 年能力圈拓展方向：继续深耕 AI 变现，或思考研究金融、是否转行做投资顾问。'
    ],
    mentorPoints: [
      {
        title: '一、破除“灯下黑”：不要低估普通前端的一手商业观察哨',
        paragraphs: [
          '敢于坦诚“自己懂的很少”，本身就是巴菲特和芒格最看重的稀缺清醒。但你踩中了一个典型盲点——“灯下黑”，严重低估了前端工程师的一手商业体感。',
          '商业能力圈从来不是靠金融硕士文凭或背研报建立的。你每天深度使用 AI 编程工具、浏览器、云服务和消费电子，一眼就能看出一个软件产品是不是用心打磨的，也比纯金融背景的分析师更早看清“哪些 AI 工具是真生产力、哪些只是换皮套壳”。你的能力圈起点，就在每天写代码、做产品的日常里。'
        ]
      },
      {
        title: '二、满分通过压力测试：“说不清、没行动”正是守住了不懂不做',
        paragraphs: [
          '面对全网铺天盖地的“AI 赚钱 / AI 跑付”焦虑营销，你能诚实承认说不清楚且按兵不动，不是拖延，而是完美守住了能力圈边界。',
          '遇到任何听起来能赚快钱的 AI 项目，先问一句：它赚的到底是帮真实用户解决痛点的钱，还是赚“想靠 AI 赚快钱的人”的焦虑税？说不清价值来源的，一律放进“不为清单”。'
        ]
      },
      {
        title: '三、看清职业岔路口：把“前端 + AI”做成本业杠杆，把“投资”做成终身底盘',
        paragraphs: [
          '务必分清「学投资打理自己的财富」和「转行去金融业当投资顾问」：国内多数持牌机构的初级投顾本质上是强销售岗（拉客户、卖产品、背业绩考核），与你追求的“本分、平常心、不收割焦虑”很可能背道而驰。',
          '相反，“前端 + AI”才是你真正的复利杠杆：AI 时代让你一个人就能成为一支产品团队，去解决具体细分人群的小痛点；同时用一线折腾 AI 工具的体感去观察全球真正靠 AI 赚到自由现金流的顶级公司——本业造血 + 拓展投资能力圈，一箭双雕。'
        ],
        formula: '最优人生组合 = 前端 + AI 产品力（稳定造血本业） + 价值投资理念（闲钱长期复利底盘）'
      }
    ]
  },
  {
    id: 'lesson4-20261219',
    lessonId: 'lesson4',
    lessonTitle: '第四课：市场先生与安全边际',
    date: '2026-12-19 · 深度复盘沉淀',
    studentNotes: [
      '生活中的安全边际：学习和健身习惯定超越当前能力的高目标，硬着头皮拿到 60% 也远超过去的自己；职业方面较少主动干预；财务规划上会预留应急现金以备不时之需。',
      '喜欢的公司贵得离谱如何管住手：放以前真的忍不住，现在会持续追踪，实在手痒可能找包含该公司且波动较小的基金小额定投过瘾（清楚此乃下策），但深知上上策其实是按兵不动。',
      '为何人们总在狂热时追高、打折时恐惧：一是对公司和合适价位不了解、不愿学习提升认知沦为乌合之众；二是没有自己的交易体系与提前规划。'
    ],
    mentorPoints: [
      {
        title: '一、财务应急现金是救命安全垫，别忘了补上“职业安全边际”',
        paragraphs: [
          '财务上预留应急现金（建议 6~12 个月生活费）是非常扎实的安全边际，它在投资中能确保你永远不会在暴跌低谷被迫割肉换生活费。学习与健身定高目标取 60% 也很聪明，因为这类事情上行不封顶、下行零风险。',
          '关键盲点提醒：在 AI 剧烈重塑软件行业的当下，职业同样需要“造桥冗余”。不能把全部现金流押在单一公司岗位上，持续打磨“前端 + AI 小产品”与个人作品集，就是在给职业修筑备用承重柱。'
        ]
      },
      {
        title: '二、分清“上上策按兵不动”与“下策解痒”，可升级为观察仓策略',
        paragraphs: [
          '既接纳人性会手痒，又清醒界定“按兵不动是上上策、小额替代基金是下策”，是非常成熟的元认知。若实在怕踏空，可借鉴成熟投资者的“极小观察仓”或纯自选追踪，用 98% 主力现金静候市场先生打折。',
          '小提醒：如果整个赛道都处于高估泡沫中，重仓同板块的替代基金同样难逃杀估值，因此“持续追踪 + 按兵不动”永远是第一选择。'
        ]
      },
      {
        title: '三、建立“价值锚”与白纸黑字的规划，对抗大脑的生理错觉',
        paragraphs: [
          '你准确抓住了理性层面的两大根源——心里没有“价值锚”和没有提前写好的规划体系。',
          '补上最后一块拼图（生理本能）：暴涨时的群体欢呼会给大脑制造“最安全”的错觉，暴跌时的满屏利空会触发杏仁核的“快逃命”警报。提前在冷静时写好交易规划，就是用理性的自己管住未来情绪化的自己。'
        ],
        formula: '战胜市场先生 = 独立于股价的“价值锚” + 提前写好的纪律规划 + 充足的生活应急安全垫'
      }
    ]
  },
  {
    id: 'lesson5-20261219',
    lessonId: 'lesson5',
    lessonTitle: '第五课：好生意的标准与护城河',
    date: '2026-12-19 · 深度复盘沉淀',
    studentNotes: [
      '微信五维拆解：不可替代性 9 分、转换成本 10 分、经常复购 8 分；现金流虽不熟但结合腾讯游戏推测很充沛；企业文化暂给 6 分。指出其最大护城河是全年龄段庞大用户基数、微信支付与沟通习惯，但体量过大也带来反噬——私人社交与工作商业边界模糊，导致互动积极性下降。',
      '规模大 ≠ 护城河：典型反例是富士康。',
      'AI 时代的个人护城河：知识的广度。深度可以借助 AI 去挖掘，但个人知识面越广，思考触发点越多、反应越迅速，能形成强大的正向飞轮。'
    ],
    mentorPoints: [
      {
        title: '一、动态看微信护城河：既看见网络效应，也补齐“克制文化”与千亿现金流',
        paragraphs: [
          '能敏锐捕捉到微信“体量优势反噬为私人/工作边界模糊”，说明你已经具备了动态观察护城河“在加宽还是在变窄”的产品经理级眼光；且对不了解的维度诚实说不知道，能力圈边界感已完全内化。',
          '补齐两块盲点：① 看企业文化别看墙上口号，要看手握垄断权力时的克制——微信手握十几亿日活却十几年坚持“用完即走”、拒绝满屏牛皮癣弹窗广告，这种对用户的克制正是它隐藏最深的文化护城河；② 微信本身早已不是靠游戏输血，视频号广告、微信支付手续费与小程序生态都是极轻资产的千亿级自由现金流印钞机。'
        ]
      },
      {
        title: '二、满分反例“富士康”：一问定价权，过滤 80% 苦命大公司',
        paragraphs: [
          '富士康营收上万亿、员工百万，却常年净利率只有 1%~3%，夹在强势大客户压价与重资产厂房人工的夹缝中，是“规模极大但护城河极薄”的教科书级案例。',
          '以后看到任何鼓吹“营收千亿、出货第一”的公司，立刻追问两句：“它能留下多少自由现金流？它敢不敢给客户涨价 5%？”'
        ]
      },
      {
        title: '三、AI 时代的个人护城河：从“知识广度”升级为三力相乘',
        paragraphs: [
          '你的洞察与查理·芒格的“多元思维模型”高度一致：AI 拉平了单一领域的局部深度检索，如果你知识面太窄，甚至不知道该向 AI 问什么问题。广度决定你的思维触发点和调兵遣将的上限。',
          '再把广度升级为更难被替代的完整组合：跨界知识广度 + 硬核落地交付力（如前端工程与产品实现） + 真实世界的品味与本分信用。'
        ],
        formula: 'AI 时代个人护城河 = 跨界知识广度 × 硬核落地交付力 × 真实世界的品味与信用'
      }
    ]
  },
  {
    id: 'lesson6-20261219',
    lessonId: 'lesson6',
    lessonTitle: '第六课：逆向思考与人性弱点',
    date: '2026-12-19 · 六大基石收官复盘沉淀',
    studentNotes: [
      '最容易掉进的心理陷阱：坦承自己在人性和欲望方面并不自律、几种陷阱都容易中招，若非要选一个头号敌人，那就是“确认偏见”。',
      '逆向思考普通人 5 年败光积蓄的捷径：股市大涨时一把梭哈；不攒钱、把钱花在根本用不了太久的贬值奢侈品上。',
      '走完六大基石的整体感悟：投资是一场长期的修行，更是一场自我认知与自我管理的过程；普通人赚的是可预见的收入、不可能一夜暴富，直面市场里的情绪恐慌与不确定性，恰恰是在直面人性阴影面里最容易被逃避的部分。'
    ],
    mentorPoints: [
      {
        title: '一、别靠“自律”硬扛确认偏见，靠「达尔文反证流程」绕开人性',
        paragraphs: [
          '芒格最警惕的从来不是坦承自己有弱点的人，而是盲目自信“我很理性”的聪明人。锁定头号敌人“确认偏见”就已经拆掉了陷阱的一半引信。',
          '终极解药是流程而非意志力：以后每当你极度看好一家公司、一个副业或重大决定前，强制逼自己写下（或请反方视角找出）3 条这件事最可能彻底失败的致命理由——写不出来就不许动手。'
        ]
      },
      {
        title: '二、补齐“普通人 5 年绝不返贫”四条逆向红线',
        paragraphs: [
          '你精准卡住了投资端（大涨梭哈）与消费端（买贬值奢侈品吃掉复利种子）两个最大漏水口。',
          '再顺手补上另外两个极其隐蔽的大坑，凑齐完整防雷图：① 熟人/亲戚拉你入伙做不懂的实体生意（拉不下脸 + 越出能力圈）；② 加杠杆借钱透支未来（消费贷/融资，遇寒冬直接现金流断裂）。'
        ]
      },
      {
        title: '三、最高光的毕业宣言：市场是最诚实的照妖镜，投资是终身修行',
        paragraphs: [
          '你用短短六课悟透了大师一生推崇的本质：市场会把舒适区里藏起来的人性阴影（贪婪、恐惧、逃避不确定性）彻底照出来。',
          '哪怕暂不下场交易，这六大基石（十年复利尺、买公司股东眼、能力圈边界、安全边际、护城河雷达、逆向防错清单）已成为一套护佑你职业、财务与人生进程的底层操作系统。'
        ],
        formula: '投资的终极复利 = 看懂商业世界的智慧 × 直面人性阴影的清醒 × 终身进化的自我管理'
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

let activeArchiveIdx = 0;

function pickMentorArchiveIdx(idx) {
  activeArchiveIdx = Number(idx) || 0;
  renderMentorArchives();
}

function renderMentorArchives() {
  LESSONS.forEach(l => {
    const slot = document.getElementById(`mentor-archive-${l.id}`);
    if (!slot) return;
    const matched = mentorArchives.filter(a => a.lessonId === l.id);
    slot.innerHTML = matched.map(renderMentorArchiveCard).join('');
  });

  const allSlot = document.getElementById('allMentorArchives');
  if (allSlot) {
    if (!mentorArchives.length) {
      allSlot.innerHTML = '<p style="font-size:14px; color:var(--text-light);">暂无已归档的导师复盘记录。</p>';
      return;
    }
    const curIdx = Math.min(Math.max(0, activeArchiveIdx), mentorArchives.length - 1);
    const prevIdx = (curIdx - 1 + mentorArchives.length) % mentorArchives.length;
    const nextIdx = (curIdx + 1) % mentorArchives.length;
    const opts = mentorArchives.map((a, i) =>
      `<option value="${i}" ${i === curIdx ? 'selected' : ''}>0${i + 1} / 0${mentorArchives.length} · ${escapeHtml(a.lessonTitle)}</option>`
    ).join('');
    allSlot.innerHTML = `
      <div class="deck-switcher" style="margin: 0 0 14px;">
        <div class="deck-bar">
          <button type="button" class="deck-step-btn" onclick="pickMentorArchiveIdx(${prevIdx})">← 上一篇复盘</button>
          <div class="deck-select-wrap">
            <select class="deck-select" onchange="pickMentorArchiveIdx(this.value)" aria-label="选择已归档的导师复盘">${opts}</select>
          </div>
          <button type="button" class="deck-step-btn" onclick="pickMentorArchiveIdx(${nextIdx})">下一篇复盘 →</button>
        </div>
      </div>
      ${renderMentorArchiveCard(mentorArchives[curIdx])}
    `;
  }
}

function exportAllNotes() {
  const draftMd = LESSONS.map(l => {
    const txt = appState.notes[l.id]?.trim() || '（暂无草稿）';
    return `### ${l.title}\n${txt}`;
  }).join('\n\n');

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
    draftMd,
    '',
    '## 二、已归档的导师复盘档案',
    archiveMd || '（暂无归档）',
    '',
    window.Study?.markdown() || '',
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

// ==================== 实验室 ①：复利滚雪球模拟器 ====================
function formatMoney(valWan) {
  if (valWan >= 10000) return `${(valWan / 10000).toFixed(2)} 亿`;
  return `${valWan.toFixed(1)} 万`;
}

function renderCompoundLab() {
  const principalEl = document.getElementById('inPrincipal');
  if (!principalEl) return;
  const principal = Number(principalEl.value);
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

  const svg = document.getElementById('compoundChart');
  const isMobile = window.innerWidth <= 640;
  const W = isMobile ? 360 : 720;
  const H = isMobile ? 220 : 230;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const padL = isMobile ? 54 : 58;
  const padR = isMobile ? 16 : 24;
  const padT = 22, padB = 32;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxVal = Math.max(finalNormal, principal * 2);
  const axisFont = isMobile ? 11.5 : 11;

  const xPos = y => padL + (y / years) * plotW;
  const yPos = v => padT + plotH - (v / maxVal) * plotH;

  const pathNormal = pointsNormal.map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(p.y).toFixed(1)},${yPos(p.v).toFixed(1)}`).join(' ');
  const areaNormal = `${pathNormal} L${xPos(years).toFixed(1)},${(padT + plotH).toFixed(1)} L${xPos(0).toFixed(1)},${(padT + plotH).toFixed(1)} Z`;
  const pathShock = pointsShock.map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(p.y).toFixed(1)},${yPos(p.v).toFixed(1)}`).join(' ');

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const cPrimary = isDark ? '#52B788' : '#1B4332';
  const cDanger = isDark ? '#EA7B54' : '#C85A32';
  const cGold = isDark ? '#E0B276' : '#C5935B';
  const cGoldText = isDark ? '#E5BA82' : '#9A6B34';
  const cGrid = isDark ? '#262626' : '#E8E0D5';
  const cAxis = isDark ? '#8C9691' : '#828A84';

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(ratio => {
    const val = maxVal * ratio;
    const yy = yPos(val);
    return `
      <line x1="${padL}" y1="${yy.toFixed(1)}" x2="${W - padR}" y2="${yy.toFixed(1)}" stroke="${cGrid}" stroke-dasharray="3 3"/>
      <text x="${padL - 8}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="${axisFont}" fill="${cAxis}">${formatMoney(val)}</text>
    `;
  }).join('');

  const year10Marker = years > 10 ? `
    <line x1="${xPos(10).toFixed(1)}" y1="${padT}" x2="${xPos(10).toFixed(1)}" y2="${padT + plotH}" stroke="${cGold}" stroke-width="1.4" stroke-dasharray="4 4"/>
    <text x="${(xPos(10) + 6).toFixed(1)}" y="${padT + 14}" font-size="${isMobile ? 11.5 : 11.5}" font-weight="600" fill="${cGoldText}">第10年分水岭</text>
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
    <text x="${padL}" y="${H - 8}" font-size="${axisFont}" fill="${cAxis}">第 0 年</text>
    <text x="${xPos(Math.floor(years / 2)).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="${axisFont}" fill="${cAxis}">第 ${Math.floor(years / 2)} 年</text>
    <text x="${W - padR}" y="${H - 8}" text-anchor="end" font-size="${axisFont}" fill="${cAxis}">第 ${years} 年</text>
  `;
}

// ==================== 实验室 ②：回撤杀伤力计算器 ====================
function renderDrawdownLab() {
  const el = document.getElementById('inDrawdown');
  if (!el) return;
  const lossPct = Number(el.value);
  const remain = 100 - lossPct;
  const needPct = ((100 / remain) - 1) * 100;

  document.getElementById('valDrawdown').textContent = `-${lossPct}%`;
  document.getElementById('ddLossText').textContent = `-${lossPct}%（100 万 变成 ${remain} 万）`;
  document.getElementById('ddNeedText').textContent = `+${needPct.toFixed(0)}%（需达到现值的 ${(100 / remain).toFixed(2)} 倍）`;

  document.getElementById('ddLossBar').style.width = `${lossPct}%`;
  document.getElementById('ddNeedBar').style.width = `${Math.min(100, (needPct / 400) * 100)}%`;

  const insight = `亏掉 ${lossPct} 万后，剩下 ${remain} 万。回本需要用剩下的钱赚回 ${lossPct} 万，所需涨幅约为 ${lossPct} ÷ ${remain} = ${Number(needPct.toFixed(2))}%。`;
  document.getElementById('ddInsight').textContent = `💡 认知洞察：${insight}`;
}

// ==================== 实验室 ③：咖啡馆情景演练（第二课） ====================
const cafeScenarios = [
  {
    quote: '【情景一 · 市场恐慌】最近全城下雨，股市大跌，路边情绪激动的“市场先生”冲进你的咖啡馆喊道：“经济完蛋了！我只出 60 万买你这家店，不卖以后更不值钱！”但你看了眼账本：老客照常来喝咖啡，今年利润依然稳稳在 20 万左右。',
    options: [
      { label: '赶紧 60 万卖掉避险', feedback: '❌ 掉进了“筹码思维”陷阱！一家年赚 20 万的健康生意，60 万卖掉等于 3 年利润就把摇钱树送人了。你被“市场先生”的恐慌传染，忘了自己拥有的是实体生意。' },
      { label: '无视他，照常经营收利润', feedback: '✅ 很稳的股东心态！段永平说“价格围绕价值上下波动”，只要咖啡馆的商业模式和老客没变，外面怎么报价都伤不到你一分钱。' },
      { label: '问问他旁边同款好店卖不卖，想再买半家', feedback: '🌟 顶级价值投资者直觉！巴菲特和段永平都把“波动当朋友”——当好生意因为市场恐慌而打折时，不是风险，而是难得的便宜筹码。' }
    ]
  },
  {
    quote: '【情景二 · 狂热泡沫】今年全网突然爆火“咖啡概念”，一群不懂经营的土豪排着队敲你的门：“老板，我们不管你一年赚多少钱，我出 400 万（20年利润！）买下你这家店！”',
    options: [
      { label: '这么火，再捂着等涨到 800 万', feedback: '⚠️ 小心贪婪！一家稳赚 20 万的小店要靠自己赚回 400 万得花 20 年。如果指望下一个更傻的人出 800 万接盘，你就从“买公司”变成了“博傻”。' },
      { label: '认真评估：400 万卖掉，这钱拿去存稳健资产或买更便宜的好生意', feedback: '🌟 清醒的股东视角！买股票就是买公司，当市场给出远超公司未来十几年现金流折现的疯狂高价时，礼貌地把店卖给“市场先生”是极理性的选择。' },
      { label: '借钱加杠杆，按 400 万估值再盘下 3 家店', feedback: '❌ 极度危险！在高估泡沫期加杠杆扩张，正是段永平“不为清单”最严厉警告的死法——一旦热潮退去，高息负债会直接让你出局。' }
    ]
  },
  {
    quote: '【情景三 · 短期利空】市政要在你店门口修地铁，封路半年。这半年你的客流预计会掉 40%，但半年后地铁口就在你店门口 50 米，未来十年的客流和口碑只会更强。此时有人嘲笑你：“生意不行了吧，75 万转让给我算了。”',
    options: [
      { label: '受不了半年业绩下滑，75 万割肉卖掉', feedback: '❌ 短视陷阱！你为了躲避 6 个月的短期波动，放弃了未来 10 年黄金地段的长期复利。' },
      { label: '看长远，趁修路期打磨产品和会员体系，淡定持有', feedback: '🌟 正解！段永平说“想 10 年 20 年后”、“好公司不怕暂时萧条”。只要根基没坏，暂时的乌云反而是检验好生意和淘汰弱对手的时机。' },
      { label: '每天站在门口焦虑地数路人，彻夜失眠', feedback: '⚠️ 心态失衡了！就像每天盯着分时图看涨跌一样，焦虑不会让地铁修得更快，反而会让你在情绪崩溃时做出最差的决定。' }
    ]
  },
  {
    quote: '【情景四 · 文化变质】你把咖啡馆交给了新店长打理。半年后你发现：他为了把报表利润做高 30%，偷偷把优质咖啡豆换成了廉价劣质豆，还克扣员工工资。虽然这个季度利润暴涨，但老顾客开始默默不来了。',
    options: [
      { label: '利润涨了 30%，好业绩！继续不管', feedback: '❌ 只看短期数字、不看企业文化！劣质豆透支的是最核心的信任与复购，利润表滞后于真实口碑，等数字崩塌时已经晚了。' },
      { label: '立刻干预整改；如果对方拒不改正，果断换人或退出', feedback: '🌟 抓住了灵魂！段永平反复强调看懂公司靠两点：商业模式 + 企业文化（本分）。一旦企业失去“本分”和用户导向，再好看的短期财报也要果断远离。' },
      { label: '等明年利润真的跌了再说', feedback: '⚠️ 太迟了！在真实商业世界里，定性判断（文化是否走偏）永远比定量财报更早发出预警。' }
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
  document.querySelectorAll('#scOptions .choice-btn').forEach((b, i) => b.classList.toggle('selected', i === idx));
  const fbBox = document.getElementById('scFeedback');
  fbBox.textContent = sc.options[idx].feedback;
  fbBox.classList.add('show');
}

function moveScenario(delta) {
  currentScenarioIdx = (delta > 0 && currentScenarioIdx === cafeScenarios.length - 1)
    ? 0
    : Math.max(0, Math.min(cafeScenarios.length - 1, currentScenarioIdx + delta));
  renderScenario();
}

// ==================== 实验室 ④：能力圈边界判定演练（第三课） ====================
const circleCases = [
  {
    quote: '【案例 1】你每天用微信联系家人和工作、用苹果全家桶办公，也能清晰说出它们靠什么收钱、为什么用户换不掉，且读过它们的年报现金流。',
    options: [
      { label: '圈内真懂（可深入研究）', feedback: '🌟 准确！既有长期一手用户体验，又能看清商业模式与现金流来源，这类标的正是你能力圈最扎实的核心区。' },
      { label: '边缘半懂', feedback: '💡 其实这已经很接近核心圈了！只要再进一步核实它们的竞争格局和长期估值，就属于非常踏实的能力圈内标的。' },
      { label: '圈外不懂', feedback: '🤔 别低估自己的一手商业体感！投资不是比谁能看懂火箭发动机，你每天真金白银在用的伟大产品，恰恰是普通人最容易建立能力圈的地方。' }
    ]
  },
  {
    quote: '【案例 2】短视频全网都在刷“室温超导 / 商业航天最新材料突破”，某个股连拉 5 个涨停，你看完 3 分钟科普视频觉得“听起来好厉害，未来空间无限大”。',
    options: [
      { label: '圈内真懂', feedback: '❌ 危险！这是最典型的“把科普视频当成能力圈”。你既无法判断技术路线真伪，也算不出它 5 年后能否赚到一分钱自由现金流。' },
      { label: '边缘半懂', feedback: '⚠️ 甚至算不上边缘半懂——前沿硬科技如果连核心客户是谁、商业化周期多长都不清楚，老老实实归为“圈外”最安全。' },
      { label: '圈外不懂（放进不为清单）', feedback: '🌟 满分清醒！巴菲特的“太难了”文件筐就是专门装这类标的的。别人靠风口赚的钱，不属于我们能力圈，眼红也不碰！' }
    ]
  },
  {
    quote: '【案例 3】你在储能/制造行业工作过好几年，一眼就能看出哪家公司重研发本分做事、哪家在打着科技名义搞金融骗局，但你还没系统看过同行上市公司的财报。',
    options: [
      { label: '圈内真懂', feedback: '💡 很接近了，但还差临门一脚！你拥有极宝贵的行业排雷直觉（定性），再补上对头部公司财报与周期的理解（定量），就能真正划进核心能力圈。' },
      { label: '边缘半懂（极佳的拓展方向）', feedback: '🌟 极其精准的自我定位！你的职业经历给了你远超常人的“照妖镜”，先把不懂的财报环节学透，这里就是你最容易向外拓展能力圈的黄金地带。' },
      { label: '圈外不懂', feedback: '💡 别妄自菲薄！你在一线攒下的商业洞察，比很多只看 K 线图的分析师值钱得多，它属于“半只脚已踏入”的潜力圈。' }
    ]
  },
  {
    quote: '【案例 4】朋友神秘兮兮告诉你某海外小盘医药公司“三期临床马上要过审了，过了就能翻三倍”，你既不懂医学分子机制，也不认识研发团队。',
    options: [
      { label: '圈内真懂', feedback: '❌ 绝对禁区！未盈利创新药的临床成败对非专业人士来说就是抛硬币，一旦失败股价一夜腰斩 80%。' },
      { label: '边缘半懂', feedback: '❌ 靠“朋友内幕消息”做决策是最危险的幻觉——一旦暴跌，朋友自己都跑了，你根本不知道该割还是该拿。' },
      { label: '圈外不懂（坚决不碰）', feedback: '🌟 守住底线！《投资至简》强调：能力圈第一原则就是严格限制自己在边界之内，不懂的千万不能碰。' }
    ]
  },
  {
    quote: '【案例 5】你非常喜欢喝某家连锁现制茶饮，但你发现满大街每隔 200 米就有一家同质化竞争对手在打 9.9 元价格战，你完全说不清 5 年后谁能活下来。',
    options: [
      { label: '圈内真懂', feedback: '⚠️ 小心！“喜欢喝”不等于“能看清 5 年后的赢家”。看不清长期格局的红海混战，本身就不在可判断现金流的能力圈内。' },
      { label: '边缘半懂（可观察，暂不下注）', feedback: '🌟 非常理性！你熟悉产品体验，但看清了“目前竞争太惨烈、未来 5 年不确定性极高”——承认“现在看不清”，正是顶级能力圈边界感！' },
      { label: '圈外不懂（归入“太难了”）', feedback: '✅ 同样是极佳选择！在格局未定的惨烈价格战里，旁观吃瓜、喝便宜奶茶是最快乐的，没必要拿本金去替他们买单。' }
    ]
  }
];

let currentCircleIdx = 0;

function renderCircleCase() {
  const box = document.getElementById('ccText');
  if (!box) return;
  const item = circleCases[currentCircleIdx];
  document.getElementById('ccCounter').textContent = `案例 ${currentCircleIdx + 1} / ${circleCases.length}`;
  box.textContent = item.quote;

  const optBox = document.getElementById('ccOptions');
  const fbBox = document.getElementById('ccFeedback');
  fbBox.classList.remove('show');
  fbBox.textContent = '';

  optBox.innerHTML = item.options.map((opt, idx) => `
    <button class="choice-btn" onclick="selectCircleOption(${idx})">${opt.label}</button>
  `).join('');

  document.getElementById('ccPrevBtn').disabled = currentCircleIdx === 0;
  document.getElementById('ccNextBtn').textContent =
    currentCircleIdx === circleCases.length - 1 ? '重新演练 ↺' : '下一案例 →';
}

function selectCircleOption(idx) {
  const item = circleCases[currentCircleIdx];
  document.querySelectorAll('#ccOptions .choice-btn').forEach((b, i) => b.classList.toggle('selected', i === idx));
  const fbBox = document.getElementById('ccFeedback');
  fbBox.textContent = item.options[idx].feedback;
  fbBox.classList.add('show');
}

function moveCircleCase(delta) {
  currentCircleIdx = (delta > 0 && currentCircleIdx === circleCases.length - 1)
    ? 0
    : Math.max(0, Math.min(circleCases.length - 1, currentCircleIdx + delta));
  renderCircleCase();
}

// ==================== 实验室 ⑤：安全边际桥梁承重模拟器（第四课） ====================
function renderMarginLab() {
  const buyEl = document.getElementById('inBuyPrice');
  if (!buyEl) return;
  const intrinsic = 100;
  const buyPrice = Number(buyEl.value);
  const stormPct = Number(document.getElementById('inStorm').value);

  document.getElementById('valBuyPrice').textContent = `${buyPrice} 亿`;
  document.getElementById('valStorm').textContent = `-${stormPct}%`;

  const mosPct = ((intrinsic - buyPrice) / intrinsic) * 100;
  const normalRet = ((intrinsic - buyPrice) / buyPrice) * 100;
  const stormValue = intrinsic * (1 - stormPct / 100);
  const stormRet = ((stormValue - buyPrice) / buyPrice) * 100;

  const mosEl = document.getElementById('outMosPct');
  const mosLabel = document.getElementById('outMosLabel');
  mosEl.textContent = `${mosPct >= 0 ? '' : ''}${mosPct.toFixed(0)}%`;
  mosEl.className = mosPct >= 20 ? 'metric-value' : 'metric-value danger';
  if (mosPct > 0) {
    mosLabel.textContent = `相当于 ${(buyPrice / 10).toFixed(1)} 折买入`;
  } else if (mosPct === 0) {
    mosLabel.textContent = '平价买入（零安全垫）';
  } else {
    mosLabel.textContent = `溢价 ${Math.abs(mosPct).toFixed(0)}% 追高买入！`;
  }

  const normEl = document.getElementById('outNormalRet');
  normEl.textContent = `${normalRet >= 0 ? '+' : ''}${normalRet.toFixed(1)}%`;
  normEl.className = normalRet >= 0 ? 'metric-value' : 'metric-value danger';

  const stormEl = document.getElementById('outStormRet');
  const stormStatus = document.getElementById('outStormStatus');
  stormEl.textContent = `${stormRet >= 0 ? '+' : ''}${stormRet.toFixed(1)}%`;
  stormEl.className = stormRet >= 0 ? 'metric-value' : 'metric-value danger';
  stormStatus.textContent = stormRet >= 0
    ? `就算算错 ${stormPct}% 依然盈利！`
    : `遭遇黑天鹅直接亏损 ${Math.abs(stormRet).toFixed(1)}%`;

  // 桥梁承重视觉条
  const fill = document.getElementById('bridgeFill');
  const stateText = document.getElementById('bridgeStateText');
  const insight = document.getElementById('bridgeInsight');

  const safetyScore = Math.max(8, Math.min(100, Math.round((mosPct + 40) * 1.1)));
  fill.style.width = `${safetyScore}%`;

  if (mosPct >= 30) {
    fill.style.background = 'var(--primary)';
    stateText.style.color = 'var(--primary)';
    stateText.textContent = '极度稳健 · 攻守兼备';
    insight.textContent = `💡 就像建了一座承重 3 万磅的桥只过 1 万磅的车：即使你的估值看走眼了 ${stormPct}%，依然有极大概率全身而退甚至盈利！`;
  } else if (mosPct >= 10) {
    fill.style.background = 'var(--gold)';
    stateText.style.color = 'var(--gold)';
    stateText.textContent = '温和安全垫 · 容错有限';
    insight.textContent = '💡 有一定折扣，但如果遇到较大黑天鹅或行业寒冬，仍可能出现阶段性浮亏，必须确保企业护城河极深。';
  } else {
    fill.style.background = 'var(--danger)';
    stateText.style.color = 'var(--danger)';
    stateText.textContent = '高危追高 · 毫无安全边际';
    insight.textContent = '⚠️ 危险！正如巴菲特警告的：“如果买进优秀企业的价格过高，有可能抵消掉公司未来 10 年的发展成果。”一旦遭遇风浪，桥梁直接承压崩塌。';
  }
}

// ==================== 实验室 ⑥：好生意五维护城河雷达（第五课） ====================
const moatPresets = {
  apple: [9, 10, 8, 10, 9],
  danaher: [9, 9, 10, 9, 9],
  faketech: [3, 2, 2, 2, 2],
  custom: [6, 6, 6, 6, 6]
};

const moatLabels = ['定价权', '转换成本', '经常复购', '自由现金流', '企业文化'];

function applyMoatPreset(key, btnEl) {
  const vals = moatPresets[key];
  if (!vals) return;
  vals.forEach((v, i) => {
    const input = document.getElementById(`mIn${i}`);
    if (input) input.value = v;
  });
  document.querySelectorAll('.preset-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  renderMoatRadar();
}

function renderMoatRadar() {
  const svg = document.getElementById('moatRadar');
  if (!svg) return;

  const scores = [0, 1, 2, 3, 4].map(i => {
    const v = Number(document.getElementById(`mIn${i}`).value);
    document.getElementById(`mVal${i}`).textContent = `${v} 分`;
    return v;
  });

  const cx = 180, cy = 152, R = 86;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const cPrimary = isDark ? '#52B788' : '#1B4332';
  const cGrid = isDark ? '#2A2A2A' : '#DED4C5';
  const cText = isDark ? '#C8D1CC' : '#4A544E';

  const pt = (index, ratio) => {
    const angle = (-Math.PI / 2) + (index * 2 * Math.PI / 5);
    return [cx + R * ratio * Math.cos(angle), cy + R * ratio * Math.sin(angle)];
  };

  const rings = [0.25, 0.5, 0.75, 1].map(r => {
    const pts = [0, 1, 2, 3, 4].map(i => pt(i, r).map(n => n.toFixed(1)).join(',')).join(' ');
    return `<polygon points="${pts}" fill="none" stroke="${cGrid}" stroke-width="1"/>`;
  }).join('');

  const labelAnchors = ['middle', 'start', 'start', 'end', 'end'];
  const labelOffsets = [
    [0, -14],
    [12, 4],
    [10, 14],
    [-10, 14],
    [-12, 4]
  ];

  const axes = [0, 1, 2, 3, 4].map(i => {
    const [x, y] = pt(i, 1);
    const [dx, dy] = labelOffsets[i];
    return `
      <line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${cGrid}" stroke-width="1"/>
      <text x="${(x + dx).toFixed(1)}" y="${(y + dy).toFixed(1)}" text-anchor="${labelAnchors[i]}" font-size="12.5" font-weight="600" fill="${cText}">${moatLabels[i]}</text>
    `;
  }).join('');

  const dataPts = scores.map((s, i) => pt(i, s / 10).map(n => n.toFixed(1)).join(',')).join(' ');
  const dots = scores.map((s, i) => {
    const [x, y] = pt(i, s / 10);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="${cPrimary}"/>`;
  }).join('');

  svg.innerHTML = `
    ${rings}
    ${axes}
    <polygon points="${dataPts}" fill="${cPrimary}" fill-opacity="0.26" stroke="${cPrimary}" stroke-width="2.5"/>
    ${dots}
  `;

  const total = scores.reduce((a, b) => a + b, 0);
  const verdictEl = document.getElementById('moatVerdict');
  if (total >= 42) {
    verdictEl.innerHTML = `<strong style="color:var(--primary);">总分 ${total}/50 · 罕见的宽护城河印钞机</strong><br/>护城河极宽且商业模式轻盈，时间是它的超级朋友，只需耐心等待合理的安全边际。`;
  } else if (total >= 30) {
    verdictEl.innerHTML = `<strong style="color:var(--gold);">总分 ${total}/50 · 具备一定优势的优质生意</strong><br/>有局部竞争壁垒，但需重点盯紧得分最低的短板，防止护城河被对手侵蚀。`;
  } else {
    verdictEl.innerHTML = `<strong style="color:var(--danger);">总分 ${total}/50 · 苦命生意 / 警惕伪护城河</strong><br/>缺乏真正的壁垒或企业文化存疑，长期竞争中极易被资本拉平回报，建议放进“不为清单”。`;
  }
}

// ==================== 实验室 ⑦：芒格人类误判心理学测验（第六课） ====================
const psyCases = [
  {
    quote: '【陷阱 1】你 100 元买的股票跌到了 50 元。此时你发现这家公司的基本面已经彻底恶化、核心管理层全跑光了。此时你心里冒出一个念头：“我现在卖就真亏了 50%，等它涨回 100 元回本我再卖！”',
    options: [
      { label: '死扛等回本再卖，绝不割肉', feedback: '❌ 掉进了【被剥夺超级反应倾向（损失厌恶）+ 沉没成本】双重陷阱！股票根本不知道你是多少钱买的。为了不想承认“账面亏损”，死抱一家烂公司往往会从亏 50% 变成亏 90%。' },
      { label: '立刻忘掉买入价，问自己“如果现在手里是现金，我还会买它吗？”', feedback: '🌟 满分破局！这就是段永平“持有 = 买入”和芒格逆向思考的精髓：一旦公司变质，果断换到更好的资产，绝不和过去的成本价较劲。' }
    ]
  },
  {
    quote: '【陷阱 2】你本来对加密货币和某热门妖股一窍不通，但最近办公室同事、微信群友天天晒翻倍截图，连楼下保安都在讨论，你突然觉得“是不是就我一个人太保守错过了时代红利？”',
    options: [
      { label: '先买一点跟着上车，大家都买了应该错不了', feedback: '❌ 掉进了芒格极力警告的【社会认同倾向（从众）】！人类在困惑和焦虑时会自动模仿周围人，而市场里“连最不懂的人都在狂欢”的时刻，往往就是泡沫破裂的前夜。' },
      { label: '拉响警报！越是人声鼎沸且我看不懂的地方，越要坚决远离', feedback: '🌟 极度清醒！记住芒格的话：别人狂热时你保持冷静，守住自己的能力圈，就能避开 90% 的群体踩踏灾难。' }
    ]
  },
  {
    quote: '【陷阱 3】你花了一周时间研究并重仓了一家心仪的公司。之后你刷手机时，看到夸它的文章就立刻点赞收藏觉得“真有深度”；看到质疑它财务造假或竞争恶化的文章，你第一反应是“这博主肯定踏空了在瞎黑”。',
    options: [
      { label: '坚定信念，屏蔽一切唱空噪音', feedback: '❌ 典型的【确认偏见（避免不一致性倾向）】！人一旦公开立场或投入真金白银，大脑就会自动过滤反面证据，直到暴雷才如梦初醒。' },
      { label: '像达尔文一样，专门把最有逻辑的“看空报告”找来逐条核实', feedback: '🌟 顶级理性！芒格最推崇达尔文的习惯——“越是珍惜自己的观点，越要拼命寻找能推翻它的反面证据”。能经得起反方猛烈炮火的逻辑，才配得上你的真金白银。' }
    ]
  },
  {
    quote: '【陷阱 4】一个“权威专家”在高端酒会上告诉你：只要用 3 倍杠杆买某只“稳赚不赔”的明星股，明天就封盘不让进了（稀缺感），现场 50 个老板已经抢着签了合同（从众）。',
    options: [
      { label: '大咖背书 + 马上截止 + 大家都在抢，赶紧签！', feedback: '❌ 你刚刚目睹了芒格最著名的【Lollapalooza 效应】！权威影响 + 稀缺焦虑 + 社会认同 + 贪婪奖励四种心理倾向同向叠加，瞬间摧毁理性，这几乎是所有金融骗局的标配剧本。' },
      { label: '凡是催着我“立刻决定、加杠杆、稳赚不赔”的，一律直接拉黑', feedback: '🌟 终极防错免疫！用逆向思考建立铁律：真正的好机会从不需要催你立刻签字，也不需要你借钱加杠杆。' }
    ]
  }
];

let currentPsyIdx = 0;

function renderPsyCase() {
  const box = document.getElementById('psyText');
  if (!box) return;
  const item = psyCases[currentPsyIdx];
  document.getElementById('psyCounter').textContent = `陷阱 ${currentPsyIdx + 1} / ${psyCases.length}`;
  box.textContent = item.quote;

  const optBox = document.getElementById('psyOptions');
  const fbBox = document.getElementById('psyFeedback');
  fbBox.classList.remove('show');
  fbBox.textContent = '';

  optBox.classList.add('cols-2');
  optBox.innerHTML = item.options.map((opt, idx) => `
    <button class="choice-btn" onclick="selectPsyOption(${idx})">${opt.label}</button>
  `).join('');

  document.getElementById('psyPrevBtn').disabled = currentPsyIdx === 0;
  document.getElementById('psyNextBtn').textContent =
    currentPsyIdx === psyCases.length - 1 ? '重新测验 ↺' : '下一题 →';
}

function selectPsyOption(idx) {
  const item = psyCases[currentPsyIdx];
  document.querySelectorAll('#psyOptions .choice-btn').forEach((b, i) => b.classList.toggle('selected', i === idx));
  const fbBox = document.getElementById('psyFeedback');
  fbBox.textContent = item.options[idx].feedback;
  fbBox.classList.add('show');
}

function movePsyCase(delta) {
  currentPsyIdx = (delta > 0 && currentPsyIdx === psyCases.length - 1)
    ? 0
    : Math.max(0, Math.min(psyCases.length - 1, currentPsyIdx + delta));
  renderPsyCase();
}

// ==================== 实验室 ⑧：现金流自由度与真假资产体检（第七课） ====================
function renderCashflowLab() {
  const expEl = document.getElementById('cfInExp');
  if (!expEl) return;
  const exp = Number(expEl.value);
  const cap = Number(document.getElementById('cfInCap').value);
  const yld = Number(document.getElementById('cfInYield').value) / 100;

  document.getElementById('cfValExp').textContent = `${exp.toFixed(1)} 万`;
  document.getElementById('cfValCap').textContent = `${cap} 万`;
  document.getElementById('cfValYield').textContent = `${Math.round(yld * 100)}%`;

  const monthlyPassive = (cap * yld) / 12;
  const ratio = exp > 0 ? (monthlyPassive / exp) * 100 : 0;

  document.getElementById('cfOutPassive').textContent = `${monthlyPassive.toFixed(2)} 万`;
  const ratioEl = document.getElementById('cfOutRatio');
  ratioEl.textContent = `${ratio.toFixed(1)}%`;
  ratioEl.className = ratio >= 100 ? 'metric-value' : (ratio >= 30 ? 'metric-value' : 'metric-value danger');
  document.getElementById('cfOutRatioSub').textContent = ratio >= 100
    ? '🌟 恭喜！被动现金流已完全覆盖基本生活'
    : `还差 ${(exp - monthlyPassive).toFixed(2)} 万/月 即可实现基础自由`;

  const daysEl = document.getElementById('cfOutDays');
  const daysSub = document.getElementById('cfOutDaysSub');
  if (monthlyPassive >= exp) {
    daysEl.textContent = '∞ 永续';
    daysEl.className = 'metric-value';
    daysSub.textContent = '本金不消耗，永远覆盖生活开支';
  } else {
    const netBurnPerMonth = exp - monthlyPassive;
    const months = cap > 0 ? cap / netBurnPerMonth : 0;
    daysEl.textContent = months >= 12 ? `${(months / 12).toFixed(1)} 年` : `${Math.round(months)} 个月`;
    daysEl.className = months >= 24 ? 'metric-value' : 'metric-value danger';
    daysSub.textContent = `按富爸爸定义：停工后还能从容生存约 ${Math.round(months * 30)} 天`;
  }
}

const assetQuizMap = {
  home: '⚠️ 按现金流方向看，【自住按揭房】属于“负债”！只要你住在里面，它每月都在从你口袋掏走月供、物业费、维修费和税费；哪怕还清房贷，依然在持续流出维护成本。它是“家”和消费品，而非产生现金流的资产。',
  car: '❌ 典型的【纯负债】！从开出 4S 店那一刻就开始折旧，还要持续从口袋掏走月供、油费/电费、保险、停车费和保养费。',
  dividend: '🌟 真正的【右侧资产】！当你用合理安全边际买入拥有宽护城河的好公司，哪怕你在睡觉，成千上万员工也在创造自由现金流并源源不断往你口袋分红。',
  shop: '✅ 如果租金收入扣除按揭、税费和空置维修后，每个月依然有正结余流进你口袋，它就是实打实的【生息资产】；但如果月供高于租金，它就变成了负现金流负债！'
};

function checkAssetItem(key, btnEl) {
  document.querySelectorAll('#assetQuizRow .preset-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  const fb = document.getElementById('assetQuizFeedback');
  if (fb && assetQuizMap[key]) {
    fb.textContent = assetQuizMap[key];
    fb.classList.add('show');
  }
}

// ==================== 实验室 ⑨：30年通胀暗流购买力吞噬模拟器（第八课） ====================
function renderInflationLab() {
  const baseEl = document.getElementById('infInBase');
  if (!baseEl) return;
  const base = Number(baseEl.value);
  const infRate = Number(document.getElementById('infInRate').value) / 100;
  const years = Number(document.getElementById('infInYears').value);
  const assetNominal = 0.10; // 10% 优质生息资产长期名义年化

  document.getElementById('infValBase').textContent = `${base} 万`;
  document.getElementById('infValRate').textContent = `${Math.round(infRate * 100)}%`;
  document.getElementById('infValYears').textContent = `${years} 年`;

  const ptsCash = [];
  const ptsAsset = [];
  for (let y = 0; y <= years; y++) {
    const deflator = Math.pow(1 + infRate, y);
    const cashReal = base / deflator;
    const assetReal = (base * Math.pow(1 + assetNominal, y)) / deflator;
    ptsCash.push({ y, v: cashReal });
    ptsAsset.push({ y, v: assetReal });
  }

  const finalCash = ptsCash[years].v;
  const finalAsset = ptsAsset[years].v;
  const shrinkPct = ((base - finalCash) / base) * 100;

  document.getElementById('infOutCash').textContent = formatMoney(finalCash);
  document.getElementById('infOutShrink').textContent = `购买力蒸发 ${shrinkPct.toFixed(1)}%`;
  document.getElementById('infOutAsset').textContent = formatMoney(finalAsset);
  document.getElementById('infOutGap').textContent = `${(finalAsset / Math.max(0.01, finalCash)).toFixed(1)} 倍`;

  const svg = document.getElementById('inflationChart');
  if (!svg) return;
  const isMobile = window.innerWidth <= 640;
  const W = isMobile ? 360 : 720;
  const H = isMobile ? 220 : 230;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

  const padL = isMobile ? 54 : 58;
  const padR = isMobile ? 16 : 24;
  const padT = 22, padB = 32;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxVal = Math.max(finalAsset, base * 1.25);
  const axisFont = isMobile ? 11.5 : 11;

  const xPos = y => padL + (y / years) * plotW;
  const yPos = v => padT + plotH - (v / maxVal) * plotH;

  const pathAsset = ptsAsset.map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(p.y).toFixed(1)},${yPos(p.v).toFixed(1)}`).join(' ');
  const pathCash = ptsCash.map((p, i) => `${i === 0 ? 'M' : 'L'}${xPos(p.y).toFixed(1)},${yPos(p.v).toFixed(1)}`).join(' ');

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const cPrimary = isDark ? '#52B788' : '#1B4332';
  const cDanger = isDark ? '#EA7B54' : '#C85A32';
  const cGrid = isDark ? '#262626' : '#E8E0D5';
  const cAxis = isDark ? '#8C9691' : '#828A84';

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map(ratio => {
    const val = maxVal * ratio;
    const yy = yPos(val);
    return `
      <line x1="${padL}" y1="${yy.toFixed(1)}" x2="${W - padR}" y2="${yy.toFixed(1)}" stroke="${cGrid}" stroke-dasharray="3 3"/>
      <text x="${padL - 8}" y="${(yy + 4).toFixed(1)}" text-anchor="end" font-size="${axisFont}" fill="${cAxis}">${formatMoney(val)}</text>
    `;
  }).join('');

  svg.innerHTML = `
    ${gridLines}
    <path d="${pathAsset}" fill="none" stroke="${cPrimary}" stroke-width="3"/>
    <circle cx="${xPos(years).toFixed(1)}" cy="${yPos(finalAsset).toFixed(1)}" r="5" fill="${cPrimary}"/>
    <text x="${(xPos(years) - 6).toFixed(1)}" y="${Math.max(padT + 12, yPos(finalAsset) - 10).toFixed(1)}" text-anchor="end" font-size="${axisFont}" font-weight="700" fill="${cPrimary}">优质资产 ${formatMoney(finalAsset)}</text>
    <path d="${pathCash}" fill="none" stroke="${cDanger}" stroke-width="3" stroke-dasharray="6 4"/>
    <circle cx="${xPos(years).toFixed(1)}" cy="${yPos(finalCash).toFixed(1)}" r="5" fill="${cDanger}"/>
    <text x="${(xPos(years) - 6).toFixed(1)}" y="${Math.min(padT + plotH - 6, yPos(finalCash) - 10).toFixed(1)}" text-anchor="end" font-size="${axisFont}" font-weight="700" fill="${cDanger}">只存现金 ${formatMoney(finalCash)}</text>
    <text x="${padL}" y="${H - 8}" font-size="${axisFont}" fill="${cAxis}">第 0 年</text>
    <text x="${xPos(Math.floor(years / 2)).toFixed(1)}" y="${H - 8}" text-anchor="middle" font-size="${axisFont}" fill="${cAxis}">第 ${Math.floor(years / 2)} 年</text>
    <text x="${W - padR}" y="${H - 8}" text-anchor="end" font-size="${axisFont}" fill="${cAxis}">第 ${years} 年</text>
  `;
}

// ==================== 初始化 ====================
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderHeroCockpit();
  renderBookshelf();
  renderCoursesHall();
  syncProgressUI();
  initNotes();
  renderMentorArchives();
  renderMobileSheetList();
  window.addEventListener('resize', () => {
    syncProgressUI();
    renderCompoundLab();
    renderInflationLab();
  });

  window.addEventListener('scroll', updateReadProgressBar, { passive: true });
  updateReadProgressBar();

  // 初始化全部 9 个交互实验室
  renderCompoundLab();
  renderDrawdownLab();
  renderScenario();
  renderCircleCase();
  renderMarginLab();
  renderMoatRadar();
  renderPsyCase();
  renderCashflowLab();
  renderInflationLab();

  ['inPrincipal', 'inRate', 'inYears', 'toggleShock'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', renderCompoundLab);
    if (el) el.addEventListener('change', renderCompoundLab);
  });

  const ddInput = document.getElementById('inDrawdown');
  if (ddInput) ddInput.addEventListener('input', renderDrawdownLab);

  ['inBuyPrice', 'inStorm'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', renderMarginLab);
  });

  [0, 1, 2, 3, 4].forEach(i => {
    const el = document.getElementById(`mIn${i}`);
    if (el) el.addEventListener('input', renderMoatRadar);
  });

  ['cfInExp', 'cfInCap', 'cfInYield'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', renderCashflowLab);
  });

  ['infInBase', 'infInRate', 'infInYears'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', renderInflationLab);
  });
});
