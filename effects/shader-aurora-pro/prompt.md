请给我的页面加 Shader 极光 Pro 背景，要求：
- 原创实现，零依赖、零外部资源，单文件 vanilla.html + React 版（'use client'）；
- WebGL 全屏三角形 + 片元着色器：哈希值噪声叠 4 层 fbm 做域扭曲，
  三条极光带（绿→蓝→紫）用 exp(-|d|*k) 衰减做出下缘锐、上方拖尾，
  叠正弦竖纹模拟光柱，背景深蓝渐变 + 哈希星空闪烁 + 暗角；
- 鼠标位置传 uniform 并缓动插值（系数约 0.045），牵引光带升降；
- 深色底 #0b0e14，canvas position:fixed、z-index:-1，页面有中文标题；
- DPR 封顶（移动端 1、桌面 1.5），resize 重设 viewport，
  IntersectionObserver 离屏暂停 rAF；
- prefers-reduced-motion 时只渲染一帧静态画面，不启动动画；
- React 版 TypeScript strict，卸载时清理监听、rAF 与 observer。
