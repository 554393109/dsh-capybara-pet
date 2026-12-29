# 卡皮巴拉桌宠 · dsh-capybara-pet

一只真正趴在桌面上的 Q 版卡皮巴拉：头顶小柚子、方圆大脑袋、眯眯眼和深色梯形大鼻子，面部参考 `参考2/` 重绘为短横线小眼、纵向圆角口鼻色块与 T 形分叉鼻嘴。它住在独立的透明置顶小窗里，可以跑到 DSH 以外的任何应用上方，也会不定时自己溜达。

> A cozy, local-only capybara desktop pet for DSH. Redrawn in Q-version style from the user's reference images, it lives in its own always-on-top transparent Windows window above any application, wanders around on its own, and keeps a native left-sidebar entry plus a little yuzu onsen dashboard.

![dsh-capybara-pet](docs/screenshots/onsen.png)

## 功能

- **左侧栏入口**：通过 DSH 官方 `sidebar.panellist` 插槽注册「卡皮巴拉」图标入口，展开与收起侧栏时都能看到；点击后打开专属主面板「卡皮巴拉的小汤屋」。
- **跨窗体桌宠（Windows Desktop）**：Host 半端启动一个透明、无边框、置顶的独立桌面小窗（`desktop/pet_window.py`），不再被 DSH 窗口边界限制；可拖到任意应用上方。多显示器下逐帧按每台显示器的实际工作区限制位置，横竖屏组合形成的空白区域与任务栏区域都不会进入。
- **宠物大小（可调）**：主面板「桌宠小屋 → 宠物大小」有一条手动滑块，四档为小 / 中 / 大 / 加大，对应桌宠显示尺寸 0.5× / 1× / 1.5× / 2×（桌宠本体 80 / 160 / 240 / 320 像素），默认中（原始大小）。拖动滑块或点击刻度后立即同步桌面小窗并记住，下次启动 DSH 时桌面小窗会直接按最后选择的大小出现，不再先回到默认尺寸；缩放以脚底中心为锚点，不会跳离原来的位置，若靠近屏幕边缘会自动收回可见范围。非 Desktop 环境的页面内桌宠也按相同比例缩放。
- **不定时自己跑动（可调）**：主面板「桌宠小屋 → 桌面漫游」有三组可拖动滑块，改完立即同步桌面小窗并记住：
  - **移动速度**：慢（18 px/秒）/ 中（48 px/秒）/ 快（110 px/秒），默认慢。
  - **移动间隔**：1 / 3 / 5 / 15 / 30 / 60 / 180 / 300 秒，默认 30 秒；互动或打盹结束后按新间隔重新计时。
  - **移动范围**：屏幕的 30% / 50% / 100%，默认 30%。以它当前落脚点为家，在这个比例的屏幕区域内随机慢步；100% 可在整个（多显示器）虚拟桌面内溜达。单次最多走 160 像素，拖到新位置后新位置即成为新的家。
  - 每项滑块都可手动拖动或点击刻度快速选中，「恢复默认」可一键回到慢 / 30 秒 / 30%。
- **互动与手账**：摸摸头、喂柚子、泡温泉、打盹、去溜达；桌面小窗有表情、对白气泡、爱心、蒸汽与 Zzz 动画，主面板同步记录饱腹、元气、清爽、亲密和最近 6 条手账。
- **桌面右键菜单**：在桌宠上右键可快速摸摸、投喂、泡澡、打盹、去溜达、回角落或收起桌宠。
- **收起与召回**：主面板右上角「悬浮桌宠」开关控制桌面小窗显隐；非 Desktop 环境自动回退为 DSH 页面内的悬浮桌宠，仍可拖动与互动。
- **个性化与本地化**：可以给桌宠起一个最多 12 个字符的名字，也可以一键让它回到初始位置；文案通过 DSH Client locale 服务注册，中英双语，明暗主题令牌自适应。
- **纯本地**：没有模型请求、工具注册或外部网络访问。Host 仅监听 `127.0.0.1` 的临时端口与受 DSH 认证保护的本地控制路由；浏览器状态只保存在当前设备的 `localStorage`。

## 安装状态

本插件已以本地目录链接方式安装到当前 `desktop` 配置，并在正在运行的 DSH `0.4.0-rc.1` 中激活：

| 插槽 / 路由 | 注册 id / 路径 | 作用 |
| --- | --- | --- |
| `sidebar.panellist` | `capybara-pet` | 左侧栏卡皮巴拉图标与本地化标签 |
| `main` | `capybara-pet` | 「卡皮巴拉的小汤屋」主面板与「去溜达」按钮 |
| `shell.overlay` | `capybara-pet.overlay` | 非 Desktop 环境的页面内回退桌宠；Desktop 下返回空 |
| Host `webServer` | `/dsh-capybara-pet/control` | 受认证保护的本机控制路由，转发互动到桌面小窗 |

若在别的 DSH 配置中安装，在 **插件** 页面选择 **添加插件 → 本地目录**，指向本目录即可。需要 DSH `>=0.4.0-rc.1 <2.0.0-0`。

## 怎么玩

1. 在左侧栏找到带小柚子帽的卡皮巴拉图标，点击进入小汤屋。
2. 桌面右下角（或副屏）会出现独立置顶的卡皮巴拉，点它摸摸头，按住可拖到任何应用上方，右键可打开快捷菜单。
3. 页面右侧有「摸摸头 / 喂柚子 / 泡温泉 / 打个盹 / 去溜达」按钮，操作会同步到桌面小窗并写进陪伴手账。
4. 什么都不做时，它会按设定的间隔自己溜达一小段；在「桌宠小屋」里可以改名字、让它回到角落，拖动「宠物大小」滑块调整小 / 中 / 大 / 加大，或拖动「桌面漫游」的三个滑块调整移动速度、移动间隔、移动范围。
5. 右上角「悬浮桌宠」开关可随时请它回小屋或再请出来。

## 状态与隐私

- 浏览器存储键：`dsh-capybara-pet:v1`，内容仅包含名字、是否显示、四项状态、落点坐标、漫游偏好、宠物大小、时间戳和最近 6 条手账。旧版本保存的数据没有大小字段时自动按「中」处理。
- 桌面小窗由 Host 在 DSH 启动时拉起，往往早于页面连接，因此 Host 会把页面最近一次同步的宠物大小与漫游偏好缓存在 DSH 主目录的 `capybara-pet/desktop-settings.json`（Windows 默认为 `%USERPROFILE%\.dsh\capybara-pet\desktop-settings.json`，设置 `DSH_HOME` 时位于其下）。该文件只保存这两项桌面设置，不包含名字、状态数值或手账；页面连接后仍以浏览器保存的状态为准并回写缓存，缓存缺失、损坏或写入失败时回退到默认值。
- 动画模式与对白是临时状态，刷新后不会卡在泡澡或拖拽中。
- 离线时间按最多 6 小时计算轻微衰减，不会因为几天没打开而“惩罚”桌宠。
- 清理浏览器站点数据会重置桌宠（页面下次连接时会把默认大小写回设置缓存）；删除插件不会自动清理这条本地记录和设置缓存。
- 关闭或卸载插件后，桌面小窗、控制路由、样式、定时器与语言字典都会随之移除。

## 开发

运行时不需要安装依赖或执行构建。`client.js` 是由 `src/` 中的可读源码片段拼成的单文件浏览器模块，`scripts/build.mjs` 只做拼接，不引入打包器；桌面小窗使用 DSH 内置 Python 3.12、Tkinter 与 Pillow。开发测试需要先在项目目录执行一次 `npm install`：DSH 0.4 起 React 作为浏览器模块内置在客户端，不再随 profile 提供，单元测试改用项目内的开发期 `react` / `react-dom` 副本来渲染组件，它们不会进入安装包。

```text
assets/capybara.svg    卡皮巴拉主形象（唯一形象来源）
assets/capybara.png    由 SVG 渲染的透明位图，供跨窗体桌宠使用
desktop/pet_window.py  跨窗体置顶桌宠（Win32 分层透明窗口 + 自动溜达）
index.js               Host 半端：启动/回收桌面小窗 + 本机控制路由
src/copy.js            中英文文案
src/controller.js      桌宠状态机、衰减、持久化、浮层边界计算
src/icons.js           原创线性图标与柚子标识
src/art.js             主形象与汤屋背景
src/ui.js              左侧栏图标、主面板、悬浮桌宠三个 React 视图
src/styles.js          作用域 CSS、主题令牌、响应式与减弱动态效果
src/apply.js           注册语言、样式与三个官方插槽
scripts/build.mjs      生成 client.js
scripts/render_svg_asset.py 由 SVG 生成 capybara.png
test/pet.test.mjs      行为、渲染、资源与主题令牌测试
test/desktop.test.mjs  桌面小窗动画、边界与 Host/Client 联调测试
```

```powershell
npm install
npm run check
node scripts/build.mjs
node --check client.js
node --check index.js
node --test test/*.test.mjs
```

修改源码后重新构建，再让 DSH 重新加载该插件即可。本机运行时随 DSH 提供，不要求全局安装 Node 或 Python。

## 设计与实现说明

- 仅使用 DSH 公开的 Client 插槽与 Host `webServer` 扩展点，不读取、不替换其他插件的 DOM 或样式，不导入 Harness 的私有 Client 组件。
- 界面容器、文字、按钮和开关只使用 `Theme.listTokens` 返回的 DSH 别名令牌，因此能跟随明暗主题；暖色仅用于汤屋插画与卡皮巴拉本身。
- 桌面小窗使用 Win32 `WS_EX_LAYERED | WS_EX_TOOLWINDOW | WS_EX_NOACTIVATE` 与 `UpdateLayeredWindow` 逐像素 Alpha 透明，通过 `EnumDisplayMonitors` / `GetMonitorInfoW` 获取每台显示器的实际工作区，并在每次拖动、漫游动画帧、位置同步和尺寸变化时约束整个窗口；不会进入多显示器外接矩形里的空白区域，也不会抢占键盘焦点。启动时启用 Per-Monitor V2 DPI 感知，使 Win32 工作区、Tk 坐标和窗口物理像素一致；所有控制命令排队到 Tk 主线程串行执行，避免移动、归位和缩放互相覆盖。Host 在拉起小窗前读取设置缓存，把上次大小与漫游偏好直接放进初始载荷，因此第一帧就是正确尺寸；若页面先于小窗就绪，客户端会持续探测，连通后补发浏览器保存的设置。
- 支持键盘操作：主面板控件有可见焦点环与语义角色；页面内回退桌宠的按钮在工具条之前、隐藏后提供焦点友好的召回条。
- 尊重 `prefers-reduced-motion`：关闭装饰动画，保留静态表情、道具与状态反馈。
- 使用 `@container` 按主列自身宽度排版，侧栏展开、收起或窗口变窄时，主操作区前置、插画缩小、卡片自动换行，不会产生横向裁剪。
- 所有插画、图标与角色均为本插件原创的 SVG/Pillow 几何图形，不依赖 emoji、远程图片或第三方字体。

## 许可

[MIT](LICENSE)
