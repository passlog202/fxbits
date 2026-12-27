请给我的页面加液态金属背景，要求：
- 原创实现，零依赖、零外部资源，单文件 vanilla.html + React 版（'use client'）；
- WebGL 全屏三角形 + 片元着色器：哈希值噪声 4 层 fbm，两次采样做域扭曲，
  噪声值取正弦映射暗钢→银灰→铬白三段色阶，fract 等高线叠高光线，
  暗部带一点蓝、亮部带一点品红的虹彩，整体银/铬质感；
- 鼠标 uniform 缓动插值（约 0.06），在采样坐标上加指数衰减正弦涟漪扰动，
  指针附近再加一团柔和高光；
- 深色底 #0b0e14，canvas position:fixed、z-index:-1，中文标题带深色阴影；
- DPR 封顶（移动端 1、桌面 1.5），resize 重设 viewport，
  IntersectionObserver 离屏暂停；
- prefers-reduced-motion 时只渲染一帧静态画面；
- React 版 TypeScript strict，卸载清理监听、rAF 与 observer。
