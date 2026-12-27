请给我的页面加文字变形效果，要求：
- 单文件、零外部资源，深色底 #0b0e14，径向渐变光晕打底；
- 居中一行发光大字（clamp(64px,15vw,150px)、粗体、亮蓝白字+双层 text-shadow 光晕），
  上方小字引导、下方一句中文说明；
- 两层 span 绝对定位叠放，容器套 SVG gooey 滤镜：
  feGaussianBlur stdDeviation=6 后接 feColorMatrix，alpha 行写 0 0 0 22 -10 做阈值粘连；
- JS rAF 驱动：停留 1600ms、变形 1100ms（easeInOut），变形时旧词 blur 0→14px、
  scale 1→.82、淡出，新词反向显形；词表「创造/设计/代码/未来/梦想/星辰」循环；
- 点击任意处跳过停留立刻变形；IntersectionObserver 离屏暂停 rAF；
- prefers-reduced-motion 时不启动轮换、去掉 gooey 滤镜，静态显示第一个词。
