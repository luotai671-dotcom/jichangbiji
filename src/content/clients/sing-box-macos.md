---
title: "sing-box macOS 原生客户端指南：App Store 部署、JSON 配置与分流实战"
name: "sing-box (macOS)"
platform: "macOS"
core: "sing-box"
license: "开源免费 GPL-3.0"
description: "macOS 原生 sing-box 客户端（SFM）完整教程，涵盖 Mac App Store 与 GitHub 官方下载、JSON 配置文件导入、Network Extension 虚拟网卡模式、分流规则及安全注意事项。"
keywords:
  - sing-box macOS
  - SFM macOS
  - sing-box 教程
  - Mac 原生代理客户端
  - sing-box 分流
  - Network Extension
pubDate: 2026-12-10
readingTime: "12 分钟"
---

## 1. 软件定位与适用平台

**sing-box (macOS)**（在苹果生态中常被称为 **SFM / sing-box for macOS**）是由 SagerNet 官方团队打造的原生图形化客户端，底层直接运行新一代通用代理平台 **sing-box** 内核。与基于 Web 前端框架（Electron / Tauri）封装的客户端不同，sing-box macOS 客户端采用 Swift 原生开发，并深度集成苹果系统的 **Network Extension（NE）** 框架，在系统兼容性、后台稳定性、休眠唤醒恢复以及功耗控制方面表现极其出色。

在协议支持方面，sing-box 内核原生支持 VLESS（含 Reality / Vision）、VMess、Trojan、Shadowsocks、Hysteria2、TUIC、WireGuard 等几乎所有现代代理协议。该客户端支持 **macOS 13.0（Ventura）及以上版本**，原生兼容 Apple Silicon（M1–M4）与 Intel 架构设备。由于它遵循苹果官方的 VPN 扩展规范，无需像传统客户端那样手动折腾复杂的 root 权限脚本，即可实现全系统级无缝流量接管，非常适合追求原生体验与极致稳定的 Mac 用户。

## 2. 下载渠道及安全检查

sing-box macOS 客户端同时提供官方应用商店与开源独立分发两个渠道，用户应避免从任何第三方网盘下载非官方编译版。

### 2.1 官方下载渠道

1. **Mac App Store（推荐）**：直接在 macOS 的 App Store 中搜索 `sing-box`（开发者为 `SagerNet` 或 `Nekohasekai`，注意核对图标与开发者名称；部分地区商店可能不可见，需使用非国区 Apple ID 登录下载）。App Store 版本经过苹果官方签名公证，安全性最高且支持自动更新。
2. **GitHub 官方 Releases（独立版）**：`https://github.com/SagerNet/sing-box/releases`（查找带有 `SFM` 字样的 `.dmg` 或 `.pkg` 安装包）。

若需了解机场如何提供 sing-box 格式订阅或协议适配情况，可参考 [闪电鼠服务评测与客户端说明](/brands/shandianshu/)。

### 2.2 独立版安全校验

如果选择从 GitHub 下载独立安装包（`.dmg` / `.pkg`），请在终端运行 SHA256 校验并与官方 Release 摘要比对：

```bash
shasum -a 256 ~/Downloads/SFM-x.x.x-universal.dmg
```

## 3. 安装步骤

1. **通过 App Store 安装**：点击“获取”即可自动完成下载、安装与系统公证验证，打开后即可直接使用。
2. **通过 GitHub 独立版安装**：双击 `.dmg` 将 `SFM.app` 拖入 `Applications` 文件夹。首次打开若提示未公证，前往 **系统设置 -> 隐私与安全性** 点击“仍要打开”。
3. **授予 VPN 网络扩展权限**：首次点击连接开关时，macOS 会弹出系统提示：“sing-box 想要添加 VPN 配置”。请点击 **允许（Allow）** 并输入开机密码或指纹验证。此权限基于苹果原生的 Network Extension 沙盒机制，用于安全地创建虚拟网卡接口，无需开启 root 级命令行提权。
4. **独立版系统扩展提示（如适用）**：若使用 GitHub 独立版且系统提示“系统扩展已阻挡”，前往 **系统设置 -> 隐私与安全性** 允许来自 SagerNet 的系统扩展加载即可。

## 4. 订阅导入

sing-box 原生使用结构化的 **JSON 配置文件**（而非 Clash 的 YAML 格式），因此导入订阅前请确认你的机场服务商提供了 **sing-box 专属订阅链接**（或通过可信订阅转换生成 sing-box JSON 配置）。

1. **打开配置管理**：启动 sing-box 客户端，在左侧边栏切换到 **Profiles（配置文件）** 标签页。
2. **添加远程订阅**：点击右上角的 `+` 号（或 **New Profile**），类型选择 **Remote（远程）**。
3. **填写订阅参数**：
   - **Name**：自定义机场名称。
   - **URL**：粘贴机场后台提供的 sing-box 订阅链接。
   - **Auto Update**：建议开启自动更新，并将间隔设为 `1440` 分钟（24 小时）或 `720` 分钟。
4. **保存并选中**：点击 **Create / Save** 后，客户端会自动拉取 JSON 配置并校验语法完整性。在列表中点击该配置文件使其处于选中状态。若提示 JSON 解析错误，说明你误填了 Clash YAML 或 Base64 链接，请返回机场后台重新复制 sing-box 格式链接。

## 5. 节点配置

配置文件加载并激活后，点击左侧 **Dashboard（仪表盘）** 或 **Groups（分组）** 页面：

1. **连接开关**：在主界面顶部或 Dashboard 中开启主连接开关（Toggle），状态变为 `Started / Connected` 即表示虚拟网卡已开始工作。
2. **选择节点**：在 **Groups** 列表中可以看到配置文件定义的策略组（如 `🚀 节点选择`、`♻️ 自动选择`、各地区节点组）。点击展开即可手动切换具体节点。
3. **延迟测试**：点击分组右上角的闪电/测速图标，sing-box 会对组内所有节点发起 URLTest 真实连接测试并显示毫秒数（ms）。优先选择延迟稳定、无超时的节点。

## 6. 规则模式

与 Clash 系列客户端类似，sing-box 的出站行为由配置文件中的 `route`（路由模块）控制，常见配置文件通常会在策略组或模式切换中提供以下三种行为：

- **规则分流（Rule，推荐）**：依托 sing-box 高效的 `.srs`（Rule Set 二进制规则集），自动实现国内域名与 IP 直连、境外流量走代理节点、广告域名拦截，资源占用极低。
- **全局代理（Global）**：将所有非局域网流量导向单一指定节点，适合临时排查规则遗漏问题。
- **直连（Direct）**：所有流量直接由本地网络发出，适合临时暂停代理加速。

关于 sing-box 规则集与现代传输协议的底层机制，可进一步阅读 [协议与网络架构技术专栏](/tech/)。

## 7. 分流设置

### 7.1 利用 Rule-Set（`.srs`）实现高性能分流

sing-box 1.8.0 及以上版本已全面废弃体积庞大的旧版 `geosite.db` / `geoip.db`，转而采用按需加载的轻量级二进制规则集（`.srs`）。大多数优质机场下发的 sing-box 订阅已内置分流规则集（如 `geosite-cn`、`geoip-cn`、`geosite-openai` 等）。
- 如果需要自定义规则，可在 **Profiles** 中导出或编辑本地 JSON 配置，在 `route.rules` 数组前部插入自定义规则，例如指定特定域名或进程走指定 `outbound`。
- 需注意：无论如何精细分流，AI 工具或流媒体平台是否可访问取决于节点出口 IP 的合规性与目标平台风控策略，没有任何机场可以承诺保证所有 AI 工具或特定区域的永久访问。

### 7.2 苹果生态原生特性：系统代理与 TUN 协同

sing-box for macOS 默认通过 Network Extension 建立 `utun` 虚拟网卡，这意味着**浏览器、Terminal、Homebrew、Xcode 以及所有桌面应用都会自动被接管**，通常无需额外在终端手动设置 `http_proxy` 环境变量。同时，你也可以在客户端设置中按需开启或关闭“Include All Networks”等高级网络选项，以适配企业 VPN 或特定局域网工具的共存需求。

## 8. 常见故障排查

| 故障现象 | 可能原因 | 排查与解决步骤 |
| :--- | :--- | :--- |
| **导入订阅时报错 `invalid json` 或 `unknown field`** | 误用了 Clash YAML 链接或内核版本与配置语法不匹配 | 确认机场提供的是 **sing-box** 专属订阅；若配置中使用了旧版 `geoip` 字段而新版已移除，请升级订阅或联系服务商更新模板。 |
| **开启后网页无法打开，日志提示 DNS 超时** | 本地网络阻断了配置文件中的加密 DNS 上游 | 检查 JSON 配置中的 `dns.servers` 是否能正常连通，或切换至支持 DoH 的国内/海外分流 DNS 配置。 |
| **AirDrop（隔空投送）或局域网 NAS 无法连接** | 路由规则未放行局域网保留地址或 mDNS | 确保配置中的 `route` 模块包含 `"ip_is_private": true` 指向 `direct` 出站规则。 |
| **Mac 休眠唤醒后短暂无法联网** | 休眠期间网络切换导致连接池陈旧 | 原生 Network Extension 通常会在几秒内自动重建；若持续无网，关闭再重新开启主连接开关即可。 |

更多通用排错指南可参考 [常见问题汇总（FAQ）](/faq/)。

## 9. 隐私及安全注意事项

1. **DNS 防泄漏机制**：sing-box 的优势之一是拥有极度清晰的 DNS 路由模块（`dns.rules`），能够精确控制国内域名走国内 DNS、代理域名通过代理隧道由远程 DNS 解析。建议结合 [安全与隐私加固指南](/security/) 进行在线 DNS 泄漏测试，确保无明文解析暴露。
2. **仅使用可信的 Rule-Set 源**：在手动编写 JSON 配置时，`rule_set` 的远程下载 URL 应仅指向官方或高度可信的开源仓库，避免引入恶意规则导致敏感流量被重定向。
3. **沙盒与权限最小化**：通过 Mac App Store 安装的版本运行在严格的苹果沙盒环境中，无法越权读取用户无关隐私文件，推荐优先选用。

## 10. 常见问题（FAQ）

**Q1：sing-box 和 Clash Verge Rev 在 Mac 上该如何选择？**  
A：如果你拿到的机场订阅只提供 Clash YAML 链接，且喜欢在图形界面中通过“覆写脚本”微调规则，选 **Clash Verge Rev** 最省心；如果你的机场原生提供 sing-box JSON 订阅，且你追求原生 Swift 应用的极低功耗、Network Extension 稳定接管以及最前沿的协议性能，**sing-box (SFM)** 是最佳选择。

**Q2：为什么我的机场后台只有 Clash 订阅，没有 sing-box 订阅？**  
A：部分老牌机场尚未提供原生 sing-box 格式下发。此时不建议随意使用来历不明的公开在线订阅转换网站（存在订阅链接泄漏风险），建议直接选用原生支持 Clash YAML 的 Mihomo 内核客户端（如 Clash Verge Rev 或 Mihomo Party）。

**Q3：开启 sing-box 后，如何在顶部菜单栏控制它？**  
A：在客户端设置中开启“Show in Menu Bar”（在菜单栏显示）选项后，即可直接从 macOS 顶部状态栏快速启停连接、切换配置文件和节点，无需频繁打开主窗口。

**Q4：sing-box 占用内存为什么比预期还要低？**  
A：这得益于其原生 Swift 界面与 Go 语言编写的高性能单内核设计，且 `.srs` 二进制规则集大幅降低了内存加载开销，日常驻留内存通常仅需几十 MB，对 MacBook 续航非常友好。
