# Shiguang Christmas Tree · 3D Gesture Particle Tree

> Plant your memories into a tree of starlight.

A 3D Christmas tree made of **5,200 shimmering particles**, with **webcam hand‑gesture interaction**. Pure front‑end, everything renders locally in the browser — **photos are never uploaded**.

**English** | [简体中文](./README.md)

- 🌐 Live demo: https://syh0531.github.io/christmas-tree/

## ✨ Features

- 3D particle Christmas tree with bloom, stardust, snowfall and ground reflection (Three.js)
- Webcam hand‑gesture recognition (MediaPipe HandLandmarker, running in a Web Worker + WASM, GPU preferred, CPU fallback)
- Switch shapes by fingers: **1 / 2 / 3 / 4 fingers → Tree / Nebula / Wreath / Heart**
- Local photo gallery: pinch to browse, or click the golden photo orbs
- Ice‑blue "snowy night" theme with warm‑gold accents; fully static, no backend

## 🎮 How to play

Click **Enable Gestures** (top‑right) and allow camera access.

- **1/2/3/4 fingers** (thumb tucked): Tree / Nebula / Wreath / Heart
- **Open palm**: push & drag the nebula; **two palms apart**: stardust scatters; **palms together**: gathers back
- **Pinch**: browse photos, release to reset
- No camera? Drag to rotate, scroll to zoom, click golden photo orbs.

> Tip: A front camera is mirrored, so left/right hands may occasionally swap — use the "Swap hands" toggle in settings if needed. Single‑hand shape gestures already work regardless of the left/right label.

## 🧱 Tech stack

- **Three.js** — WebGL particles (InstancedMesh) + bloom post‑processing
- **MediaPipe Tasks Vision (HandLandmarker)** — WASM inference in a Web Worker
- **Native ES Modules + importmap** — no bundler required

## 📁 Project structure

```
index.html                Page / entry
assets/
  christmas.css           UI styles (warm copy theme)
  app.bundle.js           Main app (build artifact: scene / particles / gestures / UI)
  hand-worker.bundle.js   Gesture Web Worker (build artifact)
  favicon.svg             Site icon
public/
  models/hand_landmarker.task   Gesture model
vendor/
  three/                  Three.js
  mediapipe/              MediaPipe Tasks Vision runtime (WASM)
tools/
  serve.mjs               Local static server (Node)
  start_server.py         Local server (Python; supports offline photo saving)
  启动拾光圣诞.bat       Windows one-click launcher
custom-config.json        Offline config (title / theme / photos)
```

> `app.bundle.js` and `hand-worker.bundle.js` are bundled/minified artifacts (identifiers are `_0x…`). For further development you can rebuild readable sources on top of `three` / `mediapipe`.

## 🚀 Run locally

Camera requires **https or localhost**. Either:

```bash
node tools/serve.mjs           # or: npm start  → http://127.0.0.1:8083
python tools/start_server.py   # Python version; offline version can save photos into custom-config.json
```

On Windows you can just double‑click `tools/启动拾光圣诞.bat`.

## ☁️ Deploy to GitHub Pages

Resources use **relative paths**, so it works under a project sub‑path.

- **Automatic (recommended):** this repo ships a GitHub Actions workflow (`.github/workflows/pages.yml`). Set **Settings → Pages → Source = GitHub Actions**, then push to `main` — it deploys automatically.
- **Manual:** Settings → Pages → Source = *Deploy from a branch* → `main` / `(root)`.

Then visit https://syh0531.github.io/christmas-tree/.

## 🔒 Privacy

All rendering, gesture recognition and photo handling happen locally in the browser. **No data is uploaded.** Photos imported on the web version live only in page memory; the offline version can persist them to `custom-config.json`.

## 📦 Size

`vendor/` ≈ 32 MB (Three.js + MediaPipe WASM) and the model ≈ 7.8 MB; the first load fetches ~30 MB, then uses the browser cache.

## 🌐 Browser support

Modern browsers with WebGL / WebAssembly (recent Chrome / Edge / Firefox / Safari). Camera requires **https or localhost**. Mobile / Safari recommended to test on‑device.

## 🙏 Credits & third‑party licenses

- Based on a community open‑source Christmas tree project (gesture, ice theme, copy & interactions reworked). Original: `https://guoshanshan520.github.io/`
- **Three.js** — MIT · **MediaPipe Tasks Vision** — Apache‑2.0 · **Hand Landmarker model** — Google MediaPipe, Apache‑2.0

See [`NOTICE`](./NOTICE) for details.

## 📄 License

[MIT](./LICENSE)