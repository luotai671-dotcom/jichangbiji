export interface Level3Item {
  title: string;
  href: string;
  keyword: string;
}

export interface Level2Topic {
  id: string;
  title: string;
  description: string;
  href: string;
  keyword: string;
  level3: Level3Item[];
}

export interface Level1Topic {
  num: string;
  id: string;
  title: string;
  href: string;
  primaryKeyword: string;
  description: string;
  level2: Level2Topic[];
}

export const TOPIC_HIERARCHY: Level1Topic[] = [
  {
    num: '01',
    id: 'recommendations',
    title: '机场推荐与精选榜单',
    href: '/recommendations/',
    primaryKeyword: '机场推荐',
    description: '围绕 2027 机场推荐、高性价比月付、IEPL/IPLC 专线与不同使用场景构建的独立选型中心。',
    level2: [
      {
        id: 'rec-2027',
        title: '2027机场推荐综合指南',
        description: '按预算、物理链路与终端生态构建长期稳定代理方案。',
        href: '/articles/topics/2027-airport-recommendation-guide/',
        keyword: '2027机场推荐',
        level3: [
          { title: '8–10元入门与15–20元均衡档位怎么选', href: '/articles/topics/airport-pricing-tiers-research/', keyword: '机场月付套餐怎么选择' },
          { title: '主备双机场容灾与防失联配置方案', href: '/articles/topics/airport-recommendation-faq-decision/', keyword: '机场推荐购买决策' },
          { title: '闪电鼠（Rank #1 主推）入门基准解析', href: '/articles/brands/shandianshu-review/', keyword: '闪电鼠机场测评' },
        ],
      },
      {
        id: 'rec-budget',
        title: '高性价比机场推荐',
        description: '低门槛月付方案对比、倍率核验与成本边界分析。',
        href: '/recommendations/#budget',
        keyword: '高性价比机场推荐',
        level3: [
          { title: '低价机场套餐如何选择与避坑', href: '/articles/topics/beginner-airport-buying-guide/', keyword: '低价机场套餐如何选择' },
          { title: 'IEPL机场与普通中转机场怎么比较', href: '/articles/iepl-iplc-bgp-architecture-guide/', keyword: 'IEPL机场线路分析' },
          { title: '机场优惠码和套餐价格如何核实', href: '/articles/faq/payment-and-after-sales-guide/', keyword: '机场优惠码使用' },
        ],
      },
      {
        id: 'rec-iepl-iplc',
        title: 'IEPL与IPLC专线机场推荐',
        description: '聚焦运营商级跨境私有专线的物理优势与品牌分布。',
        href: '/recommendations/#premium',
        keyword: 'IEPL机场推荐',
        level3: [
          { title: 'IEPL专线物理架构与带宽成本逻辑', href: '/articles/topics/iepl-dedicated-line-research/', keyword: 'IEPL机场线路分析' },
          { title: 'IPLC专线原理与远程办公场景适配', href: '/articles/topics/iplc-dedicated-line-research/', keyword: 'IPLC机场线路区别' },
          { title: '极连云（18元/月 IEPL）定位解析', href: '/articles/brands/jilianyun-review/', keyword: '极连云机场测评' },
        ],
      },
      {
        id: 'rec-scenarios',
        title: '不同使用场景机场选择',
        description: '区分学术检索、远程开发、流媒体与多设备家庭网关需求。',
        href: '/scenarios/',
        keyword: '机场使用场景选择',
        level3: [
          { title: '轻度办公与学术检索流量规划', href: '/articles/brands/liulianyun-review/', keyword: '榴莲云机场推荐' },
          { title: '香港、日本、新加坡与美西节点怎么选', href: '/articles/topics/airport-node-selection-guide/', keyword: '机场节点分析' },
          { title: '机场晚高峰稳定性评估方法', href: '/articles/topics/airport-late-peak-evaluation/', keyword: '机场晚高峰稳定性分析' },
        ],
      },
    ],
  },
  {
    num: '02',
    id: 'rankings',
    title: '机场排行榜与品牌排名',
    href: '/rankings/',
    primaryKeyword: '机场排行榜',
    description: '23 家收录机场的固定顺位榜单、透明参数对照及拒绝虚构跑分的评估基准。',
    level2: [
      {
        id: 'rank-23',
        title: '23家机场固定综合排行榜',
        description: '闪电鼠第1主推、大佬云第2、榴莲云至环球梯第3–6、极连云第7及第8–23名完整榜单。',
        href: '/rankings/#stability',
        keyword: '机场推荐排名',
        level3: [
          { title: '机场推荐排名应该看哪些客观指标', href: '/articles/topics/airport-ranking-and-comparison/', keyword: '机场推荐排名指标' },
          { title: '闪电鼠 Rank #1 品牌档案与入口', href: '/brands/shandianshu/', keyword: '闪电鼠机场' },
          { title: '大佬云 Rank #2 品牌档案与入口', href: '/brands/dalaoyun/', keyword: '大佬云机场评测' },
        ],
      },
      {
        id: 'rank-stability',
        title: '机场稳定性分析与晚高峰评估',
        description: '20:00–23:30 国际出口拥塞机理与单线程验收标准。',
        href: '/articles/late-peak-stability-benchmark/',
        keyword: '机场稳定性分析',
        level3: [
          { title: '机场线路晚高峰拥堵原因与排查', href: '/articles/late-peak-stability-benchmark/', keyword: '机场晚高峰稳定性分析' },
          { title: '影响跨境长连接可用率的工程因素', href: '/articles/topics/airport-route-stability-analysis/', keyword: '机场稳定性' },
          { title: '节点延迟、抖动与 TCP 重传定位', href: '/articles/tech/latency-and-packet-loss-analysis/', keyword: '机场节点延迟与丢包' },
        ],
      },
      {
        id: 'rank-compare',
        title: '机场品牌优缺点与参数横向对比',
        description: '严格区分商家公开数据与本站核验结论的横向对照矩阵。',
        href: '/reviews/#brands',
        keyword: '机场品牌对比',
        level3: [
          { title: '23家机场起步价与优惠码全表', href: '/pricing/', keyword: '机场价格对比' },
          { title: '未标明线路品牌的尽职调查方法', href: '/articles/brands/bianyuanjiedian-review/', keyword: '边缘节点机场测评' },
          { title: '单线程吞吐 vs 多线程测速陷阱', href: '/articles/brands/sujie-review/', keyword: '速界机场测评' },
        ],
      },
    ],
  },
  {
    num: '03',
    id: 'reviews',
    title: '23家机场深度测评中心',
    href: '/reviews/',
    primaryKeyword: '机场测评',
    description: '23 家推荐机场的独立测评长文与透明化测评方法论中心。',
    level2: [
      {
        id: 'rev-top',
        title: '第1–7名核心主力机场深度测评',
        description: '涵盖闪电鼠、大佬云、榴莲云、神行加速、云界线、环球梯与极连云。',
        href: '/reviews/#latest',
        keyword: '机场品牌深度测评',
        level3: [
          { title: '闪电鼠机场深度测评（8元起 IEPL+内网专线）', href: '/articles/brands/shandianshu-review/', keyword: '闪电鼠机场测评' },
          { title: '大佬云机场深度测评（8元起 IEPL/VLESS）', href: '/articles/brands/dalaoyun-review/', keyword: '大佬云机场评测' },
          { title: '环球梯机场深度测评（8元起 内网专线+IEPL）', href: '/articles/brands/huanqiuti-review/', keyword: '环球梯机场测评' },
          { title: '榴莲云机场深度测评（8元起 IEPL）', href: '/articles/brands/liulianyun-review/', keyword: '榴莲云机场测评' },
        ],
      },
      {
        id: 'rev-mid',
        title: '第8–23名特色与进阶机场评测',
        description: '涵盖光速云、光年梯、隐形人、飞V、灵动云、浪网、云图、星岛梦等 16 家独立报告。',
        href: '/reviews/#brands',
        keyword: '机场品牌评测',
        level3: [
          { title: '神行加速与云界线 15元档测评', href: '/articles/brands/shenxingjiasu-review/', keyword: '神行加速机场测评' },
          { title: '云界线 Rule-Provider 开发者分流测评', href: '/articles/brands/yunjiexian-review/', keyword: '云界线机场测评' },
          { title: '浪网（30元 IPLC）性价比审计报告', href: '/articles/brands/langwang-review/', keyword: '浪网机场测评' },
        ],
      },
      {
        id: 'rev-method',
        title: '机场笔记独立测评方法论',
        description: '不虚构未测数据、不把商家宣传当作第三方实测的评测规范。',
        href: '/articles/topics/airport-deep-review-methodology/',
        keyword: '机场测评标准',
        level3: [
          { title: '商家公开参数与本站实测验证边界', href: '/articles/topics/airport-deep-review-methodology/', keyword: '机场测评方法论' },
          { title: '商业合作链接与推广披露声明', href: '/disclosure/', keyword: '商业合作与利益披露' },
          { title: '关于机场笔记编辑部', href: '/about/', keyword: '机场笔记' },
        ],
      },
    ],
  },
  {
    num: '04',
    id: 'pricing',
    title: '机场价格与套餐选购',
    href: '/pricing/',
    primaryKeyword: '机场价格对比',
    description: '系统对比 8–30 元月付套餐、年付风险、流量倍率计算与优惠码使用规则。',
    level2: [
      {
        id: 'price-monthly',
        title: '机场月付套餐与年付套餐对比',
        description: '8–10元、15–20元、22–30元三大价格带的带宽经济学分析。',
        href: '/pricing/#monthly',
        keyword: '机场套餐选择',
        level3: [
          { title: '机场月付套餐与年付套餐怎么选择', href: '/articles/faq/payment-and-after-sales-guide/', keyword: '机场月付套餐怎么选择' },
          { title: '23家机场起步价梯度拆解研究', href: '/articles/topics/airport-pricing-tiers-research/', keyword: '机场价格对比' },
          { title: '高价档位单位 GB 成本审计方法', href: '/articles/brands/ermaoyun-review/', keyword: '二猫云机场测评' },
        ],
      },
      {
        id: 'price-multiplier',
        title: '机场流量倍率与实际可用成本',
        description: '识别 0.5x/1x/2x 倍率规则，核算真实每 GB 单价。',
        href: '/multipliers/',
        keyword: '机场流量倍率',
        level3: [
          { title: '机场流量倍率 0.5x 和 1x/2x 有什么区别', href: '/articles/topics/airport-traffic-multiplier-analysis/', keyword: '机场流量倍率怎么算' },
          { title: '机场流量消耗过快如何排查与分流省流', href: '/articles/faq/account-risk-control-and-audit/', keyword: '机场流量消耗异常' },
          { title: '机场不限时套餐与主备搭配思路', href: '/articles/topics/airport-recommendation-faq-decision/', keyword: '机场不限时套餐' },
        ],
      },
      {
        id: 'price-coupon',
        title: '机场优惠码与退款续费须知',
        description: '23 家可用优惠码汇总、续费重置逻辑与售后凭证准备。',
        href: '/pricing/#rules',
        keyword: '机场优惠码',
        level3: [
          { title: '优惠码首单/周期核验与防骗指南', href: '/articles/faq/payment-and-after-sales-guide/', keyword: '机场优惠码使用指南' },
          { title: '购买机场服务前 8 步风险检查清单', href: '/articles/faq/payment-and-after-sales-guide/#十、', keyword: '新手机场购买前检查' },
          { title: '10元与15元无优惠码直购品牌对照', href: '/articles/brands/guangsuyun-review/', keyword: '光速云机场测评' },
        ],
      },
    ],
  },
  {
    num: '05',
    id: 'tech',
    title: '机场线路与专线技术研究',
    href: '/tech/',
    primaryKeyword: '机场线路技术',
    description: '深度解析 IEPL、IPLC、国内 BGP 多线中转、CN2 GIA/9929 直连优化与 CDN 容灾。',
    level2: [
      {
        id: 'tech-iepl-iplc',
        title: 'IEPL与IPLC专线技术对比',
        description: '二层以太网专线与点对点私有租用电路的物理与成本差异。',
        href: '/articles/iepl-iplc-bgp-architecture-guide/',
        keyword: '机场线路推荐',
        level3: [
          { title: 'IEPL 与 IPLC 专线技术架构深度区别', href: '/articles/iepl-iplc-bgp-architecture-guide/', keyword: 'IPLC机场线路区别' },
          { title: 'IEPL 国际以太网专线原理与真假验证', href: '/articles/topics/iepl-dedicated-line-research/', keyword: 'IEPL机场线路分析' },
          { title: 'IPLC 专线原理与跨国办公场景适配', href: '/articles/topics/iplc-dedicated-line-research/', keyword: 'IPLC专线机场' },
        ],
      },
      {
        id: 'tech-bgp-cdn',
        title: 'BGP多线中转与CDN容灾架构',
        description: '国内三网 BGP Anycast 入口调度、公网隧道与 CDN 回源机制。',
        href: '/articles/tech/domestic-bgp-multi-line-transit/',
        keyword: 'BGP中转网络研究',
        level3: [
          { title: '国内 BGP 多线中转与 MTU/MSS 优化', href: '/articles/tech/domestic-bgp-multi-line-transit/', keyword: 'BGP多线网络架构' },
          { title: 'CDN 与中转线路的关系及容灾对比', href: '/articles/tech/cdn-and-transit-routing-relationship/', keyword: 'CDN与中转线路' },
          { title: 'CN2 GIA、AS9929 与 CMI 直连优化解析', href: '/articles/tech/cn2-gia-9929-cmi-direct-routes/', keyword: 'CN2 GIA线路' },
        ],
      },
      {
        id: 'tech-metrics',
        title: '延迟、丢包与晚高峰拥堵研究',
        description: 'RTT、抖动、TCP 重传率与 MTR/NextTrace 逐跳定位方法。',
        href: '/articles/tech/latency-and-packet-loss-analysis/',
        keyword: '机场节点分析',
        level3: [
          { title: '机场节点延迟与丢包逐跳定位方法', href: '/articles/tech/latency-and-packet-loss-analysis/', keyword: '机场节点延迟与丢包' },
          { title: '机场晚高峰 20:00–23:30 拥堵原因分析', href: '/articles/late-peak-stability-benchmark/', keyword: '机场线路晚高峰分析' },
          { title: '亚太与欧美节点地区选择实战', href: '/articles/topics/airport-node-selection-guide/', keyword: '机场节点选择指南' },
        ],
      },
    ],
  },
  {
    num: '06',
    id: 'clients',
    title: '机场客户端使用教程',
    href: '/clients/',
    primaryKeyword: '机场使用教程',
    description: 'Windows、macOS、iOS、Android 13 款主流客户端独立深度教程与订阅配置实战。',
    level2: [
      {
        id: 'cli-win',
        title: 'Windows机场客户端教程',
        description: 'Clash Verge Rev、v2rayN 与 Clash Nyanpasu 安装、订阅导入与 TUN 调优。',
        href: '/articles/topics/windows-airport-usage-guide/',
        keyword: 'Windows机场客户端配置',
        level3: [
          { title: 'Windows Clash Verge Rev 完整配置教程', href: '/clients/clash-verge-rev-windows/', keyword: 'Clash机场订阅配置教程' },
          { title: 'Windows v2rayN 多核心使用方法', href: '/clients/v2rayn-windows/', keyword: 'v2rayN客户端教程' },
          { title: 'Windows Clash Nyanpasu 使用教程', href: '/clients/clash-nyanpasu-windows/', keyword: 'Clash Nyanpasu教程' },
        ],
      },
      {
        id: 'cli-mac',
        title: 'macOS机场客户端教程',
        description: 'Apple Silicon/Intel Mac 下 Clash Verge Rev、Mihomo Party 与 sing-box 配置。',
        href: '/articles/topics/macos-airport-usage-guide/',
        keyword: 'macOS机场客户端教程',
        level3: [
          { title: 'macOS Clash Verge Rev 配置与 TUN 模式', href: '/clients/clash-verge-rev-macos/', keyword: 'macOS Clash教程' },
          { title: 'macOS Mihomo Party 图表与覆写指南', href: '/clients/mihomo-party-macos/', keyword: 'Mihomo Party教程' },
          { title: 'macOS sing-box 客户端实战教程', href: '/clients/sing-box-macos/', keyword: 'sing-box客户端教程' },
        ],
      },
      {
        id: 'cli-ios',
        title: 'iOS机场客户端教程',
        description: 'Shadowrocket（小火箭）、Stash、Quantumult X 与 Surge 购置与蜂窝防断流。',
        href: '/articles/topics/ios-airport-usage-guide/',
        keyword: 'iOS机场订阅使用指南',
        level3: [
          { title: 'Shadowrocket（小火箭）机场使用完整教程', href: '/clients/shadowrocket-ios/', keyword: '小火箭机场使用教程' },
          { title: 'Stash（iOS Clash 规则兼容）配置指南', href: '/clients/stash-ios/', keyword: 'Stash教程' },
          { title: 'Quantumult X 与 Surge 进阶分流教程', href: '/clients/quantumult-x-ios/', keyword: 'Quantumult X教程' },
        ],
      },
      {
        id: 'cli-android',
        title: 'Android机场客户端教程',
        description: 'Clash Meta、v2rayNG 与 sing-box 安卓后台保活与分应用绕过设置。',
        href: '/articles/topics/android-airport-usage-guide/',
        keyword: 'Android机场客户端教程',
        level3: [
          { title: 'Clash Meta for Android 完整教程', href: '/clients/clash-meta-android/', keyword: 'Clash Meta安卓教程' },
          { title: 'v2rayNG（Xray-core）轻量配置指南', href: '/clients/v2rayng-android/', keyword: 'v2rayNG教程' },
          { title: 'sing-box (Android) 分应用代理实战', href: '/clients/sing-box-android/', keyword: 'sing-box安卓教程' },
        ],
      },
    ],
  },
  {
    num: '07',
    id: 'guides',
    title: '机场新手入门与选购指南',
    href: '/guides/',
    primaryKeyword: '机场选购指南',
    description: '面向新手的从零选购避坑、Clash 规则分流实操及多客户端订阅备份手册。',
    level2: [
      {
        id: 'guide-start',
        title: '新手机场购买与首次连通流程',
        description: '10 分钟完成月付选型、开源软件核验与订阅导入。',
        href: '/articles/topics/beginner-airport-buying-guide/',
        keyword: '新手机场选购指南',
        level3: [
          { title: '新手机场购买前必查 5 项指标', href: '/articles/topics/beginner-airport-buying-guide/', keyword: '新手机场购买检查' },
          { title: '三大客户端核心（Mihomo/sing-box/Xray）对比', href: '/articles/topics/airport-client-tutorial-hub/', keyword: '机场客户端选型' },
          { title: '机场节点地区（港/日/新/美）选择策略', href: '/articles/topics/airport-node-selection-guide/', keyword: '机场节点选择' },
        ],
      },
      {
        id: 'guide-rules',
        title: 'Clash规则分流实操指南',
        description: 'DOMAIN-SUFFIX、RULE-SET、no-resolve 与直连金融隔离规则编写。',
        href: '/articles/guides/clash-rule-routing-practical-guide/',
        keyword: 'Clash规则分流实操',
        level3: [
          { title: 'Mihomo 规则匹配顺序与覆写脚本实战', href: '/articles/guides/clash-rule-routing-practical-guide/', keyword: 'Clash规则分流' },
          { title: 'AI 工具分流隔离策略组编写', href: '/articles/ai-tools-split-routing-guide/', keyword: 'AI工具分流规则' },
          { title: 'OpenWrt 路由器与家庭网关部署要点', href: '/articles/brands/tiziyun-review/', keyword: '软路由机场配置' },
        ],
      },
      {
        id: 'guide-backup',
        title: '多客户端订阅管理与配置备份',
        description: '跨平台同步、Token 防泄漏、域名变更回滚与本地快照保存。',
        href: '/articles/guides/multi-client-subscription-backup/',
        keyword: '机场订阅管理与备份',
        level3: [
          { title: '多设备订阅同步与本地快照防丢方案', href: '/articles/guides/multi-client-subscription-backup/', keyword: '多客户端订阅备份' },
          { title: '订阅 Token 安全与 UA 过滤机制解析', href: '/articles/brands/shunyun-review/', keyword: '瞬云机场测评' },
          { title: '双服务商异构 fallback 自动容灾配置', href: '/articles/brands/kunpengjiasu-review/', keyword: '鲲鹏加速机场测评' },
        ],
      },
    ],
  },
  {
    num: '08',
    id: 'security',
    title: '机场安全与隐私保护',
    href: '/security/',
    primaryKeyword: '机场安全与隐私',
    description: 'DNS 污染与泄漏检测、Fake-IP 加固、账号风控防护与高敏身份隔离规范。',
    level2: [
      {
        id: 'sec-dns',
        title: 'DNS污染及DNS泄漏排查',
        description: '解决 UDP 53 劫持、配置加密 DoH 与 Fake-IP 防泄漏。',
        href: '/articles/dns-leak-and-privacy-hardening/',
        keyword: '机场DNS故障',
        level3: [
          { title: 'DNS 泄漏在线检测与 Mihomo 分层解析配置', href: '/articles/dns-leak-and-privacy-hardening/', keyword: 'DNS泄漏排查' },
          { title: 'WebRTC 真实 IP 暴露封堵与隐私边界', href: '/articles/brands/yinxingren-review/', keyword: '隐形人机场测评' },
          { title: 'DoH/DoT 与 18元档 DNS 加固实践', href: '/articles/brands/jilianyun-review/', keyword: '极连云机场测评' },
        ],
      },
      {
        id: 'sec-account',
        title: '机场账号安全与防风控审计',
        description: '防范订阅泄露、多设备并发误踢与虚假客服钓鱼诈骗。',
        href: '/articles/faq/account-risk-control-and-audit/',
        keyword: '机场账号安全问题',
        level3: [
          { title: '机场账号并发 IP 限制与防封号规范', href: '/articles/faq/account-risk-control-and-audit/', keyword: '机场账号风控' },
          { title: '极简账号卫生与家庭网关聚合防误踢', href: '/articles/brands/yuntu-review/', keyword: '云图机场测评' },
          { title: '识别虚假官方客服与假冒支付网站', href: '/articles/faq/payment-and-after-sales-guide/', keyword: '机场防骗指南' },
        ],
      },
      {
        id: 'sec-client',
        title: '客户端安全校验与身份隔离',
        description: '核对开源 SHA256 哈希、拒绝魔改包、保持境内金融直连。',
        href: '/security/#client-audit',
        keyword: '机场客户端安全',
        level3: [
          { title: '商业合作披露与安全免责边界', href: '/disclosure/', keyword: '利益披露' },
          { title: 'Windows 客户端官方下载与校验步骤', href: '/clients/clash-verge-rev-windows/', keyword: 'Clash安全下载' },
          { title: 'iOS 个人外区账号购买防锁机准则', href: '/clients/shadowrocket-ios/', keyword: '小火箭安全购买' },
        ],
      },
    ],
  },
  {
    num: '09',
    id: 'faq',
    title: '机场常见问题与故障排查',
    href: '/faq/',
    primaryKeyword: '机场常见问题',
    description: '围绕订阅导入失败、Timeout 超时、TLS 握手异常、流量异常与售后规则的排错中心。',
    level2: [
      {
        id: 'faq-sub',
        title: '机场订阅导入失败与连接超时',
        description: '涵盖 Timeout、SSL Error、系统时间漂移与 DNS 污染排查。',
        href: '/articles/faq/subscription-and-connection-troubleshooting/',
        keyword: '机场订阅链接导入失败',
        level3: [
          { title: '订阅更新超时与备用域名切换方法', href: '/articles/faq/subscription-and-connection-troubleshooting/', keyword: '机场订阅导入失败' },
          { title: '系统时间偏差导致 TLS 握手失败修复', href: '/articles/topics/airport-common-troubleshooting/', keyword: '机场连接超时' },
          { title: '节点有延迟但网页打不开怎么排查', href: '/articles/topics/airport-common-troubleshooting/', keyword: '机场节点无法连接' },
        ],
      },
      {
        id: 'faq-account',
        title: '机场流量消耗异常与账号审计',
        description: '排查高倍率扣费、后台系统更新偷跑与设备数超限限制。',
        href: '/articles/faq/account-risk-control-and-audit/',
        keyword: '机场流量消耗异常',
        level3: [
          { title: '通过 Mihomo 日志排查后台异常跑流量', href: '/articles/faq/account-risk-control-and-audit/', keyword: '机场流量消耗过快' },
          { title: '机场账号设备限制与申诉流程', href: '/articles/faq/account-risk-control-and-audit/#七、', keyword: '机场设备数量限制' },
          { title: '机场速度异常与单线程测速真相', href: '/articles/brands/sujie-review/', keyword: '机场速度异常' },
        ],
      },
      {
        id: 'faq-billing',
        title: '机场支付、续费与售后处理',
        description: '涵盖月付/年付、续费重置日、维护公告与退款条款核实。',
        href: '/articles/faq/payment-and-after-sales-guide/',
        keyword: '机场售后常见问题',
        level3: [
          { title: '机场套餐到期与续费重置时间逻辑', href: '/articles/faq/payment-and-after-sales-guide/', keyword: '机场续费注意事项' },
          { title: '节点维护公告判断与备用入口保存', href: '/articles/faq/payment-and-after-sales-guide/#三、', keyword: '机场维护公告判断' },
          { title: '机场推荐 FAQ 与最终购买决策问答', href: '/articles/topics/airport-recommendation-faq-decision/', keyword: '机场购买决策FAQ' },
        ],
      },
    ],
  },
  {
    num: '10',
    id: 'protocols',
    title: '机场协议与网络技术研究',
    href: '/protocols/',
    primaryKeyword: '机场协议研究',
    description: '专注 VLESS + Reality、Hysteria2 (QUIC)、Trojan 与 Shadowsocks-2022 四大现代代理协议的深度技术解析。',
    level2: [
      {
        id: 'proto-vless',
        title: 'VLESS + Reality 协议解析',
        description: '无状态传输头、XTLS-Vision 流控与 uTLS 第三方握手指纹借用原理。',
        href: '/articles/tech/vless-reality-protocol-deep-dive/',
        keyword: 'VLESS Reality教程',
        level3: [
          { title: 'VLESS + Reality 技术架构与配置字段全解', href: '/articles/tech/vless-reality-protocol-deep-dive/', keyword: 'VLESS Reality配置' },
          { title: 'VLESS 协议演进与 23 家机场兼容生态', href: '/articles/topics/airport-protocol-vless-technology/', keyword: 'VLESS协议原理' },
          { title: 'VLESS 与 Hysteria2 使用场景对比', href: '/articles/tech/vless-vs-hysteria2-scenarios/', keyword: 'VLESS与Hysteria2对比' },
        ],
      },
      {
        id: 'proto-hy2',
        title: 'Hysteria2 (QUIC) 协议解析',
        description: 'UDP/QUIC 机制、Brutal 拥塞控制、端口跳跃与移动弱网适配。',
        href: '/articles/tech/hysteria2-quic-protocol-deep-dive/',
        keyword: 'Hysteria2配置',
        level3: [
          { title: 'Hysteria2 拥塞控制与端口跳跃配置', href: '/articles/tech/hysteria2-quic-protocol-deep-dive/', keyword: 'Hysteria2协议解析' },
          { title: '运营商 UDP QoS 对 Hysteria2 连接的影响', href: '/articles/tech/vless-vs-hysteria2-scenarios/', keyword: 'UDP QoS断流排查' },
          { title: '移动 4G/5G 漫游下的协议稳定性选择', href: '/articles/brands/shanyue-review/', keyword: '闪跃机场测评' },
        ],
      },
      {
        id: 'proto-trojan-ss2022',
        title: 'Trojan 与 Shadowsocks-2022 解析',
        description: '标准 HTTPS 伪装回落与 BLAKE3 现代防重放高吞吐加密套件。',
        href: '/articles/tech/trojan-protocol-deep-dive/',
        keyword: 'Trojan协议解析',
        level3: [
          { title: 'Trojan TLS 1.3 伪装与 Fallback 回落机制', href: '/articles/tech/trojan-protocol-deep-dive/', keyword: 'Trojan协议解析' },
          { title: 'Shadowsocks-2022 BLAKE3 与硬件加速优势', href: '/articles/tech/shadowsocks-2022-protocol-deep-dive/', keyword: 'Shadowsocks-2022教程' },
          { title: '低功耗 ARM 软路由协议加解密性能分析', href: '/articles/tech/shadowsocks-2022-protocol-deep-dive/#三、', keyword: '软路由协议性能' },
        ],
      },
    ],
  },
  {
    num: '11',
    id: 'multipliers',
    title: '机场流量倍率与套餐分析',
    href: '/multipliers/',
    primaryKeyword: '机场流量倍率',
    description: '专研机场 0.5x/1x/2x 流量倍率计费机制、真实单位成本换算与防后台偷跑规范。',
    level2: [
      {
        id: 'mul-calc',
        title: '机场流量倍率计算方法',
        description: '通过有效流量公式核算真实每 GB 成本，识破高倍率标称陷阱。',
        href: '/articles/topics/airport-traffic-multiplier-analysis/',
        keyword: '机场流量倍率怎么算',
        level3: [
          { title: '机场流量倍率 0.5x、1x 与 2x 的本质区别', href: '/articles/topics/airport-traffic-multiplier-analysis/', keyword: '机场流量倍率区别' },
          { title: '机场套餐实际可用流量如何精确计算', href: '/articles/brands/ermaoyun-review/', keyword: '机场实际可用流量计算' },
          { title: '30元高起步档位单位流量审计案例', href: '/articles/brands/langwang-review/', keyword: '浪网机场测评' },
        ],
      },
      {
        id: 'mul-tiers',
        title: '套餐周期与配额规划分析',
        description: '对比月付、季付、年付及不限时套餐在不同用量下的成本曲线。',
        href: '/articles/topics/airport-pricing-tiers-research/',
        keyword: '机场套餐实际成本',
        level3: [
          { title: '机场月付套餐与年付套餐怎么选择', href: '/articles/faq/payment-and-after-sales-guide/', keyword: '机场月付套餐怎么选择' },
          { title: '机场不限时按量套餐是否值得购买', href: '/articles/topics/airport-recommendation-faq-decision/', keyword: '机场不限时套餐' },
          { title: '23家机场起步月费完整矩阵对照', href: '/pricing/', keyword: '机场价格对比' },
        ],
      },
      {
        id: 'mul-save',
        title: '分流省流与异常消耗治理',
        description: '通过直连规则与连接审计避免系统更新与云盘消耗高倍率配额。',
        href: '/articles/guides/clash-rule-routing-practical-guide/',
        keyword: '机场流量消耗排查',
        level3: [
          { title: 'Clash 规则分流避免国内大流量走代理', href: '/articles/guides/clash-rule-routing-practical-guide/', keyword: 'Clash分流省流' },
          { title: '机场流量消耗过快如何排查', href: '/articles/faq/account-risk-control-and-audit/', keyword: '机场流量消耗过快' },
          { title: '轻度办公用户的精准配额控制模型', href: '/articles/brands/liulianyun-review/', keyword: '榴莲云机场推荐' },
        ],
      },
    ],
  },
  {
    num: '12',
    id: 'scenarios',
    title: '机场使用体验与场景评估',
    href: '/scenarios/',
    primaryKeyword: '机场使用体验',
    description: '围绕晚高峰、4K 流媒体、跨网漫游、远程开发与软路由网关的真实场景评估。',
    level2: [
      {
        id: 'scen-peak',
        title: '晚高峰与三网跨网体验评估',
        description: '聚焦 20:00–23:30 高并发拥塞期与电信/联通/移动接入差异。',
        href: '/articles/topics/airport-late-peak-evaluation/',
        keyword: '机场晚高峰稳定性分析',
        level3: [
          { title: '晚高峰 4 步可复现本地自测方法', href: '/articles/brands/shenxingjiasu-review/', keyword: '晚高峰自测' },
          { title: 'IPLC 专线在晚间高并发期的表现逻辑', href: '/articles/brands/muguangjiasu-review/', keyword: '暮光加速机场测评' },
          { title: '移动网络与跨省宽带丢包定位', href: '/articles/tech/latency-and-packet-loss-analysis/', keyword: '节点丢包分析' },
        ],
      },
      {
        id: 'scen-streaming',
        title: '4K流媒体与跨区观影场景',
        description: '分析单线程 TCP 吞吐、落地 IP 地区一致性与大屏设备接入。',
        href: '/articles/brands/feiv-review/',
        keyword: '流媒体机场使用场景',
        level3: [
          { title: '4K 流媒体单线程吞吐验收标准', href: '/articles/brands/feiv-review/', keyword: '飞V机场测评' },
          { title: '流媒体与落地 IP 地域一致性核验', href: '/articles/brands/xingdaomeng-review/', keyword: '星岛梦机场测评' },
          { title: '亚太与美西节点观影适用对比', href: '/articles/topics/airport-node-selection-guide/', keyword: '机场节点选择' },
        ],
      },
      {
        id: 'scen-dev',
        title: '远程办公、开发与家庭网关场景',
        description: '涵盖 SSH/Git 终端代理、OpenWrt 软路由与多设备手机漫游。',
        href: '/articles/brands/tiziyun-review/',
        keyword: '开发者机场使用指南',
        level3: [
          { title: 'OpenWrt 软路由透明代理工程部署', href: '/articles/brands/tiziyun-review/', keyword: '梯子云机场测评' },
          { title: 'Wi-Fi 与 4G/5G 跨网漫游防断流', href: '/articles/brands/shanyue-review/', keyword: '闪跃机场测评' },
          { title: '开发者 Rule-Provider 三层分流工作流', href: '/articles/brands/yunjiexian-review/', keyword: '云界线机场测评' },
        ],
      },
    ],
  },
  {
    num: '13',
    id: 'brands',
    title: '机场品牌档案与资料库',
    href: '/brands/',
    primaryKeyword: '机场品牌档案',
    description: '集中检索 23 家收录机场的品牌档案、起步价格、线路标注、VLESS 协议、优惠码与官方合作入口。',
    level2: [
      {
        id: 'brand-tier1',
        title: '核心主推与前七名品牌档案',
        description: '闪电鼠（主推）、大佬云、榴莲云、神行加速、云界线、环球梯、极连云。',
        href: '/brands/#tier1',
        keyword: '热门机场品牌档案',
        level3: [
          { title: '闪电鼠（Rank #1 主推 · sd88）档案', href: '/brands/shandianshu/', keyword: '闪电鼠机场' },
          { title: '大佬云（Rank #2 · dly88）档案', href: '/brands/dalaoyun/', keyword: '大佬云机场' },
          { title: '榴莲云（Rank #3 · ll88）档案', href: '/brands/liulianyun/', keyword: '榴莲云机场' },
          { title: '极连云（Rank #7 · jly888）档案', href: '/brands/jilianyun/', keyword: '极连云机场' },
        ],
      },
      {
        id: 'brand-tier2',
        title: '第8–15名专线品牌档案',
        description: '光速云、光年梯、隐形人、飞V、二猫云、闪跃、灵动云、梯子云。',
        href: '/brands/#tier2',
        keyword: 'IPLC与IEPL品牌档案',
        level3: [
          { title: '光速云与光年梯（10–15元档）档案', href: '/brands/guangsuyun/', keyword: '光速云机场' },
          { title: '隐形人与飞V（24–25元档）档案', href: '/brands/yinxingren/', keyword: '隐形人机场' },
          { title: '灵动云与梯子云档案', href: '/brands/lingdongyun/', keyword: '灵动云机场' },
        ],
      },
      {
        id: 'brand-tier3',
        title: '第16–23名收录品牌档案',
        description: '暮光加速、浪网、边缘节点、速界、瞬云、云图、鲲鹏加速、星岛梦。',
        href: '/brands/#tier3',
        keyword: '23家机场资料库',
        level3: [
          { title: '暮光加速与浪网档案', href: '/brands/muguangjiasu/', keyword: '暮光加速机场' },
          { title: '边缘节点与速界档案', href: '/brands/bianyuanjiedian/', keyword: '边缘节点机场' },
          { title: '瞬云、云图、鲲鹏加速与星岛梦档案', href: '/brands/yuntu/', keyword: '云图机场' },
        ],
      },
    ],
  },
  {
    num: '14',
    id: 'ai-tools',
    title: 'AI工具网络环境与客户端指南',
    href: '/ai-tools/',
    primaryKeyword: 'AI工具网络环境',
    description: '覆盖 ChatGPT、Claude、Gemini、DeepSeek、Cursor、Copilot、Perplexity、Midjourney 与 Grok 的合规接入与排错。',
    level2: [
      {
        id: 'ai-chat',
        title: '对话型 AI 工具网络指南',
        description: 'ChatGPT、Claude、Gemini、DeepSeek 与 Grok 的地区要求与防风控原则。',
        href: '/ai-tools/#chat',
        keyword: 'ChatGPT与Claude网络配置',
        level3: [
          { title: 'ChatGPT 官方使用与 Cloudflare 频控排查', href: '/ai-tools/chatgpt/', keyword: 'ChatGPT网络问题' },
          { title: 'Claude 账号风控边界与固定地区分流', href: '/ai-tools/claude/', keyword: 'Claude网络配置' },
          { title: 'Gemini、DeepSeek 与 Grok 网络指南', href: '/ai-tools/gemini/', keyword: 'Gemini网络限制' },
        ],
      },
      {
        id: 'ai-dev',
        title: 'AI 编程 IDE 与终端工具接入',
        description: 'Cursor、GitHub Copilot 与其他 AI CLI 的 TUN 与流式连接配置。',
        href: '/ai-tools/#dev',
        keyword: 'Cursor代理配置',
        level3: [
          { title: 'Cursor IDE 终端代理与 SSE 断流排查', href: '/ai-tools/cursor/', keyword: 'Cursor代理设置' },
          { title: 'GitHub Copilot 代理与证书信任排查', href: '/ai-tools/github-copilot/', keyword: 'Copilot网络问题' },
          { title: '灵动云与开发者终端代理实践', href: '/articles/brands/lingdongyun-review/', keyword: 'AI终端代理' },
        ],
      },
      {
        id: 'ai-creative',
        title: 'AI 搜索、图像生成与分流规范',
        description: 'Perplexity、Midjourney、多生态工具接入及合规使用声明。',
        href: '/articles/topics/ai-tools-and-airport-network/',
        keyword: 'AI工具分流规则',
        level3: [
          { title: 'Perplexity 与 Midjourney 网络排错', href: '/ai-tools/perplexity/', keyword: 'Perplexity网络问题' },
          { title: 'AI 工具与机场网络合规使用指南', href: '/articles/topics/ai-tools-and-airport-network/', keyword: 'AI工具机场分流' },
          { title: '其他主流 AI 工具（Poe/HuggingFace 等）', href: '/ai-tools/other-ai-tools/', keyword: 'AI工具网络环境' },
        ],
      },
    ],
  },
];
