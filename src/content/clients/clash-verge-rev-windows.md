---
title: "Clash Verge Rev Windows 完整配置教程：从下载校验到 TUN 模式与分流实战"
name: "Clash Verge Rev"
platform: "Windows"
core: "Mihomo (Meta)"
license: "开源免费 GPL-3.0"
description: "详尽的 Windows 端 Clash Verge Rev 使用指南，涵盖 GitHub 官方下载与 SHA256 校验、系统代理与 TUN 虚拟网卡配置、订阅导入、规则与分流覆写及常见故障排查。"
keywords:
  - Clash Verge Rev
  - Clash Verge Rev Windows 教程
  - Mihomo 内核
  - TUN 模式配置
  - 科学上网客户端
  - 订阅导入与分流
pubDate: 2026-12-10
readingTime: "12 分钟"
---

## 1. 软件定位与适用平台

**Clash Verge Rev** 是基于 Tauri 框架与 Rust 构建的开源跨平台代理客户端，也是目前原版 Clash Verge 停止维护后社区接力最活跃、迭代最稳定的继任分支。它默认集成 **Mihomo（原 Clash.Meta）** 内核，支持 VLESS（含 Reality / Vision）、VMess、Trojan、Shadowsocks、Hysteria2、TUIC 等现代主流传输协议，同时兼容传统 Clash YAML 订阅格式。

在 Windows 平台上，Clash Verge Rev 相比早期基于 Electron 的 Clash for Windows 具备显著的内存占用优势（通常控制在 80MB–150MB 左右）与更现代化的交互界面。它全面支持 **Windows 10（1809 及以上）** 与 **Windows 11** 的 x64（64 位）及 ARM64 架构设备，并提供安装版（`setup.exe`）与免安装绿色便携版（`portable`）两种分发形态。对于同时需要系统级代理与全局虚拟网卡（TUN 模式）接管的桌面用户而言，它是当前 Windows 环境下的首选客户端之一。

## 2. 下载渠道及安全检查

代理客户端涉及系统网络流量接管与本地权限提升，因此**绝对禁止从搜索引擎广告、第三方网盘或不明论坛下载所谓“汉化版”“破解版”或“内置节点版”**。这些非官方打包程序极易被植入窃密木马、劫持剪贴板或篡改本地路由。

### 2.1 官方唯一可信来源

- **GitHub 官方仓库**：`https://github.com/clash-verge-rev/clash-verge-rev/releases`
- 若本地尚未建立代理环境、访问 GitHub Releases 较慢，可由可信的机场服务商后台提供的官方镜像页或文档中核对哈希值后再下载；例如在 [闪电鼠品牌评测与节点接入指南](/brands/shandianshu/) 中，通常会同步说明适配客户端的版本建议。

### 2.2 版本命名与安全校验

进入 Releases 页面后，Windows 用户常见安装包命名规则如下：
- `Clash.Verge_x.x.x_x64-setup.exe`：标准 64 位 Windows 安装程序（推荐绝大多数用户）。
- `Clash.Verge_x.x.x_arm64-setup.exe`：适用于高通骁龙等 ARM64 架构 Windows 笔记本。
- `Clash.Verge_x.x.x_x64_portable.zip`：绿色免安装压缩包，适合 U 盘随身携带或在受限权限环境下运行。

下载完成后，建议在 Windows PowerShell 中执行以下命令校验 SHA256 哈希值，并与 GitHub Release 页面公布的 `checksums` 或 `sha256` 文件逐字比对：

```powershell
Get-FileHash .\Clash.Verge_x.x.x_x64-setup.exe -Algorithm SHA256
```

只有哈希值完全一致，才能确认安装包在传输过程中未被篡改或投毒。

## 3. 安装步骤

1. **前置依赖检查**：Clash Verge Rev 基于系统自带的 WebView2 渲染界面。Windows 11 默认已预装 WebView2；若在 Windows 10 上启动白屏或提示缺少组件，请前往微软官网下载安装 **Microsoft Edge WebView2 Runtime（常青版独立安装程序）**。
2. **执行安装**：双击 `.exe` 安装包。如果弹出 Windows Defender SmartScreen“已保护你的电脑”提示，点击**更多信息 -> 仍要运行**（前提是已完成上一步 SHA256 校验）。
3. **选择安装路径**：建议保持默认路径或安装至非系统盘的纯英文目录（例如 `D:\Tools\ClashVergeRev`），避免路径中出现中文或特殊字符导致内核权限脚本执行异常。
4. **安装服务模式（Service Mode）**：首次启动后，若计划使用 **TUN 模式**（接管不支持系统代理的终端工具、游戏或桌面应用流量），建议在左侧导航栏进入 **设置（Settings）-> Clash 设置 -> 服务模式（Service Mode）**，点击“安装”。此时系统会弹出 UAC 管理员权限确认框，允许后即可在后台注册系统服务，避免每次开启 TUN 都需要手动以管理员身份启动客户端。

## 4. 订阅导入

获得机场服务商提供的 Clash 订阅链接（通常以 `https://` 开头）后，可通过以下两种方式导入配置：

### 4.1 一键导入（URL 拉取）

1. 打开 Clash Verge Rev，点击左侧菜单栏的 **订阅（Profiles）**。
2. 在顶部的输入框中粘贴你的 Clash 订阅链接，点击右侧的 **导入（Import）** 按钮。
3. 导入成功后，列表下方会出现对应的配置卡片。点击卡片使其处于选中激活状态（卡片边框高亮）。
4. 建议点击卡片右下角的更新图标，或右键选择 **编辑信息**，开启 **自动更新（Update Interval）**，一般设置为 `1440` 分钟（24 小时）或 `720` 分钟（12 小时），以便及时同步服务商新增或调整的落地节点。

### 4.2 本地文件导入与常见报错

如果当前网络无法直接拉取远程订阅，可在浏览器中下载订阅对应的 `.yaml` 配置文件，随后将其直接拖拽进 **订阅（Profiles）** 窗口即可完成本地导入。若导入时提示 `failed to fetch` 或 SSL 证书错误，请检查本地系统时间是否准确，或确认是否已有旧版代理软件残留占用了系统代理导致无法直连订阅域名。

## 5. 节点配置

导入订阅并激活配置文件后，切换到左侧 **代理（Proxies）** 页面即可管理所有可用节点：

1. **节点组选择**：大多数机场配置会按地区或用途划分为 `自动选择（Auto）`、`故障转移（Fallback）`、`节点选择（Proxy）` 以及流媒体/AI 专属分组。点击对应分组即可展开节点列表。
2. **延迟测试（测速）**：点击节点分组右上角的闪电图标（延迟测试），客户端会向预设的测试 URL（通常为 `http://www.gstatic.com/generate_204`）发起轻量级连接测试。需注意：**延迟数值（ms）仅代表当前本地到落地节点的握手响应速度，不等同于实际下载带宽**。若显示 `Timeout`，可能是节点临时维护或本地防火墙拦截，建议多测一次或切换备用协议节点。
3. **启用系统代理**：回到 **设置（Settings）** 页面，开启 **系统代理（System Proxy）** 开关。此时浏览器（Chrome、Edge 等）及遵循 Windows 系统代理设置的应用流量将自动通过本地混合端口（默认 `7897`）转发。

## 6. 规则模式

Clash Verge Rev 顶部或代理页上方提供三种核心出站模式，理解其差异是避免流量浪费与访问异常的关键：

- **规则（Rule）模式（日常推荐）**：严格按照配置文件中的路由规则执行分流。国内域名、国内 IP 段（CN GeoIP）及局域网地址直连（DIRECT），境外服务走代理节点，广告或追踪域名可被拦截（REJECT）。
- **全局（Global）模式**：除局域网保留地址外，几乎所有流量均强制通过 `GLOBAL` 策略组指定的节点转发。仅建议在特定规则缺失、临时排查某网站是否因分流失效而无法打开时使用；长期开启会导致访问国内网站速度变慢且消耗大量机场流量。
- **直连（Direct）模式**：所有请求均绕过代理节点直接发出，相当于临时关闭代理加速但保留客户端在后台运行，适合纯本地局域网调试或对延迟极度敏感的国内在线游戏。

关于代理协议底层握手与内核转发逻辑的更多原理，可进一步阅读 [协议与网络架构技术专栏](/tech/)。

## 7. 分流设置

在现代工作流中，精细化分流不仅能节省套餐流量，还能提升特定业务（如 AI 工具、代码仓库、流媒体）的稳定性。

### 7.1 利用 Profiles Override（覆写）自定义规则

Clash Verge Rev 支持在不修改机场原始订阅的前提下，通过 **全局扩展覆写（Global Extend Script / Config）** 注入自定义规则：
1. 进入 **订阅（Profiles）** 页面，点击顶部或右键菜单中的 **全局扩展规则**。
2. 你可以添加 `DOMAIN-SUFFIX` 或 `PROCESS-NAME` 规则。例如，强制某个命令行工具或指定域名走特定分组：
   ```yaml
   rules:
     - DOMAIN-SUFFIX,openai.com,AI-Nodes
     - DOMAIN-SUFFIX,anthropic.com,AI-Nodes
     - PROCESS-NAME,git.exe,Proxy
   ```
3. 需注意：机场服务商通常不保证单个节点能够访问所有地区限定服务或全部 AI 平台，若遇访问受限，应结合服务商提供的节点分组说明进行调整，并在遇到高频验证时适当切换稳定落地节点。

### 7.2 系统代理与 TUN 模式的配合

许多开发工具（如 `curl`、`git`、Docker、WSL2 以及部分 UWP 应用或游戏客户端）并不读取 Windows 系统代理设置。此时需在 **设置（Settings）** 中开启 **TUN 模式（虚拟网卡模式）**。开启后，Clash Verge Rev 会在系统中创建一块虚拟网卡（通常基于 `wintun.dll`），直接接管三层 IP 数据包。建议同时在 **TUN 设置** 中将堆栈模式（Stack）设为 `Mixed` 或 `System`，并开启 **严格路由（Strict Route）** 以防止 DNS 泄漏。

## 8. 常见故障排查

| 故障现象 | 可能原因 | 排查与解决步骤 |
| :--- | :--- | :--- |
| **开启代理后浏览器打不开任何网页** | 端口冲突或系统代理残留 | 检查设置中混合端口（默认 `7897`）是否被其他软件占用；尝试关闭再重新打开“系统代理”；检查 Windows“网络和 Internet -> 代理”设置是否指向 `127.0.0.1:7897`。 |
| **网页能打开但终端/Git/WSL 无法连接** | 未开启 TUN 模式或未设置环境变量 | 安装服务模式后开启 **TUN 模式**；若暂不开 TUN，可在 PowerShell 中手动配置 `HTTP_PROXY` 与 `HTTPS_PROXY` 指向 `http://127.0.0.1:7897`。 |
| **订阅更新失败（Timeout / 403）** | 本地网络阻断订阅域名或 UA 被拦截 | 尝试开启现有可用节点后再点击更新订阅；检查机场官网是否更换了新订阅域名；若服务商校验 User-Agent，可在订阅设置中保持默认 `clash-verge` UA。 |
| **开启 TUN 后局域网打印机/NAS 失联** | 局域网网段被错误路由至代理 | 确保规则中包含 `IP-CIDR,192.168.0.0/16,DIRECT` 与 `IP-CIDR,10.0.0.0/8,DIRECT`，或在系统代理忽略列表（Bypass）中保留内网地址段。 |

更多通用排错流程可参考 [常见问题汇总（FAQ）](/faq/)。

## 9. 隐私及安全注意事项

1. **防范 DNS 泄漏**：即使流量走了代理，如果系统仍向本地运营商 DNS 发送明文解析请求，依然会暴露访问意图。建议在配置文件的 `dns` 模块中启用 **Fake-IP** 模式并配置可信的 DoH（DNS over HTTPS）上游服务器，同时配合 [安全与隐私加固指南](/security/) 中的检测方法进行自查。
2. **禁止随意开启“允许局域网连接（Allow LAN）”**：除非你明确需要将本机作为局域网内手机、游戏机或另一台电脑的网关代理，否则在公共 Wi-Fi（如咖啡厅、酒店、机场）环境下务必关闭 **Allow LAN**，防止同网段陌生设备扫描并白嫖你的代理端口。
3. **保护本地配置文件与 WebUI 端口**：Clash Verge Rev 提供的外部控制接口（External Controller，默认 `127.0.0.1:9097`）应始终绑定在 `127.0.0.1` 回环地址上，若设置了自定义接口地址，务必配置高强度 `secret` 密钥。

## 10. 常见问题（FAQ）

**Q1：Clash Verge Rev 和原版 Clash Verge、Clash for Windows 有什么区别？**  
A：Clash for Windows 已于 2023 年底停止维护，且基于旧版 Clash 内核，不支持 Reality、Hysteria2 等新协议；原版 Clash Verge 也已停更。Clash Verge Rev 是目前最活跃的开源社区维护版本，内置最新的 Mihomo 内核，安全性与协议兼容性均处于第一梯队。

**Q2：开启 TUN 模式后，电脑休眠唤醒经常断网怎么办？**  
A：部分 Windows 网卡驱动在睡眠唤醒后会导致虚拟网卡状态异常。可在 Clash Verge Rev 的 **TUN 设置** 中尝试切换堆栈类型（如从 `System` 切换为 `gVisor` 或 `Mixed`），或者在睡眠前临时关闭 TUN、唤醒后重开。

**Q3：为什么测试延迟很低（比如 30ms），但看视频依然卡顿？**  
A：30ms 往往只是本地到机场国内入口中转机（如 IEPL/BGP 入口）的延迟，而非到最终目标网站的真实吞吐能力。卡顿可能源于晚高峰国际出口拥塞、落地服务器带宽不足或节点被限速，建议切换其他地区或不同传输协议的节点测试实际下载速度。

**Q4：更新 Clash Verge Rev 新版本时，需要卸载旧版本吗？**  
A：不需要。直接下载新版 `-setup.exe` 覆盖安装即可，原有的订阅列表、节点配置与覆写脚本均保存在用户数据目录（`%APPDATA%\io.github.clash-verge-rev.clash-verge-rev`）中，升级后会自动保留。
