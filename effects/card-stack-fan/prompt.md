请给我的页面加拖拽卡片堆，要求：
- 单文件、零外部资源，深色底 #0b0e14，6 张渐变卡片带中文标题与副文案；
- 卡片绝对定位叠放扇形展开：每层 translate(7px,10px) rotate(3.2deg) scale 递减；
- 顶卡 Pointer Events 拖拽（setPointerCapture、touch-action:none），位移映射 translate+rotate(dx*0.06deg)，拖拽中关 transition；
- 松手判定：位移 >110px 或速度 >0.55px/ms 甩出屏幕（带旋转），随后移到队尾循环，下一张顶上；
- 没甩够用 cubic-bezier(.2,1.6,.36,1) 弹性回位；
- 另给一个「甩出顶卡」按钮做无拖拽入口，动画期间防连点；
- prefers-reduced-motion 时去掉过渡动画，甩出直接切换。
