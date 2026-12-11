export interface PortalSubsection {
  id: string;
  title: string;
  href: string;
  body: string;
}

export interface PortalSection {
  index: number;
  code: string;
  title: string;
  subtitle: string;
  articleUrl: string;
  categoryLabel: string;
  categoryHref: string;
  layoutVariant: 'editorial' | 'matrix' | 'brief' | 'checklist';
  faq: {
    q: string;
    a: string;
  };
  relatedBrands: { name: string; slug: string; price: string }[];
  internalLinks: { label: string; href: string }[];
  subsections: [PortalSubsection, PortalSubsection, PortalSubsection];
}

export const HOMEPAGE_PORTAL_SECTIONS: PortalSection[] = [
  {
    index: 1,
    code: 'SEC-01',
    title: '2027机场推荐综合指南',
    subtitle: '基于预算分层、物理链路架构与终端生态的系统化机场推荐框架，拒绝无依据的跑分跟风。',
    articleUrl: '/articles/topics/2027-airport-recommendation-guide/',
    categoryLabel: '机场推荐',
    categoryHref: '/recommendations/',
    layoutVariant: 'editorial',
    faq: {
      q: '2027年挑选主力机场最核心的判断标准是什么？',
      a: '优先看物理链路标注（IEPL/IPLC 与中转）、协议现代化程度（VLESS）以及是否支持月付低门槛试错，再结合本地宽带晚高峰实测决定是否续费。',
    },
    relatedBrands: [
      { name: '闪电鼠', slug: 'shandianshu', price: '8元/月起' },
      { name: '大佬云', slug: 'dalaoyun', price: '8元/月起' },
      { name: '神行加速', slug: 'shenxingjiasu', price: '15元/月起' },
    ],
    internalLinks: [
      { label: '场景化推荐清单', href: '/recommendations/' },
      { label: '23家排行榜', href: '/rankings/' },
    ],
    subsections: [
      {
        id: 'sec-01-1',
        title: '一、预算分层选型：8–10元入门、15–20元均衡与25–30元进阶',
        href: '/articles/topics/2027-airport-recommendation-guide/#一、',
        body: '不同价格带直接对应机场可采购的跨境带宽与入口冗余成本。8–10元入门档（如闪电鼠、大佬云、榴莲云、环球梯、光年梯）适合轻量检索与低成本试错；15–20元均衡档适合高频办公与日常流媒体；22–30元进阶档则需重点核验月流量配额与倍率规则。',
      },
      {
        id: 'sec-01-2',
        title: '二、按真实使用场景匹配：学术检索、远程开发与流媒体',
        href: '/articles/topics/2027-airport-recommendation-guide/#二、',
        body: '科研与文档查询看重网页首字节响应与低断流；远程 SSH/Git 与 AI IDE 依赖长连接稳定性与固定出口地区；4K 流媒体则更考验晚高峰单线程持续吞吐量与落地节点 IP 声誉。',
      },
      {
        id: 'sec-01-3',
        title: '三、主备双方案容灾策略与月付试错原则',
        href: '/articles/topics/2027-airport-recommendation-guide/#三、',
        body: '任何单一服务商都可能面临上游光缆割接或入口域名维护。建议采用「1家主力月付机场 + 1家备用方案」组合，首次购买一律选择月付周期验证本地三网兼容性。',
      },
    ],
  },
  {
    index: 2,
    code: 'SEC-02',
    title: '机场排行榜与品牌对比',
    subtitle: '解读机场笔记 23 家收录品牌的固定排位规则、透明化参数对比与非虚构评估基准。',
    articleUrl: '/articles/topics/airport-ranking-and-comparison/',
    categoryLabel: '机场排行榜',
    categoryHref: '/rankings/',
    layoutVariant: 'matrix',
    faq: {
      q: '为什么机场笔记不给未连续拨测的品牌编造延迟和在线率分数？',
      a: '网络延迟与晚高峰速度高度依赖用户本地宽带运营商与测试时段，编造统一跑分极易误导新手；本站坚持只展示核实后的公开参数与可复现自测方法。',
    },
    relatedBrands: [
      { name: '闪电鼠', slug: 'shandianshu', price: 'Rank #1 主推' },
      { name: '榴莲云', slug: 'liulianyun', price: 'Rank #3' },
      { name: '极连云', slug: 'jilianyun', price: 'Rank #7' },
    ],
    internalLinks: [
      { label: '23家完整榜单', href: '/rankings/' },
      { label: '品牌档案库', href: '/reviews/#brands' },
    ],
    subsections: [
      {
        id: 'sec-02-1',
        title: '一、23家品牌榜单顺位与主推结构说明',
        href: '/articles/topics/airport-ranking-and-comparison/#一、',
        body: '全站排行榜固定第1名为闪电鼠（主推），第2名为大佬云，第3–6名依次为榴莲云、神行加速、云界线、环球梯，第7名为极连云，第8–23名固定排序展示，确保读者每次访问都能获得一致的索引位置。',
      },
      {
        id: 'sec-02-2',
        title: '二、横向对比四要素：起步价、链路、协议与优惠码',
        href: '/articles/topics/airport-ranking-and-comparison/#二、',
        body: '在横向比较23家品牌时，重点对照起步月费（8元至30元）、线路类型（IEPL、IPLC 专线或复合内网专线）、统一采用的 VLESS 协议栈以及可用优惠码，避免被单一宣传口径迷惑。',
      },
      {
        id: 'sec-02-3',
        title: '三、如何结合自身宽带运营商解读榜单',
        href: '/articles/topics/airport-ranking-and-comparison/#三、',
        body: '电信、联通与移动宽带在跨境出口与 BGP 入口调度上存在明显差异。榜单是筛选候选名单的起点，最终决策应以个人晚高峰实际连接体验为准。',
      },
    ],
  },
  {
    index: 3,
    code: 'SEC-03',
    title: '机场深度测评',
    subtitle: '建立公开、可复现的独立测评框架，还原每家机场的真实协议栈、线路特征与潜在局限。',
    articleUrl: '/articles/topics/airport-deep-review-methodology/',
    categoryLabel: '品牌深度测评',
    categoryHref: '/reviews/',
    layoutVariant: 'editorial',
    faq: {
      q: '普通用户如何快速辨别一篇机场测评是否客观可信？',
      a: '看它是否明确标注测试宽带、时段与套餐档位，是否同时指出局限与风险提示，以及是否避免使用「全网最快」「永不跑路」等绝对化承诺。',
    },
    relatedBrands: [
      { name: '云界线', slug: 'yunjiexian', price: '15元/月起' },
      { name: '边缘节点', slug: 'bianyuanjiedian', price: '22元/月' },
      { name: '飞V', slug: 'feiv', price: '25元/月' },
    ],
    internalLinks: [
      { label: '23篇品牌测评', href: '/reviews/#latest' },
      { label: '商业合作披露', href: '/disclosure/' },
    ],
    subsections: [
      {
        id: 'sec-03-1',
        title: '一、商家公开数据与本站实测验证的严格边界',
        href: '/articles/topics/airport-deep-review-methodology/#一、',
        body: '机场笔记将「起步价、线路标注、协议、优惠码」归类为商家申报静态参数，而将延迟、吞吐、在线率视为受环境影响的动态运行时指标，未实测绝不虚构数字。',
      },
      {
        id: 'sec-03-2',
        title: '二、链路真伪、单线程吞吐与解锁稳定性核验方法',
        href: '/articles/topics/airport-deep-review-methodology/#二、',
        body: '通过对比早晚延迟基线、使用单线程下载检验真实可用带宽，并结合路由追踪与 DNS 泄漏自检，全面评估机场的工程交付质量。',
      },
      {
        id: 'sec-03-3',
        title: '三、运维透明度、工单响应与长期生命周期观察',
        href: '/articles/topics/airport-deep-review-methodology/#三、',
        body: '成熟团队通常具备清晰的公告机制、备用入口发布页与透明的节点倍率标注。评测不仅看当下速度，更看重长期可维护性。',
      },
    ],
  },
  {
    index: 4,
    code: 'SEC-04',
    title: '新手机场选购指南',
    subtitle: '从零开始的安全选购清单：识别营销话术、选对月付套餐、完成开源客户端首次连通。',
    articleUrl: '/articles/topics/beginner-airport-buying-guide/',
    categoryLabel: '使用教程',
    categoryHref: '/guides/',
    layoutVariant: 'checklist',
    faq: {
      q: '新手第一次购买机场最容易踩的坑是什么？',
      a: '主要有三点：直接购买超长年付导致试错成本过高、从搜索引擎广告下载了非官方盗版客户端、以及开启全局模式导致国内软件变慢。',
    },
    relatedBrands: [
      { name: '闪电鼠', slug: 'shandianshu', price: '8元/月起' },
      { name: '光年梯', slug: 'guangnianti', price: '10元/月' },
      { name: '鲲鹏加速', slug: 'kunpengjiasu', price: '15元/月' },
    ],
    internalLinks: [
      { label: '新手使用教程', href: '/guides/' },
      { label: '全平台客户端', href: '/clients/' },
    ],
    subsections: [
      {
        id: 'sec-04-1',
        title: '一、购买前必查的 5 项基础条件与防坑底线',
        href: '/articles/topics/beginner-airport-buying-guide/#一、',
        body: '确认支持 VLESS 等现代协议、优先选择月付、核对设备并发数限制、检查是否有透明的流量倍率说明，并远离远低于行业带宽成本的「无限流量」噱头。',
      },
      {
        id: 'sec-04-2',
        title: '二、安全下载开源客户端与导入订阅链接步骤',
        href: '/articles/topics/beginner-airport-buying-guide/#二、',
        body: '仅通过 GitHub 官方 Release 或官方 App Store 获取 Clash Verge Rev、v2rayN、Shadowrocket 等软件，复制订阅 URL 后选择「规则模式」即可兼顾内外网速度。',
      },
      {
        id: 'sec-04-3',
        title: '三、试用期内的自我验收清单（早晚对比测试）',
        href: '/articles/topics/beginner-airport-buying-guide/#三、',
        body: '在购买后前 7 天内分别测试工作日上午与晚高峰 21:00 的网页打开速度、4K 视频起播与客户端断连次数，以此作为下月是否续费的客观依据。',
      },
    ],
  },
  {
    index: 5,
    code: 'SEC-05',
    title: '机场套餐价格研究',
    subtitle: '拆解 8 元、15–20 元与 25–30 元三大价格档位背后的带宽经济学与隐性成本。',
    articleUrl: '/articles/topics/airport-pricing-tiers-research/',
    categoryLabel: '机场价格对比',
    categoryHref: '/pricing/',
    layoutVariant: 'matrix',
    faq: {
      q: '是不是价格越贵的机场一定越好用？',
      a: '不一定。25–30 元档位通常面向大流量或高并发需求，如果个人月消耗不足 50GB，15–20 元甚至 8–10 元的精准配额套餐反而更具性价比。',
    },
    relatedBrands: [
      { name: '大佬云', slug: 'dalaoyun', price: '8元/月起' },
      { name: '光速云', slug: 'guangsuyun', price: '15元/月' },
      { name: '浪网', slug: 'langwang', price: '30元/月' },
    ],
    internalLinks: [
      { label: '23家价格对比表', href: '/pricing/' },
      { label: '流量倍率分析', href: '/articles/topics/airport-traffic-multiplier-analysis/' },
    ],
    subsections: [
      {
        id: 'sec-05-1',
        title: '一、23 家机场起步价格带分布与成本结构',
        href: '/articles/topics/airport-pricing-tiers-research/#一、',
        body: '8–10 元档共有 5 家品牌，主打低门槛入场；15–20 元档聚集了 11 家主流品牌，覆盖多数个人办公需求；22–30 元档共 7 家，定价更高但需对应核查流量配额。',
      },
      {
        id: 'sec-05-2',
        title: '二、核算真实「每 100GB 可用流量成本」的方法',
        href: '/articles/topics/airport-pricing-tiers-research/#二、',
        body: '不能只看月费绝对值，还需结合套餐内包含的总 GB 数与节点倍率折算实际单价，同时评估自身每月真实消耗，避免购买过剩配额造成浪费。',
      },
      {
        id: 'sec-05-3',
        title: '三、优惠码使用规则与长周期预付风险控制',
        href: '/articles/topics/airport-pricing-tiers-research/#三、',
        body: '合理利用 sd88、dly88、ll88 等合作优惠码可降低首购门槛，但仍建议将单次预付周期控制在 1–3 个月内，规避服务商变动带来的沉没成本。',
      },
    ],
  },
  {
    index: 6,
    code: 'SEC-06',
    title: 'IEPL专线技术研究',
    subtitle: '解析国际以太网专线（IEPL）的二层点对点传输特征、优势边界与适用场景。',
    articleUrl: '/articles/topics/iepl-dedicated-line-research/',
    categoryLabel: '线路技术研究',
    categoryHref: '/tech/',
    layoutVariant: 'brief',
    faq: {
      q: 'IEPL 专线为什么在晚高峰通常比公网直连更稳定？',
      a: '因为 IEPL 通过运营商点对点二层专网传输，不参与民用公网国际出口的拥塞竞争，从而大幅降低晚高峰丢包与路由抖动。',
    },
    relatedBrands: [
      { name: '闪电鼠', slug: 'shandianshu', price: 'IEPL+内网专线' },
      { name: '神行加速', slug: 'shenxingjiasu', price: 'IEPL' },
      { name: '飞V', slug: 'feiv', price: 'IEPL' },
    ],
    internalLinks: [
      { label: '线路技术研究', href: '/tech/' },
      { label: 'IPLC 技术研究', href: '/articles/topics/iplc-dedicated-line-research/' },
    ],
    subsections: [
      {
        id: 'sec-06-1',
        title: '一、IEPL 物理链路架构与以太网二层透传原理',
        href: '/articles/topics/iepl-dedicated-line-research/#一、',
        body: 'IEPL（International Ethernet Private Line）在境内接入节点与境外落地机房之间建立透明以太网通道，显著减少公网 BGP 跨国跳数与中间链路不确定性。',
      },
      {
        id: 'sec-06-2',
        title: '二、国内入口中转 + IEPL 专线的混合工程实现',
        href: '/articles/topics/iepl-dedicated-line-research/#二、',
        body: '用户本地先连接国内电信/联通/移动入口服务器，再经由深港或沪日 IEPL 专线送往海外落地机，兼顾本地接入速度与跨境传输稳定性。',
      },
      {
        id: 'sec-06-3',
        title: '三、IEPL 成本限制与识别「假专线」的技术线索',
        href: '/articles/topics/iepl-dedicated-line-research/#三、',
        body: '专线按 Mbps 计费且价格高昂，因此机场常通过流量配额或倍率平衡成本。用户可通过对比早晚延迟差与连续单线程下载稳定性初步判断链路成色。',
      },
    ],
  },
  {
    index: 7,
    code: 'SEC-07',
    title: 'IPLC专线技术研究',
    subtitle: '深入对比国际私有租用线路（IPLC）与 IEPL 的技术异同及在 23 家品牌中的应用。',
    articleUrl: '/articles/topics/iplc-dedicated-line-research/',
    categoryLabel: '线路技术研究',
    categoryHref: '/tech/',
    layoutVariant: 'brief',
    faq: {
      q: 'IPLC 专线和 IEPL 专线对普通用户来说体验差别大吗？',
      a: '两者同属运营商级跨境私有专线，对终端用户而言核心优势都是低抖动与晚高峰抗拥塞；实际体验更多取决于机场采购的总带宽冗余与入口调度质量。',
    },
    relatedBrands: [
      { name: '光速云', slug: 'guangsuyun', price: 'IPLC 专线' },
      { name: '隐形人', slug: 'yinxingren', price: 'IPLC 专线' },
      { name: '灵动云', slug: 'lingdongyun', price: 'IPLC 专线' },
    ],
    internalLinks: [
      { label: '线路对比矩阵', href: '/tech/#routes' },
      { label: 'VLESS 协议研究', href: '/articles/topics/airport-protocol-vless-technology/' },
    ],
    subsections: [
      {
        id: 'sec-07-1',
        title: '一、IPLC 私有电路概念与传统 SDH/OTN 承载特征',
        href: '/articles/topics/iplc-dedicated-line-research/#一、',
        body: 'IPLC（International Private Leased Circuit）是传统点对点国际专线租用电路，具备独占物理或虚通道带宽特性，在跨国企业组网与高稳定代理场景中历史悠久。',
      },
      {
        id: 'sec-07-2',
        title: '二、IPLC 专线配合 VLESS 协议的封装开销优化',
        href: '/articles/topics/iplc-dedicated-line-research/#二、',
        body: '在私有专线内部叠加 VLESS 轻量协议与合理 MTU/MSS 调优，可以避免分片重传损耗，提升移动终端与软路由在跨洋连接下的实际吞吐效率。',
      },
      {
        id: 'sec-07-3',
        title: '三、23 家品牌中 IPLC 专线阵营的选型观察',
        href: '/articles/topics/iplc-dedicated-line-research/#三、',
        body: '光速云、隐形人、灵动云、梯子云、暮光加速、浪网、速界、瞬云、云图、鲲鹏加速、星岛梦均标注采用 IPLC 专线，价格覆盖 15–30 元区间，选购时宜对比各自流量配额。',
      },
    ],
  },
  {
    index: 8,
    code: 'SEC-08',
    title: '机场线路稳定性分析',
    subtitle: '拆解影响跨境代理长期可用率的四大工程环节：本地宽带、入口调度、专线与落地池。',
    articleUrl: '/articles/topics/airport-route-stability-analysis/',
    categoryLabel: '机场排行榜',
    categoryHref: '/rankings/',
    layoutVariant: 'matrix',
    faq: {
      q: '为什么同一家机场在不同城市或不同宽带上的稳定性表现差异很大？',
      a: '因为「本地宽带 → 机场国内入口」这一段仍走国内公网，跨省跨网互联质量会直接影响整体延迟与丢包率。',
    },
    relatedBrands: [
      { name: '环球梯', slug: 'huanqiuti', price: '内网专线+IEPL' },
      { name: '闪电鼠', slug: 'shandianshu', price: 'IEPL+内网专线' },
      { name: '鲲鹏加速', slug: 'kunpengjiasu', price: 'IPLC 专线' },
    ],
    internalLinks: [
      { label: '稳定性排行', href: '/rankings/' },
      { label: '故障排查手册', href: '/faq/' },
    ],
    subsections: [
      {
        id: 'sec-08-1',
        title: '一、四段式链路拆解：定位掉线与卡顿的真实责任段',
        href: '/articles/topics/airport-route-stability-analysis/#一、',
        body: '一次完整的代理请求经过本地网络、国内入口、跨境专线与海外落地四个阶段。理解分段故障特征有助于区分是本地 Wi-Fi 问题还是机场节点异常。',
      },
      {
        id: 'sec-08-2',
        title: '二、三网（电信/联通/移动）跨网接入与 BGP 调度影响',
        href: '/articles/topics/airport-route-stability-analysis/#二、',
        body: '具备三网 BGP 或多省分流入口的机场能减少跨网绕行。用户在测试节点时应重点关注对应自己宽带运营商的入口前缀。',
      },
      {
        id: 'sec-08-3',
        title: '三、客户端自动切换（url-test）与容灾（fallback）策略',
        href: '/articles/topics/airport-route-stability-analysis/#三、',
        body: '合理配置客户端故障转移策略组可在单节点波动时秒级切换备用线路，同时应避免对 AI 登录会话启用高频自动切换。',
      },
    ],
  },
  {
    index: 9,
    code: 'SEC-09',
    title: '机场晚高峰表现评估',
    subtitle: '拒绝白天空载跑分误导，建立 20:00–23:30 晚高峰真实吞吐与抖动自测标准。',
    articleUrl: '/articles/topics/airport-late-peak-evaluation/',
    categoryLabel: '机场排行榜',
    categoryHref: '/rankings/',
    layoutVariant: 'matrix',
    faq: {
      q: '如何在家用电脑上科学测试机场的晚高峰表现？',
      a: '建议在 21:00 左右使用单线程大文件下载或 4K 视频连接速度观测，同时连续运行 HTTP 首字节延迟测试，观察 P95 抖动是否剧烈升高。',
    },
    relatedBrands: [
      { name: '暮光加速', slug: 'muguangjiasu', price: '20元/月' },
      { name: '神行加速', slug: 'shenxingjiasu', price: '15元/月起' },
      { name: '速界', slug: 'sujie', price: '15元/月' },
    ],
    internalLinks: [
      { label: '晚高峰基准研究', href: '/articles/late-peak-stability-benchmark/' },
      { label: '排行榜总表', href: '/rankings/' },
    ],
    subsections: [
      {
        id: 'sec-09-1',
        title: '一、晚高峰拥塞成因：出口带宽、入口 QoS 与用户并发',
        href: '/articles/topics/airport-late-peak-evaluation/#一、',
        body: '晚间 20:00–23:30 家庭娱乐与海外办公流量高度重叠，若机场存在过度超售或单入口带宽不足，就会在此时集中暴露高丢包现象。',
      },
      {
        id: 'sec-09-2',
        title: '二、单线程吞吐量 vs 多线程 Speedtest 跑分陷阱',
        href: '/articles/topics/airport-late-peak-evaluation/#二、',
        body: '多线程测速通过 8–16 条并发连接掩盖单连接拥塞；而网页首开、SSH 与高清视频缓冲主要依赖单线程 TCP 吞吐性能。',
      },
      {
        id: 'sec-09-3',
        title: '三、四步可复现晚高峰本地自测流程',
        href: '/articles/topics/airport-late-peak-evaluation/#三、',
        body: '分别记录工作日上午与晚间 21:00 的首字节耗时、单线程下载速率、丢包重传与视频缓冲表现，4 天即可完成客观验收。',
      },
    ],
  },
  {
    index: 10,
    code: 'SEC-10',
    title: '机场流量倍率分析',
    subtitle: '看懂 1x、1.5x、2x 与高倍率节点背后的扣费逻辑，精确核算真实流量消耗。',
    articleUrl: '/articles/topics/airport-traffic-multiplier-analysis/',
    categoryLabel: '机场价格对比',
    categoryHref: '/pricing/',
    layoutVariant: 'matrix',
    faq: {
      q: '节点名称后面标注的 [2x] 或 [0.5x] 是什么意思？',
      a: '这是流量倍率标记。使用 [2x] 节点下载 1GB 文件会扣除账户 2GB 流量配额；而 [0.5x] 节点仅扣除 0.5GB。',
    },
    relatedBrands: [
      { name: '二猫云', slug: 'ermaoyun', price: '25元/月' },
      { name: '浪网', slug: 'langwang', price: '30元/月' },
      { name: '大佬云', slug: 'dalaoyun', price: '8元/月起' },
    ],
    internalLinks: [
      { label: '价格对比矩阵', href: '/pricing/' },
      { label: '分流省流指南', href: '/guides/' },
    ],
    subsections: [
      {
        id: 'sec-10-1',
        title: '一、为什么专线机场需要设置差异化节点倍率',
        href: '/articles/topics/airport-traffic-multiplier-analysis/#一、',
        body: '不同地区的跨境专线与稀有原生落地 IP 采购成本差异巨大，透明标注倍率比统一暗中限速更能保障高频关键节点的可用性。',
      },
      {
        id: 'sec-10-2',
        title: '二、如何计算考虑倍率后的真实每 GB 流量成本',
        href: '/articles/topics/airport-traffic-multiplier-analysis/#二、',
        body: '用「月付实付金额 ÷（标称月流量 ÷ 常用节点平均倍率）」得出真实有效单价，避免被大额标称流量配合高倍率误导。',
      },
      {
        id: 'sec-10-3',
        title: '三、通过精准分流规则降低无效高倍率流量消耗',
        href: '/articles/topics/airport-traffic-multiplier-analysis/#三、',
        body: '将国内云盘、系统更新、视频缓存与 Docker 国内镜像设为 DIRECT 直连，只让必要海外流量走高价值节点，可节省 40% 以上配额。',
      },
    ],
  },
  {
    index: 11,
    code: 'SEC-11',
    title: '机场协议与VLESS技术',
    subtitle: '深入解析 VLESS 无状态轻量协议架构、TLS/Reality 伪装原理与多核客户端生态。',
    articleUrl: '/articles/topics/airport-protocol-vless-technology/',
    categoryLabel: '线路技术研究',
    categoryHref: '/tech/#protocols',
    layoutVariant: 'brief',
    faq: {
      q: '为什么 23 家收录品牌目前都主力支持 VLESS 协议？',
      a: 'VLESS 具备零冗余加密开销、原生适配 XTLS-Vision/Reality 抗探测特性，且已被 Clash Verge Rev、v2rayN、Shadowrocket 与 sing-box 全面支持。',
    },
    relatedBrands: [
      { name: '大佬云', slug: 'dalaoyun', price: 'VLESS · IEPL' },
      { name: '闪跃', slug: 'shanyue', price: 'VLESS · IEPL' },
      { name: '瞬云', slug: 'shunyun', price: 'VLESS · IPLC' },
    ],
    internalLinks: [
      { label: '协议演进对比', href: '/tech/#protocols' },
      { label: '客户端支持矩阵', href: '/clients/' },
    ],
    subsections: [
      {
        id: 'sec-11-1',
        title: '一、VLESS 与 VMess/Trojan 的设计哲学差异',
        href: '/articles/topics/airport-protocol-vless-technology/#一、',
        body: 'VLESS 剥离了自身冗余加密层，将安全性完全交由成熟 TLS 1.3 或专线隧道承载，在低功耗路由器与手机端上显著降低 CPU 占用。',
      },
      {
        id: 'sec-11-2',
        title: '二、XTLS-Vision 与 Reality 抗特征识别机制',
        href: '/articles/topics/airport-protocol-vless-technology/#二、',
        body: '通过消除 TLS-in-TLS 嵌套特征并借用真实大厂站点握手指纹，大幅提升了公网复杂网络环境下的长连接抗干扰韧性。',
      },
      {
        id: 'sec-11-3',
        title: '三、系统时钟同步与 VLESS 客户端内核版本要求',
        href: '/articles/topics/airport-protocol-vless-technology/#三、',
        body: '使用 VLESS+TLS 需确保本地设备系统时间误差在 30 秒以内，并及时更新 Mihomo、Xray 或 sing-box 核心以获得完整参数支持。',
      },
    ],
  },
  {
    index: 12,
    code: 'SEC-12',
    title: '机场节点选择指南',
    subtitle: '香港、日本、新加坡、美国与欧洲节点的地理路由特征与业务场景精准匹配。',
    articleUrl: '/articles/topics/airport-node-selection-guide/',
    categoryLabel: '使用教程',
    categoryHref: '/guides/',
    layoutVariant: 'checklist',
    faq: {
      q: '是不是所有场景都应该无脑选延迟最低的香港节点？',
      a: '并非如此。香港节点延迟最低适合日常网页与开发资料，但部分 AI 服务与特定区域流媒体仅向日本、新加坡或美国节点开放，需按业务分流。',
    },
    relatedBrands: [
      { name: '云界线', slug: 'yunjiexian', price: '15元/月起' },
      { name: '星岛梦', slug: 'xingdaomeng', price: '20元/月' },
      { name: '云图', slug: 'yuntu', price: '20元/月' },
    ],
    internalLinks: [
      { label: '分流策略教程', href: '/guides/#rules' },
      { label: 'AI工具专题', href: '/ai-tools/' },
    ],
    subsections: [
      {
        id: 'sec-12-1',
        title: '一、亚太核心节点（香港 / 台湾 / 日本 / 新加坡）适用边界',
        href: '/articles/topics/airport-node-selection-guide/#一、',
        body: '香港物理距离最近，适合 GitHub、文档检索与实时交互；日本与新加坡兼顾较低延迟与更广泛的海外 SaaS 及 AI 地区兼容性。',
      },
      {
        id: 'sec-12-2',
        title: '二、欧美节点（美西 / 美东 / 欧洲）高延迟容忍场景',
        href: '/articles/topics/airport-node-selection-guide/#二、',
        body: '虽然跨太平洋延迟通常高于亚太节点，但美国节点在面向北美电商、特定 AI 生态与美区流媒体库时具备不可替代的地区优势。',
      },
      {
        id: 'sec-12-3',
        title: '三、按业务域名自动路由的多地区策略组模板',
        href: '/articles/topics/airport-node-selection-guide/#三、',
        body: '利用 Mihomo 规则分组将日常代理设为亚太优选，将 AI 工具独立绑定至手动锁定的日本/美国组，实现速度与稳定性的双赢。',
      },
    ],
  },
  {
    index: 13,
    code: 'SEC-13',
    title: '机场客户端使用教程',
    subtitle: '全平台 13 款主流客户端选型总览：Mihomo、sing-box 与 Xray 核心能力对比。',
    articleUrl: '/articles/topics/airport-client-tutorial-hub/',
    categoryLabel: 'AI工具与客户端',
    categoryHref: '/clients/',
    layoutVariant: 'checklist',
    faq: {
      q: '开源客户端和机场自己打包的一键客户端应该选哪一种？',
      a: '强烈建议优先选择 GitHub 开源社区维护的通用客户端（如 Clash Verge Rev、v2rayN、v2rayNG），透明度更高且方便随时切换或备份多家机场订阅。',
    },
    relatedBrands: [
      { name: '闪电鼠', slug: 'shandianshu', price: 'VLESS 全兼容' },
      { name: '大佬云', slug: 'dalaoyun', price: 'VLESS 全兼容' },
      { name: '梯子云', slug: 'tiziyun', price: 'VLESS 全兼容' },
    ],
    internalLinks: [
      { label: '13款客户端独立教程', href: '/clients/' },
      { label: 'DNS防泄漏加固', href: '/security/' },
    ],
    subsections: [
      {
        id: 'sec-13-1',
        title: '一、三大底层代理核心（Mihomo / sing-box / Xray）演进',
        href: '/articles/topics/airport-client-tutorial-hub/#一、',
        body: 'Mihomo 延续 Clash YAML 规则生态；sing-box 以统一现代 JSON 配置与高性能 TUN 见长；Xray-core 则在 VLESS/Reality 原生协议上保持参考标准地位。',
      },
      {
        id: 'sec-13-2',
        title: '二、系统代理模式 vs TUN 虚拟网卡模式选择逻辑',
        href: '/articles/topics/airport-client-tutorial-hub/#二、',
        body: '浏览器通常遵循系统代理，但终端 CLI、游戏及部分桌面 IDE 会绕过系统代理；此时开启 TUN 模式即可在三层网络栈接管规则分流。',
      },
      {
        id: 'sec-13-3',
        title: '三、跨平台 13 款客户端独立详细教程入口导航',
        href: '/articles/topics/airport-client-tutorial-hub/#三、',
        body: '本站已为 Windows、macOS、iOS 与 Android 共 13 款主流客户端分别撰写超过 1500 字的独立完整教程，覆盖安装校验、订阅导入与故障排查。',
      },
    ],
  },
  {
    index: 14,
    code: 'SEC-14',
    title: 'Windows机场使用指南',
    subtitle: '深入对比 Windows 端 Clash Verge Rev、v2rayN 与 Clash Nyanpasu 的安装与 TUN 调优。',
    articleUrl: '/articles/topics/windows-airport-usage-guide/',
    categoryLabel: 'AI工具与客户端',
    categoryHref: '/clients/clash-verge-rev-windows/',
    layoutVariant: 'checklist',
    faq: {
      q: 'Windows 开启 TUN 模式后提示需要管理员权限或服务模式安装失败怎么办？',
      a: '需以管理员身份运行客户端并安装虚拟网卡服务（Service Mode），同时检查是否与第三方安全软件或残留网卡驱动冲突。',
    },
    relatedBrands: [
      { name: '闪电鼠', slug: 'shandianshu', price: '8元/月起' },
      { name: '神行加速', slug: 'shenxingjiasu', price: '15元/月起' },
      { name: '飞V', slug: 'feiv', price: '25元/月' },
    ],
    internalLinks: [
      { label: 'Clash Verge Rev (Win)', href: '/clients/clash-verge-rev-windows/' },
      { label: 'v2rayN 教程', href: '/clients/v2rayn-windows/' },
      { label: 'Clash Nyanpasu 教程', href: '/clients/clash-nyanpasu-windows/' },
    ],
    subsections: [
      {
        id: 'sec-14-1',
        title: '一、Windows 三大开源客户端定位与选型建议',
        href: '/articles/topics/windows-airport-usage-guide/#一、',
        body: 'Clash Verge Rev 界面现代、覆写友好；v2rayN 轻量且支持多核心切换；Clash Nyanpasu 注重多核扩展与 UI 体验，三者均完美支持 VLESS 订阅。',
      },
      {
        id: 'sec-14-2',
        title: '二、Windows 防火墙、系统代理残留与 UWP 应用回环解除',
        href: '/articles/topics/windows-airport-usage-guide/#二、',
        body: '异常断电或强行退出客户端可能留下系统代理设置导致无法上网；养成正常退出或开启 TUN 模式的习惯可彻底规避此类故障。',
      },
      {
        id: 'sec-14-3',
        title: '三、Windows 终端（PowerShell / Git / WSL2）代理穿透',
        href: '/articles/topics/windows-airport-usage-guide/#三、',
        body: '配合 TUN 模式或配置 HTTP_PROXY 环境变量与 WSL2 mirrored 网络模式，让命令行开发工具稳定共享代理通道。',
      },
    ],
  },
  {
    index: 15,
    code: 'SEC-15',
    title: 'macOS机场使用指南',
    subtitle: 'Apple Silicon / Intel Mac 下 Clash Verge Rev、Mihomo Party 与 sing-box 实战配置。',
    articleUrl: '/articles/topics/macos-airport-usage-guide/',
    categoryLabel: 'AI工具与客户端',
    categoryHref: '/clients/clash-verge-rev-macos/',
    layoutVariant: 'checklist',
    faq: {
      q: 'macOS 打开 GitHub 下载的客户端提示「已损坏，无法打开」怎么处理？',
      a: '这是 macOS Gatekeeper 对未公证应用的安全拦截。在确认官方哈希校验无误后，可在系统设置隐私与安全性中允许打开，或移除隔离属性。',
    },
    relatedBrands: [
      { name: '灵动云', slug: 'lingdongyun', price: '20元/月' },
      { name: '云界线', slug: 'yunjiexian', price: '15元/月起' },
      { name: '隐形人', slug: 'yinxingren', price: '24元/月' },
    ],
    internalLinks: [
      { label: 'Clash Verge Rev (Mac)', href: '/clients/clash-verge-rev-macos/' },
      { label: 'Mihomo Party 教程', href: '/clients/mihomo-party-macos/' },
      { label: 'sing-box (Mac)', href: '/clients/sing-box-macos/' },
    ],
    subsections: [
      {
        id: 'sec-15-1',
        title: '一、macOS 主流开源客户端架构与 ARM64 原生适配',
        href: '/articles/topics/macos-airport-usage-guide/#一、',
        body: 'Clash Verge Rev、Mihomo Party 与 sing-box 均已提供 Apple Silicon 原生构建，在 M 系列芯片 Mac 上运行极低功耗且唤醒恢复迅速。',
      },
      {
        id: 'sec-15-2',
        title: '二、macOS TUN 模式与 iCloud 私有中继（Private Relay）冲突排查',
        href: '/articles/topics/macos-airport-usage-guide/#二、',
        body: '使用第三方代理客户端时建议关闭 Safari/macOS 系统自带的 iCloud 私有中继，避免双重隧道引发 DNS 解析错乱或网页超时。',
      },
      {
        id: 'sec-15-3',
        title: '三、macOS 终端、Homebrew 与 Xcode/Cursor 代理协同',
        href: '/articles/topics/macos-airport-usage-guide/#三、',
        body: '利用客户端「复制终端代理命令」或开启增强 TUN 模式，一站式解决 brew、git、npm 与 AI 编程工具网络连接难题。',
      },
    ],
  },
  {
    index: 16,
    code: 'SEC-16',
    title: 'iOS机场使用指南',
    subtitle: '全面解析 iPhone / iPad 上 Shadowrocket、Stash、Quantumult X 与 Surge 的选型与配置。',
    articleUrl: '/articles/topics/ios-airport-usage-guide/',
    categoryLabel: 'AI工具与客户端',
    categoryHref: '/clients/shadowrocket-ios/',
    layoutVariant: 'checklist',
    faq: {
      q: '为什么国区 App Store 搜不到 Shadowrocket（小火箭）？',
      a: '网络代理工具需使用非中国大陆地区的 Apple ID 登录 App Store 搜索下载购买；切勿使用来源不明的共享账号以免手机被锁。',
    },
    relatedBrands: [
      { name: '闪跃', slug: 'shanyue', price: '24元/月' },
      { name: '榴莲云', slug: 'liulianyun', price: '8元/月起' },
      { name: '瞬云', slug: 'shunyun', price: '20元/月' },
    ],
    internalLinks: [
      { label: 'Shadowrocket 教程', href: '/clients/shadowrocket-ios/' },
      { label: 'Stash 教程', href: '/clients/stash-ios/' },
      { label: 'Quantumult X 教程', href: '/clients/quantumult-x-ios/' },
      { label: 'Surge 教程', href: '/clients/surge-ios/' },
    ],
    subsections: [
      {
        id: 'sec-16-1',
        title: '一、iOS 四大客户端定价、学习曲线与核心差异对比',
        href: '/articles/topics/ios-airport-usage-guide/#一、',
        body: 'Shadowrocket 轻量高性价比；Stash 完美兼容 Clash YAML 订阅；Quantumult X 擅长重写脚本；Surge 则是面向专业网络调试的旗舰工具。',
      },
      {
        id: 'sec-16-2',
        title: '二、iOS 蜂窝网络与 Wi-Fi 切换不断流设置要点',
        href: '/articles/topics/ios-airport-usage-guide/#二、',
        body: '合理配置按需连接（On-Demand）、开启连通性测试与本地 DNS 缓存策略，确保地铁/户外基站切换后迅速恢复代理通道。',
      },
      {
        id: 'sec-16-3',
        title: '三、Apple ID 安全购买与配置文件隐私保护规范',
        href: '/articles/topics/ios-airport-usage-guide/#三、',
        body: '坚持独立注册外区个人账号购买软件，下载远程覆写规则前审查脚本内容，防范恶意 HTTPS 解密规则泄露敏感信息。',
      },
    ],
  },
  {
    index: 17,
    code: 'SEC-17',
    title: 'Android机场使用指南',
    subtitle: '安卓端 Clash Meta、v2rayNG 与 sing-box 后台保活、分应用代理与续航优化方案。',
    articleUrl: '/articles/topics/android-airport-usage-guide/',
    categoryLabel: 'AI工具与客户端',
    categoryHref: '/clients/clash-meta-android/',
    layoutVariant: 'checklist',
    faq: {
      q: '安卓手机锁屏一会儿代理就断掉怎么解决？',
      a: '需要将代理客户端加入系统「电池优化白名单」，开启后台自启动权限，并在最近任务栏锁定应用卡片不被系统内存回收。',
    },
    relatedBrands: [
      { name: '极连云', slug: 'jilianyun', price: '18元/月起' },
      { name: '光速云', slug: 'guangsuyun', price: '15元/月' },
      { name: '速界', slug: 'sujie', price: '15元/月' },
    ],
    internalLinks: [
      { label: 'Clash Meta (Android)', href: '/clients/clash-meta-android/' },
      { label: 'v2rayNG 教程', href: '/clients/v2rayng-android/' },
      { label: 'sing-box (Android)', href: '/clients/sing-box-android/' },
    ],
    subsections: [
      {
        id: 'sec-17-1',
        title: '一、Android 三款主流开源客户端安装与校验指南',
        href: '/articles/topics/android-airport-usage-guide/#一、',
        body: 'Clash Meta for Android、v2rayNG 与 sing-box 均可通过 GitHub Release 或 F-Droid 获取 APK，安装前请认准 arm64-v8a 架构与官方签名。',
      },
      {
        id: 'sec-17-2',
        title: '二、安卓分应用代理（绕过国内银行与日常 App）实践',
        href: '/articles/topics/android-airport-usage-guide/#二、',
        body: '利用 Android VPNService 的「黑名单/绕过模式」，将微信、支付宝、网银与本地外卖软件排除在代理之外，既省电又防风控。',
      },
      {
        id: 'sec-17-3',
        title: '三、国产定制系统（MIUI / ColorOS / HarmonyOS）保活设置',
        href: '/articles/topics/android-airport-usage-guide/#三、',
        body: '针对各品牌手机的省电策略，整理无限制后台耗电、通知栏常驻与私密 DNS 关闭步骤，避免长期挂机断连。',
      },
    ],
  },
  {
    index: 18,
    code: 'SEC-18',
    title: 'AI工具与机场网络使用指南',
    subtitle: '探讨 ChatGPT、Claude、Gemini、Cursor 等 AI 工具的官方接入条件、分流策略与合规边界。',
    articleUrl: '/articles/topics/ai-tools-and-airport-network/',
    categoryLabel: 'AI工具与客户端',
    categoryHref: '/ai-tools/',
    layoutVariant: 'editorial',
    faq: {
      q: '使用机场节点一定能访问所有 AI 工具吗？',
      a: '不能保证。各 AI 平台对服务可用地区、出口 IP 声誉及风控策略会动态调整，没有任何机场能够承诺覆盖全部 AI 工具或特定区域功能。',
    },
    relatedBrands: [
      { name: '灵动云', slug: 'lingdongyun', price: '20元/月' },
      { name: '云界线', slug: 'yunjiexian', price: '15元/月起' },
      { name: '闪电鼠', slug: 'shandianshu', price: '8元/月起' },
    ],
    internalLinks: [
      { label: 'AI工具专题中心', href: '/ai-tools/' },
      { label: 'ChatGPT 指南', href: '/ai-tools/chatgpt/' },
      { label: 'Claude 指南', href: '/ai-tools/claude/' },
      { label: 'Cursor 指南', href: '/ai-tools/cursor/' },
    ],
    subsections: [
      {
        id: 'sec-18-1',
        title: '一、AI 平台风控机制：为什么频繁换区会导致验证或降级',
        href: '/articles/topics/ai-tools-and-airport-network/#一、',
        body: 'AI 服务商不仅校验出口国家/地区，还会评估共享 IP 声誉、IPv4/IPv6 一致性与会话期间 IP 跳变频率。固定出口远比频繁测速切换更稳妥。',
      },
      {
        id: 'sec-18-2',
        title: '二、IDE 与 CLI 编程工具（Cursor / Copilot）网络排错',
        href: '/articles/topics/ai-tools-and-airport-network/#二、',
        body: '解决流式 SSE 输出中断、HTTP/2 代理兼容以及终端命令行环境变量配置问题，提升开发工作流连续性。',
      },
      {
        id: 'sec-18-3',
        title: '三、合规使用原则与敏感代码/商业数据安全边界',
        href: '/articles/topics/ai-tools-and-airport-network/#三、',
        body: '明确区分个人测试与企业合规要求，避免向第三方共享代理上传未脱敏密钥与机密源码，并遵守各 AI 平台服务条款。',
      },
    ],
  },
  {
    index: 19,
    code: 'SEC-19',
    title: '机场常见故障排查',
    subtitle: '订阅拉取失败、TLS 握手超时、有延迟无网速与 DNS 污染的 5 分钟结构化排错手册。',
    articleUrl: '/articles/topics/airport-common-troubleshooting/',
    categoryLabel: '常见问题',
    categoryHref: '/faq/',
    layoutVariant: 'checklist',
    faq: {
      q: '节点测速有延迟数字但网页一直打不开，最常见原因是什么？',
      a: '通常是浏览器其他代理扩展冲突、本地 DNS 解析异常或系统代理残留。建议先关闭冲突扩展、切换到 TUN 模式并检查 DNS 连通性。',
    },
    relatedBrands: [
      { name: '瞬云', slug: 'shunyun', price: '20元/月' },
      { name: '鲲鹏加速', slug: 'kunpengjiasu', price: '15元/月' },
      { name: '大佬云', slug: 'dalaoyun', price: '8元/月起' },
    ],
    internalLinks: [
      { label: '常见问题中心', href: '/faq/' },
      { label: 'DNS 防泄漏指南', href: '/security/' },
    ],
    subsections: [
      {
        id: 'sec-19-1',
        title: '一、订阅更新失败（Timeout / 403 / 格式解析报错）排查',
        href: '/articles/topics/airport-common-troubleshooting/#一、',
        body: '逐步排查本地时间误差、订阅域名被本地宽带屏蔽、客户端版本过旧不支持 VLESS 以及机场后端 User-Agent 校验限制。',
      },
      {
        id: 'sec-19-2',
        title: '二、节点全红或单节点超时：本地网络 vs 机场维护判定',
        href: '/articles/topics/airport-common-troubleshooting/#二、',
        body: '通过切换手机热点对比测试、登录官网查看维护公告以及检测本地防火墙拦截，快速定位故障根源。',
      },
      {
        id: 'sec-19-3',
        title: '三、DNS 泄漏与浏览器 WebRTC 真实 IP 暴露修复',
        href: '/articles/topics/airport-common-troubleshooting/#三、',
        body: '配置 Fake-IP 与加密 DoH/DoT 分流解析，并在浏览器侧限制 WebRTC 接口暴露，防止访问记录与真实地区外泄。',
      },
    ],
  },
  {
    index: 20,
    code: 'SEC-20',
    title: '机场推荐FAQ与购买决策',
    subtitle: '汇总从下单前核验、优惠码使用、设备限制到账号隐私隔离的终极购买决策问答。',
    articleUrl: '/articles/topics/airport-recommendation-faq-decision/',
    categoryLabel: '常见问题',
    categoryHref: '/faq/',
    layoutVariant: 'editorial',
    faq: {
      q: '如何在 23 家收录品牌中做出最终的下单决策？',
      a: '先确定每月预算带（8–10元、15–20元或22–30元），再选择对应线路标注与可用优惠码，通过官网先购买 1 个月套餐结合本地宽带实测验收。',
    },
    relatedBrands: [
      { name: '闪电鼠', slug: 'shandianshu', price: 'Rank #1 主推' },
      { name: '大佬云', slug: 'dalaoyun', price: 'Rank #2' },
      { name: '极连云', slug: 'jilianyun', price: 'Rank #7' },
    ],
    internalLinks: [
      { label: '关于我们', href: '/about/' },
      { label: '商业合作披露', href: '/disclosure/' },
    ],
    subsections: [
      {
        id: 'sec-20-1',
        title: '一、预算、周期与退款/售后条款核心问答',
        href: '/articles/topics/airport-recommendation-faq-decision/#一、',
        body: '明确跨境代理服务的数字消费属性与不可抗力风险，坚持以小额月付试错代替重金赌长周期年付，保护个人资金安全。',
      },
      {
        id: 'sec-20-2',
        title: '二、多设备并发、路由器接入与订阅保密原则',
        href: '/articles/topics/airport-recommendation-faq-decision/#二、',
        body: '妥善保管个人订阅 URL 不外泄，理解同源 IP 限制与设备数审计规则，避免因家庭成员或公司内网共享导致账号风控。',
      },
      {
        id: 'sec-20-3',
        title: '三、日常金融直连隔离与长期知识库更新订阅',
        href: '/articles/topics/airport-recommendation-faq-decision/#三、',
        body: '始终保持境内银行、政务与主邮箱账号规则直连，并通过站内档案与专题目录持续跟踪服务商动态变化。',
      },
    ],
  },
];
