// ==================== 人类百大跨学科复杂知识网络：12 大星系 × 100 个思维模型 ====================
const KG_STORAGE_KEY = 'zhixing_kg_explored_v2';

const KG_DOMAINS = {
  invest:  { label: '投资与财富',   color: '#F59E0B', lightColor: '#B45309' },
  math:    { label: '数学与概率',   color: '#52B788', lightColor: '#1B4332' },
  physics: { label: '物理与工程',   color: '#4EA8DE', lightColor: '#1D5B85' },
  econ:    { label: '商业与经济',   color: '#E0B276', lightColor: '#A66F2C' },
  game:    { label: '博弈与战略',   color: '#F28482', lightColor: '#B53836' },
  psych:   { label: '心理与神经',   color: '#C77DFF', lightColor: '#7B2CBF' },
  bio:     { label: '生物与演化',   color: '#F4A261', lightColor: '#C25E18' },
  system:  { label: '系统与控制论', color: '#EA7B54', lightColor: '#B83B23' },
  history: { label: '历史与社会学', color: '#E9C46A', lightColor: '#9C7316' },
  phil:    { label: '哲学与逻辑',   color: '#94D2BD', lightColor: '#2A6F68' },
  law:     { label: '法学与治理',   color: '#90BE6D', lightColor: '#3E6B24' },
  media:   { label: '传播与美学',   color: '#FF99C8', lightColor: '#B53874' },
  ai:      { label: 'AI 与信息论',  color: '#48CAE4', lightColor: '#0077B6' }
};

// 110 个跨学科底层模型（含独立“投资与财富”大类 + 冷门边角料神技）：[id, name, domain, tagline, principle, mapping, example]
const RAW_KG_NODES = [
  // 零、投资与财富（独立大类 · 10）
  ['dcf_value', '内在价值与现金流折现（DCF）', 'invest', '一切资产定价的终极锚：公司值多少钱，等于未来一辈子能赚出的自由现金流折现。',
   '买股票不是买一张彩票，而是买企业未来所有净现金流的现值总和。没有现金流支撑的故事，估值终将归零。',
   '遇到任何热门题材股，先问：它未来 10 年到底能实打实赚回多少真金白银？算不清就别碰。',
   '段永平说“不产生现金流的净资产没有价值”；巴菲特估值体系的唯一底层公式。'],
  ['margin_safety', '安全边际（投资基石）', 'invest', '用 5 毛钱买值 1 块钱的好生意，算错了少受伤，算对了赚大钱。',
   '格雷厄姆提出的投资第一铁律：承认人类估算必然有误差，因此只在市场报价远低于保守内在价值时才出手。',
   '好公司买贵了也能套十年；耐心等到打大折的甜点价，安全边际同时兼顾了风控与高回报。',
   '100 亿价值的生意 60 亿买下，哪怕业绩缩水 30% 依然盈利。'],
  ['mr_market', '市场先生（价格 vs 价值）', 'invest', '每天上门乱报价的情绪化合伙人——利用他的皮夹子，别听他的脑瓜子。',
   '短期股市是投票机（由恐惧与贪婪驱动），长期股市是称重机（由企业真实盈利与现金流驱动）。',
   '暴跌时市场先生恐慌贱卖，正是捡便宜好生意的机会；暴涨狂热时，不妨礼貌地把筹码卖给他。',
   '1987 年巴菲特致股东信经典寓言；优质公司在宏观恐慌期的黄金坑。'],
  ['value_trap', '估值陷阱（便宜陷阱）', 'invest', '表面市盈率极低、跌了 70%，实则是正在被时代淘汰的烂公司。',
   '静态低 PE/PB 反映的只是过去辉煌的利润，如果商业模式已经恶化、盈利持续萎缩，今天的低估值明天会变成超高估值。',
   '别只因为“跌得够多、看起来很便宜”就抄底；质量永远排在价格前面，烂生意再便宜也别买。',
   '胶卷时代的柯达、功能机末期的诺基亚，下跌途中市盈率看起来曾极度“便宜”。'],
  ['owner_earnings', '股东利润（自由现金流）', 'invest', '账面净利润可能是纸面富贵，扣完维持性资本支出剩下的才是真钱。',
   '巴菲特 1986 年信定义：报告利润 + 折旧摊销 - 维持长期竞争力必需的资本开支。很多重资产公司账面赚钱，现金全拿去买新设备了。',
   '区分“印钞机”和“苦命厂”：像富士康这类重资产代工自由现金流极薄，而顶级软件与消费品牌现金流滚滚而来。',
   '苹果与腾讯每年千亿级自由现金流并大笔回购；传统重资产航空与制造业。'],
  ['asset_alloc', '资产配置与低相关性', 'invest', '金融界唯一的“免费午餐”，是把钱分散在涨跌不同步的大类资产上。',
   '买 10 只同板块股票不是分散（跌起来一起跌）；真正降低波动又保住复利的是跨资产配置（现金/债券/优质股权/黄金等低相关资产）。',
   '留足 6~12 个月应急现金 + 长期闲钱配置核心优质资产，让你在任何宏观风暴里都能睡得着觉。',
   '桥水全天候策略；家庭“应急现金 + 稳健固收 + 长期权益”三层结构。'],
  ['vol_vs_risk', '波动率 ≠ 永久性本金损失', 'invest', '价格上下晃动不是真风险，本金再也回不来才是唯一真风险。',
   '学院派金融常用股价波动幅度衡量风险，但价值投资者认为：只要好生意根基未坏，短期下跌 30% 只是波动（甚至机会）；加杠杆爆仓或买到造假退市股才是永久性损失。',
   '分清“账面浮亏”和“真实亏损”：定投优质资产中途 -28% 是波动，而借钱炒妖股腰斩割肉是真风险。',
   '巴菲特说：我宁愿要颠簸的 15% 年化回报，也不要平稳的 12%。'],
  ['fat_pitch', '击球区（等待甜点球）', 'invest', '投资没有“三振出局”规则，你可以放过 99 个平庸球，只等最舒服的那个。',
   '棒球手不挥棒三次就出局，但投资者可以站在打击区看几百个机会都不出手——直到能力圈内、护城河宽、安全边际足的“甜点球”飞过来再重手一击。',
   '面对贵得离谱的心仪公司，上上策就是按兵不动、耐心等待，绝不因为手痒去打坏球。',
   '巴菲特一生最核心的财富，其实只来自不到 20 次重手挥棒。'],
  ['capital_alloc', '资本配置能力（ROIC）', 'invest', '同样赚 1 亿元，好管理层能再滚出 25% 回报，烂管理层全拿去瞎并购败光。',
   '企业赚到利润后只有五个去处：再投资主业、并购、还债、分红、回购。长期看，投入资本回报率（ROIC）与管理层资本配置水平直接决定复利上限。',
   '看公司别只看今年赚多少，看过去 5 年它把赚来的钱花哪去了——是回购分红回馈股东，还是跨界乱投资亏光？',
   '丹纳赫与伯克希尔堪称人类商业史上最顶级的资本配置机器。'],
  ['liquidity_mismatch', '流动性与期限错配（爆仓总根源）', 'invest', '用“随时要还的短期钱”去买“长期波动的资产”，是史上所有金融崩溃的总剧本。',
   '即便底层资产长期极度优质，只要资金期限短于资产兑现周期，一旦市场短期恐慌流动性枯竭，就会被迫在最低点清盘出局。',
   '为什么必须用“不影响生活和人生进程的闲钱”投资？因为长钱配长资产，永远不会被逼在黎明前割肉。',
   '2008 雷曼兄弟与硅谷银行倒闭（借短买长）；散户用信用卡/短期借款抄底被强平。'],

  // 一、数学与概率 (10)
  ['compounding', '复利效应', 'math', '利滚利的指数爆发，前十年平缓，后二十年惊涛骇浪。',
   '当增量不断重新投入基数产生新增量时，增长曲线呈指数陡升；其最大天敌是中途归零或大回撤。',
   '长期持有好资产、知识积累、个人信用与健康习惯全是复利游戏——慢就是快，绝不中断。',
   '丹纳赫 40 年 1800 倍；巴菲特 99% 财富在 50 岁后赚到。'],
  ['power_law', '幂律分布 / 二八法则', 'math', '世界极度不均匀，极少数头部贡献了绝大部分结果。',
   '不同于正态分布，财富、流量、爆款与科技股回报服从幂律：头部 1%~20% 拿走 80%~99% 收益。',
   '别把精力平均撒在 100 件平庸的事上，要识别并重押那极少数决定全局的关键节点。',
   '苹果拿走全球手机行业约 80% 利润；少数顶级开源项目统治生态。'],
  ['bayesian', '贝叶斯更新', 'math', '永远根据新出现的真实证据，动态修正原来的判断概率。',
   '把世界看成动态概率分布：先有先验判断，每当新事实出现就理性调高或调低置信度，绝不死守旧见。',
   '看好一家公司后若核心研发流失、口碑下滑，立刻下调胜率，而不是闭眼死扛。',
   '天气预报、临床诊断与顶级风投的持续纠偏机制。'],
  ['mean_reversion', '均值回归', 'math', '涨过头了终会回落，跌过头了也终将修复（前提是别死掉）。',
   '极端暴利会引来资本内卷拉低回报，极端恐慌会制造便宜筹码吸引理性资金进场。',
   '周期行业最赚钱时往往是高点；但注意：无护城河的衰退公司不会回归，而是直接归零。',
   '大宗商品周期、网红品牌估值回归。'],
  ['asymmetry', '非对称赔率', 'math', '下注那些“错了只亏一点点，对了能赚十倍”的事。',
   '决策优劣看期望值而非胜率。寻找下行封底、上行不封顶的非对称结构，是最高级的风控。',
   '业余用前端+AI做一个小产品：最坏只花几周时间，最好可能长出睡后收入。',
   '高安全边际投资、低成本 MVP 独立开发。'],
  ['law_large_num', '大数定律', 'math', '短期看运气，重复足够多次后必然回归真实概率。',
   '抛一次硬币可能是偶然，抛一万次正面比例必逼近 50%。短期噪音无法证明方法正确。',
   '别因一次追涨赚钱就以为自己懂炒股，要建立重复执行 10 年依然正期望值的系统。',
   '保险公司精算定价；赌场不怕你赢一把，只怕你不继续玩。'],
  ['kelly', '凯利公式（最优下注）', 'math', '哪怕胜率 90%，一把梭哈也会在遇到那 10% 时彻底出局。',
   '凯利公式计算出长期复利最大化的最优仓位比例：仓位过小赚得慢，仓位过大会因波动剧烈而破产。',
   '永远分仓、永远留现金、绝不把全部身家押在单一高波动标的或单一职业路径上。',
   '信息论科学家凯利与数学家索普凭此横扫赌场与华尔街。'],
  ['ergodicity', '遍历性（冷门神技）', 'math', '“100 个人玩俄罗斯轮盘赌的平均收益” ≠ “你一个人连玩 100 次的结局”。',
   '物理学概念：集合平均不等于时间平均。只要存在一次“破产清零”的吸收态，数学期望再高也不能玩！',
   '很多人看到别人加杠杆赚大钱觉得“平均回报高”，却忘了只要自己爆仓一次就永远退出游戏。',
   '塔勒布反复强调：个人财富增长是非遍历系统，生存永远排在平均收益前面。'],
  ['simpson', '辛普森悖论（边角料）', 'math', '分组看 A 全都赢过 B，合并总数据却变成 B 赢过 A！',
   '当隐藏的混淆变量导致各分组样本权重悬殊时，汇总统计结果会完全反转局部真实结论。',
   '看财报、转化率、行业增长数据时，绝不只看“总体平均值”，必须拆开细分人群和业务结构看。',
   '著名的伯克利大学录取性别歧视误判案、医院大小手术治愈率统计反转。'],
  ['survivorship', '幸存者偏差', 'math', '你只看见飞回来的弹孔飞机，却看不见坠毁在海底的那 90%。',
   '媒体和幸存者天然只展示成功案例，沉默的大多数失败者从不发声，导致我们严重高估成功率。',
   '听“某人靠炒币/辞职创业一年暴富”时，先在脑中补齐背后 99 个血本无归的沉默样本。',
   '二战统计学家瓦尔德建议加固飞机“没中弹”的引擎部位，因为中了引擎的都没飞回来。'],

  // 二、物理与工程 (9)
  ['critical_mass', '临界点 / 相变', 'physics', '99℃ 还是水，多加 1℃ 就沸腾成蒸汽——量变引发质变。',
   '系统到达临界阈值前表面风平浪静，一旦跨过阈值状态瞬间发生不可逆的剧烈相变。',
   '复利前 10 年、技能积累、产品增长都有临界点：99℃ 放弃的人永远看不到 100℃ 爆发。',
   '大模型参数跨过临界点涌现推理能力；微信用户突破临界点垄断社交。'],
  ['redundancy', '冗余与安全边际', 'physics', '造能承重 3 万磅的桥，只开 1 万磅的车。',
   '工程学从不假设零误差，关键系统必须配备备用机制与超额承重冗余来抵御极端冲击。',
   '财务留 6~12 个月应急现金、买公司打大折、职业备第二曲线，全是工程冗余思维。',
   '客机双引擎与双液压备份；格雷厄姆的安全边际基石。'],
  ['leverage', '杠杆原理', 'physics', '用极小支点撬动巨大能量——拥抱无风险杠杆，远离债务杠杆。',
   '金融负债杠杆双向放大（跌穿爆仓），而代码、媒体与 AI 属于“零边际成本的正面杠杆”。',
   '前端工程师写一次代码能服务一万人，代码 + AI + 内容是普通人最安全的超级杠杆。',
   '融资炒股爆仓 vs 独立开发者用开源工具和 AI 创造被动收入。'],
  ['entropy', '热力学熵增', 'physics', '孤立系统若不持续做功，必然自发走向混乱、平庸与衰败。',
   '热力学第二定律指出无序度（熵）总是自发增加；唯有保持开放并持续输入负熵才能维持有序。',
   '公司躺平就会官僚腐化、人才流失；个人停止学习就会认知僵化。对抗熵增靠持续迭代。',
   '诺基亚、柯达在封闭自满中衰落；伟大企业靠危机感与研发持续输入负熵。'],
  ['inertia', '惯性与动量', 'physics', '静止的物体难启动，一旦滚起来的巨轮也极难停下。',
   '克服最大静摩擦力是启动最难的一步；一旦形成趋势，动量会自带持续推进力。',
   '养习惯和做个人项目最难在前 30 天；企业一旦形成品牌与生态惯性，对手极难撬动。',
   '苹果全家桶的高转换成本；微信社交关系链的超级惯性。'],
  ['antifragile', '反脆弱', 'physics', '不只是扛住打击，而是能从波动、混乱和压力中变得更强。',
   '脆弱（一碰就碎）< 强韧（扛住不变）< 反脆弱（越受适度压力越强壮，如肌肉与免疫系统）。',
   '杠铃策略：90% 极稳保底 + 10% 低成本高上限探索——黑天鹅来时不仅不死还能捡便宜变强。',
   '力量训练撕裂肌纤维后更强；寒冬出清弱对手后龙头份额更大。'],
  ['resonance', '共振效应（边角料）', 'physics', '哪怕极微小的周期外力，只要频率一致就能震塌钢铁大桥。',
   '当外部激励频率与系统固有频率吻合时，振幅会急剧放大，产生远超单次推力的毁灭或爆发能量。',
   '当个人技能、时代技术浪潮（AI）与真实市场需求同频共振时，普通人也能爆发惊人跃迁。',
   '1940 年塔科马海峡大桥被微风共振撕裂；士兵过桥必须改齐步走为便步走。'],
  ['fatigue_limit', '断裂点与金属疲劳', 'physics', '压垮骆驼的从不是最后一根稻草，而是日积月累的微裂纹。',
   '材料在远低于极限强度的反复交变应力下，内部会悄悄累积疲劳微裂纹，最终毫无征兆瞬间断裂。',
   '长期熬夜透支身体、企业长期克扣员工与偷工减料，表面没事，实则在逼近瞬间崩塌的断裂点。',
   '彗星号喷气客机方形舷窗应力集中导致空中解体；长期亏损隐瞒后的财务暴雷。'],
  ['catalyst', '催化与活化能', 'physics', '许多反应之所以没发生，只差一块降低门槛的催化剂。',
   '化学反应需要跨过活化能门槛；催化剂不改变最终平衡，却能把门槛大幅拉低、让反应瞬间加速。',
   '很多好公司长期被低估，需要回购、爆款新品或行业政策作为催化剂；AI 正是个人创造力的超级催化剂。',
   '酶催化让人体在常温下完成复杂代谢；ChatGPT 引爆沉寂多年的大模型商业化。'],

  // 三、商业与经济学 (10)
  ['opp_cost', '机会成本', 'econ', '做 A 件事的真实成本，是你因此放弃的最好的 B 件事。',
   '时间、注意力和资金永远稀缺，每一次说“是”都在隐性地对无数其他可能说“不”。',
   '死扛一只让你焦虑的平庸股票，机会成本是你放弃了安心持有好公司或提升本业的巨大收益。',
   '芒格做决策永远拿“手头最好的备选机会”当标尺。'],
  ['moat', '经济护城河', 'econ', '我能赚的钱你赚不到，即使你知道怎么做也无能为力。',
   '自由市场高利润必然招来竞争，唯有品牌特许权、高转换成本、网络效应或结构性低成本能长期免疫。',
   '判断好公司看护城河每天在加宽还是变窄，绝不把“规模大”误当成护城河（如富士康）。',
   '苹果生态、腾讯微信、丹纳赫医疗耗材认证壁垒。'],
  ['network_effect', '网络效应', 'econ', '每多一个新用户，整个网络对所有老用户的价值都更大。',
   '网络价值与用户数呈超线性增长；一旦跨过临界点便形成赢家通吃的超级飞轮。',
   '双边市场极易诞生垄断巨头，但也要警惕体量过大后引发的边界模糊与体验反噬。',
   '微信、Visa 支付网络、GitHub 开源社区。'],
  ['scale_econ', '规模效应', 'econ', '做得越大，分摊到每一件产品上的固定成本越低。',
   '研发、基础设施等固定成本被海量销量摊薄后，单件成本断崖式下降，形成压倒性优势。',
   '软件与 AI 产品拥有极致规模效应：写好一套代码服务 100 人和 100 万人的边际开发成本近乎为零。',
   'Costco 规模采购压低毛利却赚得盆满钵满；云服务商 AWS。'],
  ['comp_adv', '比较优势', 'econ', '哪怕样样不如人，专注做“相对最擅长”的事依然能共赢。',
   '分工的本质不是看绝对优势，而是把资源集中在自己机会成本最低的领域并互相交换。',
   'AI 时代的人机分工：把记忆和重复编码交给 AI，人类专注审美、跨界连接与真实痛点洞察。',
   '顶尖律师打字比秘书快，依然请秘书打字、自己去打官司。'],
  ['diminishing', '边际效用递减', 'econ', '饿的时候第一口包子最香，吃到第十个反而难受。',
   '每增加一单位投入带来的额外满足感或收益，超过阈值后会不断下降甚至转为负值。',
   '分析公司抓住核心 80% 逻辑即可，在无关紧要的细枝末节上死磕十倍时间的边际收益极低。',
   '微信过度叠加商业功能后，用户发朋友圈的边际愉悦感下降。'],
  ['supply_cycle', '供需与周期', 'econ', '高价是高价最好的解药，低价是低价最好的解药。',
   '暴利引来疯狂扩产导致产能过剩崩盘；亏损倒闭潮出清产能后，供不应求又开启新一轮景气。',
   '切忌在行业最亢奋时把周期顶点当成永久成长；重资产制造业几乎都逃不开供需周期。',
   '猪周期、存储芯片周期、新能源与光伏产能出清周期。'],
  ['gresham', '格雷欣法则（劣币驱逐良币）', 'econ', '当市场无法分辨真假优劣时，偷工减料的骗子会挤死老实人。',
   '在信息不对称且定价相同时，成本更低的劣质品会迅速占领市场，迫使优质品退出。',
   '为什么很多行业会出现“打着科技名义搞金融”的乱象？因为短期融资市场分不清真假研发。看懂它就能主动绕开劣币泛滥的浑水赛道。',
   '古代金属货币被剪边掺假；某些低价恶性内卷电商类目。'],
  ['tragedy_commons', '公地悲剧', 'econ', '人人都有权免费索取的资源，最终一定会被理性个体共同耗尽。',
   '当收益归个人、成本由全体分摊时，每个人追求自身利益最大化的理性选择，会合力摧毁公共池塘。',
   '过度弹窗广告毁掉平台生态、短视刷流量毁掉内容社区、恶性价格战毁掉全行业利润。',
   '过度捕捞导致渔场枯竭；早期无节制弹窗的门户网站衰落。'],
  ['jevons', '杰文斯悖论（超反直觉边角料！）', 'econ', '技术让某种资源的使用效率大幅提高后，它的总消耗量反而暴增！',
   '1865 年发现蒸汽机变省煤后，英国煤炭总消耗反而飙升——因为单价变便宜引爆了海量全新应用场景！',
   '理解 AI 时代的绝杀武器：大模型推理成本暴降 90%，绝不意味着算力需求会减少，反而会让 AI 渗透到每个角落、引爆十倍以上的总算力需求！',
   'LED 灯更省电但城市照明总耗电增加；算力降价反而引爆全球 GPU 需求。'],

  // 四、博弈论与军事战略 (8)
  ['prisoner', '囚徒困境', 'game', '每个人都做对自己最理性的选择，结果所有人一起输。',
   '缺乏信任与约束时，双方为了防备对方背叛而抢先背叛（如打价格战），导致集体陷入最差结局。',
   '看懂为什么竞争格局分散的行业总在打死磕价格战；而双寡头或高壁垒行业更容易形成默契共赢。',
   '美苏冷战军备竞赛；同质化外卖与网约车补贴大战。'],
  ['nash', '纳什均衡', 'game', '一种“谁先单方面改变策略，谁就吃亏”的稳定僵局。',
   '在多方博弈中，一旦所有参与者在对手策略给定下都已选出最优应对，系统就会锁死在这个均衡点。',
   '别轻易幻想某个内卷行业会靠“大家自觉涨价”变好——除非有巨头出清或法规介入打破旧均衡。',
   '同一条街上两家竞争奶茶店总是紧挨着开在街区正中央。'],
  ['zero_positive_sum', '零和 vs 正和博弈', 'game', '零和是我赢你必输的赌场；正和是一起把蛋糕做大的合作。',
   '零和博弈长期扣除手续费甚至变成负和；正和博弈通过分工与创新创造新价值，让所有参与者共同变富。',
   '短线互掏口袋的纯题材博弈是零和/负和；陪伴伟大企业成长、做真正帮用户省时间的产品是正和。',
   '期货短线对赌（零和） vs 人类科技进步与长期股权投资（正和）。'],
  ['signaling', '信号传递与破釜沉舟', 'game', '嘴上说啥都没用，愿意付出高昂“不可逆代价”的信号才可信。',
   '经济学信号理论：廉价承诺毫无价值，只有假冒者模仿不起的硬核成本（如巨额回购、创始人锁仓、学历/作品）才具说服力。',
   '看公司别听管理层画饼，看他自己是不是掏真金白银增持、研发是不是真投入；个人求职别只写简历，亮出真作品网站！',
   '项羽破釜沉舟断绝退路；孔雀极耗能量的华丽尾羽向配偶证明自身基因强壮。'],
  ['ooda', 'OODA 循环（空战神技）', 'game', '观察 → 调整 → 决策 → 行动：谁的迭代闭环更快，谁就碾压对手。',
   '美国空军战略家博伊德提出：对抗中胜负不取决于谁装备最贵，而取决于谁能更快完成感知、修正并切入对手的反应周期。',
   '学习与做 AI 产品同理——快速做出 v1.0、收集反馈、立刻迭代 v2.0，比闷头憋一年完美计划强一百倍。',
   'F-86 战斗机凭更优视野与操控灵活性在空战中战胜纸面参数更强的对手；敏捷产品迭代。'],
  ['lanchester', '兰彻斯特平方律（冷门军事）', 'game', '在现代远程火力对抗中，兵力优势按“平方”而非线性碾压对手！',
   '3 支步枪对阵 2 支步枪，战力比不是 3:2，而是 9:4！弱者绝不能把兵力平均分散，必须集中全部优势兵力打单点局部歼灭。',
   '个人资源有限时绝不要同时开 5 个副业或买 30 只股票——集中精力与筹码打透 1 个细分生态位或 3~5 家最懂的好公司。',
   '纳尔逊特拉法加海战切割敌舰队逐个击破；小团队聚焦单一垂直场景打败大厂边缘部门。'],
  ['chicken_game', '胆小鬼博弈与威慑', 'game', '两辆车迎面相撞，谁先打方向盘谁输，都不打一起死。',
   '边缘政策博弈中，表现出“我根本不在乎后果”的疯狂承诺反而可能逼退理性对手，但极易失控翻车。',
   '地缘政治冲突、行业恶性价格战常演变成胆小鬼博弈；投资者切忌重仓押注正在打“生死价格战”的企业，等打完剩赢家再看。',
   '古巴导弹危机；两家资本雄厚的巨头为了抢地盘同时巨亏烧钱。'],
  ['asymmetric_war', '不对称战争（以弱胜强）', 'game', '弱者按强者的规则打必死，唯有改换维度与打法才能反杀。',
   '游击战与颠覆式创新的核心：避开巨头最强的正面防线，利用巨头船大难掉头、不愿自我革命的弱点打侧翼。',
   '独立开发者别和大厂拼全功能大平台，专攻大厂看不上、嫌太小众但用户愿意直接付费的垂直痛点。',
   '拼多多早期避开一二线正面战场，从下沉市场与社交裂变实现反杀。'],

  // 五、心理与神经科学 (9)
  ['loss_aversion', '被剥夺超级反应（损失厌恶）', 'psych', '丢掉 100 元的痛苦，大约是捡到 100 元快乐的 2 倍。',
   '人对失去已拥有或即将拥有之物的剧烈痛苦反应，常驱使人做出极度非理性的死扛或豪赌。',
   '解释了为何散户总死扛变质烂股等“回本”，却对刚涨 10% 的伟大公司急着落袋为安。',
   '芒格《人类误判心理学》中最具破坏力的心理倾向之一。'],
  ['social_proof', '社会认同（从众心理）', 'psych', '越困惑、越焦虑，大脑越会自动模仿周围大多数人的动作。',
   '草原上跟着大部队跑能保命，但在市场里，当所有外行都在晒收益时，往往正是泡沫破裂前夜。',
   '人声鼎沸处先拉响警报；用独立价值锚和能力圈边界对抗群体狂热。',
   '牛市顶峰散户开户潮；全网焦虑营销的“AI 躺赚课”。'],
  ['confirm_bias', '确认偏见', 'psych', '大脑像偏心的律师，只搜集支持原有立场的证据、屏蔽反证。',
   '一旦公开立场或投入真金白银，大脑会自动过滤警告信号，直到彻底暴雷才如梦初醒。',
   '像达尔文一样，越看好一家公司或想法，越逼着自己写出 3 条“它会失败的最强理由”。',
   '重仓某股后只看唱多博主，拉黑一切理性看空分析。'],
  ['incentive', '激励机制（屁股决定脑袋）', 'psych', '永远别指望用道德说教，去对抗实打实的利益激励。',
   '芒格最推崇的第一法则：人们最终一定会沿着考核与奖励的方向行动，而非墙上的口号。',
   '看穿初级金融销售岗或伪科技高管的本质——先问“他靠什么拿提成”，就能瞬间看懂他的建议有没有偏见。',
   '联邦快递把按小时计薪改为按班次完成计薪，一夜解决夜班拖延。'],
  ['sunk_cost', '沉没成本谬误', 'psych', '泼出去的水收不回来，但人总为了“不浪费”继续往里倒水。',
   '理性决策只应面向未来收益，绝不该受过去已付出且不可追回的时间、金钱或面子绑架。',
   '买错的股票、消耗人的烂工作——问自己“如果今天重选，我还会选它吗？”，不会就果断转身。',
   '段永平“持有 = 买入”是对沉没成本最优雅的解药。'],
  ['lollapalooza', 'Lollapalooza 效应', 'psych', '当三四种心理倾向同向叠加，会引爆核弹级非理性狂热。',
   '权威背书 + 稀缺紧迫感 + 群体从众 + 贪婪奖励同时共振时，再聪明的人也会瞬间失智。',
   '几乎所有金融骗局与泡沫都是它的杰作：凡是“大咖站台 + 马上截止 + 大家都在抢”，直接逃跑。',
   '郁金香泡沫、拍卖会失控竞价、高端酒会高息理财暴雷局。'],
  ['dunning_kruger', '邓宁-克鲁格效应（愚昧之山）', 'psych', '懂得越少越自信，真正开始懂了反而变得极度谦卑。',
   '刚学一点皮毛的人容易站上“愚昧之山”以为自己天下无敌；深入后跌入“绝望之谷”才明白自己无知，之后才稳步爬向开悟之坡。',
   '当你觉得自己“懂的其实很少”时，恭喜——你已经安全走下了最危险的愚昧之山！',
   '刚看两天 K 线的新手敢满仓加杠杆，从业 30 年的大师反而如履薄冰。'],
  ['dopamine_rpe', '多巴胺奖赏预测误差（神经边角料）', 'psych', '多巴胺不是“快乐分子”，而是“期待不确定奖赏的渴望分子”！',
   '神经科学发现：稳定可预期的奖励很快让多巴胺平淡，而“随机、时有时无的间歇性大奖”会让大脑彻底上瘾。',
   '刷短视频、短线打板盯盘、抽盲盒之所以让人停不下来，全在利用随机奖赏机制收割你的注意力。远离频繁盯盘才能守住平常心。',
   '斯金纳箱里的随机掉粮按钮让鸽子疯狂啄击；老虎机与分时红绿闪烁。'],
  ['framing', '框架效应', 'psych', '同一件事换种说法，人的选择会 180 度大反转。',
   '说“手术存活率 90%”大家抢着做，说“死亡率 10%”大家吓得不敢做——大脑对表述包装极度敏感。',
   '听金融销售或广告话术时，自动把所有华丽包装翻译成最赤裸的底层数字与最坏情况。',
   '“95% 瘦肉”比“含 5% 脂肪”销量高得多；年化收益包装与真实扣除费用后的到手收益。'],

  // 六、生物与演化 (8)
  ['evolution', '物竞天择与适者生存', 'bio', '活下来的不是最强的，而是最能适应环境变化的物种。',
   '环境剧变时，过往辉煌毫无保护作用，唯有持续变异与适应新生态的个体才能延续基因。',
   'AI 重塑软件行业，死守旧技能的前端会被挤压，主动融合 AI 升级为产品创造者的人将迎来大爆发。',
   '微软转型云与 AI 重回巅峰；恐龙灭绝而小型哺乳动物崛起。'],
  ['niche', '生态位思维', 'bio', '别在红海里和狮子拼撕咬，去占领只属于你的独特生态位。',
   '物种靠错位竞争共存；在细分生态位做第一，远比在拥挤大众市场当第十活得滋润。',
   '用你的跨界组合（前端 + AI + 某细分领域洞察）占领一个小而美、大厂懒得弯腰捡的垂直生态位。',
   '长颈鹿吃树顶、羚羊吃草地；全球无数小而美的隐形冠军软件公司。'],
  ['red_queen', '红皇后效应', 'bio', '你必须拼命奔跑，才能仅仅停留在原地。',
   '当所有对手都在同质化疯狂内卷升级时，大家越来越累，却谁也没拉开相对差距。',
   '尽量避开“全行业拼命烧钱却没人赚钱”的红皇后泥潭（如纯代工、无壁垒价格战），寻找能跳出内卷的护城河。',
   '猎豹与羚羊的演化军备竞赛；传统重资产制造业不停买新设备仍微利。'],
  ['symbiosis', '共生 vs 寄生', 'bio', '伟大的商业是互利共生；靠吸干宿主赚钱的模式注定短命。',
   '互利共生让整个生态越做越大；过度榨取宿主的寄生者最终会连同宿主一起毁灭。',
   '段永平的“本分与用户导向”正是共生思维——让用户、员工、股东都受益，企业才能活五十年。',
   '苹果 App Store 成就全球开发者（共生） vs 伪科技割韭菜（寄生）。'],
  ['mutation', '小步突变与试错', 'bio', '大自然靠海量低成本微小变异，筛选出通往未来的进化路径。',
   '演化从不把整个物种押在一次孤注一掷的豪赌上，而是低成本多点试错、保留赢家、迅速剪枝。',
   '探索 AI 变现绝别辞职梭哈，用业余时间低成本快速做 MVP 小工具试水，有真实付费再重注。',
   '互联网 A/B 测试；独立开发者 12 个月上线 12 个小产品筛选爆款。'],
  ['path_dep', '路径依赖（马屁股决定火箭宽度）', 'bio', '一旦走上某条路，历史遗留的惯性会死死锁住未来的演化方向。',
   '早期偶然选择形成庞大配套生态后，即便后来出现更优方案，高昂的切换成本也会让世界继续沿用旧标准。',
   'QWERTY 键盘原本是为了防止打字机卡键减速设计的，却沿用至今；看懂路径依赖就能理解为何老牌生态极难被轻易颠覆。',
   '古罗马战车双马屁股宽度 → 铁轨标准距 → 航天飞机火箭助推器直径。'],
  ['hormesis', '毒物兴奋效应（适度压力）', 'bio', '极高剂量是剧毒，极低剂量的适度压力反而激活生命自愈力。',
   '生物学 Hormesis：完全温室呵护让人退化，毁灭性打击让人死亡，恰到好处的压力（锻炼、冷暴露、小挫败）让人进化。',
   '在投资初期用极小闲钱亲历一次 -20% 的波动（而非重仓腰斩），就是最完美的“心理疫苗”。',
   '疫苗接种激活免疫系统；举铁制造微小肌纤维撕裂促成增肌。'],
  ['convergent', '趋同演化（殊途同归）', 'bio', '完全不同祖先的物种，在相似环境压力下会长出几乎一样的身体结构。',
   '鲨鱼（鱼类）与海豚（哺乳类）血缘极远，却都在海洋阻力下演化出流线型身躯和背鳍——因为物理最优解只有一个。',
   '互联网巨头最后都长出“电商+广告+云+AI”相似形态；顶级投资大师（巴菲特、芒格、段永平）走到最后理念高度趋同，因为商业真理是相通的。',
   '蝙蝠、鸟类与昆虫各自独立演化出翅膀；全球顶级消费品公司都重视品牌与现金流。'],

  // 七、系统论与控制论 (8)
  ['feedback_loop', '正负反馈回路', 'system', '正反馈让强者滚雪球或加速崩盘，负反馈让系统保持稳态。',
   '输出重新成为输入构成回路：正反馈自我强化（飞轮/死亡螺旋），负反馈纠偏平衡（恒温器）。',
   '判断一家公司正处于“产品好→口碑好→研发更强”的正向飞轮，还是“砍研发→人才跑→产品更差”的死亡螺旋。',
   '亚马逊低价增长飞轮；人体血糖胰岛素负反馈调节。'],
  ['second_order', '二阶思维', 'system', '一阶思维只看“然后呢？”，二阶思维追问“那之后还会怎样？”。',
   '一阶思维人人都能想到（故无超额收益）；二阶思维穿透表象，看到行动引发的连锁反应与长期反噬。',
   '一阶：“偷换便宜豆子，这季度利润涨 30%！”二阶：“老客流失、口碑崩塌，半年后关门大吉。”',
   '微信过度商业化的二阶后果；政策刺激引发的滞后通胀。'],
  ['time_lag', '时间滞后效应', 'system', '今天种下的因，往往要等半年甚至三年后才结出果。',
   '复杂系统中行动与结果间存在延迟。像调洗澡水温，刚拧开关没热就猛拧，几秒后被烫伤。',
   '核心人才流失是领先指标，财报暴雷往往滞后 1~2 年；今天打磨的认知和健康习惯也需熬过滞后期。',
   '房地产开工到交房周期；企业研发削减到产品竞争力崩塌的滞后。'],
  ['emergence', '涌现现象', 'system', '整体大于部分之和——海量简单节点连接后，诞生全新高阶智慧。',
   '单个神经元无意识，单只蚂蚁不懂建筑，但百万个体按规则互联后会突然涌现出惊人的高级智能。',
   '把前端工程、投资理念、心理学、系统论跨界连接，大脑里就会涌现出单一学科绝对想不到的绝妙创意。',
   '大语言模型智能涌现；蚁群建筑；多元思维模型的跨界顿悟。'],
  ['bottleneck', '瓶颈理论（TOC 约束理论）', 'system', '整个系统的产出上限，永远取决于最窄的那一根瓶颈管道。',
   '在非瓶颈环节投入再多精力优化，对系统总产出的提升都是零；唯有拓宽当前核心瓶颈才能跃迁。',
   '做产品或个人成长时，先找卡住全局的唯一真瓶颈：是没找准痛点还是不敢发布，别在无关细枝上内耗。',
   '工厂产线优化；投资里“不懂不做”能堵住致命大亏这个最大漏桶。'],
  ['black_swan', '黑天鹅效应', 'system', '极小概率、事前不可预测、但一旦发生就彻底改写全局的事件。',
   '人类总拿过去 1000 天平稳经验外推未来（如感恩节前的火鸡），从而低估小概率毁灭冲击。',
   '别试图精准预测黑天鹅何时降临，而是确保自己的仓位和生活结构在任何黑天鹅来袭时都死不了。',
   '2008 金融危机、新冠疫情、生成式 AI 一夜颠覆传统外包行业。'],
  ['goodhart', '古德哈特定律（极犀利边角料！）', 'system', '当一个衡量指标变成考核目标时，它就不再是一个好指标。',
   '英国经济学家提出：一旦你用某个数字发奖金，所有人都会立刻开始钻空子“刷数字”，彻底背离初衷！',
   '看公司财报和职场乱象的照妖镜：用“代码行数”考核程序员就会写出垃圾代码；用“短期利润”考核店长就会偷换劣质豆子！',
   '殖民时期悬赏抓眼镜蛇结果有人专门养蛇领赏；高校唯论文数量论导致水论文泛滥。'],
  ['conway', '康威定律（程序员必懂神技）', 'system', '组织架构长什么样，它做出来的软件和产品就一定长什么样！',
   '1967 年提出：系统设计必然复制组织内部的沟通结构。4 个互相扯皮的部门做出的编译器一定有 4 个割裂阶段。',
   '作为前端工程师和投资者，你用一眼就能从一款产品的混乱菜单、割裂交互反推出这家公司内部派系林立、管理混乱！',
   '某些大厂 App 里塞满彼此打架的入口和重复功能，背后正是不同 VP 抢地盘的组织映射。'],

  // 八、历史与社会学 (8)
  ['kondratiev', '康波周期（长波技术周期）', 'history', '每 50~60 年由一次底层技术革命驱动的史诗级繁荣与洗牌。',
   '从蒸汽机、铁路电力、汽车石油、信息技术到今天的 AI 革命，每次康波都彻底重写财富分配格局。',
   '周金涛说“人生发财靠康波”。不必精准择时，但必须看清自己正站在 AI 新康波的起点，顺大势而为。',
   '1990s 互联网浪潮造就微软苹果；2020s 人工智能开启新一轮长波。'],
  ['thucydides', '修昔底德陷阱', 'history', '新崛起大国必然挑战守成大国，守成国因恐惧而反扑，极易引爆冲突。',
   '古希腊历史学家总结雅典与斯巴达之战的深层结构性张力，在商业巨头争霸与国际关系中反复上演。',
   '看懂全球供应链重构、科技制裁与商业巨头生态大战背后的结构必然性，投资配置时留足地缘安全冗余。',
   '雅典与斯巴达伯罗奔尼撒战争；历代技术新贵与传统霸主的生死战。'],
  ['malthus', '马尔萨斯陷阱', 'history', '技术若无质的突破，人口和竞争者增长总会把人均盈余吃回温饱线。',
   '工业革命前几千年，农业增产带来的富裕很快被人口暴增稀释，人类长期被锁在温饱陷阱里。',
   '商业里没有护城河的赛道同样陷入“商业马尔萨斯陷阱”——刚有点利润，无数新玩家涌入立刻把行业利润打回微利温饱线。',
   '工业革命前两千年全球人均 GDP 几乎一条水平线；无门槛街边小吃店的内卷。'],
  ['dunbar', '邓巴数字（150 人上限）', 'history', '受大脑新皮层体积限制，人类能维持稳定社交关系的上限约 150 人。',
   '超过 150 人，部落或公司就无法再靠熟人信任运转，必须引入官僚制度、层级和流程（熵增开始！）。',
   '解释了为什么很多创业公司一过 150 人就开始变味、效率暴跌；也提醒你精选真正值得深交的圈子。',
   '戈尔公司刻意把每座工厂规模控制在 150 人以内以保持惊人创新力。'],
  ['weak_ties', '弱连接优势（社交边角料神技！）', 'history', '真正改变命运的新机会，大多来自“点头之交”，而不是天天在一起的铁哥们！',
   '社会学家格兰诺维特发现：强连接（亲密好友）信息高度重合，而弱连接（不同圈子的泛泛之交）才是跨越信息茧房的桥梁！',
   '想拓展知识广度、寻找跨界机会或 AI 产品客户，多和不同行业的人保持温和的弱连接，价值远超在同温层抱团取暖。',
   '实证研究显示，大多数人找到跳槽好工作靠的都是平时联系不多的“弱连接”。'],
  ['broken_windows', '破窗效应', 'history', '一扇破窗如果不及时修好，很快整栋大楼的窗户都会被砸烂。',
   '环境中的微小失序会向所有人传递“这里没人管、破规矩没关系”的信号，迅速诱发大面积溃败。',
   '写代码容忍第一块屎山不管，半年后整个项目不可维护；企业容忍第一个不本分的捷径，文化很快全面腐化。',
   '纽约地铁大力清理涂鸦与逃票后，重罪率随之断崖式下降。'],
  ['matthew', '马太效应', 'history', '凡有的，还要加倍给他叫他多余；没有的，连他所有的也要夺过来。',
   '优势积累机制：早期的微小领先会带来更多流量、资本、人才与信任，进一步拉大与第二名的鸿沟。',
   '行业里尽量只买第一名（或极稳的双寡头），轻易别买“便宜的行业老五”；个人尽早打造可复用的公开作品资产。',
   '顶级学者论文引用滚雪球；头部互联网平台吸走全行业绝大部分流量。'],
  ['paradigm_shift', '范式转移（托马斯·库恩）', 'history', '科学和商业的巨变不是平滑改良，而是整套底层世界观的彻底推翻。',
   '旧范式里的老专家往往最难接受新范式（因为他们毕生声誉建立在旧体系上），新范式常由跨界者与新一代完成。',
   '从手写每一行代码到“AI 代理协作编程”就是典型的范式转移——主动拥抱新范式的人会瞬间跨越十年经验鸿沟。',
   '日心说取代地心说；智能手机取代功能机；大模型取代传统关键词搜索。'],

  // 九、哲学与逻辑学 (8)
  ['first_principles', '第一性原理', 'phil', '剥掉所有类比和惯例，一路追问到不可再分的底层基石事实。',
   '别因为“别人都这么做”就照搬，把问题拆到物理与逻辑最底层，再从零向上重新推导最优解。',
   '投资的第一性原理是“买股票就是买公司”；商业的第一性原理是“持续为用户创造不可替代的真实价值”。',
   '马斯克拆解电池与火箭原材料成本，把航天发射成本打到传统的十分之一。'],
  ['inversion', '逆向思考', 'phil', '反过来想，总是反过来想——先避开必死之路，剩下的就是坦途。',
   '正面求成功极难，倒过来问“怎样才能保证彻底失败？”答案清晰无比，把必败项列进不为清单即可。',
   '别总问怎么一年翻倍，先列“怎样一定会败光积蓄”（加杠杆、碰不懂、听消息、死扛烂股）并全部避开。',
   '芒格经典演讲《如何保证自己过上痛苦的生活》。'],
  ['circle_comp', '能力圈边界', 'phil', '承认无知不是弱点，清楚知道自己边界在哪里才是顶级智慧。',
   '在边界之内行动拥有极高确定性，跨出边界却以为自己懂，是一切惨重亏损的根源。',
   '大方把 99% 看不懂的热门概念扔进“太难了”文件筐，只在自己真正有体感的 1% 领域里挥棒。',
   '巴菲特几十年不碰不懂的早期科技股，看懂苹果消费属性后重仓大赚。'],
  ['occam', '奥卡姆剃刀', 'phil', '如无必要，勿增实体——越简单的解释往往越接近真相。',
   '当两个理论都能解释同一现象，假设更少、逻辑链条更短的那个通常更可靠；过度复杂常是在掩盖无知。',
   '如果一家公司要靠 50 页 PPT 和 20 个生造词才能勉强讲清怎么赚钱，直接划掉——好生意三句话就能讲透。',
   '段永平把投资大道浓缩为：商业模式 + 企业文化 + 合适价格。'],
  ['falsifiability', '证伪主义（波普尔）', 'phil', '永远找“如果我错了，会出现什么证据”，而不是只找证明我对的理由。',
   '科学理论的标志不是能被无数例子证实，而是能提出明确的可证伪条件——经得起反方炮火才暂时可信。',
   '看好一家公司时提前写好“证伪线”（如复购连跌两季、管理层不本分），触发即果断认错，绝不找借口。',
   '达尔文随身带小本子，第一时间专门记录所有反对自己进化论的证据。'],
  ['hanlon', '汉隆剃刀', 'phil', '能用愚蠢、疏忽或激励错位解释的事，就别急着归咎于阴谋。',
   '世界大多数混乱并非背后有神秘黑手精准操盘，而是源于认知局限、沟通失灵和组织熵增。',
   '远离股市里的“庄家阴谋论”和内幕故事，把精力专注在公开透明的企业基本面与人性规律上。',
   '很多产品做烂不是故意恶心用户，纯粹是管理层脱离一线、认知盲区所致。'],
  ['chesterton', '切斯特顿栅栏（极高段位边角料！）', 'phil', '在你彻底搞懂前人为什么在这里修这道栅栏之前，千万别急着拆掉它！',
   '许多看似笨拙、多余的传统规矩或老代码，背后往往藏着前人用血泪换来的防坑经验。贸然“改革”极易引爆旧灾难。',
   '接手老项目看到一段奇怪的防御代码别手痒乱删；看到某些看似保守的投资铁律（如绝不用杠杆），先搞懂它曾救过多少人的命。',
   '程序员删掉一段“看起来没用”的兼容代码导致线上崩盘；金融去监管引爆 2008 危机。'],
  ['map_territory', '地图不等于疆域', 'phil', '模型、财报、K线和理论都只是简化地图，绝不是真实鲜活的商业世界。',
   '地图因为省略了海量细节才有用，但若把地图当成真实大地，就会在地图没画出的悬崖处一脚踏空。',
   '财报数字是过去式的静态地图，真实世界的用户口碑、店里客流、员工士气才是鲜活疆域——永远要结合一手体感验证数字。',
   '按导航开车冲进湖里；只看低 PE 财务指标买进正在被时代淘汰的烂公司。'],

  // 十、法学、治理与制度 (7)
  ['agency_problem', '委托-代理问题', 'law', '替别人管钱和管公司的人，天然不会像花自己钱一样心疼。',
   '所有权（股东）与经营权（职业经理人）分离后，若缺乏监督与利益绑定，代理人极易为了个人权力、高薪和虚荣损害股东利益。',
   '看公司必看管理层自己是不是大股东、有没有把个人身家和公司长期利益绑在一起；警惕只顾给自己发天价期权的高管。',
   '上市公司大肆高溢价并购做大规模（方便高管涨薪），却毁灭了股东价值。'],
  ['coase', '产权明晰（科斯定理）', 'law', '只要产权清晰、交易成本够低，市场自己就能协商出高效结果。',
   '诺贝尔经济学奖核心洞见：很多扯皮、推诿和低效，根源不是人品坏，而是“到底归谁所有、谁来担责”界定不清。',
   '合伙创业、家庭财务、公司项目分工，务必在情绪最好时把权责利白纸黑字划清，能避开 90% 的反目成仇。',
   '清晰界定土地与知识产权后，人类创造财富的动力瞬间爆发。'],
  ['checks_balances', '程序正义与权力制衡', 'law', '再圣明的人也经不起不受约束的绝对权力，好制度靠制衡而非靠圣人。',
   '好结果固然重要，但透明、可复核的程序与互相制约的机制，才是防止系统走向失控和腐败的长期保障。',
   '公司治理看有没有独立监督、创始人是不是一言堂乱拍脑袋；个人投资也要用“白纸黑字的纪律流程”制衡冲动的自己。',
   '现代公司董事会/审计委员会制度；关键资金操作的双人复核机制。'],
  ['incentive_compat', '激励相容（制度设计巅峰）', 'law', '最高明的规则，是让每个人为自己谋私利时，恰好也帮集体把事做对！',
   '赫维茨机制设计理论：如果规则要求大家“大公无私”才能运转，它迟早崩溃；激励相容让自私的人性自动推着系统向善。',
   '分蛋糕经典算法“一人切蛋糕、另一人先选”——切的人为了自己不吃亏，必然拼命切得绝对公平！',
   '合伙人长期股权锁定（帮股东赚大钱自己才暴富）；开源社区声誉激励。'],
  ['incomplete_contract', '契约不完备性', 'law', '再厚的合同也写不尽未来所有意外，最终靠“剩余控制权”和人品兜底。',
   '未来充满未知，任何商业合同都必然有漏洞和模糊地带。当意外发生时，跟什么样的人合作比合同多厚更重要。',
   '巴菲特说“你无法和一个坏人达成一笔好交易”——选公司和选合伙人，正直本分（文化）永远是一票否决项。',
   '合作顺风时皆大欢喜，遇到行业寒冬才看出合伙人的人品底色。'],
  ['moral_hazard', '逆向选择与道德风险', 'law', '买了全险的人开车更莽（道德风险）；只有最想骗保的人最爱买险（逆向选择）。',
   '信息不对称下的两大顽疾：事前劣质者更积极参与交易（逆向选择），事后成本由别人兜底导致行为放纵（道德风险）。',
   '看懂“高息保本理财”为何专坑老实人，以及为什么金融危机中“大而不能倒”的银行敢疯狂加杠杆赌博。',
   '二手车柠檬市场里好车卖不出高价退出，只剩问题车；次贷危机中把烂债打包卖给别人。'],
  ['reg_arbitrage', '监管套利（金融边角料）', 'law', '专门钻法律和监管缝隙赚快钱的生意，政策一补洞立刻团灭。',
   '利用不同地区、不同牌照或新旧法规之间的灰色地带获取暴利，本质上不是创造了真实社会价值。',
   '投资排雷极好用：如果一家公司的超高利润高度依赖政策漏洞、灰色补贴或监管空白，绝不能当长期复利资产拿十年。',
   '早年野蛮生长的 P2P 网贷平台；各种打擦边球的伪金融套壳公司。'],

  // 十一、传播、叙事与美学 (7)
  ['meme', '模因（Meme 文化基因）', 'media', '像生物基因一样在人脑间自我复制、变异和传播的思想病毒。',
   '道金斯提出：口号、审美、段子、品牌符号都是文化基因，情绪共鸣越强、越易复述的模因传播速度越快。',
   '顶级消费品牌（如“怕上火喝王老吉”“Just Do It”）和爆款产品都成功在大脑里种下了极强的心智模因。',
   '比特币“数字黄金”的全球共识模因；病毒式传播的开源项目与梗文化。'],
  ['peak_end', '峰终定律（诺贝尔奖体验神技）', 'media', '人对一段体验的记忆，不取决于平均分，而取决于“最高峰”和“结尾”！',
   '心理学家卡尼曼发现：人们事后评价一次旅行、一款软件或一家餐厅，大脑几乎只记住最惊艳（或最糟）的一刻以及结束时的感受。',
   '前端做产品体验的超级秘籍：资源有限时别追求处处 80 分平庸，务必把核心交互爽点（峰值）和收尾反馈（终值）打磨到 100 分！',
   '宜家逛完出口处 1 元极致性价比冰淇淋；亚朵酒店离店时递上的一瓶温矿泉水。'],
  ['social_currency', '稀缺与社会货币', 'media', '人们炫耀和分享某样东西，是因为它能让自己看起来更聪明、更酷、更有品位。',
   '好产品不仅解决功能痛点，还能成为用户的“社交名片”（社会货币），从而驱动用户自发免费为你裂变传播。',
   '苹果、茅台、始祖鸟之所以拥有惊人溢价，很大一部分卖的不是硬件或酒精，而是无可替代的社会货币价值。',
   '朋友圈晒精致知识网站、晒独特小众好物；高端白酒的宴请社交属性。'],
  ['narrative_econ', '叙事经济学（希勒）', 'media', '宏大而动人的故事，本身就能像病毒一样改变亿万人的买卖行为！',
   '诺贝尔奖得主罗伯特·希勒指出：经济波动和资产泡沫不仅由冰冷数字驱动，更由极具感染力的“时代叙事”驱动。',
   '既要听懂当下市场正在流行什么宏大叙事（如 AI 革命、新能源），更要保持清醒分清“有业绩支撑的真叙事”和“纯画大饼的假叙事”。',
   '2000 年互联网泡沫“点击率取代利润”的狂热叙事；历次科技浪潮的估值过山车。'],
  ['golden_circle', '黄金圈法则（Why-How-What）', 'media', '平庸者从“做什么”讲起，伟大品牌和领袖从“为什么做”讲起。',
   '西蒙·斯涅克发现：大脑边缘系统管情绪和决策，先打动“为什么（信念与初心）”，再讲“怎么做”和“是什么”，号召力呈指数级提升。',
   '苹果不先说“我们造参数多高的电脑”，而是说“我们挑战现状、为非同凡想的人赋能”；做产品与自我表达同样如此。',
   '苹果 Think Different 战役；马丁·路德·金说的是“我有一个梦想”，而不是“我有一个计划”。'],
  ['least_resistance', '最小阻力路径', 'media', '水流、电流和人类行为，永远自动沿着最省力、摩擦力最小的路径流动。',
   '想让用户用你的产品、或让自己养成好习惯，靠意志力死扛必败，核心是把正确行为的摩擦力降到零、把坏习惯的阻力拉满！',
   '网站做成打开即用纯黑护眼、一键复制笔记，就是降低学习阻力；卸载盯盘软件、把手机放客厅，就是给坏习惯增加阻力。',
   '亚马逊一键下单专利；把健身装备直接摆在卧室门口。'],
  ['gestalt', '格式塔美学（整体感知）', 'media', '大脑天生渴望秩序——接近、相似、对齐和留白，瞬间决定高级感。',
   '格式塔心理学揭示了人类视觉如何自动把零散元素分组理解。杂乱消耗认知带宽，优雅的留白与秩序让人瞬间产生信任感。',
   '作为前端工程师的超级武器：好审美本身就是护城河！同样的功能，拥有清晰视觉层级与克制留白的产品，用户天然觉得更专业、更值钱。',
   '苹果工业设计与 Stripe/Linear 极具秩序感的极简网页美学。'],

  // 十二、AI、计算与信息论 (8)
  ['info_entropy', '信噪比与信息降噪', 'ai', '信息越多不等于认知越高，过滤 99% 的噪音才能听见 1% 的信号。',
   '高频波动的快讯、情绪化热搜大多是高耗能噪音，反而会破坏深度思考与长期判断力。',
   '主动戒掉 5 分钟盯盘与焦虑信息流，把注意力留给能穿越十年的经典原著、年报和一手实践。',
   '巴菲特远离华尔街喧嚣，常年待在安静的奥马哈读财报与传记。'],
  ['shannon_entropy', '香农信息熵（信息论基石）', 'ai', '越出人意料的事信息量越大；天天重复的废话信息量为零。',
   '信息论之父香农把“信息”量化为“消除不确定性的程度”。太阳明天从东边升起概率 100%，说一万遍信息量也是 0；反常识的真知才含金量爆棚。',
   '判断一篇文章、一条新闻或一次对话值不值得花时间：它有没有打破你的原有盲区、消除你的关键不确定性？没有就果断划走！',
   '数据无损压缩极限；真正高质量的复盘永远聚焦在“让我意外和打脸的地方”。'],
  ['ai_flywheel', '算力与数据飞轮', 'ai', '更多用户 → 更多专有场景数据 → 更聪明的系统 → 吸引更多用户。',
   '通用大模型能力正逐渐水电化（越来越便宜），真正的护城河将向“专有场景数据 + 深度工作流嵌入 + 分发渠道”转移。',
   '识别真假 AI 公司：纯调 API 换壳软件极易被上游碾压；深度绑定工作流且不断沉淀专有数据的产品才有护城河。',
   '特斯拉海量真实路测数据训练自动驾驶；深度嵌入办公生态的 AI 助手。'],
  ['agent_leverage', 'AI 时代个人杠杆', 'ai', '广度决定你问出什么问题，AI 帮你把每个问题瞬间挖到专家深度。',
   'AI 把局部执行和记忆成本降到近乎为零；人的核心价值跃迁为“定义问题 + 跨界连接 + 审美与信用把关”。',
   '前端工程师 + AI 编程 + 百大跨学科认知 = 超级个体，一个人就能走完想法、设计、开发到上线迭代的全闭环。',
   '此刻你正在用 AI 共创并持续生长自己的个人认知实验室网站。'],
  ['attention_econ', '注意力经济', 'ai', '当信息极度过剩，世界上最稀缺的货币就是人的清醒注意力。',
   '赫伯特·西蒙指出：“信息的丰富造成了注意力的贫乏。”所有互联网平台争夺的终极战场都是你的时间。',
   '看懂顶级互联网巨头的印钞逻辑，更要像保护存款一样保护自己的注意力不被廉价多巴胺收割。',
   '抖音、微信、YouTube 的核心商业底盘都是数十亿人的日均使用时长。'],
  ['moore_scaling', '摩尔定律与缩放法则（Scaling Law）', 'ai', '算力每 18~24 个月翻倍，规模越大智能越强——站在指数趋势这边。',
   '从芯片晶体管密度到 AI 大模型算力数据规模，指数级技术进步会不断把昨天“绝对不可能”的事变成明天廉价标配。',
   '做长期规划时千万别用线性思维低估 5 年后的 AI 能力；顺着算力暴降与智能暴涨的方向布局，别站在指数巨轮前面螳臂当车。',
   '今天手机算力远超阿波罗登月电脑；AI 编程能力两年内的指数跃迁。'],
  ['explore_exploit', '探索与利用权衡（多臂老虎机算法）', 'ai', '年轻时多“探索”尝新找宝藏，找到好矿后再集中火力“利用”深挖！',
   '计算机强化学习经典难题：一直“利用”已知最好的选项会错过真正的大宝藏；一直“探索”新选项却永远没法收获复利。最优解是早期高比例探索，随时间推移逐步转向利用。',
   '完美契合你当下状态：趁没大资金下场、精力充沛时，广泛涉猎百大跨学科知识（高探索）；等看透 3~5 个顶级方向后，再用十年重仓深耕（高利用）！',
   '推荐算法总给你推 80% 爱看的内容 + 20% 全新领域试探；人生早期跨界试错与后期深耕。'],
  ['alignment', '算法黑箱与对齐问题', 'ai', 'AI 或系统极其强大，但如果它的目标和你真正的利益没有“对齐”，越聪明越危险！',
   '就像“回形针最大化器”思想实验：如果只给超级 AI 下达“造尽可能多的回形针”，它可能会把全地球资源全毁掉拿去造回形针。',
   '不仅适用于 AI 安全，更适用于看公司和用工具：永远问一句“这个算法、平台或顾问的底层目标，和我的长期利益真的对齐吗？”',
   '短视频推荐算法的目标是“让你停不下来”而非“让你成长”；对齐不良的理财推荐。']
];

const KG_NODES = RAW_KG_NODES.map(([id, name, domain, tagline, principle, mapping, example]) => ({
  id, name, domain, tagline, principle, mapping, example
}));

// 250+ 条高密度跨学科关联连线（编织以“投资与财富”为独立核心大类的超级认知网络）
const KG_EDGES = [
  // 投资与财富独立大类跨界桥梁
  ['dcf_value', 'owner_earnings'], ['dcf_value', 'margin_safety'], ['dcf_value', 'compounding'], ['dcf_value', 'first_principles'],
  ['margin_safety', 'redundancy'], ['margin_safety', 'mr_market'], ['margin_safety', 'asymmetry'], ['margin_safety', 'fat_pitch'],
  ['mr_market', 'social_proof'], ['mr_market', 'narrative_econ'], ['mr_market', 'mean_reversion'], ['mr_market', 'vol_vs_risk'],
  ['value_trap', 'moat'], ['value_trap', 'map_territory'], ['value_trap', 'entropy'], ['value_trap', 'gresham'],
  ['owner_earnings', 'moat'], ['owner_earnings', 'capital_alloc'], ['owner_earnings', 'scale_econ'],
  ['asset_alloc', 'kelly'], ['asset_alloc', 'antifragile'], ['asset_alloc', 'redundancy'], ['asset_alloc', 'black_swan'],
  ['vol_vs_risk', 'ergodicity'], ['vol_vs_risk', 'loss_aversion'], ['vol_vs_risk', 'hormesis'],
  ['fat_pitch', 'circle_comp'], ['fat_pitch', 'opp_cost'], ['fat_pitch', 'inversion'],
  ['capital_alloc', 'compounding'], ['capital_alloc', 'agency_problem'], ['capital_alloc', 'incentive_compat'], ['capital_alloc', 'feedback_loop'],
  ['liquidity_mismatch', 'leverage'], ['liquidity_mismatch', 'ergodicity'], ['liquidity_mismatch', 'time_lag'], ['liquidity_mismatch', 'black_swan'],

  // 数学概率跨界桥梁
  ['compounding', 'critical_mass'], ['compounding', 'feedback_loop'], ['compounding', 'redundancy'],
  ['compounding', 'time_lag'], ['compounding', 'asymmetry'], ['compounding', 'moat'], ['compounding', 'kelly'],
  ['power_law', 'network_effect'], ['power_law', 'scale_econ'], ['power_law', 'matthew'], ['power_law', 'black_swan'],
  ['bayesian', 'falsifiability'], ['bayesian', 'confirm_bias'], ['bayesian', 'ooda'], ['bayesian', 'shannon_entropy'],
  ['mean_reversion', 'supply_cycle'], ['mean_reversion', 'law_large_num'], ['mean_reversion', 'narrative_econ'],
  ['asymmetry', 'antifragile'], ['asymmetry', 'mutation'], ['asymmetry', 'redundancy'], ['asymmetry', 'asymmetric_war'],
  ['kelly', 'ergodicity'], ['kelly', 'redundancy'], ['kelly', 'leverage'], ['kelly', 'lanchester'],
  ['ergodicity', 'black_swan'], ['ergodicity', 'inversion'], ['ergodicity', 'antifragile'],
  ['simpson', 'map_territory'], ['simpson', 'survivorship'], ['simpson', 'framing'],
  ['survivorship', 'confirm_bias'], ['survivorship', 'law_large_num'], ['survivorship', 'narrative_econ'],

  // 物理工程跨界桥梁
  ['critical_mass', 'network_effect'], ['critical_mass', 'emergence'], ['critical_mass', 'catalyst'], ['critical_mass', 'paradigm_shift'],
  ['redundancy', 'black_swan'], ['redundancy', 'antifragile'], ['redundancy', 'circle_comp'], ['redundancy', 'chesterton'],
  ['leverage', 'scale_econ'], ['leverage', 'agent_leverage'], ['leverage', 'black_swan'], ['leverage', 'moore_scaling'],
  ['entropy', 'red_queen'], ['entropy', 'moat'], ['entropy', 'evolution'], ['entropy', 'broken_windows'], ['entropy', 'dunbar'],
  ['inertia', 'moat'], ['inertia', 'sunk_cost'], ['inertia', 'path_dep'], ['inertia', 'least_resistance'],
  ['antifragile', 'evolution'], ['antifragile', 'hormesis'], ['antifragile', 'black_swan'],
  ['resonance', 'lollapalooza'], ['resonance', 'meme'], ['resonance', 'kondratiev'],
  ['fatigue_limit', 'time_lag'], ['fatigue_limit', 'broken_windows'], ['fatigue_limit', 'entropy'],
  ['catalyst', 'agent_leverage'], ['catalyst', 'paradigm_shift'],

  // 商业经济跨界桥梁
  ['opp_cost', 'comp_adv'], ['opp_cost', 'sunk_cost'], ['opp_cost', 'circle_comp'], ['opp_cost', 'explore_exploit'],
  ['moat', 'network_effect'], ['moat', 'scale_econ'], ['moat', 'symbiosis'], ['moat', 'ai_flywheel'], ['moat', 'social_currency'],
  ['network_effect', 'feedback_loop'], ['network_effect', 'attention_econ'], ['network_effect', 'matthew'], ['network_effect', 'path_dep'],
  ['scale_econ', 'ai_flywheel'], ['scale_econ', 'moore_scaling'], ['scale_econ', 'lanchester'],
  ['comp_adv', 'niche'], ['comp_adv', 'agent_leverage'], ['comp_adv', 'coase'],
  ['diminishing', 'bottleneck'], ['diminishing', 'second_order'], ['diminishing', 'peak_end'],
  ['supply_cycle', 'time_lag'], ['supply_cycle', 'second_order'], ['supply_cycle', 'malthus'], ['supply_cycle', 'prisoner'],
  ['gresham', 'moral_hazard'], ['gresham', 'incentive'], ['gresham', 'signaling'],
  ['tragedy_commons', 'prisoner'], ['tragedy_commons', 'coase'], ['tragedy_commons', 'malthus'],
  ['jevons', 'moore_scaling'], ['jevons', 'second_order'], ['jevons', 'ai_flywheel'], ['jevons', 'supply_cycle'],

  // 博弈与战略跨界桥梁
  ['prisoner', 'nash'], ['prisoner', 'zero_positive_sum'], ['prisoner', 'incentive_compat'],
  ['nash', 'red_queen'], ['nash', 'chicken_game'], ['nash', 'checks_balances'],
  ['zero_positive_sum', 'symbiosis'], ['zero_positive_sum', 'comp_adv'], ['zero_positive_sum', 'coase'],
  ['signaling', 'social_currency'], ['signaling', 'incentive'], ['signaling', 'incomplete_contract'],
  ['ooda', 'feedback_loop'], ['ooda', 'mutation'], ['ooda', 'explore_exploit'],
  ['lanchester', 'niche'], ['lanchester', 'asymmetric_war'], ['lanchester', 'bottleneck'],
  ['chicken_game', 'thucydides'], ['chicken_game', 'loss_aversion'],
  ['asymmetric_war', 'niche'], ['asymmetric_war', 'paradigm_shift'], ['asymmetric_war', 'leverage'],

  // 心理与神经跨界桥梁
  ['loss_aversion', 'sunk_cost'], ['loss_aversion', 'lollapalooza'], ['loss_aversion', 'framing'],
  ['social_proof', 'lollapalooza'], ['social_proof', 'attention_econ'], ['social_proof', 'meme'], ['social_proof', 'narrative_econ'],
  ['confirm_bias', 'falsifiability'], ['confirm_bias', 'lollapalooza'], ['confirm_bias', 'dunning_kruger'],
  ['incentive', 'agency_problem'], ['incentive', 'incentive_compat'], ['incentive', 'goodhart'], ['incentive', 'hanlon'], ['incentive', 'alignment'],
  ['sunk_cost', 'path_dep'], ['sunk_cost', 'inversion'],
  ['lollapalooza', 'emergence'], ['lollapalooza', 'narrative_econ'],
  ['dunning_kruger', 'circle_comp'], ['dunning_kruger', 'bayesian'],
  ['dopamine_rpe', 'attention_econ'], ['dopamine_rpe', 'least_resistance'], ['dopamine_rpe', 'alignment'],
  ['framing', 'narrative_econ'], ['framing', 'golden_circle'], ['framing', 'peak_end'],

  // 生物演化跨界桥梁
  ['evolution', 'niche'], ['evolution', 'mutation'], ['evolution', 'red_queen'], ['evolution', 'convergent'],
  ['niche', 'circle_comp'], ['niche', 'explore_exploit'],
  ['red_queen', 'malthus'], ['symbiosis', 'incomplete_contract'], ['symbiosis', 'golden_circle'],
  ['mutation', 'explore_exploit'], ['path_dep', 'chesterton'], ['path_dep', 'conway'],
  ['hormesis', 'redundancy'], ['convergent', 'first_principles'], ['convergent', 'moat'],

  // 系统论、历史与哲学跨界桥梁
  ['feedback_loop', 'ai_flywheel'], ['feedback_loop', 'matthew'], ['feedback_loop', 'time_lag'],
  ['second_order', 'inversion'], ['second_order', 'goodhart'], ['second_order', 'time_lag'],
  ['emergence', 'agent_leverage'], ['emergence', 'meme'],
  ['bottleneck', 'occam'], ['bottleneck', 'conway'],
  ['goodhart', 'agency_problem'], ['goodhart', 'alignment'], ['goodhart', 'reg_arbitrage'],
  ['conway', 'dunbar'], ['conway', 'coase'], ['conway', 'gestalt'],
  ['kondratiev', 'paradigm_shift'], ['kondratiev', 'moore_scaling'], ['kondratiev', 'thucydides'],
  ['dunbar', 'weak_ties'], ['dunbar', 'checks_balances'],
  ['weak_ties', 'explore_exploit'], ['weak_ties', 'meme'], ['weak_ties', 'social_currency'],
  ['broken_windows', 'checks_balances'], ['matthew', 'power_law'],
  ['first_principles', 'occam'], ['first_principles', 'inversion'], ['first_principles', 'map_territory'],
  ['inversion', 'circle_comp'], ['inversion', 'falsifiability'], ['inversion', 'chesterton'],
  ['occam', 'info_entropy'], ['occam', 'gestalt'], ['occam', 'least_resistance'],
  ['map_territory', 'shannon_entropy'], ['map_territory', 'incomplete_contract'],

  // 法学、传播与 AI 跨界桥梁
  ['agency_problem', 'checks_balances'], ['agency_problem', 'moral_hazard'], ['agency_problem', 'alignment'],
  ['coase', 'incomplete_contract'], ['moral_hazard', 'reg_arbitrage'], ['moral_hazard', 'ergodicity'],
  ['meme', 'narrative_econ'], ['meme', 'golden_circle'], ['peak_end', 'gestalt'],
  ['info_entropy', 'shannon_entropy'], ['info_entropy', 'attention_econ'],
  ['ai_flywheel', 'agent_leverage'], ['ai_flywheel', 'moore_scaling'],
  ['agent_leverage', 'explore_exploit'], ['alignment', 'checks_balances']
];

// ==================== 星图引擎状态 ====================
let kgExplored = new Set();
let kgState = {
  nodes: [],
  selectedId: 'compounding',
  hoverId: null,
  activeDomain: 'all',
  searchQuery: '',
  mode: 'graph', // 'graph' | 'wall'
  panX: 0,
  panY: 0,
  zoom: 0.72,
  draggingNode: null,
  isPanning: false,
  lastMouseX: 0,
  lastMouseY: 0,
  initialized: false
};

function loadKgExplored() {
  try {
    const raw = localStorage.getItem(KG_STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) kgExplored = new Set(arr);
    }
  } catch {
    // 忽略异常
  }
}

function saveKgExplored() {
  try {
    localStorage.setItem(KG_STORAGE_KEY, JSON.stringify([...kgExplored]));
  } catch {
    // 忽略异常
  }
}

// 构建 12 大星系 100 节点稳定拓扑布局
function buildKgLayout() {
  const domainKeys = Object.keys(KG_DOMAINS);
  const byDomain = {};
  domainKeys.forEach(k => { byDomain[k] = []; });
  KG_NODES.forEach(n => byDomain[n.domain].push(n));

  const nodes = [];
  const galaxyRadius = 410;

  domainKeys.forEach((dKey, dIdx) => {
    const baseAngle = (dIdx / domainKeys.length) * Math.PI * 2 - Math.PI / 2;
    const gx = Math.cos(baseAngle) * galaxyRadius;
    const gy = Math.sin(baseAngle) * galaxyRadius;
    const list = byDomain[dKey];
    list.forEach((item, i) => {
      const ring = Math.floor(i / 4);
      const subAngle = baseAngle + ((i - (list.length - 1) / 2) * 0.44);
      const subR = 54 + ring * 52 + (i % 2) * 26;
      nodes.push({
        ...item,
        x: gx + Math.cos(subAngle) * subR,
        y: gy + Math.sin(subAngle) * subR,
        vx: 0,
        vy: 0,
        degree: 0
      });
    });
  });

  const nodeMap = new Map(nodes.map(n => [n.id, n]));
  KG_EDGES.forEach(([a, b]) => {
    const na = nodeMap.get(a);
    const nb = nodeMap.get(b);
    if (na && nb) {
      na.degree += 1;
      nb.degree += 1;
    }
  });

  // 90 步快速稳定力导向，保持 12 星系分明、节点不重叠
  for (let step = 0; step < 90; step++) {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const minDist = a.domain === b.domain ? 72 : 90;
        if (dist < minDist * 2.1) {
          const force = (minDist * minDist) / (dist * dist) * 0.45;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          a.vx -= fx; a.vy -= fy;
          b.vx += fx; b.vy += fy;
        }
      }
    }
    KG_EDGES.forEach(([idA, idB]) => {
      const a = nodeMap.get(idA), b = nodeMap.get(idB);
      if (!a || !b) return;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const ideal = a.domain === b.domain ? 95 : 270;
      const f = (dist - ideal) * 0.0028;
      a.vx += (dx / dist) * f;
      a.vy += (dy / dist) * f;
      b.vx -= (dx / dist) * f;
      b.vy -= (dy / dist) * f;
    });
    nodes.forEach(n => {
      n.vx -= n.x * 0.0014;
      n.vy -= n.y * 0.0014;
      n.vx *= 0.8;
      n.vy *= 0.8;
      n.x += n.vx;
      n.y += n.vy;
    });
  }

  kgState.nodes = nodes;
}

function getNeighborSet(nodeId) {
  const set = new Set();
  if (!nodeId) return set;
  set.add(nodeId);
  KG_EDGES.forEach(([a, b]) => {
    if (a === nodeId) set.add(b);
    if (b === nodeId) set.add(a);
  });
  return set;
}

function isNodeMatchingFilter(node) {
  const domainOk = kgState.activeDomain === 'all' || node.domain === kgState.activeDomain;
  const q = kgState.searchQuery.trim().toLowerCase();
  if (!q) return domainOk;
  const hay = `${node.name} ${node.tagline} ${node.principle} ${node.mapping} ${node.example} ${KG_DOMAINS[node.domain].label}`.toLowerCase();
  return domainOk && hay.includes(q);
}

// ==================== Canvas 复杂星图绘制 ====================
function drawKnowledgeGraph() {
  const canvas = document.getElementById('kgCanvas');
  if (!canvas || kgState.mode !== 'graph') return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const dpr = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
  }

  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(dpr, dpr);

  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  ctx.fillStyle = isDark ? '#040404' : '#FAF6EE';
  ctx.fillRect(0, 0, rect.width, rect.height);

  // 背景星点坐标
  ctx.fillStyle = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(27,67,50,0.05)';
  const gridStep = 40;
  for (let gx = ((kgState.panX % gridStep) + gridStep) % gridStep; gx < rect.width; gx += gridStep) {
    for (let gy = ((kgState.panY % gridStep) + gridStep) % gridStep; gy < rect.height; gy += gridStep) {
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
  }

  const cx = rect.width / 2 + kgState.panX;
  const cy = rect.height / 2 + kgState.panY;
  ctx.translate(cx, cy);
  ctx.scale(kgState.zoom, kgState.zoom);

  const nodeMap = new Map(kgState.nodes.map(n => [n.id, n]));
  const focusId = kgState.hoverId || kgState.selectedId;
  const neighbors = getNeighborSet(focusId);
  const hasFilter = kgState.activeDomain !== 'all' || kgState.searchQuery.trim() !== '';

  // 1. 连线
  KG_EDGES.forEach(([idA, idB]) => {
    const a = nodeMap.get(idA);
    const b = nodeMap.get(idB);
    if (!a || !b) return;
    const aMatch = isNodeMatchingFilter(a);
    const bMatch = isNodeMatchingFilter(b);
    const isHighlight = focusId && (idA === focusId || idB === focusId);

    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);

    if (isHighlight) {
      const fNode = nodeMap.get(focusId);
      const domColor = isDark ? KG_DOMAINS[fNode.domain].color : KG_DOMAINS[fNode.domain].lightColor;
      ctx.strokeStyle = domColor;
      ctx.globalAlpha = 0.88;
      ctx.lineWidth = 2.2;
    } else if (hasFilter && (!aMatch || !bMatch)) {
      ctx.strokeStyle = isDark ? '#1D1D1D' : '#E2DACD';
      ctx.globalAlpha = 0.08;
      ctx.lineWidth = 0.7;
    } else {
      ctx.strokeStyle = isDark ? '#353D39' : '#C8BFAE';
      ctx.globalAlpha = focusId ? 0.12 : 0.3;
      ctx.lineWidth = 0.9;
    }
    ctx.stroke();
  });

  ctx.globalAlpha = 1;

  // 2. 节点
  kgState.nodes.forEach(node => {
    const dom = KG_DOMAINS[node.domain];
    const color = isDark ? dom.color : dom.lightColor;
    const isSelected = node.id === kgState.selectedId;
    const isHover = node.id === kgState.hoverId;
    const isNeighbor = neighbors.has(node.id);
    const isMatch = isNodeMatchingFilter(node);
    const isExplored = kgExplored.has(node.id);

    const radius = 6 + Math.min(7, node.degree * 0.95) + (isSelected ? 3.5 : 0);
    let alpha = 1;
    if (hasFilter && !isMatch) alpha = 0.1;
    else if (focusId && !isNeighbor) alpha = 0.22;

    ctx.save();
    ctx.globalAlpha = alpha;

    if (isSelected || isHover) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius + 8, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha * 0.24;
      ctx.fill();
      ctx.globalAlpha = alpha;
    }

    if (isExplored) {
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius + 3.2, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? '#E0B276' : '#C5935B';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();

    if (isSelected) {
      ctx.strokeStyle = isDark ? '#FFFFFF' : '#000000';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // 缩放较大或被聚焦/筛选时清晰显示文字，避免 100 节点缩小时文字糊成一团
    const showLabel = isSelected || isHover || isNeighbor || kgState.zoom >= 0.68 || (hasFilter && isMatch);
    if (showLabel) {
      const shortName = node.name.split('（')[0];
      ctx.font = `${isSelected || isHover ? '700 13px' : '500 11px'} -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = isDark ? '#EAECEB' : '#1F2421';
      ctx.fillText(shortName, node.x, node.y + radius + 14);
    }
    ctx.restore();
  });

  ctx.restore();
}

function screenToWorld(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const sx = clientX - rect.left;
  const sy = clientY - rect.top;
  return {
    x: (sx - rect.width / 2 - kgState.panX) / kgState.zoom,
    y: (sy - rect.height / 2 - kgState.panY) / kgState.zoom
  };
}

function findNodeAt(wx, wy) {
  for (let i = kgState.nodes.length - 1; i >= 0; i--) {
    const n = kgState.nodes[i];
    const r = 13 + Math.min(7, n.degree * 0.95);
    if (Math.hypot(wx - n.x, wy - n.y) <= r) return n;
  }
  return null;
}

// ==================== 右侧 30 秒速读卡片 ====================
function renderKgDetail(nodeId) {
  const panel = document.getElementById('kgDetailPanel');
  if (!panel) return;
  const node = kgState.nodes.find(n => n.id === nodeId);
  if (!node) return;

  const dom = KG_DOMAINS[node.domain];
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const badgeColor = isDark ? dom.color : dom.lightColor;
  const isExplored = kgExplored.has(node.id);

  const linkedIds = [];
  KG_EDGES.forEach(([a, b]) => {
    if (a === node.id) linkedIds.push(b);
    else if (b === node.id) linkedIds.push(a);
  });
  const linkedNodes = [...new Set(linkedIds)]
    .map(id => kgState.nodes.find(n => n.id === id))
    .filter(Boolean);

  const linksHtml = linkedNodes.map(ln => {
    const lDom = KG_DOMAINS[ln.domain];
    const isCross = ln.domain !== node.domain;
    return `
      <button class="kg-link-chip" onclick="focusKgNode('${ln.id}')" title="点击跨界飞跃到：${ln.name}">
        <span class="kg-dot" style="background:${isDark ? lDom.color : lDom.lightColor};"></span>
        <span>${escapeHtml(ln.name.split('（')[0])}</span>
        ${isCross ? `<em style="font-style:normal; opacity:0.65; font-size:11px;">· ${lDom.label.slice(0, 2)}</em>` : ''}
      </button>
    `;
  }).join('');

  panel.innerHTML = `
    <div class="kg-detail-top">
      <span class="kg-domain-pill" style="border-color:${badgeColor}; color:${badgeColor};">
        ● ${dom.label}
      </span>
      <span style="font-size:12px; color:var(--text-light);">关联 ${linkedNodes.length} 个跨界节点</span>
    </div>

    <h3 class="kg-detail-title">${escapeHtml(node.name)}</h3>
    <p class="kg-detail-tagline">“${escapeHtml(node.tagline)}”</p>

    <div class="kg-detail-section">
      <h4>🔬 底层原理（20 秒吃透）</h4>
      <p>${escapeHtml(node.principle)}</p>
    </div>

    <div class="kg-detail-section">
      <h4>🧭 商业、投资与生活映射</h4>
      <p>${escapeHtml(node.mapping)}</p>
    </div>

    <div class="kg-detail-section">
      <h4>💡 经典案例</h4>
      <p>${escapeHtml(node.example)}</p>
    </div>

    <div class="kg-detail-section">
      <h4>🕸️ 跨学科联想跳转（点击继续漫游）</h4>
      <div class="kg-links-wrap">${linksHtml}</div>
    </div>

    <div class="kg-detail-actions">
      <button class="btn ${isExplored ? 'btn-secondary' : 'btn-primary'}" style="width:100%;" onclick="toggleKgExplored('${node.id}')">
        ${isExplored ? '✓ 已点亮此模型（点击取消）' : '✨ 懂了！点亮这个思维模型'}
      </button>
    </div>
  `;
}

// ==================== 百大极速卡片墙模式 ====================
function renderKgWall() {
  const wall = document.getElementById('kgWallContainer');
  if (!wall) return;
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const matched = kgState.nodes.filter(isNodeMatchingFilter);

  if (matched.length === 0) {
    wall.innerHTML = '<p style="color:var(--text-light); padding:32px; text-align:center;">没有匹配到思维模型，换个关键词试试吧～</p>';
    return;
  }

  // 按学科分组展示
  const groups = {};
  matched.forEach(n => {
    if (!groups[n.domain]) groups[n.domain] = [];
    groups[n.domain].push(n);
  });

  wall.innerHTML = Object.entries(groups).map(([dKey, list]) => {
    const dom = KG_DOMAINS[dKey];
    const color = isDark ? dom.color : dom.lightColor;
    const cards = list.map(n => {
      const done = kgExplored.has(n.id);
      return `
        <article class="kg-wall-card ${done ? 'explored' : ''}" onclick="openFromWall('${n.id}')">
          <div class="kg-wall-card-top">
            <span class="kg-dot" style="background:${color};"></span>
            <strong>${escapeHtml(n.name)}</strong>
            <span class="kg-wall-status">${done ? '✨' : '→'}</span>
          </div>
          <p>${escapeHtml(n.tagline)}</p>
        </article>
      `;
    }).join('');
    return `
      <div class="kg-wall-group">
        <h3 class="kg-wall-group-title" style="color:${color};">● ${dom.label} <span>(${list.length})</span></h3>
        <div class="kg-wall-grid">${cards}</div>
      </div>
    `;
  }).join('');
}

function openFromWall(nodeId) {
  setKgMode('graph');
  kgState.zoom = 1.12;
  focusKgNode(nodeId);
}

function setKgMode(mode) {
  kgState.mode = mode;
  const graphWrap = document.getElementById('kgGraphWorkspace');
  const wallWrap = document.getElementById('kgWallContainer');
  const btnGraph = document.getElementById('kgModeGraphBtn');
  const btnWall = document.getElementById('kgModeWallBtn');

  if (graphWrap) graphWrap.style.display = mode === 'graph' ? 'grid' : 'none';
  if (wallWrap) wallWrap.style.display = mode === 'wall' ? 'block' : 'none';
  if (btnGraph) btnGraph.classList.toggle('active', mode === 'graph');
  if (btnWall) btnWall.classList.toggle('active', mode === 'wall');

  if (mode === 'graph') {
    requestAnimationFrame(drawKnowledgeGraph);
  } else {
    renderKgWall();
  }
}

function updateKgStatsUI() {
  const el = document.getElementById('kgStatsText');
  if (el) {
    const domCount = Object.keys(KG_DOMAINS).length;
    el.textContent = `已点亮 ${kgExplored.size} / ${KG_NODES.length} 个跨学科模型 · ${domCount} 大星系 · ${KG_EDGES.length} 条跨界连线`;
  }
}

function toggleKgExplored(nodeId) {
  if (kgExplored.has(nodeId)) {
    kgExplored.delete(nodeId);
    showToast('已取消点亮标记');
  } else {
    kgExplored.add(nodeId);
    showToast(`✨ 知识广度 +1！（已点亮 ${kgExplored.size} / ${KG_NODES.length}）`);
  }
  saveKgExplored();
  updateKgStatsUI();
  renderKgDetail(nodeId);
  drawKnowledgeGraph();
  if (kgState.mode === 'wall') renderKgWall();
}

function focusKgNode(nodeId) {
  const node = kgState.nodes.find(n => n.id === nodeId);
  if (!node) return;
  kgState.selectedId = nodeId;
  kgState.panX = -node.x * kgState.zoom;
  kgState.panY = -node.y * kgState.zoom;
  renderKgDetail(nodeId);
  drawKnowledgeGraph();
}

function kgRandomExplore() {
  if (kgState.mode !== 'graph') setKgMode('graph');
  const unexplored = kgState.nodes.filter(n => !kgExplored.has(n.id) && n.id !== kgState.selectedId);
  const pool = unexplored.length > 0 ? unexplored : kgState.nodes;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  if (!pick) return;
  kgState.activeDomain = 'all';
  kgState.searchQuery = '';
  const searchEl = document.getElementById('kgSearchInput');
  if (searchEl) searchEl.value = '';
  document.querySelectorAll('.kg-filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.domain === 'all');
  });
  kgState.zoom = 1.15;
  focusKgNode(pick.id);
  showToast(`⚡ 随机盲盒：【${KG_DOMAINS[pick.domain].label}】→ ${pick.name}`);
}

function kgFilterDomain(domainKey, btnEl) {
  kgState.activeDomain = domainKey;
  document.querySelectorAll('.kg-filter-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  if (domainKey !== 'all') {
    const first = kgState.nodes.find(n => n.domain === domainKey);
    if (first) {
      kgState.selectedId = first.id;
      kgState.panX = -first.x * kgState.zoom;
      kgState.panY = -first.y * kgState.zoom;
      renderKgDetail(first.id);
    }
  }
  if (kgState.mode === 'wall') renderKgWall();
  else drawKnowledgeGraph();
}

function kgZoomBy(factor) {
  kgState.zoom = Math.max(0.38, Math.min(2.4, kgState.zoom * factor));
  drawKnowledgeGraph();
}

function kgResetView() {
  kgState.panX = 0;
  kgState.panY = 0;
  kgState.zoom = 0.72;
  drawKnowledgeGraph();
}

function renderKgFilterButtons() {
  const box = document.getElementById('kgFilterBox');
  if (!box || box.childElementCount > 0) return;
  const allBtn = `<button class="kg-filter-btn active" data-domain="all" onclick="kgFilterDomain('all', this)">全部 ${KG_NODES.length} 模型</button>`;
  const domainBtns = Object.entries(KG_DOMAINS).map(([k, d]) => {
    const count = KG_NODES.filter(n => n.domain === k).length;
    return `<button class="kg-filter-btn" data-domain="${k}" onclick="kgFilterDomain('${k}', this)">${d.label} (${count})</button>`;
  }).join('');
  box.innerHTML = allBtn + domainBtns;
}

function bindKgEvents() {
  const canvas = document.getElementById('kgCanvas');
  if (!canvas || kgState.initialized) return;
  kgState.initialized = true;

  let movedDuringDrag = false;

  canvas.addEventListener('mousedown', e => {
    const { x, y } = screenToWorld(canvas, e.clientX, e.clientY);
    const hit = findNodeAt(x, y);
    movedDuringDrag = false;
    kgState.lastMouseX = e.clientX;
    kgState.lastMouseY = e.clientY;
    if (hit) {
      kgState.draggingNode = hit;
    } else {
      kgState.isPanning = true;
      canvas.style.cursor = 'grabbing';
    }
  });

  window.addEventListener('mousemove', e => {
    if (kgState.draggingNode) {
      const dx = (e.clientX - kgState.lastMouseX) / kgState.zoom;
      const dy = (e.clientY - kgState.lastMouseY) / kgState.zoom;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) movedDuringDrag = true;
      kgState.draggingNode.x += dx;
      kgState.draggingNode.y += dy;
      kgState.lastMouseX = e.clientX;
      kgState.lastMouseY = e.clientY;
      drawKnowledgeGraph();
      return;
    }
    if (kgState.isPanning) {
      const dx = e.clientX - kgState.lastMouseX;
      const dy = e.clientY - kgState.lastMouseY;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) movedDuringDrag = true;
      kgState.panX += dx;
      kgState.panY += dy;
      kgState.lastMouseX = e.clientX;
      kgState.lastMouseY = e.clientY;
      drawKnowledgeGraph();
      return;
    }
    if (e.target === canvas) {
      const { x, y } = screenToWorld(canvas, e.clientX, e.clientY);
      const hit = findNodeAt(x, y);
      const nextHover = hit ? hit.id : null;
      canvas.style.cursor = hit ? 'pointer' : 'grab';
      if (nextHover !== kgState.hoverId) {
        kgState.hoverId = nextHover;
        drawKnowledgeGraph();
      }
    }
  });

  window.addEventListener('mouseup', () => {
    if (kgState.draggingNode && !movedDuringDrag) {
      kgState.selectedId = kgState.draggingNode.id;
      renderKgDetail(kgState.selectedId);
      drawKnowledgeGraph();
    }
    kgState.draggingNode = null;
    kgState.isPanning = false;
    canvas.style.cursor = 'grab';
  });

  canvas.addEventListener('wheel', e => {
    e.preventDefault();
    kgZoomBy(e.deltaY < 0 ? 1.1 : 0.9);
  }, { passive: false });

  canvas.addEventListener('touchstart', e => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    const { x, y } = screenToWorld(canvas, t.clientX, t.clientY);
    const hit = findNodeAt(x, y);
    kgState.lastMouseX = t.clientX;
    kgState.lastMouseY = t.clientY;
    if (hit) {
      kgState.selectedId = hit.id;
      renderKgDetail(hit.id);
      drawKnowledgeGraph();
    } else {
      kgState.isPanning = true;
    }
  }, { passive: true });

  canvas.addEventListener('touchmove', e => {
    if (!kgState.isPanning || e.touches.length !== 1) return;
    const t = e.touches[0];
    kgState.panX += t.clientX - kgState.lastMouseX;
    kgState.panY += t.clientY - kgState.lastMouseY;
    kgState.lastMouseX = t.clientX;
    kgState.lastMouseY = t.clientY;
    drawKnowledgeGraph();
  }, { passive: true });

  canvas.addEventListener('touchend', () => {
    kgState.isPanning = false;
  });

  const searchInput = document.getElementById('kgSearchInput');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      kgState.searchQuery = searchInput.value;
      const firstMatch = kgState.nodes.find(isNodeMatchingFilter);
      if (firstMatch && kgState.searchQuery.trim()) {
        kgState.selectedId = firstMatch.id;
        renderKgDetail(firstMatch.id);
      }
      if (kgState.mode === 'wall') renderKgWall();
      else drawKnowledgeGraph();
    });
  }

  window.addEventListener('resize', () => {
    const view = document.getElementById('view-graph');
    if (view && view.classList.contains('active') && kgState.mode === 'graph') {
      drawKnowledgeGraph();
    }
  });
}

function initKnowledgeGraph() {
  loadKgExplored();
  if (kgState.nodes.length === 0) {
    buildKgLayout();
  }
  renderKgFilterButtons();
  updateKgStatsUI();
  renderKgDetail(kgState.selectedId);
  bindKgEvents();
  if (kgState.mode === 'wall') {
    renderKgWall();
  } else {
    requestAnimationFrame(drawKnowledgeGraph);
  }
}
