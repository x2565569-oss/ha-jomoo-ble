# CODEBUDDY.md This file provides guidance to CodeBuddy when working with code in this repository.

## 项目概览

这是「九牧智联」(JOMOO) 智能卫浴设备的**微信小程序**（WeChat Mini Program），通过蓝牙 (BLE)、NFC 和云端 HTTP 控制智能马桶、浴霸、淋浴器、浴室柜、除臭机、浴室灯光等设备，并支持跨设备的「场景联动」与 AI 语音助手。

**重要：本目录中的代码是 Babel 转译后的 ES5 CommonJS 产物**（大量 `require` / `module.exports` / `exports.default`、`@babel/runtime/helpers/*`、`regeneratorRuntime` 处理 async/await），并非原始 ES6+ 源码。目录内**没有** `package.json`、`project.config.json`、构建/lint/测试脚本或配置文件。`app-service.js`、`app-config.json`、`page-frame.js` 是微信开发者工具生成的运行时产物，不要手动编辑。

## 运行与调试

本仓库不含 npm 构建 / lint / 单测脚本。开发和运行都通过**微信开发者工具**完成：

- **导入运行**：在微信开发者工具中导入项目（导入目录为包含 `app.json` 的 `src/` 或其上层目录），工具会自动编译并预览小程序。入口页为 `pages/scan/scan`（蓝牙扫描页）。
- **真机调试**：蓝牙 / NFC 能力必须在真机上验证，开发者工具（`platform === 'devtools'`）环境下会自动进入模拟模式（见下文 mock）。

**Mock / 模拟模式开关**（无真机时的演示与调试，逻辑在 `utils/mock/switch.js`）：

- 优先级顺序：面板覆盖（storage key `JM_MOCK_ON`）> URL 参数 `?mock=1`（或 `?mock=true`）> `FORCE_MOCK` 常量（`utils/mock/config.js`）> 是否开发者工具环境。
- 云端透传开关：URL `?cloud=1` 或 storage key `JM_MOCK_CLOUD_PASSTHROUGH`；否则 mock 下默认跳过云端请求。
- 示例：在开发者工具中打开 `shower/pages/index/index?mock=1` 可进入淋浴器模拟演示。

## 代码架构

### 顶层结构与分包

`app.json` 声明了主包 `pages/` 以及 8 个分包（`subPackages`）：`toilet/`（马桶）、`bathheater/`（浴霸）、`shower/`（淋浴器）、`bathroomcabinet/`（浴室柜）、`bathroom/`（浴室灯光/波光）、`deodorization/`（除臭）、`ai/`（AI 语音助手）、`donutAuthorize__/`（独立分包，登录授权页）。每个页面由 `.js / .json / .wxml / .wxss` 四件套组成。`factory/` 与 `pages/factory/` 是**产线模式**（NFC 标签烧录 / 扫码配置设备），不面向普通用户。

### 设备身份模型

每个硬件设备用三个关键字段标识，贯穿全局：

- `mac`：蓝牙 MAC 地址。
- `jmZtmxm`：6 位「型码」（type code），如 `666888`，是设备型号的唯一识别码。
- `categoryId` / `model`：品类编号与型号名。

`config/device_enum.js`（约 1.9 万行，是本仓库最大的文件）是**设备注册表**，以 `jmZtmxm` 为键，把型码映射到 `categoryId`、`model`、`title/showName`、`page`（该设备的控制页路由）以及各类能力开关（如 `enableOTA`、`useShortCmd`、`secondPlan`）。它同时提供 `getDeviceInfo(typeCode)`、`getDeviceInfoByBarcodeFromCloud()`（云端兜底查型码）等入口。新增/识别设备型号必须先在这里注册。`config/scene_enum.js` 定义「场景联动」的预设场景模板（trigger/exec 结构），`config/toilet_enum.js` 定义马桶相关枚举。

### 蓝牙 (BLE) 层 —— `utils/bluetooth/`

基类 `BLEController.js` 封装连接生命周期与收发：

- 平台分派连接：`startConnect()` 依据 `wx.getSystemInfoSync().platform` 分别走 `connectAndroidBle` / `connectIOSBle` / `connectHarmonyBle`。
- GATT 服务：`serviceUUID/notifyUUID/writeUUID`（FFE0/FFE1）与通讯用 `serviceComUUID/notifyComUUID/writeComUUID`（00F0/F001/F002）。
- 收发与校验：`writeCommand()` / `writeCommunicateCommand()` 下发二进制指令，`calculateChecksum` 计算校验和。
- 事件：连接状态变化通过 `eventBus` 广播 `event`（含 `mac`、`connect`）；`wx.onBLECharacteristicValueChange` 回调统一转发为 `bleValueChangeEvent`，再分发给对应控制器的 `onMsgValueChange`。

各设备控制器继承 `BLEController`：`ToiletController`、`ShowerController`、`Shower2Controller`、`LightController`、`BathroomController`、`BathHubController`、`BleModuleController`，以及子目录 `toilet/`（Techramic 变体）、`bathheater/`（`BathHeaterBleController`、`SoundColorLightController`）、`xiaomu/`（小牧系 `XiaoMuBathHeaterController`/`XiaoMuToiletController` + `apis.js`）、`ota/`（固件升级控制器）、`wave/`（波光）、`deodorization/`。控制器实例由 `app.js` 的 `globalData` 惰性创建（`getApp().getXxxController()` 单例）。

### 场景联动 (Link) 层 —— `utils/link/`

这是本仓库最复杂、需要读多个文件才能理解的子系统，实现「本机 + 对端」两台设备之间的场景联动：

- `frameCodec.js`：定义 0xFA 前缀的二进制帧协议（帧头 `0xFA`、长度、命令字、载荷、校验和），命令字见 `CMD`（如 `TRIGGER_CONFIG=0x0A`、`EXEC_CONFIG=0x0C`、`ENABLE_SET=0x0F`），并提供 `macToBytes` / `barcodeToBytes` / `buildFrame` 等编码工具。
- `LinkController.js`：继承 `BLEController`，实现联动帧的发送与「ACK 等待」机制（`writeAndWaitAck` / `_waitAck` / `_dispatchAck`，按 cmd + sceneId + linkId 匹配应答）。
- `LinkScanner.js`：按品类扫描对端设备。
- `LinkBehavior.js`（配合 `utils/behaviors/LinkPageBehavior.js`）：是一个 `Behavior`，驱动联动页完整的 UI 流程——连接本机、扫描/绑定对端、`_configScene`（逐条下发 trigger/exec 配置帧 + 使能帧并统计 ACK）、绑定态本地/云端恢复（`DeviceScene.js`）、解绑、开关场景。

联动的数据结构由 `scene_enum.js` 的 `getDefaultLinkSceneList()` 提供，每场景含 `roles`（参与的品类）与多条 `links`（每条含 `trigger` 与 `exec`，通过 `categoryCode` + `mac` + `barcode` 指向具体设备）。

### 云端 HTTP 层 —— `utils/http/`

- `JomooCloudRequest.js`：`wx.request` 的封装。基址 `https://myiot.jomoo.com.cn/appbackends`（`request`/`requestRaw`）与 `https://myiot.jomoo.com.cn`（`request1`）。提供 `requestAfterAutoLogin` / `requestRawAfterAutoLogin`：当 JWT token 缺失/过期（解析 `exp` 判断）时自动 `wx.login()` 取 code 调 `/customized/pub/authlogin` 换取 token 与 openId，存入 storage（`token`、`openId`）后重发。
- `Route.js`：集中定义所有云端接口（authlogin、listMode/saveMode 自定义模式、OTA 版本查询/下载、场景箱 `sceneBoxControl`、NFC 烧录、条码/型号查设备配置等）。
- `DeviceScene.js` / `DeviceSceneRoute.js`：场景联动的本地缓存（storage）+ 云端同步（`getDeviceScenes` / `updateDeviceScene`），含 `rev` 未同步标记与云端合并逻辑。

### Mock / 演示层 —— `utils/mock/`

在无真机时用虚拟设备 + 脚本回放完整演示：`bleBridge.js`、`bathheaterBridge.js`、`httpMock.js`、`linkBridge.js`、`permissionBridge.js` 分别替换对应底层能力；`ShowerVirtualDevice.js` / `BathHeaterVirtualDevice.js` 模拟设备；`scenario.js` 按时间轴回放设备状态（`config.js` 里定义状态预设与时间线）；`index.js` 是对外门面（`prepareXxx` / `attachXxx` / `detachXxx` / `shutdown`）。开关逻辑见上文「Mock 模式」。

### 横切基础设施

- `utils/eventBus.js`：全局单例 pub/sub。关键事件名：`event`（载荷含 `bleReady` / `connect` / `mac` / `appOnHide` / `blePermission`）、`bleValueChangeEvent`（BLE 特征值变化）、`fastClickEvent`（防连点）。跨模块通信（如 App 生命周期 → 页面）都通过它。
- `utils/debuglog.js`：分级日志（DEBUG/INFO/WARN/ERROR/FOLLOW），`follow` 用于关键链路耗时埋点。`utils/log.js` 是 `wx.getRealtimeLogManager` 的封装。
- `utils/util.js`：`formatTime`、`showToast`、`ensureNetwork`、`isDevTools`、`getEnv`（返回 `envVersion`，`release` 时云端 `productStatus=2`）、`getAllUrlParams`。
- `utils/tool/`：`ByteUtils.js`（字节/数组缓冲工具）、`bleScan.js`、`deviceTool.js`、`storageUtils.js`、`async-helper.js`、`eventReport.js`。
- `utils/` 根下还有 `crc.js`（校验）、`lunar.js`（农历）、`simpleMarkdown.js`、`UserInfoManager.js`、`DataGrowingManager.js`。
- `components/`（及 `components/v2/`）：可复用 UI 组件，命名前缀 `jm`（JOMOO 缩写），如 `jmbutton`、`jmswitch`、`jmslider`、`jmconnect`、`navbar`、`timepicker` 等；`v2/` 是较新的组件版本。
- `miniprogram_npm/`：已构建进小程序的 npm 依赖：`lottie-miniprogram`（动画）、`miniprogram-computed`（computed behavior，页面 `behaviors: [computed.behavior]` 使用）、`fast-deep-equal`、`rfdc`。
- `@babel/`：Babel runtime 辅助函数，转译产物，勿改。

### 典型调用链（供快速上手）

1. 用户打开小程序 → `pages/scan/scan` 启动 BLE 扫描，用 `bleutil.js` 过滤 JOMOO 设备并解析 `jmZtmxm`。
2. 点击设备 → 查 `config/device_enum.js` 得到该型码的 `page` 路由 → `wx.redirectTo` 跳转 `{page}?mac=..&jmZtmxm=..&fromScan=true`。
3. 设备页 `onLoad` 取 `mac`/`jmZtmxm` → 调 `getApp().getXxxController()` 获取控制器 → `startConnect(回调, 消息回调)` 建立连接。
4. 控制器 `writeCommand` 下发指令，收到 `bleValueChangeEvent` 后在 `onMsgValueChange` 解析回包更新 `setData`。
5. 需要云数据时调 `utils/http/Route.js` 的接口（内部经 `JomooCloudRequest` 自动登录）。
