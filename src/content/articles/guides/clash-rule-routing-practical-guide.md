---
title: "Clash 规则分流实操指南：Mihomo 匹配顺序、no-resolve 与 AI 隔离策略"
description: "系统讲解 Clash / Mihomo 内核规则分流的自上而下匹配机制，详解 DOMAIN-SUFFIX、IP-CIDR、GEOSITE、RULE-SET 与 no-resolve 参数的作用，提供 Clash Verge Rev v2.x 覆写脚本示例与 AI/网银流量隔离方案。"
pubDate: 2026-12-11
updatedDate: 2026-12-11
category: "guides"
categoryName: "使用教程"
tags:
  - "Clash分流"
  - "Mihomo"
  - "RULE-SET"
  - "no-resolve"
  - "Clash Verge Rev"
keywords:
  - "Clash 规则分流"
  - "Mihomo v1.18"
  - "no-resolve 原理"
  - "Clash Verge Rev 覆写脚本"
  - "AI 工具分流"
author: "机场笔记技术组"
readingTime: "14 分钟"
featured: false
---

在多网络环境并行的日常使用中，仅依赖机场下发的默认规则或全局代理，往往无法同时满足国内网银安全、企业内网直连与海外 AI 工具稳定访问的需求。理解内核规则匹配逻辑并建立本地覆写机制，是提升代理可用性的关键一步。更多协议与客户端选型内容，可结合[使用教程频道](/guides/)与[客户端专题](/clients/)阅读。

---

## 一、文章背景与问题定义

机场服务商在订阅配置中通常会预置基础分流规则，但在实际使用中，用户常面临三类典型冲突：

1. **高风控服务出口漂移**：ChatGPT、Claude、Cursor 等 AI 工具对出口 IP 的地域连续性与声誉分值极为敏感。若默认规则将其归入 `url-test`（自动测速）策略组，节点在延迟波动时自动切换地区，极易触发账号风控或反复验证。
2. **国内网银与政企系统误代理**：部分国内银行客户端、税务平台或政务系统域名未及时收录进公共直连列表，流量误走海外节点后，不仅延迟升高，还会因异地 IP 触发安全拦截或强制退出。
3. **DNS 提前解析引发延迟与泄漏**：当规则列表中过早出现基于 IP 的匹配项且未正确配置 `no-resolve` 时，内核会在域名匹配阶段强制发起 DNS 解析，拖慢建连速度并破坏 Fake-IP 的零延迟优势。

因此，一套可审计、可复用且不随订阅更新而丢失的本地分流策略，比频繁切换全局与规则模式更为可靠。

---

## 二、核心技术原理

目前主流桌面与移动客户端（如 Clash Verge Rev、FlClash 等）普遍采用 **Mihomo（原 Clash.Meta）** 内核。其规则引擎遵循**自上而下、首次命中即停止（First-Match）**的严格顺序原则。

### 2.1 常见规则类型与匹配维度

| 规则类型 | 匹配对象 | 典型用途与性能特征 |
| :--- | :--- | :--- |
| `DOMAIN` | 完整精确域名 | 匹配单个主机名，哈希查找效率极高 |
| `DOMAIN-SUFFIX` | 域名后缀 | 匹配主域名及全部子域名，最常用且不易误伤 |
| `DOMAIN-KEYWORD` | 域名关键字 | 子串扫描，误匹配风险较高，应尽量少用 |
| `GEOSITE` | 内置/外置域名集合 | 按分类批量匹配（如 `GEOSITE,cn`、`GEOSITE,openai`） |
| `RULE-SET` | 外部规则集引用 | 支持高性能二进制 `.mrs` 格式，便于动态热更新 |
| `IP-CIDR` / `GEOIP` | 目标 IPv4/IPv6 网段 | 依据 IP 归属或网段分流，通常需配合 `no-resolve` |
| `PROCESS-NAME` | 本地发起进程名 | 仅在桌面端或本地网卡接管时生效，用于应用级隔离 |
| `MATCH` | 兜底规则 | 必须位于规则列表最末尾，接管所有未命中流量 |

### 2.2 `no-resolve` 参数的工作机制

当客户端收到一个**域名请求**（例如浏览器访问 `example.com`）时，规则引擎按顺序向下比对。如果中间遇到一条 IP 类规则（如 `GEOIP,CN,DIRECT` 或 `IP-CIDR,192.168.0.0/16,DIRECT`）：

- **未加 `no-resolve`**：内核必须暂停规则匹配，立即向 DNS 模块查询 `example.com` 的真实 IP，拿到 IP 后再判断它是否属于 `CN` 或内网段。这一过程不仅会阻断 Fake-IP 机制下的“免解析直发远端”优化，还可能让本应由远端代理节点解析的海外域名提前在本地触发 DNS 查询。
- **加上 `no-resolve`**：若当前连接的目标是域名而非纯 IP，内核会直接跳过该 IP 规则继续向下匹配域名规则；只有当应用程序直接向纯 IP 发起连接（如 P2P、游戏客户端直连 IP，或已经走完域名规则仍未命中、在最终 `GEOIP` 阶段需要判定归属时），才触发 IP 比对。

---

## 三、相关技术架构

在 Mihomo 内核中，规则分流并非孤立运行，而是与流量接管、协议嗅探和 DNS 模块协同工作。关于底层链路与传输协议的更多细节，可参阅[线路技术研究](/tech/)频道。

```text
[应用程序流量]
   │  (系统代理 HTTP/SOCKS5 或 TUN 虚拟网卡)
   ▼
[流量嗅探 Sniffer] ── 提取 TLS SNI / HTTP Host（还原真实域名）
   │
   ▼
[规则引擎 Rules] ──── 自上而下首次命中（域名规则 -> RULE-SET -> IP 规则 -> MATCH）
   │
   ├──► [DIRECT] ────────► 本地 DNS 解析直连出口
   ├──► [AI-Tools (select)] ──► 固定单一地区落地节点
   └──► [Proxy (url-test/select)] ──► 常规代理节点组
```

这一架构中有两个关键设计点：
1. **Sniffer 域名嗅探**：在 TUN 模式下，部分应用可能先解析出 Fake-IP 或真实 IP 再发起连接。开启 Sniffer 后，内核能够从 TLS 握手的 SNI 字段或 HTTP 请求头中重新提取出原始域名，使 `DOMAIN-SUFFIX` 与 `RULE-SET` 规则依然准确生效。
2. **策略组职责分离**：日常网页浏览适合放在具备故障转移或测速能力的常规策略组，而 AI 工具、金融支付或远程桌面则应挂载到 `select`（手动固定）或 `DIRECT` 组，避免节点自动漂移。

---

## 四、实际操作流程

在实际部署中，切忌直接手动修改机场下发的原始订阅 YAML 文件，因为每次更新订阅都会覆盖本地改动。以 **Clash Verge Rev v2.x（内置 Mihomo v1.18+ 内核）** 为例，标准操作流程如下：

1. **导入并保留原始订阅**：将机场提供的订阅链接导入客户端（例如[闪电鼠](/brands/shandianshu/)、[大佬云](/brands/dalaoyun/)或[光速云](/brands/guangsuyun/)等服务商提供的标准 Clash 订阅），先确认节点列表可正常拉取与连通。
2. **开启核心基础开关**：在客户端设置中启用 `TUN 模式`（若需接管终端 CLI、IDE 或不支持系统代理的桌面软件），并在内核设置中确认域名嗅探（Sniffer）处于开启状态。
3. **编写全局扩展覆写脚本**：在「订阅」或「配置」面板中新建一个 **Script（JavaScript 覆写脚本）**，将其设置为全局扩展脚本或绑定至目标订阅。通过脚本动态向 `proxy-groups` 注入独立策略组，并向 `rules` 数组头部插入高优先级规则。
4. **验证规则命中情况**：保存并重载配置后，打开目标网页或 AI 客户端，在「连接（Connections）」面板中检索对应域名，核对右侧显示的「命中规则（Rule）」与「实际出口链（Chains）」是否符合预期。

---

## 五、配置示例及逐项解释

> **适用客户端与版本**：Clash Verge Rev v2.x（内置 Mihomo v1.18+ 内核）  
> **说明**：以下为教学示意片段（Illustrative Snippet），其中的节点名称正则匹配与规则集地址需根据你实际订阅中的节点命名习惯与可信规则源进行调整。

```javascript
// Clash Verge Rev 全局扩展覆写脚本（教学示意片段）
function main(config) {
  // 1. 提取当前订阅中的所有节点名称，过滤出适合 AI 的日/新/美节点
  const proxies = config.proxies || [];
  const aiCandidates = proxies
    .map((p) => p.name)
    .filter((name) => /日本|新加坡|美国|JP|SG|US/i.test(name));

  // 2. 注入独立的 AI 固定选择策略组，避免使用 url-test 自动切换
  config["proxy-groups"] = config["proxy-groups"] || [];
  config["proxy-groups"].unshift({
    name: "AI-Tools",
    type: "select",
    proxies: aiCandidates.length > 0 ? aiCandidates : ["DIRECT"],
  });

  // 3. 配置高性能 MRS 二进制规则集（示例引用主流开源社区维护规则）
  config["rule-providers"] = config["rule-providers"] || {};
  config["rule-providers"]["ai_custom"] = {
    type: "http",
    behavior: "domain",
    format: "mrs",
    interval: 86400,
    url: "https://example.com/rules/ai-domain.mrs",
    path: "./ruleset/ai-domain.mrs",
  };

  // 4. 在原有 rules 顶部插入高优先级隔离规则（unshift 保证最先匹配）
  const customRules = [
    // 国内网银与支付域名强制直连，防止误走代理触发异地风控
    "DOMAIN-SUFFIX,icbc.com.cn,DIRECT",
    "DOMAIN-SUFFIX,cmbchina.com,DIRECT",
    "DOMAIN-SUFFIX,alipay.com,DIRECT",
    // AI 工具走独立手动固定策略组
    "RULE-SET,ai_custom,AI-Tools",
    "DOMAIN-SUFFIX,openai.com,AI-Tools",
    "DOMAIN-SUFFIX,anthropic.com,AI-Tools",
    "DOMAIN-SUFFIX,cursor.sh,AI-Tools",
    // 局域网与国内 IP 兜底直连，加 no-resolve 避免域名阶段提前解析
    "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",
    "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
    "GEOIP,CN,DIRECT,no-resolve",
  ];

  config.rules = customRules.concat(config.rules || []);
  return config;
}
```

### 逐项解释
- **`type: "select"`（第 12 行）**：刻意选用手动选择组而非 `url-test`。用户在界面中选定某个低风险节点后，除非手动更换，否则出口 IP 保持恒定。
- **`format: "mrs"`（第 21 行）**：Mihomo v1.18+ 原生支持的二进制规则集格式，相比纯文本 YAML 体积更小、内存占用更低，且加载速度显著更快。
- **`customRules.concat(config.rules)`（第 42 行）**：将自定义规则拼接在原订阅规则之前。由于规则引擎自上而下匹配，即使原订阅规则中把 `openai.com` 分给了自动测速组，也会被顶部的 `AI-Tools` 规则提前拦截。
- **`no-resolve` 位置（第 37–39 行）**：局域网段与 `GEOIP,CN` 均附加了 `no-resolve`，确保纯域名请求在未被前面的域名规则命中前，不会因为提前探测 IP 而拖慢连接或造成本地 DNS 污染。

---

## 六、不同使用场景分析

1. **AI 工具链与海外开发场景**  
   使用 ChatGPT、Claude 或 Cursor 时，建议将相关域名（含 `auth0.com`、`oaistatic.com` 等关联资源）归入 `AI-Tools` 组，并关闭自动切换。终端调用 API 时需开启 TUN 模式或设置本地代理环境变量，确保子进程流量经过规则引擎。
2. **国内网银、证券与企业内网场景**  
   银行控件、券商软件和公司 OA 系统对源 IP 归属地与证书链校验严格。除在规则顶部添加 `DOMAIN-SUFFIX,...,DIRECT` 外，内网私有 IP 需保留 `no-resolve` 直连规则，必要时加入 `tun.route-exclude-address` 或 `dns.fake-ip-filter`。
3. **大流量下载与流媒体分离场景**  
   对于游戏更新或 BT/PT 下载等大流量应用，误走代理会快速消耗机场配额。可通过 `PROCESS-NAME` 或 `GEOSITE,category-games@cn` 在规则头部显式指定 `DIRECT`，将流媒体域名保留在专用策略组。

---

## 七、常见错误及排查

1. **`MATCH` 位置错误导致后续规则失效**：手动编辑 YAML 时若将新规则追加到末尾 `MATCH,Proxy` 之后，规则将永远不会被执行。排查时应确认自定义规则位于 `MATCH` 之前。
2. **遗漏 `no-resolve` 引发 DNS 阻塞**：若在规则前部写入不带 `no-resolve` 的 `GEOIP,CN,DIRECT`，海外域名会先触发本地 DNS 查询，受污染或超时后导致网页打开缓慢。
3. **跨平台 `PROCESS-NAME` 差异**：Windows 进程名带 `.exe` 后缀，而 macOS/Linux 不带后缀且部分区分大小写。跨设备同步应优先使用域名或 `RULE-SET`。
4. **Fake-IP 模式与直连应用冲突**：部分网银或游戏启动器会校验真实公网 IP，若收到 `198.18.0.0/16` 段虚拟地址会报错，需将其域名加入 `fake-ip-filter`。

---

## 八、安全与隐私注意事项

规则分流直接决定了流量的去向与 DNS 解析路径，配置不当可能带来隐私暴露风险。更多安全加固细节可参考[安全与隐私频道](/security/)。

1. **防范 DNS 泄漏（DNS Leak）**：在 Mihomo 配置中，建议开启 `dns.respect-rules: true` 并正确配置 `proxy-server-nameserver` 与 `nameserver-policy`。确保国内直连域名通过本地或加密的国内 DoH 解析，而海外代理域名的解析请求通过代理隧道或远端可信 DoH 完成，避免本地运营商看到用户的海外访问意图。
2. **审慎引入第三方 `rule-providers` URL**：外部规则集拥有修改流量路由的能力。若引入来源不明的第三方规则 URL，恶意维护者可能将特定金融或登录域名指向恶意代理组。建议仅使用代码托管平台上公开可审计、社区长期维护的规则源，或将常用规则下载至本地后定期人工核验更新。
3. **敏感认证流量最小化暴露**：涉及网银转账、政务身份认证及个人隐私数据的域名，应坚持走 `DIRECT` 本地加密直连，避免不必要地经过第三方中转节点。

---

## 九、实际使用建议与总结

构建高效的 Clash / Mihomo 分流体系，核心原则是**“轻量覆写、职责隔离、先域名后 IP”**：
- 保持机场原始订阅的完整性，所有个性化需求通过 Clash Verge Rev 的 JavaScript 或 YAML Merge 覆写脚本注入顶部；
- 将需要高稳定性的 AI 工具从 `url-test` 组剥离至独立的 `select` 策略组；
- 尽量使用 `DOMAIN-SUFFIX` 与 `.mrs` 格式的 `RULE-SET` 替代冗长的 `DOMAIN-KEYWORD`，并在所有位于规则前中部的 IP 规则中规范添加 `no-resolve`。

当遇到规则不生效时，优先通过客户端的「连接」日志查看实际命中的规则行与策略链，通常可以在一分钟内定位冲突点。更多常见使用疑问，欢迎继续查阅[常见问题频道](/faq/)。

---

## 十、常见问题（FAQ）

### 1. `GEOIP,CN,DIRECT,no-resolve` 中的 `no-resolve` 到底什么时候能加，什么时候不能加？
`no-resolve` 的核心作用是告诉内核：“如果当前请求的目标是域名，请不要为了匹配这条 IP 规则而提前做 DNS 解析，直接跳过它。”因此，当你把 `IP-CIDR` 或 `GEOIP` 规则放在规则列表的**前部或中部**（例如放在局域网段直连、或位于海外域名规则之前）时，**必须加上 `no-resolve`**，否则每次访问海外域名都会被这条规则强行中断去查本地 DNS，破坏 Fake-IP 效率甚至引发污染。相反，如果你把 `GEOIP,CN,DIRECT` 放在所有域名规则和 `RULE-SET` 的**最后面、紧挨着 `MATCH` 之前**，此时前面所有已知域名都已分流完毕，剩下的未命中域名正需要通过解析真实 IP 来判断它究竟是国内还是海外服务器，这种兜底场景下就可以不加 `no-resolve`，让内核完成最终的归属地判定。

### 2. 为什么已经在规则顶部添加了 `DOMAIN-SUFFIX,openai.com,AI-Tools`，打开客户端日志却发现依然走了其他规则？
出现这种现象通常有三个常见排查方向。第一，检查客户端的「模式」是否处于 **Rule（规则模式）**，若误选了 Global（全局模式），所有流量会直接走 `GLOBAL` 策略组而完全跳过规则表。第二，检查目标应用是否实际请求了关联域名而非主域名。例如访问 ChatGPT 时，页面静态资源、登录认证与 API 接口可能分别请求 `chatgpt.com`、`oaistatic.com`、`oaiusercontent.com` 或 `auth0.com`，仅添加一条 `openai.com` 无法覆盖全部关联流量，建议改用包含完整域名的 `RULE-SET`。第三，检查覆写脚本的逻辑顺序：若在脚本中使用了 `push` 而非 `unshift`（或 `concat` 顺序写反），自定义规则会被追加到原订阅规则及 `MATCH` 之后，导致永远无法被命中。

### 3. Clash Verge Rev v2.x 中使用 JavaScript 覆写（Script）和 YAML 合并（Merge）哪种更适合规则分流？
两者各有适用边界。**YAML 合并（Merge）**语法直观，适合仅需微调几个基础参数（如开关 `ipv6`、修改 `dns` 键值或简单前置少量 `prepend-rules`）的轻度用户，不需要编写代码即可完成配置覆盖。然而，当你需要根据订阅节点名称动态筛选地区（例如自动从上百个节点中过滤出“日本/新加坡/美国”注入 `AI-Tools` 策略组）、或者在订阅更新后自动重建策略组依赖关系时，静态的 YAML 合并就会显得力不从心，因为不同机场（如[闪电鼠](/brands/shandianshu/)、[光速云](/brands/guangsuyun/)）的节点命名差异很大。此时 **JavaScript 覆写脚本**具备明显的工程优势，它能通过正则表达式动态解析 `config.proxies`，安全地初始化或注入策略组与规则数组，实现“一次编写、跨不同机场订阅通用”。

### 4. 开启 TUN 模式后，国内网银客户端或企业 VPN 依然无法连通，该如何通过分流规则排查？
开启 TUN 模式后，系统几乎所有 TCP/UDP 流量都会被虚拟网卡接管，若网银或企业 VPN 异常，可按三步排查。首先，在客户端「连接」面板过滤该应用的进程名或目标 IP，确认它是否误命中了 `MATCH` 代理组；若是，则通过 `PROCESS-NAME` 或 `IP-CIDR` 将其显式指定为 `DIRECT`。其次，检查是否为 **Fake-IP 冲突**：许多企业 VPN 客户端和银行安全控件无法识别虚拟网段地址，需将企业 VPN 网关域名及网银域名加入 `dns.fake-ip-filter` 列表中，强制返回真实 IP。最后，对于使用自定义非标准协议或需要直接绑定物理网卡的硬件 U 盾、SSL VPN，仅靠规则分流 `DIRECT` 可能仍不够，应在 Mihomo 的 `tun.route-exclude-address` 中排除企业内网网段，让流量彻底绕过虚拟网卡直走物理网卡。
