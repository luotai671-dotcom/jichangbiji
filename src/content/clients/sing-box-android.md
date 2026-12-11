---
title: "sing-box (Android) 官方客户端教程：通用内核、SRS 规则集、订阅导入与排错"
name: "sing-box (Android)"
platform: "Android"
core: "sing-box"
license: "开源免费 GPL-3.0"
description: "全面解析新一代通用代理平台 sing-box Android 官方客户端的架构优势、GitHub 正版获取、JSON 配置与订阅导入、SRS 规则集分流及常见故障排查。"
keywords:
  - sing-box
  - sing-box Android 教程
  - SagerNet
  - SRS 规则集
  - Android 代理内核
pubDate: 2026-12-10
readingTime: "13 分钟"
---

## 1. 软件定位与适用平台

**sing-box**（由 SagerNet 团队主导开发，核心开发者为 nekohasekai）是近年来迅速崛起的新一代**通用代理平台（The universal proxy platform）**。它并非某单一协议的衍生工具，而是从底层重新设计的统一网络内核，旨在用一套高度一致、高性能的架构取代过去碎片化的各类代理核心。

在 Android 平台上，官方推出的 **sing-box** 客户端完全开源（遵循 GPL-3.0 协议），直接调用原生 `sing-box` 内核运行。它全面支持 VLESS（含 Reality）、VMess、Trojan、Shadowsocks、Hysteria / Hysteria2、TUIC、WireGuard、ShadowTLS 等几乎所有现代传输协议，并原生支持 **SRS（sing-box rule-set）二进制规则集**、高效 `TUN` 虚拟网卡、域名嗅探（Sniff）以及精细的 DNS 分流引擎。对于追求前沿协议支持、极低内存开销与跨平台统一 JSON 配置的 Android 用户及技术爱好者，sing-box 是极具前瞻性的选择；若你想了解这些新协议的设计思路，可先阅读[技术原理与协议专题](/tech/)。

## 2. 下载渠道及安全检查

与所有开源代理工具一样，确保从官方源代码仓库获取安装包是保障设备安全的第一步。

### 2.1 官方下载与校验

- **GitHub Releases（首选）**：访问官方仓库 `https://github.com/SagerNet/sing-box/releases`，在资产列表（Assets）中查找以 `SFA-`（sing-box for Android）开头的 `.apk` 安装包（例如 `SFA-x.x.x-universal.apk` 或对应 `arm64-v8a` 版本）。
- **Google Play 商店**：可在 Google Play 搜索 `sing-box`（开发者为 `SagerNet`）直接安装并享受自动更新。
- **F-Droid 等开源商店**：部分开源仓库也会同步收录，但建议以 GitHub Releases 或 Google Play 为准。**切勿下载来源不明的第三方汉化版或修改版**，以免配置文件与订阅链接被恶意窃取。更多安全准则请参考[安全与隐私防护指南](/security/)。

## 3. 安装步骤

1. **下载并安装 APK**：通过上述官方渠道下载 `SFA` 安装包，在系统提示允许安装未知应用后完成安装。
2. **授予系统权限**：打开 sing-box Android 客户端，在主界面导入配置后点击底部的启动按钮（播放图标）。首次启动时，Android 系统会弹出 **“网络连接请求（VPN 权限）”**，点击 **“确定”** 即可建立 TUN 虚拟网卡通道。
3. **后台保活设置**：为防止国产定制 Android 系统杀后台，建议在安装后立即进入系统“应用管理 -> sing-box -> 电池优化”，将其设为 **“不优化 / 允许后台运行”**。

## 4. 订阅导入

sing-box 原生采用结构严谨的 **JSON 格式配置文件**（通常包含 `log`、`dns`、`inbounds`、`outbounds`、`route` 等核心字段）。随着生态普及，越来越多主流服务商已直接提供 sing-box 专属订阅链接。

### 4.1 远程配置文件（Remote Profile）导入

1. 复制服务商提供的 **sing-box 专用订阅链接**。
2. 打开 sing-box，点击底部导航栏的 **“配置（Profiles）”**。
3. 点击 **“新建配置（New Profile）”**：
   - **名称（Name）**：自定义易于识别的名称。
   - **类型（Type）**：选择 **“远程（Remote）”**。
   - **URL**：粘贴 sing-box 订阅链接。
   - **自动更新（Auto Update）**：建议开启并设置更新间隔（例如 1440 分钟即每天更新一次）。
4. 点击右上角保存，软件会自动下载并校验 JSON 配置的合法性。若服务商暂未提供 sing-box 格式订阅，需通过可信的在线或本地订阅转换工具将通用订阅转换为标准 sing-box JSON 后再导入。

## 5. 节点配置

配置导入并启动后，点击底部或侧边栏的 **“出站组（Groups）”** 界面：

- **节点切换与延迟测试**：在 `Groups` 页面中，可以看到配置文件定义的各个策略组（如 `节点选择`、`自动选择`、`AI 服务` 等）。点击组右上角的**闪电（测速）图标**，sing-box 会并发测试组内所有节点的 `URLTest` 延迟并展示具体毫秒数。
- **现代协议的调优优势**：如果你的订阅中包含 **Hysteria2** 或 **TUIC** 等基于 QUIC/UDP 的高性能协议，sing-box 原生内核的拥塞控制与丢包恢复表现非常优异，在弱网环境（如高铁、电梯或高丢包跨境链路）下往往比传统 TCP 协议更加跟手。
- **固定节点建议**：对于登录关键账号或使用 [AI 工具服务](/ai-tools/) 的场景，建议在对应策略组中手动固定单一稳定节点，避免在 `urltest` 自动选优组中频繁切换出口。

## 6. 规则模式

与传统客户端在界面上提供固定的“全局/规则/直连”三选一按钮不同，sing-box 的运行模式完全由配置文件中的 **`route`（路由）** 与 **`outbounds`（出站）** 逻辑驱动，这赋予了它极高的自由度：

- **规则分流（标准配置）**：大多数标准远程配置默认即为规则分流模式，通过 `route.rules` 依次匹配规则，实现国内直连、海外代理、广告屏蔽。
- **临时全局代理**：若你在调试时需要所有流量走同一节点，通常只需在 `Groups` 界面中将顶层主策略组（或 `GLOBAL` 组）切换到目标节点，或者在配置文件中预先准备一个全代理的 Profile 以便随时一键切换。
- **直连模式**：在 `Groups` 中将主策略组切换为 `direct`（若配置包含该选项），或直接停止主界面开关即可。

## 7. 分流设置

sing-box 在分流架构上进行了彻底的现代化重构，引入了高效且低内存占用的 **SRS（`.srs`）二进制规则集**，取代了过去体积庞大的传统 GeoIP/GeoSite 数据库：

1. **SRS 规则集（Rule Set）**：在 JSON 配置的 `route.rule_set` 中，可直接挂载远程 `.srs` 规则集（例如国内域名集 `geosite-cn.srs`、国内 IP 集 `geoip-cn.srs`、各类流媒体与 AI 服务规则集）。sing-box 会自动在后台缓存并定期更新这些二进制规则，内存占用极低且匹配速度极快。
2. **分应用代理（Per-App Proxy）**：在 **“设置（Settings）-> 应用程序代理”**（或配置文件 `inbounds` 的 `tun` 字段中配置 `include_package` / `exclude_package`）中，你可以指定哪些 Android 应用绕过 VPN 通道。将国内金融、社交与本地生活应用排除在 TUN 之外，是最稳妥的省流与防风控做法。
3. **DNS 防泄漏与 Fake-IP**：sing-box 内置了极为强大的路由级 DNS 引擎，支持通过 `dns.rules` 将国内域名发往国内加密/常规 DNS，海外域名发往远程 DoH 并通过代理出站解析，从根源上杜绝本地 DNS 污染与域名解析泄漏。

## 8. 常见故障排查

### 8.1 导入远程配置时提示 `decode config` 或 JSON 格式错误

- **原因**：sing-box 对 JSON 语法和字段版本要求非常严格。如果你误粘贴了 Clash YAML 订阅或 Base64 订阅链接，或者服务商生成的配置使用了已废弃的旧版字段（sing-box 1.8+ 与 1.11+ 版本间存在部分路由/DNS 语法演进），就会报错。
- **解决方法**：确保使用 **sing-box 专用订阅**，并检查当前客户端版本与配置语法的兼容性（可查看报错日志中的具体字段名）。

### 8.2 启动后部分网站无法打开或提示 `connection reset`

- 打开应用内的 **“日志（Logs）”** 页面（建议在测试时将日志级别设为 `info` 或 `debug`），观察连接失败时的具体报错信息：
  - 若提示 `dns` 相关超时，排查配置中的国内 DNS 地址在当前网络（如校园网）是否可达。
  - 若提示 `handshake` 或 `tls` 失败，核对手机系统时间是否准确，并测试切换其他节点排除单点故障。

### 8.3 启用后安卓系统提示“当前网络不可用”或感叹号

- 部分 Android 系统的网络连通性检测（Captive Portal）域名可能被错误拦截或走了高延迟节点。请确保配置中的 `geosite-cn` 或常见连通性检测域名（如 `connect.rom.miui.com`、`connectivitycheck.gstatic.com`）处于正确的分流策略中。

## 9. 隐私及安全注意事项

- **审慎检查未知 JSON 配置的 `inbounds` 与 `dns`**：在导入第三方编写的 JSON 配置文件时，注意检查其中是否开放了非预期的局域网监听端口（`0.0.0.0`），避免在公共 Wi-Fi 环境下被同网段设备蹭网或探测。
- **安全使用远程规则集与日志脱敏**：尽量引用知名开源社区（如 `SagerNet/sing-geosite`、`MetaCubeX` 等）托管的 `.srs` 规则集。在论坛或社群反馈报错日志时，务必隐藏日志中可能包含的服务器真实 IP、域名及个人凭证。更多日常隐私防护策略请阅读[安全与隐私防护指南](/security/)。

## 10. 常见问题（FAQ）

**Q1：sing-box 和 v2rayNG 相比，普通用户应该选哪一个？**  
如果你是初次接触代理工具、服务商只提供传统 V2Ray/Base64 订阅，**v2rayNG** 上手更快、门槛更低；如果你希望使用 Hysteria2 / TUIC / Reality 等现代协议的高级特性、习惯精细的 SRS 规则集分流，且服务商支持 sing-box 订阅，**sing-box** 的架构更加先进且性能优异。

**Q2：为什么 sing-box 客户端更新版本后，原本能用的旧配置文件突然报错了？**  
sing-box 内核处于快速演进期，部分大版本更新会移除此前已标记为废弃（Deprecated）的旧配置语法（例如旧版 `geoip` / `geosite` 内嵌字段全面转向 `rule_set`）。遇到此类情况，更新服务商订阅或按报错提示微调对应 JSON 字段即可。

**Q3：连接 sing-box 后，访问某些 AI 工具依然显示地区不受支持怎么办？**  
请先在 sing-box 的“连接（Connections）”或“日志”面板中确认目标域名确实命中了预期节点而非 `direct`；同时注意清理浏览器 Cookie 与定位缓存，并排查节点出口 IP 本身的地区属性。详细排错思路可查看 [AI 工具网络访问专题](/ai-tools/) 与[常见疑问汇总](/faq/)。
