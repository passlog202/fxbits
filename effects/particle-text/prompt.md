请给我的页面加粒子文字效果，要求：
- 原创实现，零依赖、零外部资源，单文件 vanilla.html + React 版（'use client'，text 可传参）；
- 离屏 canvas 以 800 字重系统字体绘制文字「粒子文字」，
  按步长扫描像素 alpha>128 生成粒子家坐标（桌面步长 4、移动端 6），
  字号 min(W/(字数+0.7), H*0.34, 190)，居中于 H*0.55；
- 粒子从随机位置飞入：弹簧系数 0.016 拉回、阻尼 0.86；
  鼠标半径 115（移动端 80）内径向排斥（强度随距离衰减、峰值 2.6），
  离开后自动归位；
- 双层圆发光（外晕 alpha .13 + 亮芯 .95），lighter 加色混合，
  色相按 x 从青 185 渐变到粉 320，每帧 rgba(11,14,20,.34) 刷屏留轻拖尾；
- 深色底 #0b0e14，顶部中文标题，canvas position:fixed、pointer-events:none；
- DPR 封顶（移动端 1、桌面 1.5），resize 重新采样，
  IntersectionObserver 离屏暂停；
- prefers-reduced-motion 时粒子直接归位，只画一帧静态字；
- React 版 TypeScript strict，卸载清理监听、rAF 与 observer。
