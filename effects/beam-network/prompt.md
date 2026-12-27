请给我的页面加光束网络图，要求：
- 单文件 SVG、零外部资源，深色底 #0b0e14，中文标题与节点文案；
- 中心枢纽发光（径向渐变光晕+描边圆），8 个节点椭圆环绕；
- 连线为二次贝塞尔曲线，控制点沿切线偏移 70 形成弧度；
- 每条线双层：淡色实线打底 + 青紫渐变虚线（dasharray 2 16，dashoffset 动画 1.1s）模拟光流，各线延迟错开；
- 光点用 getPointAtLength 沿路径流动，一趟约 2.6 秒，两端 sin 淡入淡出，带 drop-shadow 辉光；
- 悬停/聚焦节点时对应通路加粗提亮；
- IntersectionObserver 离屏暂停光点循环；prefers-reduced-motion 时停 dash 动画并隐藏光点。
