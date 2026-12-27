请给我的页面加流体拖尾光标效果，要求：
- 原创实现，零依赖、零外部资源，单文件 vanilla.html + React 版（'use client'）；
- Canvas 2D 简化流体感（非真流体模拟）：pointermove 沿轨迹按每 9px 插值注入
  彩色墨迹粒子（上限 14 步），初速度为指针位移的 4.5%，色相持续轮转；
- 粒子旋涡扰动 + 阻尼 0.965 + 半径膨胀 + 生命衰减（约 90 帧），
  双层圆（外晕 + 亮芯）lighter 加色混合，粒子封顶 420（移动端 220）淘汰最旧；
- 每帧 rgba(11,14,20,.085) 刷屏做衰减拖尾；点击爆发 26 个大粒子；
  静止超过 2.2 秒虚拟发射点沿利萨茹曲线自动演示；
- 深色底 #0b0e14，canvas position:fixed、pointer-events:none，中文标题在上层；
- DPR 封顶（移动端 1、桌面 1.5），resize 重置，IntersectionObserver 离屏暂停；
- prefers-reduced-motion 时只画静态光晕，不注入不动画；
- React 版 TypeScript strict，卸载清理监听、rAF 与 observer。
