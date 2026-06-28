const DB_KEY = 'lingmou_mvp_prototype_db';

const INITIAL_DATA = {
  shop: {
    ownerName: '李姐',
    storeName: '花颜美容养生馆',
    city: '深圳南山蛇口',
    areaSqm: 120,
    bedCount: 5,
    staffCount: 6,
    yearsInBusiness: 7,
    posSystem: '美盈易',
    topPainPoint: '消耗率低、卡卖太多服务跟不上'
  },
  dashboard: {
    todayFocus: '先完成一次门店分析导入，再继续 IP 画像采集，最后基于快照生成沙龙方案。',
    storeStatus: '尚未重新跑完本次导入分析流程',
    ipStatus: '画像采集待完成，尚未推进到日历执行阶段',
    salonStatus: '等待门店分析结果回流后再推荐主题'
  },
  workflow: {
    ip: {
      stage: 'q1',
      percent: 12,
      currentDay: 'day3',
      stageLabel: '基础身份采集中',
      answers: {
        q1: '李姐，15年从业，养生馆老板',
        q2: '店 120 平，5 张床，月营收 15-30 万',
        q3: '我说话比较直接，不喜欢空话',
        q4: '最大的坑是以前太依赖大卡促销',
        q5: '我能每周拿 3-5 小时拍内容，但镜头会紧张',
        q6: '主做抖音、视频号，也想试小红书'
      },
      transcript: [
        { role: 'ai', content: '我们先不直接生内容，先把你的人设和门店背景收完整。第一个问题：你希望客户怎么称呼你？你做美业多久了？' },
        { role: 'user', content: '我叫李姐，做美业 15 年了，现在自己开一家养生馆。' },
        { role: 'ai', content: '好，我先记下你的基础身份。接下来我继续确认门店的规模和现在最想解决的问题。' }
      ],
      progress: [
        { key: 'q1', label: '基础身份', status: 'current' },
        { key: 'q2', label: '门店情况', status: 'pending' },
        { key: 'q3', label: '风格表达', status: 'pending' },
        { key: 'q4', label: '故事与信念', status: 'pending' },
        { key: 'q5', label: '内容能力', status: 'pending' },
        { key: 'q6', label: '平台资源', status: 'pending' },
        { key: 'positioning', label: '定位卡', status: 'pending' },
        { key: 'plan', label: '30天计划', status: 'pending' },
        { key: 'calendar', label: '日历执行', status: 'pending' },
        { key: 'content', label: '文案生成', status: 'pending' },
        { key: 'shooting', label: '拍摄指导', status: 'pending' },
        { key: 'prompts', label: '平台提示词', status: 'pending' }
      ],
      partialProfile: {
        collectedTags: ['15年美业老兵', '犀利率真', '门店经营视角'],
        missing: ['故事里的高光时刻', '镜头紧张时的替代拍法偏好']
      }
    },
    store: {
      stage: 'intake',
      percent: 8,
      stageLabel: '门店基础信息确认中',
      intake: {
        storeName: '花颜美容养生馆',
        areaSqm: '120',
        bedCount: '5',
        staffCount: '6',
        yearsInBusiness: '7',
        posSystem: '美盈易',
        topPainPoint: '消耗率低、卡卖太多服务跟不上'
      },
      importMode: 'excel',
      uploadStatus: 'idle',
      fileName: '2026-06月经营数据模板.xlsx',
      transcript: [
        { role: 'ai', content: '门店分析先走真实流程：先确认门店基础信息，再上传 Excel / CSV，我会按校验、映射、补录、计算、预警、诊断一步步推进。' },
        { role: 'user', content: '先按标准模板来，我要演示最完整的导入链路。' },
        { role: 'ai', content: '好的，我会先确认门店基础信息，再进入模板配置和上传。' }
      ],
      progress: [
        { key: 'intake', label: '门店建档', status: 'current' },
        { key: 'template', label: '模板确认', status: 'pending' },
        { key: 'validating', label: '模板校验', status: 'pending' },
        { key: 'mapping', label: '字段映射', status: 'pending' },
        { key: 'supplement', label: '缺失补录', status: 'pending' },
        { key: 'calculating', label: '指标计算', status: 'pending' },
        { key: 'alerts', label: '预警判断', status: 'pending' },
        { key: 'diagnosis', label: '诊断生成', status: 'pending' },
        { key: 'completed', label: '结果完成', status: 'pending' }
      ],
      validation: {
        requiredFields: ['date', 'headcount', 'service_count', 'cash_flow', 'consumption', 'performance'],
        missingFields: ['promotion_cost'],
        completenessScore: 92,
        confidenceLevel: '高'
      },
      mappingPreview: [
        { source: '顾客手机号', target: 'customer_id', status: '已映射' },
        { source: '项目名称', target: 'project_name', status: '已映射' },
        { source: '储值类型', target: 'card_type', status: '已映射' },
        { source: '活动成本', target: 'promotion_cost', status: '待补录' }
      ]
    }
  },
  storeSnapshotContext: {
    snapshotId: 'snap_2026_06',
    period: '2026年6月',
    revenue: 158600,
    consumption: 72800,
    performance: 96200,
    avgTicket: 680,
    staffEfficiency: 12133,
    bedEfficiency: 14560,
    sleepCustomers: 38,
    zombieCustomers: 36,
    mainProject: '抗衰/医美转诊',
    alerts: ['消耗率45.9%严重偏低', '大项目占比18%远低于健康线', '人效低于15000健康线'],
    actions: ['办一场消耗型养生宴唤醒沉睡客', '减少大卡促销并控制新充值', '面部客户往抗衰/体脂管理方向转化']
  },
  storeArtifacts: {
    metrics: {
      revenue: 158600,
      consumption: 72800,
      performance: 96200,
      headcount: 204,
      serviceCount: 204,
      avgTicket: 680,
      staffEfficiency: 12133,
      bedEfficiency: 14560,
      areaEfficiency: 803,
      majorProjectRatio: 18,
      consumptionRate: 45.9
    },
    alerts: [
      { level: 'red', title: '消耗率严重偏低', value: '45.9%', standard: '健康线 70%', why: '月度业绩 96,200 元，但消耗仅 72,800 元，提成结构偏向充值，消耗提成低。' },
      { level: 'red', title: '品项结构失衡', value: '18%', standard: '大项目占比 ≥ 40%', why: '基础护理占比过重，面部客户未被有效引导到抗衰/体脂管理。' },
      { level: 'yellow', title: '人效低', value: '12,133 元/人/月', standard: '健康线 15,000+', why: '6人团队承接 5 张床，技能结构单一，排班未围绕消耗与升单优化。' },
      { level: 'yellow', title: '沉睡+僵尸客户占比高', value: '74人 / 39.8%', standard: '应重点激活', why: '沉睡客 38 人、僵尸客户 36 人，说明客户资产没有被持续经营。' }
    ],
    diagnosis: {
      summary: '这家店的问题不是没客，而是结构错了：卖了很多卡，但真实消耗跟不上；基础护理占比高，大项目转化弱；沉睡与僵尸客户堆积，导致利润被负债和低消耗拖住。',
      topProblems: [
        '消耗率严重偏低，卡负债越滚越大',
        '大项目占比过低，项目结构失衡',
        '沉睡/僵尸客户未被激活，老客资产浪费'
      ],
      actionPlan: [
        '本月先办一场“消耗型养生宴”沙龙，集中唤醒 38 名沉睡客',
        '立即调整提成：充值15% + 消耗25% + 复购15%',
        '面部护理客户统一加一道“抗衰/体脂管理”引导话术'
      ]
    },
    reports: {
      daily: '今日预警：消耗率 45.9% 仍低于健康线，人效低，建议先做沉睡客唤醒动作。',
      weekly: '本周趋势：床效与消耗率持续低位，沉睡客未明显回流，需优先执行沙龙动作。',
      monthly: '月度复盘：收入不差，但结构很差；下月重点不是拓新，而是先把消耗、项目结构、老客激活拉回来。'
    }
  },
  ipArtifacts: {
    profile: {
      basic: { displayName: '李姐', yearsInIndustry: 15, storeType: '养生馆SPA会所', city: '深圳', storeYears: 7, monthlyRevenueRange: '15-30万', ipGoals: ['引流获客', '提升客单价'] },
      personality: { speechStyle: '犀利率真', visualStyle: '轻奢气质', workStyle: '懂流程稳重' },
      story: { originStory: '因为自己皮肤和气血状态差，才一路走进美业与养生。', proudestMoment: '把很多熟客从只做基础护理带到了长期抗衰管理。', biggestMistake: '以前太依赖大卡促销，把店拖进低消耗。', messageToPeers: '别只想着卖卡，真正能活的是消耗与信任。', redLine: '绝不夸大承诺，不做虚假效果。' },
      contentAbility: { preferredDirections: ['讲故事', '知识科普', '谈观点'], weeklyHours: '3-5小时', hasHelp: '员工有空帮忙', videoExperience: '试过但没坚持', biggestFear: '镜头紧张' },
      storeResources: { hasShootingSpot: true, clientCanAppear: '有', platform: ['抖音', '视频号', '小红书'] }
    },
    positioningCard: {
      identityTag: '15年美业老兵｜只讲门店真话',
      personalityTag: '犀利率真 / 懂流程',
      valueTag: '避坑指南 / 实战经验',
      visualTag: '轻奢通勤 / 专业感',
      oneLiner: '干美业15年，这踩过的坑我都替你踩了。',
      coreTrack: ['美业老板', '门店经营', '老板娘日常'],
      recommendedPlatform: '抖音（主）+ 视频号（辅）',
      recommendedFormat: '真人口播 + 门店现场案例'
    },
    plan30Day: [
      { phase: '第1周', focus: '账号搭建 + 拍摄准备 + 3条启动内容', tasks: ['注册账号并补资料', '确定拍摄位与灯光', '发布1条自我介绍', '发布1条行业避坑', '发布1条门店日常'] },
      { phase: '第2周', focus: '5条内容发布 + 数据观察', tasks: ['延续表现好的方向', '加入客户故事/案例', '测试互动提问类内容'] },
      { phase: '第3周', focus: '固定节奏 + 私域引导', tasks: ['稳定日更', '评论区互动', '引导私域沉淀'] },
      { phase: '第4周', focus: '月度复盘 + 下月方向', tasks: ['总结高播放主题', '保留爆点内容方向', '生成下月计划'] }
    ],
    calendarBoard: {
      month: '30天启动周期 · 2026/07',
      days: [
        { id: 'day1', day: 'Day 1', label: '账号注册', week: '第1周', status: 'done', taskType: '准备', action: 'ip_content', summary: '完成抖音/视频号资料补齐' },
        { id: 'day2', day: 'Day 2', label: '拍摄准备', week: '第1周', status: 'done', taskType: '拍摄准备', action: 'ip_shooting', summary: '确定拍摄角、灯光和手机支架' },
        { id: 'day3', day: 'Day 3', label: '第1条内容', week: '第1周', status: 'today', taskType: '自我介绍', action: 'ip_content', summary: '做一条“我为什么干美业”的口播' },
        { id: 'day4', day: 'Day 4', label: '第2条内容', week: '第1周', status: 'pending', taskType: '行业避坑', action: 'ip_content', summary: '讲一个真实踩坑案例' },
        { id: 'day5', day: 'Day 5', label: '第3条内容', week: '第1周', status: 'pending', taskType: '门店日常', action: 'ip_content', summary: '拍门店里最真实的一段日常' },
        { id: 'day8', day: 'Day 8', label: '数据观察', week: '第2周', status: 'pending', taskType: '复盘', action: 'ip_prompts', summary: '看哪条内容评论最多，再做平台改写' },
        { id: 'day15', day: 'Day 15', label: '固定节奏', week: '第3周', status: 'pending', taskType: '持续输出', action: 'ip_shooting', summary: '稳定口播+互动内容组合' },
        { id: 'day27', day: 'Day 27', label: '月度复盘', week: '第4周', status: 'pending', taskType: '复盘', action: 'ip_prompts', summary: '确定下月内容方向和平台重点' }
      ]
    },
    contentGeneration: {
      day3: {
        topic: '我为什么干美业，不是为了卖卡，是为了把人从状态差里拉出来',
        hook: '很多人以为美业就是卖卡，但我真正留下来的原因，不是这个。',
        title: '做美业15年，我最怕的不是没客，而是客户状态越来越差',
        script: '我自己当年就是因为自己皮肤和气血状态特别差，才一路走进美业和养生。做了15年之后，我越来越确定一件事：老板不能只会卖卡，真正能让店活下来的，是把客户的状态调回来，把信任做起来。今天这条视频，我不讲包装，也不讲大词，我就讲讲我为什么一直还在这个行业里。',
        cta: '如果你也是门店老板，或者你也在做美业，评论区告诉我，你最怕门店掉进哪个坑。',
        commentPrompt: '你最怕门店掉进什么坑？我后面可以直接讲。',
        privateLead: '把这条视频发完后，私信咨询的统一引导到“最近你最想解决皮肤还是体型问题？”'
      },
      day4: {
        topic: '行业避坑：别再只靠大卡促销了',
        hook: '我以前踩过最大的坑，就是把门店做成了“卖卡机器”。',
        title: '别再一上来就冲大卡，美业老板最容易踩的坑就是这个',
        script: '以前我也觉得，卡卖得越多越安全。后来我才发现，卡卖很多，但真实消耗跟不上，服务压力越来越大，利润反而被拖住。现在我最先看的不是卖了多少卡，而是消耗率、人效和沉睡客。你店如果也是这样，别急着再做活动，先把结构拉回来。',
        cta: '如果你想看我怎么从低消耗里爬出来，后面我继续拆。',
        commentPrompt: '你店现在最依赖什么促销动作？',
        privateLead: '对高意向评论回复“我后面把提成结构和调整动作拆给你看”。'
      },
      day5: {
        topic: '门店日常：老板娘的一天到底在忙什么',
        hook: '很多人觉得老板就是坐着看数据，其实真不是。',
        title: '老板娘的一天，表面在看店，实际上一直在救火',
        script: '今天带你看我在店里最真实的一段日常：前台催排班，老客要回访，新项目要盯消耗，员工还在等我给话术。为什么我现在特别重视系统化？因为如果一切都靠人顶，店永远跑不稳。',
        cta: '想看我怎么用系统把这些事理顺的，留言“继续”。',
        commentPrompt: '你觉得老板最累的是哪一件事？',
        privateLead: '把愿意深聊的评论用户引导进私域，后续发“老板工作台”案例。'
      }
    },
    shootingGuide: {
      day3: {
        scene: '门店前台 + 诊室门口',
        lensOrder: ['近景开口 5 秒', '中景自述 20 秒', '切店内工作状态 10 秒', '回到近景收尾 8 秒'],
        posture: '站姿自然，正脸看镜头，前半段手势少，后半段可轻微点头强调“信任”',
        duration: '总时长控制在 35~45 秒',
        prep: ['手机竖拍', '补一盏柔光灯', '背景保持整洁', '提前把第一句话写在提词卡上'],
        fallback: '如果镜头紧张，就先录旁白，再补 3 段门店走动镜头',
        teamMode: '如果员工能帮忙，就让她负责举灯和盯构图；如果没人帮忙，就固定手机支架，连录3遍选最好的一版。'
      },
      day4: {
        scene: '咨询室桌边 + 门店走廊',
        lensOrder: ['桌边开讲 8 秒', '走廊边走边讲 15 秒', '近景收尾 10 秒'],
        posture: '表情更直接，语气更像在提醒同行，少笑，强调“踩坑”“结构”',
        duration: '30~40 秒',
        prep: ['准备一个真实案例数字', '把“卡卖多了但消耗跟不上”写成提词线'],
        fallback: '如果不想正脸长镜头，可以用桌面手写板 + 口播配音方式',
        teamMode: '有员工时可加一镜头拍服务区，没有员工时就保持单人输出。'
      },
      day5: {
        scene: '前台 / 走廊 / 护理室门口',
        lensOrder: ['前台忙碌镜头 5 秒', '边走边说 15 秒', '坐下总结 12 秒'],
        posture: '更生活化，像随手记录，不要太“讲课”',
        duration: '25~35 秒',
        prep: ['提前想好今天要拍的 3 个场景', '避免拍到隐私客户正脸'],
        fallback: '如果当天太忙，就拍无声素材，晚上补旁白',
        teamMode: '有员工可补拍她们工作状态，没人时以自己的动线为主。'
      }
    },
    platformPrompts: {
      douyin: {
        target: '高节奏短口播，优先让同城老板或潜在客户停留',
        personaFocus: '犀利率真、踩坑老兵、说真话',
        tone: '短句、直接、前3秒有钩子',
        outputRule: '输出 35~45 秒口播稿，包含开头钩子、3个核心句、结尾评论引导',
        avoid: '不要写成培训课，不要假大空，不要喊口号',
        prompt: '你现在是灵谋的内容策划助手，请基于以下老板画像生成一条适合抖音的真人口播脚本。人设：15年美业老兵，只讲门店真话，风格犀利率真，目标是吸引同城老板和潜在客户。主题：我为什么干美业，不是为了卖卡，是为了把人从状态差里拉出来。要求：1）前3秒必须有强钩子；2）总时长控制在35-45秒；3）语言口语化、短句、直接；4）结尾必须有评论区互动问题；5）不要鸡汤，不要写成培训课。输出格式：标题、开头钩子、完整口播稿、结尾互动句。'
      },
      shipinhao: {
        target: '建立信任感，适合熟人传播和老板娘长期表达',
        personaFocus: '专业、真实、愿意把门店经验讲清楚',
        tone: '更稳、更真诚、更像在面对熟客说话',
        outputRule: '输出 45~60 秒口播稿，强调观点、经验和信任',
        avoid: '不要太像带货直播，不要写得过度夸张',
        prompt: '你现在是灵谋的内容策划助手，请基于以下老板画像生成一条适合视频号的老板娘口播脚本。人设：15年美业老兵，专业但不端着，愿意讲真实门店经验，目标是建立信任与长期关注。主题：别再一上来就冲大卡，美业老板最容易踩的坑就是这个。要求：1）时长45-60秒；2）语气稳、真诚、有经验感；3）要说出一个真实踩坑点和一个明确判断；4）结尾要留下“我后面继续拆”的持续关注钩子；5）不要过度营销。输出格式：视频号标题、开场一句、完整口播稿、结尾承接句。'
      },
      xiaohongshu: {
        target: '图文/脚本双适配，适合做种草与观点表达',
        personaFocus: '轻奢专业感、老板娘日常、真实案例',
        tone: '更像经验分享，标题要有记忆点',
        outputRule: '输出 1 个标题 + 5 段正文结构 + 封面文案建议 + 标签建议',
        avoid: '不要写成纯广告，不要生硬堆专业词',
        prompt: '你现在是灵谋的内容策划助手，请基于以下老板画像生成一篇适合小红书的图文/短视频双用内容草稿。人设：15年美业老兵，视觉轻奢、专业感强，但表达真实不端着。主题：老板娘的一天，表面在看店，实际上一直在救火。要求：1）先给3个小红书标题候选，风格要有记忆点；2）正文拆成5段，每段一句核心意思；3）要兼顾图文和视频口播可改写性；4）最后补1句封面文案建议和3个标签建议；5）避免硬广。输出格式：标题候选、正文结构、封面文案、标签建议。'
      }
    }
  },
  salonArtifacts: {
    request: {
      activityGoal: '唤醒沉睡客',
      targetDate: '2026-07-10',
      budgetRange: '3000-8000',
      activeCustomers: 85,
      sleepingCustomers: 43,
      monthlyPerformanceRate: 62,
      mainProject: '体脂管理',
      historyActivities: ['三八节插花沙龙', '端午药膳宴'],
      customerPreference: ['养生', '中医', '节气']
    },
    recommendations: [
      { title: '小暑养生宴', match: 92, reasons: ['时间匹配：目标日与小暑只差3天', '目标匹配：适合唤醒沉睡客并带动高客单养生套卡', '门店匹配：沉睡客43人，适合邀约 8-10 人小场景', '偏好匹配：客户偏好养生/中医/节气'], expected: '预计到场 8-10 人，成交 4-6 张养生卡，业绩 20,000-30,000 元' },
      { title: '抗衰品鉴会', match: 75, reasons: ['主推项目单价更高', '高净值客户中有抗衰需求'], expected: '更适合冲业绩，不适合作为当前第一优先动作' },
      { title: '闺蜜下午茶', match: 58, reasons: ['适合答谢/轻拓新', '与当前沉睡客唤醒目标不够匹配'], expected: '可留作后续低预算活动' }
    ],
    plan: {
      selectedTheme: '小暑养生宴',
      targetCustomers: {
        a: ['张姐｜年消费58,000｜体质偏寒｜客户A', '王姐｜年消费42,000｜养生需求强｜客户A'],
        b: ['刘姐｜年消费22,000｜有消费力｜客户B', '赵姐｜沉睡3月｜客户B'],
        c: ['陈姐｜带娃没时间｜客户C', '孙姐｜体验后未复购｜客户C'],
        avoid: ['周姐｜与张姐有矛盾，不宜同场', '吴姐｜近期有客诉未解决']
      },
      invitationScript: '李姐您好，最近小暑快到了，我们店这次做一个 8-10 人的小暑养生宴，主要讲夏季气血调理和体脂管理，您之前不是一直说最近人容易疲、睡不好吗？这次我特意给您留了一个核心位。',
      flow: ['签到与体质小卡', '李姐开场：为什么今年很多老客状态差', '中医/养生主题分享', '体脂管理体验展示', '专属卡项成交设计'],
      salesDesign: ['基础养生卡 4980', '年度调理卡 9800', '高净值深养方案 19800'],
      budget: ['药膳与茶点 1800', '伴手礼 1200', '场景物料 800', '机动 1200'],
      risks: ['预算控制在 5000 左右，不做过大场', '避免同场冲突客户', '重点准备“不是卖卡，是先把状态调回来”的过渡话术']
    }
  },
  history: {
    sessions: [
      { type: 'store', title: '2026年6月门店经营诊断', updatedAt: '2026-06-24 09:20', status: 'completed' },
      { type: 'ip', title: '李姐 IP 定位卡与30天计划', updatedAt: '2026-06-24 10:05', status: 'completed' },
      { type: 'salon', title: '小暑养生宴沙龙方案', updatedAt: '2026-06-24 10:40', status: 'completed' }
    ]
  },
  admin: {
    platformOverview: {
      activeStores: 2,
      activeAgencies: 1,
      totalAgents: 6,
      pendingIssues: 3,
      publishedPrompts: 14,
      workflowRuns: 27,
      memorySnapshots: 18
    },
    knowledgePrompts: [
      { name: '门店诊断规则库', type: '知识库', status: '启用中', updatedAt: '2026-06-23', version: 'v3.1', scope: 'store_analysis' },
      { name: 'IP 方法论与人设定位库', type: '知识库', status: '启用中', updatedAt: '2026-06-22', version: 'v2.4', scope: 'ip' },
      { name: '沙龙主题库与邀约模板', type: '提示词平台', status: '启用中', updatedAt: '2026-06-22', version: 'v1.8', scope: 'salon' },
      { name: '客服回复策略库', type: '提示词平台', status: '待审核', updatedAt: '2026-06-25', version: 'v0.9', scope: 'customer_service' }
    ],
    agentWorkflows: [
      { name: '门店分析智能体', status: '运行中', version: 'v1.3', lastRun: '今天 09:05', nodes: 8, owner: '平台运营' },
      { name: 'IP 打造智能体', status: '运行中', version: 'v1.2', lastRun: '今天 09:18', nodes: 6, owner: '平台运营' },
      { name: '沙龙智能体', status: '待发布', version: 'v1.1', lastRun: '昨天 18:20', nodes: 5, owner: '平台运营' },
      { name: '智能客服接管工作流', status: '运行中', version: 'v1.0', lastRun: '今天 02:15', nodes: 7, owner: '客服运营' }
    ],
    memoryContexts: [
      { name: '花颜美容养生馆 / 6月快照', type: '门店快照', status: '可用', period: '2026-06', summary: '消耗率偏低，人效不足，适合先办唤醒沙龙' },
      { name: '李姐 IP 画像', type: '会话沉淀', status: '可用', period: '长期', summary: '15年美业老兵，犀利率真，内容优先讲避坑与经验' },
      { name: '王女士客诉闭环', type: '人工接管', status: '已归档', period: '今天 02:15', summary: '敏感词触发后升级真人，已完成安抚与闭环' }
    ],
    customerServiceConfigs: [
      { store: '花颜美容养生馆', channel: '企微', status: '已绑定', replyModel: '门店专属知识库 + 规则兜底', manualThreshold: '投诉/退款/主动要人工' },
      { store: '初颜抗衰管理中心', channel: '企微', status: '待补全', replyModel: '标准问答模板', manualThreshold: '高危敏感词' }
    ],
    customerServiceEscalations: [
      { name: '过敏 / 退款 / 毁容', severity: '高', autoAction: '立即切人工', latest: '3 分钟前', count: 12 },
      { name: '效果不好 / 太贵了', severity: '中', autoAction: '先安抚再转接', latest: '今天 08:20', count: 19 },
      { name: '主动要求人工', severity: '高', autoAction: '直接指派老板娘/店长', latest: '今天 10:40', count: 7 }
    ],
    customerServiceHandoffs: [
      { customer: '王女士', store: '花颜美容养生馆', assignee: '芳芳', reason: '过敏 / 退款', status: '已接管', time: '今天 02:18' },
      { customer: '陈女士', store: '初颜抗衰管理中心', assignee: '陈总', reason: '主动要求人工', status: '待回电', time: '今天 09:42' }
    ],
    orgPermissionAudit: [
      { name: '花颜美容养生馆', role: '门店', owner: '李姐', status: '已开通', lastChange: '今天 09:05', audit: '知识库/客服/门店分析' },
      { name: '初颜抗衰管理中心', role: '门店', owner: '陈总', status: '试用中', lastChange: '昨天 16:05', audit: '门店分析/IP' },
      { name: '平台运营组', role: '管理员', owner: '平台管理员', status: '已授权', lastChange: '今天 08:50', audit: '知识/提示词/工作流/客服运营' }
    ],
    shops: [
      { name: '花颜美容养生馆', city: '深圳', status: '已开通', modules: '门店分析 / IP / 沙龙 / 客服', owner: '李姐', lastActive: '今天 10:40' },
      { name: '初颜抗衰管理中心', city: '广州', status: '试用中', modules: '门店分析 / IP / 客服', owner: '陈总', lastActive: '昨天 16:20' }
    ],
    knowledgeBases: [
      { name: '门店诊断规则库', type: '规则库', status: '启用中', updatedAt: '2026-06-23' },
      { name: 'IP 方法论与人设定位库', type: '知识库', status: '启用中', updatedAt: '2026-06-22' },
      { name: '沙龙主题库与邀约模板', type: '模板库', status: '启用中', updatedAt: '2026-06-22' }
    ],
    importJobs: [
      { shop: '花颜美容养生馆', batch: '2026-06月经营数据', status: '导入成功', source: 'Excel模板', updatedAt: '今天 09:05' },
      { shop: '初颜抗衰管理中心', batch: '2026-06月经营数据', status: '缺字段待补录', source: 'CSV', updatedAt: '昨天 16:05' }
    ],
    rules: [
      { key: 'staff_efficiency_threshold', label: '人效预警阈值', value: '15000 元/人/月', scope: '门店分析' },
      { key: 'major_project_ratio_low', label: '大项目占比下限', value: '40%', scope: '门店分析' },
      { key: 'default_salon_size', label: '沙龙推荐到场人数', value: '8-10 人', scope: '沙龙智能体' },
      { key: 'cs_escalation_keywords', label: '客服升级关键字', value: '退款 / 投诉 / 毁容 / 主动要求人工', scope: '智能客服' }
    ],
    tasks: [
      { id: 't_esc_1001', source: '智能客服', type: 'employee', priority: 'high', title: '🚨 紧急：高危客诉接管 (过敏/退款)', goal: '客户情绪激动，请立即致电安抚并预约到店免费舒缓', status: 'pending', targetRole: '员工' },
      { id: 't_review_1002', source: '知识库审核', type: 'boss', priority: 'normal', title: '审核客服回复策略库 v0.9', goal: '确认客服回复策略是否可正式发布', status: 'pending', targetRole: '平台运营' }
    ],
    backendStats: {
      escalations: 1,
      autoReplies: 145,
      aiHandled: 126,
      manualHandled: 19
    }
  }
};

function deepMerge(base, source) {
  if (Array.isArray(base)) {
    return Array.isArray(source) && source.length ? source : base;
  }
  if (base && typeof base === 'object') {
    const out = { ...base };
    const src = source && typeof source === 'object' ? source : {};
    Object.keys(base).forEach(key => {
      out[key] = key in src ? deepMerge(base[key], src[key]) : base[key];
    });
    Object.keys(src).forEach(key => {
      if (!(key in out)) out[key] = src[key];
    });
    return out;
  }
  return source === undefined ? base : source;
}

window.lmDB = {
  init() {
    const raw = localStorage.getItem(DB_KEY);
    if (!raw) {
      localStorage.setItem(DB_KEY, JSON.stringify(INITIAL_DATA));
      return;
    }
    try {
      const current = JSON.parse(raw);
      const merged = deepMerge(INITIAL_DATA, current);
      localStorage.setItem(DB_KEY, JSON.stringify(merged));
    } catch {
      localStorage.setItem(DB_KEY, JSON.stringify(INITIAL_DATA));
    }
  },
  reset() {
    localStorage.setItem(DB_KEY, JSON.stringify(INITIAL_DATA));
    location.reload();
  },
  get() {
    return JSON.parse(localStorage.getItem(DB_KEY));
  },
  save(data) {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
    window.dispatchEvent(new Event('lmDB_updated'));
  },
  setPath(path, value) {
    const data = this.get();
    const keys = path.split('.');
    let cur = data;
    keys.slice(0, -1).forEach(key => cur = cur[key]);
    cur[keys[keys.length - 1]] = value;
    this.save(data);
  },
  addHistory(type, title) {
    const data = this.get();
    data.history.sessions.unshift({ type, title, updatedAt: new Date().toLocaleString('zh-CN', { hour12: false }), status: 'completed' });
    this.save(data);
  },
  setIpStage(stage, percent, label) {
    const data = this.get();
    data.workflow.ip.stage = stage;
    data.workflow.ip.percent = percent;
    data.workflow.ip.stageLabel = label;
    data.workflow.ip.progress = data.workflow.ip.progress.map(item => {
      const order = ['q1','q2','q3','q4','q5','q6','positioning','plan','calendar','content','shooting','prompts'];
      const currentIndex = order.indexOf(stage);
      const itemIndex = order.indexOf(item.key);
      return {
        ...item,
        status: itemIndex < currentIndex ? 'done' : item.key === stage ? 'current' : 'pending'
      };
    });
    this.save(data);
  },
  setStoreStage(stage, percent, label) {
    const data = this.get();
    data.workflow.store.stage = stage;
    data.workflow.store.percent = percent;
    data.workflow.store.stageLabel = label;
    data.workflow.store.progress = data.workflow.store.progress.map(item => {
      const order = ['intake','template','validating','mapping','supplement','calculating','alerts','diagnosis','completed'];
      const currentIndex = order.indexOf(stage);
      const itemIndex = order.indexOf(item.key);
      return {
        ...item,
        status: itemIndex < currentIndex ? 'done' : item.key === stage ? 'current' : 'pending'
      };
    });
    this.save(data);
  }
};

window.lmDB.init();

window.showToast = function(msg, type = 'success') {
  let container = document.getElementById('lm-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'lm-toast-container';
    container.style.cssText = 'position:fixed; top:20px; left:50%; transform:translateX(-50%); z-index:9999; display:flex; flex-direction:column; gap:10px;';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  const icon = type === 'success' ? '✅' : type === 'warning' ? '⚠️' : 'ℹ️';
  const color = type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#00e5ff';
  const bg = type === 'success' ? 'rgba(16,185,129,0.1)' : type === 'warning' ? 'rgba(245,158,11,0.1)' : 'rgba(0,229,255,0.1)';
  toast.style.cssText = `background:${bg};border:1px solid ${color};color:#fff;padding:12px 24px;border-radius:8px;font-size:14px;font-weight:600;box-shadow:0 10px 25px rgba(0,0,0,0.5);backdrop-filter:blur(10px);display:flex;align-items:center;gap:8px;animation:toastIn 0.3s forwards;`;
  toast.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = 'toastOut 0.3s forwards';
    setTimeout(() => toast.remove(), 300);
  }, 2600);
};

const style = document.createElement('style');
style.textContent = `
@keyframes toastIn { from { transform: translateY(-20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
@keyframes toastOut { from { transform: translateY(0); opacity: 1; } to { transform: translateY(-20px); opacity: 0; } }
`;
document.head.appendChild(style);
