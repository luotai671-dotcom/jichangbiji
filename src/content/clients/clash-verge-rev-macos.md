---
title: "Clash Verge Rev macOS 完整使用教程：Apple Silicon 适配、TUN 权限与分流配置"
name: "Clash Verge Rev (macOS)"
platform: "macOS"
core: "Mihomo (Meta)"
license: "开源免费 GPL-3.0"
description: "macOS 平台 Clash Verge Rev 详细教程，涵盖 Apple Silicon (M 系列) 与 Intel 安装包选择、SHA256 校验、系统代理与增强模式 (TUN)、订阅导入与故障排查。"
keywords:
  - Clash Verge Rev macOS
  - Mac 科学上网客户端
  - Mihomo macOS
  - Apple Silicon 代理
  - Clash Verge Rev 教程
  - macOS TUN 模式
pubDate: 2026-12-10
readingTime: "12 分钟"
---

## 1. 软件定位与适用平台

**Clash Verge Rev (macOS)** 是基于 Tauri 与 Rust 打造的跨平台开源代理客户端在苹果桌面生态中的核心版本。它内置 **Mihomo（Clash.Meta）** 内核，原生支持 VLESS Reality、Hysteria2、TUIC、Trojan、VMess、Shadowsocks 等全系主流协议，能够完美承接现代机场的 YAML 订阅配置。

在 macOS 平台上，Clash Verge Rev 提供了极低的内存与电量消耗（相比传统 Electron 应用更加省电），并原生编译了分别适配 **Apple Silicon（M1 / M2 / M3 / M4 系列 `aarch64`）** 与 **Intel 芯片（`x64`）** 的双架构安装包。无论你是日常使用 Safari、Chrome 浏览网页，还是需要在终端（iTerm2 / Terminal）、Homebrew、Docker、Xcode 中稳定拉取境外依赖，Clash Verge Rev 都能通过系统代理与 TUN 虚拟网卡双模式提供可靠支持。

## 2. 下载渠道及安全检查

macOS 对系统网络扩展与核心权限管控较为严格，从非官方渠道下载被篡改的 `.dmg` 安装包可能导致系统钥匙串凭证泄漏或被植入恶意后门。

### 2.1 官方下载渠道

- **GitHub 官方 Releases**：`https://github.com/clash-verge-rev/clash-verge-rev/releases`
- 若需参考支持最新 Mihomo 协议的机场配置规范，可查阅 [闪电鼠服务评测与客户端适配指南](/brands/shandianshu/)。

### 2.2 架构区分与 SHA256 校验

在 Releases 列表中，macOS 用户需根据自己的 Mac 芯片类型选择对应后缀的 `.dmg` 文件：
- `Clash.Verge_x.x.x_aarch64.dmg`：适用于 **Apple Silicon（M1/M2/M3/M4）** 芯片的 Mac（点击屏幕左上角苹果图标 ->“关于本机”可查看芯片类型）。
- `Clash.Verge_x.x.x_x64.dmg`：适用于早期 **Intel 处理器** 的 Mac。

下载完成后，打开 macOS **终端（Terminal）**，执行以下命令计算校验值并与发布页比对：

```bash
shasum -a 256 ~/Downloads/Clash.Verge_x.x.x_aarch64.dmg
```

## 3. 安装步骤

1. **拖拽安装**：双击下载好的 `.dmg` 镜像文件，在弹出的窗口中将 `Clash Verge.app` 图标拖拽至右侧的 `Applications`（应用程序）文件夹中。
2. **处理“已损坏”或“无法验证开发者”提示**：由于开源个人/社区项目通常未购买高昂的 Apple 商业公证签名，首次在“应用程序”中打开时，macOS Gatekeeper 可能会拦截并提示“无法打开，因为无法验证开发者”或“文件已损坏”。
   - **方法一（系统设置放行）**：点击“取消”后，打开 **系统设置 -> 隐私与安全性**，向下滚动找到“仍要打开”按钮并输入开机密码确认。
   - **方法二（终端移除隔离属性）**：若提示“已损坏”，在确认 SHA256 校验无误的前提下，可在终端执行以下命令清除隔离属性后重新打开：
     ```bash
     sudo xattr -r -d com.apple.quarantine "/Applications/Clash Verge.app"
     ```
3. **安装服务模式（Service Mode）**：进入软件后，点击左侧 **设置（Settings）-> Clash 设置 -> 服务模式**，点击安装并输入 macOS 管理员密码。安装后即可无缝授权内核创建 `utun` 虚拟网卡，无需频繁弹窗提权。

## 4. 订阅导入

获得机场后台提供的 Clash 订阅链接后，按如下步骤导入：

1. 点击左侧菜单栏的 **订阅（Profiles）**。
2. 将订阅 URL 粘贴至顶部输入框中，点击右侧 **导入（Import）**。
3. 导入成功后，点击新生成的配置卡片使其高亮激活。
4. 建议点击配置卡片的编辑/设置按钮，开启 **自动更新**（例如每 `1440` 分钟更新一次），以自动同步服务商的节点更新与端口维护。
5. 若当前网络无法直连拉取远程订阅，可将订阅 `.yaml` 文件通过浏览器保存至本地，再直接拖入 **订阅** 界面完成导入。

## 5. 节点配置

1. **展开节点分组**：切换至左侧 **代理（Proxies）** 页面，可以看到按地区或功能（如 `自动选择`、`故障转移`、`香港`、`日本`、`新加坡` 等）排列的策略组。
2. **节点测速**：点击策略组右上角的测速图标，观察各节点的响应延迟（ms）。优先选择延迟较低且波动小的节点；若显示 `Timeout`，可切换其他协议或联系服务商确认节点状态。
3. **启用系统代理**：进入 **设置（Settings）** 页面，打开 **系统代理（System Proxy）** 开关。此时 macOS 系统网络设置会自动写入本地代理端口（默认 `7897`），Safari、Chrome 及遵循系统代理的软件即可立即通过节点联网。

## 6. 规则模式

在 **代理（Proxies）** 页面顶部，Clash Verge Rev 提供三种标准模式：

- **规则（Rule）**：日常推荐模式。依据本地规则集判断流量去向，国内网站与苹果国内 CDN（如 iCloud、App Store 国内加速节点）直连，海外网站走代理，兼顾速度与流量经济性。
- **全局（Global）**：除局域网保留段外，所有流量强制通过 `GLOBAL` 策略组转发。仅推荐在排查规则遗漏或测试特定网站时临时使用。
- **直连（Direct）**：所有连接绕过代理直接发出，适合临时关闭加速或调试本地网络。

想进一步了解规则匹配与不同代理协议的工作机制，可阅读 [协议与网络架构技术专栏](/tech/)。

## 7. 分流设置

### 7.1 终端与开发工具接管（TUN 模式）

macOS 下的许多命令行工具（`git`、`brew`、`curl`、`npm`、`pip` 等）默认并不读取系统代理设置。你有两种高效接管方式：
1. **开启 TUN 模式（推荐）**：确保已安装“服务模式”后，在 **设置** 中打开 **TUN 模式** 开关。Clash Verge Rev 会在 macOS 中创建 `utun` 虚拟网卡，自动接管所有三层 IP 流量，终端、Docker 及各类桌面应用无需额外配置即可直接连通。
2. **终端环境变量（轻量方案）**：若仅临时在终端使用代理，可在 `~/.zshrc` 中添加别名，需要时一键注入环境变量（端口以实际设置中的混合端口为准，默认 `7897`）：
   ```bash
   alias proxy="export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897"
   alias unproxy="unset https_proxy http_proxy all_proxy"
   ```

### 7.2 利用覆写（Override）精细分流

通过 **订阅 -> 全局扩展规则**，你可以将特定 AI 服务域名或开发域名定向至指定分组，或强制某些国内办公软件直连。请注意：机场节点对各类 AI 工具的可用性受限于出口 IP 质量与服务商策略，不存在能够保证解锁全部 AI 服务或所有区域的通用方案，遇到风控验证时应合理切换稳定节点。

## 8. 常见故障排查

| 故障现象 | 可能原因 | 解决方法 |
| :--- | :--- | :--- |
| **系统设置显示网络已连接但网页打不开** | 此前使用过其他代理软件残留了旧的系统代理端口 | 进入 macOS **系统设置 -> 网络 -> 当前 Wi-Fi -> 详细信息 -> 代理**，关闭并重新打开 Clash Verge Rev 的“系统代理”开关以刷新端口指向。 |
| **Mac 休眠唤醒后断网或 TUN 失效** | 休眠期间虚拟网卡路由表未及时重建 | 尝试将 **TUN 设置** 中的堆栈切换为 `Mixed` 或 `gVisor`；或在唤醒后手动开关一次 TUN 模式。 |
| **iCloud 同步、隔空投送（AirDrop）异常** | 开启 TUN 后误拦截了苹果本地发现或国内 CDN 流量 | 确保规则中包含苹果本地服务及局域网直连规则，并在 **系统代理忽略列表** 中保留 `*.local`、`169.254/16` 等地址段。 |
| **更新订阅报错证书错误或超时** | 本地时间偏差或订阅域名被屏蔽 | 检查 macOS“日期与时间”是否设为自动同步；尝试开启现有节点后再点击更新订阅。 |

更多通用排错指南可查阅 [常见问题汇总（FAQ）](/faq/)。

## 9. 隐私及安全注意事项

1. **防范 DNS 泄漏**：在 macOS 上，部分应用可能会绕过系统代理直接向路由器下发的 DNS 发起查询。建议开启 **TUN 模式** 配合配置文件中的 `Fake-IP` 与加密 DoH 上游，并参考 [安全与隐私加固指南](/security/) 验证是否存在 DNS 泄漏。
2. **公共 Wi-Fi 关闭 Allow LAN**：在咖啡馆、机场等开放网络中，务必保持 **允许局域网连接** 关闭，防止同一局域网下的其他设备连接你的 Mac 代理端口。
3. **谨慎授予“完全磁盘访问权限”**：代理软件通常只需网络服务权限即可正常运行，无需授予不必要的敏感目录或钥匙串访问权限。

## 10. 常见问题（FAQ）

**Q1：macOS 上使用 Clash Verge Rev 菜单栏图标不显示怎么办？**  
A：如果刘海屏 Mac（如 MacBook Pro 14/16 寸）顶部菜单栏图标过多，系统会自动隐藏右侧部分图标。可清理部分不常用的菜单栏常驻软件，或使用 Bartender 等菜单栏管理工具；也可以在软件设置中确认是否开启了“静默启动”和“托盘图标”。

**Q2：关闭 Clash Verge Rev 后，Safari 和 Chrome 突然无法上网了？**  
A：这通常是因为软件异常退出（如强制退出或系统崩溃），未能自动清理 macOS 系统网络中的 HTTP/HTTPS 代理配置。只需重新打开 Clash Verge Rev 并正常退出（`Cmd + Q`），或手动前往 **系统设置 -> 网络 -> 代理** 中取消勾选网页代理即可恢复。

**Q3：Clash Verge Rev 和 Mihomo Party 在 Mac 上选哪个更好？**  
A：Clash Verge Rev 基于 Tauri，内存占用极低，适合对续航和后台静默要求高的 MacBook 用户；Mihomo Party 基于 Electron，界面更现代且内置了一些一键覆写模板，两者内核同为 Mihomo，可根据个人习惯自由选择。

**Q4：如何在菜单栏快速切换节点而不用打开主窗口？**  
A：点击 macOS 顶部菜单栏中的 Clash Verge Rev 图标，在下拉菜单中即可直接切换系统代理、TUN 模式、出站规则模式，并支持快速选择各分组下的具体节点。
