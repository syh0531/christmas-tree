# 拾光圣诞 · 3D 手势粒子圣诞树

> 把回忆，种成一树星光。

**[简体中文](./README.md) | [English](./README.en.md)**

一棵由 **5200 颗星芒粒子**组成的 3D 圣诞树，支持**摄像头手势隔空互动**，也能用鼠标浏览。纯前端、全部在浏览器本地渲染，**照片不上传任何服务器**。

- 🌐 在线体验：https://syh0531.github.io/christmas-tree/

## ✨ 特性

- 3D 粒子圣诞树，含泛光、星尘、飘雪、地面倒影等效果（Three.js）
- 摄像头手势识别（MediaPipe HandLandmarker，运行在 Web Worker + WASM，GPU 优先、CPU 回退）
- 手势切换形态：**伸 1 / 2 / 3 / 4 指 → 圣诞树 / 星云 / 花环 / 爱心**
- 本地照片回忆墙：捏合手势或点击金色照片球查看照片
- 冰蓝"雪夜"主题 + 暖金点缀；纯静态，无需后端

## 🎮 玩法

页面右上角点「开启手势」并允许摄像头，右下角出现预览小窗。

- **伸 1/2/3/4 指**（拇指收在掌心）：切换 圣诞树 / 星云 / 花环 / 爱心
- **张掌**：推开并拖动星云；**双掌拉开**星光散落、**双手合十**星尘聚回圣诞树
- **捏合**：按顺序浏览照片，松开归位
- 不开摄像头也能玩：鼠标拖动旋转、滚轮缩放、点击金色照片球查看照片

> 提示：前置摄像头是镜像画面，偶尔会把左右手颠倒；如遇手势不对，可在设置里勾选「交换左右手标签」。
> 单只手的形态手势已做「不依赖左右手标签」的兜底，任一只手伸指都能切换形态。

## 🧱 技术栈

- **Three.js**：WebGL 粒子（InstancedMesh）+ 后处理泛光
- **MediaPipe Tasks Vision（HandLandmarker）**：WASM 推理，运行在 Web Worker，GPU 委托优先、CPU 回退
- **原生 ES Module + importmap**：无打包依赖，浏览器直接运行

## 📁 目录结构

```
index.html                页面结构与入口
assets/
  christmas.css           界面样式（含暖色文案主题）
  app.bundle.js           主程序（打包产物：场景 / 粒子 / 手势分发 / UI）
  hand-worker.bundle.js   手势识别 Web Worker（打包产物）
  favicon.svg             站点图标
public/
  models/hand_landmarker.task  手势识别模型
vendor/
  three/                  Three.js 库
  mediapipe/              MediaPipe Tasks Vision 运行时 (WASM)
tools/
  serve.mjs               本地静态服务器（Node）
  start_server.py         本地服务器（Python，支持离线保存照片）
  启动拾光圣诞.bat        Windows 一键启动
custom-config.json        离线版配置（标题 / 主题 / 照片）
```

> `app.bundle.js` 与 `hand-worker.bundle.js` 为打包/压缩产物，内部变量名为 `_0x…`。如需二次开发，可基于 `three` / `mediapipe` 自行重构为可读源码。

## 🚀 本地运行

摄像头需要 **https 或 localhost** 环境。任选其一：

```bash
node tools/serve.mjs           # 或 npm start，默认 http://127.0.0.1:8083
python tools/start_server.py   # Python 版；本地版支持把照片写入 custom-config.json
```

Windows 用户可直接双击 `tools/启动拾光圣诞.bat`。

## ☁️ 部署到 GitHub Pages

页面资源均使用**相对路径**，可直接部署到项目子路径。

- **自动部署（推荐）**：仓库已附带 GitHub Actions（`.github/workflows/pages.yml`）。在 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，之后每次推送到 `main` 会自动构建发布。
- **手动部署**：Source 选 *Deploy from a branch*，分支 `main`、目录 `/ (root)`。

访问 https://syh0531.github.io/christmas-tree/（https，满足摄像头权限要求）。（放在用户/组织站点根或自定义域名同样适用。）

## 🔒 隐私

所有渲染、手势识别与照片处理均在浏览器本地完成，**不上传任何数据**。在线版导入的照片仅存于当前页面内存，刷新后恢复示例卡片；需要长期保存请用本地版（会写入 `custom-config.json`）。

## 📦 体积与性能

`vendor/` 约 32MB（Three.js + MediaPipe WASM），模型 `hand_landmarker.task` 约 7.8MB。首次打开需加载约 30MB 资源，之后走浏览器缓存；页面已内置加载提示。

## 🌐 浏览器要求

- 支持 WebGL / WebAssembly 的现代浏览器（较新版本的 Chrome / Edge / Firefox / Safari）。
- 摄像头需 **https 或 localhost**。
- 移动端 / Safari 建议实测；低端设备可能掉帧，可减少粒子或关闭泛光。

## 🙏 致谢与第三方许可

- 本项目在社区开源的圣诞树作品基础上二次改造（手势识别、冰雪主题配色、文案与交互等）。原作品地址：`https://guoshanshan520.github.io/`（如你是原作者，欢迎联系补充/更正署名）。
- **Three.js** — MIT
- **MediaPipe Tasks Vision** — Apache-2.0
- **Hand Landmarker 模型** — Google MediaPipe，Apache-2.0

完整第三方说明见 [`NOTICE`](./NOTICE)。

## 📄 License

本项目基于 [MIT License](./LICENSE) 开源。

## 🤝 贡献

欢迎 Issue / PR。提交前请确保本地 `node tools/serve.mjs` 能正常预览，并尽量在真机（含移动端）验证手势与渲染效果。
