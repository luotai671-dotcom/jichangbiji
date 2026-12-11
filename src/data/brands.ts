export interface AirportBrand {
  slug: string;
  name: string;
  tier: '专线旗舰' | '均衡中转' | '高性价比' | '按量备用';
  routeType: string;
  protocols: string[];
  startingPriceCny: number;
  monthlyTrafficGb: number;
  paygSupported: boolean;
  stabilityScore: number;
  speedScore: number;
  valueScore: number;
  overallScore: number;
  avgPeakLatencyMs: number;
  peakUptimePct: string;
  unlocking: string[];
  deviceLimit: string;
  summary: string;
  reviewUrl: string;
}

export const AIRPORT_BRANDS: AirportBrand[] = [
  {
    slug: 'aurora-iepl-lab',
    name: '极光专线 (Aurora IEPL)',
    tier: '专线旗舰',
    routeType: '深港/沪日双端 IEPL 内网专线',
    protocols: ['Trojan', 'Shadowsocks-2022', 'Hysteria2'],
    startingPriceCny: 38,
    monthlyTrafficGb: 200,
    paygSupported: false,
    stabilityScore: 9.6,
    speedScore: 9.5,
    valueScore: 8.2,
    overallScore: 9.3,
    avgPeakLatencyMs: 36,
    peakUptimePct: '99.8%',
    unlocking: ['Netflix', 'Disney+', 'ChatGPT', 'Claude', 'YouTube 4K'],
    deviceLimit: '不限设备数（按并发IP审计）',
    summary: '主打晚高峰低抖动与企业级跨境内网冗余，适合远程开发、高频 AI 工具调用与 4K 流媒体用户。',
    reviewUrl: '/articles/aurora-iepl-deep-review/',
  },
  {
    slug: 'meridian-bgp-cloud',
    name: '子午线云 (Meridian BGP)',
    tier: '均衡中转',
    routeType: '国内三网 BGP 多入口 + Anycast 调度',
    protocols: ['VLESS-Reality', 'Trojan', 'SS-AEAD'],
    startingPriceCny: 22,
    monthlyTrafficGb: 250,
    paygSupported: true,
    stabilityScore: 9.1,
    speedScore: 8.9,
    valueScore: 9.2,
    overallScore: 9.1,
    avgPeakLatencyMs: 52,
    peakUptimePct: '99.4%',
    unlocking: ['Netflix', 'ChatGPT', 'Gemini', 'Spotify'],
    deviceLimit: '5 台设备同时在线',
    summary: '三网北方/南方多入口智能切换，兼顾移动、联通、电信跨网表现，且提供按量不限时流量包。',
    reviewUrl: '/articles/meridian-bgp-deep-review/',
  },
  {
    slug: 'prism-relay-lite',
    name: '棱镜中转 (Prism Lite)',
    tier: '高性价比',
    routeType: '广港/京日单线公网中转 + 备用落地',
    protocols: ['Trojan', 'Hysteria2'],
    startingPriceCny: 12,
    monthlyTrafficGb: 180,
    paygSupported: false,
    stabilityScore: 8.5,
    speedScore: 8.6,
    valueScore: 9.6,
    overallScore: 8.8,
    avgPeakLatencyMs: 68,
    peakUptimePct: '98.9%',
    unlocking: ['ChatGPT', 'YouTube 4K', 'Netflix 非自制部分'],
    deviceLimit: '3 台设备同时在线',
    summary: '入门级预算下的实用方案，单价低且覆盖主流亚太与美西节点，适合日常资料检索与轻度流媒体。',
    reviewUrl: '/reviews/#brands',
  },
  {
    slug: 'anchor-payg-vault',
    name: '锚点备用 (Anchor PAYG)',
    tier: '按量备用',
    routeType: 'IEPL 混合 BGP 备用池',
    protocols: ['SS-2022', 'VLESS-Reality', 'Trojan'],
    startingPriceCny: 29,
    monthlyTrafficGb: 100,
    paygSupported: true,
    stabilityScore: 9.0,
    speedScore: 8.7,
    valueScore: 8.9,
    overallScore: 8.9,
    avgPeakLatencyMs: 49,
    peakUptimePct: '99.5%',
    unlocking: ['Claude', 'ChatGPT', 'GitHub Copilot', 'Disney+'],
    deviceLimit: '不限设备数',
    summary: '流量永久不过期（100GB 起步），专为「主力机场维护时的灾备线路」与低频出差场景设计。',
    reviewUrl: '/pricing/#payg',
  },
];
