请给我的页面加等离子光球背景，要求：
- 原创实现，零依赖、零外部资源，单文件 vanilla.html + React 版（'use client'）；
- Canvas 2D，globalCompositeOperation='lighter' 加色混合，
  每帧用 rgba(11,14,20,.30) 刷屏留拖尾；
- 光球居中偏上（cy=H*0.44，R=min(W,H)*0.20）：外层大辉光径向渐变，
  球体白芯→紫→深紫径向渐变裁剪在圆内，内叠 5 个游走的彩色能量团，
  球缘描一圈亮边，整体呼吸脉动；
- 电弧：每帧随机锯齿折线从球面窜出；粒子 150 个（移动端 70）
  沿椭圆轨道双向环绕，紫/青/粉/薄荷四色；
- 鼠标距离算 boost 并缓动（0.06），靠近时辉光、转速、粒径、电弧数（4→16）同步增强；
- 深色底 #0b0e14，canvas position:fixed、z-index:-1，底部中文标题；
- DPR 封顶（移动端 1、桌面 1.5），resize 重建粒子，
  IntersectionObserver 离屏暂停；
- prefers-reduced-motion 时只画一帧静态光球；
- React 版 TypeScript strict，卸载清理监听、rAF 与 observer。
