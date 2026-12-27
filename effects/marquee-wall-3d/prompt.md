请给我的页面加 3D 滚动墙，要求：
- 单文件、零外部资源（卡片用 CSS 渐变+中文文字，不许外链图片），深色底 #0b0e14；
- 舞台 perspective:1100px，整墙 rotateX(16deg) rotateY(-16deg) scale(1.12) 透视倾斜，上下 mask 渐隐；
- 4 列卡片，相邻列反向滚动、时长 26s 起逐列错开；
- 每列内容复制两份，轨道 translateY(-50%) 线性无限循环实现无缝，gap 用 padding 补齐防跳帧；
- 卡片 190×240、圆角 18、双色渐变+顶部高光+投影，含小图标块、标题、副文案；
- 悬停整墙 animation-play-state:paused；移动端藏第 4 列、卡片缩小、倾斜减弱；
- prefers-reduced-motion 时停掉滚动动画，静态展示。
