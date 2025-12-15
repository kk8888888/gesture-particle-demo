# 🖐️ 手势识别粒子云数字演示 | Gesture Particle Demo

基于摄像头的手势识别应用，能够识别手指数量并生成粒子云数字效果，支持左右手分离控制。

![Demo Preview](https://img.shields.io/badge/MediaPipe-Hands-green) ![HTML5](https://img.shields.io/badge/HTML5-Canvas-orange) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)

## ✨ 功能特点

- 🎨 **500粒子云数字** - 多层结构，HSL动态颜色，轨迹效果
- 🟢 **右手 (绿色)** - 伸出手指计数，显示对应数字 (0-5)
- 🩷 **左手 (粉红)** - 控制手势
  - 👍 竖起大拇指 → 切换摄像头叠加
  - ✌️ V手势 → 切换喇叭状态

## 🚀 快速开始

1. 克隆或下载此仓库
2. 启动本地服务器：
```bash
python -m http.server 8080
```
3. 打开浏览器访问 `http://localhost:8080`
4. 允许摄像头权限

## 📁 项目结构

```
gesture-particle-demo/
├── index.html      # 主页面
├── styles.css      # 样式文件
├── app.js          # 核心逻辑
└── README.md       # 说明文档
```

## 🛠️ 技术栈

- [MediaPipe Hands](https://google.github.io/mediapipe/solutions/hands.html) - 手部追踪
- HTML5 Canvas - 粒子渲染
- CSS3 - 玻璃态UI设计

## 📝 License

MIT License
