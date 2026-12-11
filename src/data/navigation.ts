export interface SubNavItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  id: string;
  num: string;
  label: string;
  href: string;
  categorySlug: string;
  primaryKeyword: string;
  description: string;
  subItems: SubNavItem[];
}

export const PRIMARY_NAV: NavItem[] = [
  {
    id: 'home',
    num: '00',
    label: '首页',
    href: '/',
    categorySlug: 'home',
    primaryKeyword: '机场笔记 / 机场推荐与测评门户',
    description: '23 家 VLESS 专线机场数据库、20 大研究板块与全站专题总览。',
    subItems: [
      { label: '23家机场排行榜', href: '/#ranking-directory', description: '按品牌、价格与线路筛选 23 家机场' },
      { label: '完整内容索引', href: '/topics/', description: '按研究主题浏览全站测评、教程与技术资料' },
      { label: '站内搜索', href: '/search/', description: '按关键词、品牌、协议检索全站资料' },
    ],
  },
  {
    id: 'recommendations',
    num: '01',
    label: '机场推荐与精选榜单',
    href: '/recommendations/',
    categorySlug: 'recommendations',
    primaryKeyword: '机场推荐',
    description: '2027 机场推荐综合指南，按高性价比入门、IEPL/IPLC 专线与使用场景精选。',
    subItems: [
      { label: '2027机场推荐综合指南', href: '/articles/topics/2027-airport-recommendation-guide/', description: '按预算与场景构建长期稳定代理方案' },
      { label: '高性价比机场推荐', href: '/recommendations/#budget', description: '8–15元月付高性价比入门与主流档位' },
      { label: 'IEPL与IPLC专线推荐', href: '/recommendations/#premium', description: '18–30元进阶专线档位横向选型' },
    ],
  },
  {
    id: 'rankings',
    num: '02',
    label: '机场排行榜与品牌排名',
    href: '/rankings/',
    categorySlug: 'rankings',
    primaryKeyword: '机场排行榜',
    description: '23 家收录机场的固定顺位榜单、稳定性分析与晚高峰评估基准。',
    subItems: [
      { label: '23家机场固定综合排行榜', href: '/rankings/#stability', description: '闪电鼠第1主推至第23名完整榜单' },
      { label: '机场稳定性与晚高峰评估', href: '/articles/late-peak-stability-benchmark/', description: '20:00–23:30 拥塞检测与验收标准' },
      { label: '机场使用体验与场景评估', href: '/scenarios/', description: '流媒体、远程办公与跨网漫游评估' },
    ],
  },
  {
    id: 'reviews',
    num: '03',
    label: '23家机场深度测评中心',
    href: '/reviews/',
    categorySlug: 'reviews',
    primaryKeyword: '机场测评',
    description: '23 家品牌独立深度测评长文、品牌档案库与透明化测评方法论。',
    subItems: [
      { label: '23家机场品牌档案库', href: '/brands/', description: '集中检索全部 23 家基础参数与优惠码' },
      { label: '全部品牌深度测评文章', href: '/reviews/#latest', description: '23 篇独立测评报告与 3 组专属 FAQ' },
      { label: '机场笔记独立测评方法论', href: '/articles/topics/airport-deep-review-methodology/', description: '商家声明与实测验证的严格边界' },
    ],
  },
  {
    id: 'pricing',
    num: '04',
    label: '机场价格与套餐选购',
    href: '/pricing/',
    categorySlug: 'pricing',
    primaryKeyword: '机场价格对比',
    description: '23 家机场 8–30 元月付价格矩阵、流量倍率计算与优惠码使用须知。',
    subItems: [
      { label: '机场月付套餐价格梯度', href: '/pricing/#monthly', description: '8元、15–20元与22–30元档位对比' },
      { label: '机场流量倍率与套餐分析', href: '/multipliers/', description: '0.5x/1x/2x 倍率与真实单位成本核算' },
      { label: '优惠码与退款续费须知', href: '/articles/faq/payment-and-after-sales-guide/', description: '月付试错、续费重置与防骗清单' },
    ],
  },
  {
    num: '05',
    id: 'tech',
    label: '机场线路与专线技术研究',
    href: '/tech/',
    categorySlug: 'tech',
    primaryKeyword: '机场线路技术',
    description: 'IEPL/IPLC 专线技术区别、国内 BGP 多线中转、CN2 GIA/9929 与延迟丢包分析。',
    subItems: [
      { label: 'IEPL与IPLC专线技术对比', href: '/articles/iepl-iplc-bgp-architecture-guide/', description: '物理链路原理与真假专线核验' },
      { label: 'BGP中转与CDN容灾研究', href: '/articles/tech/domestic-bgp-multi-line-transit/', description: '三网 BGP Anycast 调度与公网隧道' },
      { label: '机场协议与网络技术研究', href: '/protocols/', description: 'VLESS+Reality、Hysteria2、Trojan、SS-2022' },
    ],
  },
  {
    id: 'clients',
    num: '06',
    label: '机场客户端使用教程',
    href: '/clients/',
    categorySlug: 'clients',
    primaryKeyword: '机场使用教程',
    description: 'Windows、macOS、iOS、Android 13 款主流客户端独立配置教程与 AI 工具专题。',
    subItems: [
      { label: 'Windows / macOS 客户端', href: '/clients/#matrix', description: 'Clash Verge Rev、v2rayN、Mihomo Party 等' },
      { label: 'iOS / Android 客户端', href: '/clients/#matrix', description: 'Shadowrocket 小火箭、Stash、v2rayNG 等' },
      { label: 'AI工具网络环境与客户端指南', href: '/ai-tools/', description: 'ChatGPT、Claude、Gemini、Cursor 等 10 大专题' },
    ],
  },
  {
    id: 'guides',
    num: '07',
    label: '机场新手入门与选购指南',
    href: '/guides/',
    categorySlug: 'guides',
    primaryKeyword: '机场选购指南',
    description: '新手选购避坑 4 步流程、Clash 规则分流实操及多客户端订阅管理备份。',
    subItems: [
      { label: '2027新手机场选购指南', href: '/articles/topics/beginner-airport-buying-guide/', description: '从零避坑到首次连通完整流程' },
      { label: 'Clash规则分流实操指南', href: '/articles/guides/clash-rule-routing-practical-guide/', description: 'Mihomo 匹配顺序、no-resolve 与直连隔离' },
      { label: '多客户端订阅管理与备份', href: '/articles/guides/multi-client-subscription-backup/', description: '跨平台同步与 Token 防泄漏规范' },
    ],
  },
  {
    id: 'security',
    num: '08',
    label: '机场安全与隐私保护',
    href: '/security/',
    categorySlug: 'security',
    primaryKeyword: '机场安全与隐私',
    description: 'DNS 污染与泄漏排查、Fake-IP 防泄漏加固、账号风控防护与高敏身份隔离。',
    subItems: [
      { label: 'DNS污染及DNS泄漏排查', href: '/articles/dns-leak-and-privacy-hardening/', description: 'DoH 分层解析与 WebRTC 泄漏检测' },
      { label: '账号风控与审计全解析', href: '/articles/faq/account-risk-control-and-audit/', description: '设备并发限制、订阅保密与防钓鱼' },
      { label: '商业合作披露与安全声明', href: '/disclosure/', description: '推广链接标注规范与使用边界' },
    ],
  },
  {
    id: 'faq',
    num: '09',
    label: '机场常见问题与故障排查',
    href: '/faq/',
    categorySlug: 'faq',
    primaryKeyword: '机场常见问题',
    description: '订阅导入失败、Timeout 超时、TLS 握手异常、流量异常消耗与支付售后排错。',
    subItems: [
      { label: '订阅导入失败与连接超时', href: '/articles/faq/subscription-and-connection-troubleshooting/', description: 'Timeout、SSL Error 与系统时间排查' },
      { label: '账号风控与流量异常排查', href: '/articles/faq/account-risk-control-and-audit/', description: '设备限制与后台偷跑流量诊断' },
      { label: '支付、续费与售后常识', href: '/articles/faq/payment-and-after-sales-guide/', description: '月付/年付选择与维护公告判断' },
    ],
  },
];

export const EXTRA_TOPICS_NAV: NavItem[] = [
  {
    id: 'protocols',
    num: '10',
    label: '机场协议与网络技术研究',
    href: '/protocols/',
    categorySlug: 'tech',
    primaryKeyword: '机场协议研究',
    description: 'VLESS + Reality、Hysteria2 (QUIC)、Trojan 与 Shadowsocks-2022 四大协议深度研究。',
    subItems: [],
  },
  {
    id: 'multipliers',
    num: '11',
    label: '机场流量倍率与套餐分析',
    href: '/multipliers/',
    categorySlug: 'pricing',
    primaryKeyword: '机场流量倍率',
    description: '0.5x/1x/2x 流量倍率计算方法、真实可用流量换算与分流省流指南。',
    subItems: [],
  },
  {
    id: 'scenarios',
    num: '12',
    label: '机场使用体验与场景评估',
    href: '/scenarios/',
    categorySlug: 'rankings',
    primaryKeyword: '机场使用体验',
    description: '晚高峰稳定性、4K 流媒体、远程开发、软路由与移动跨网漫游场景评估。',
    subItems: [],
  },
  {
    id: 'brands',
    num: '13',
    label: '机场品牌档案与资料库',
    href: '/brands/',
    categorySlug: 'reviews',
    primaryKeyword: '机场品牌档案',
    description: '23 家收录机场的完整品牌档案、起步价格、线路标注、优惠码与官方入口。',
    subItems: [],
  },
  {
    id: 'ai-tools',
    num: '14',
    label: 'AI工具网络环境与客户端指南',
    href: '/ai-tools/',
    categorySlug: 'clients',
    primaryKeyword: 'AI工具网络环境',
    description: 'ChatGPT、Claude、Gemini、DeepSeek、Cursor 等 10 大 AI 工具接入与排错指南。',
    subItems: [],
  },
];
