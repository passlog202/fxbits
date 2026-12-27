# 滚动缩放 Hero Scroll Zoom Hero

## 原理（三句话）
1. 外层 300vh 滚动轨道里放一个 `position:sticky` 的 100vh 舞台，滚动时舞台钉住不动，滚动距离全部转化为进度。
2. JS 把 `scrollY / (文档高 - 视口高)` 算成 0→1 进度，切成 Hero 退场（0→0.55）和下一段入场（0.45→0.9）两段子进度。
3. 子进度直接映射到 `transform: scale/translateY`、`opacity`、`blur`，scroll 事件用 rAF 节流一帧最多算一次。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| `.track{height}` | 滚动轨道长度，越长动画越慢 | `300vh` |
| `scale(1+hp*2.6)` | Hero 放大倍数 | 最大 3.6 倍 |
| `blur(hp*10px)` | Hero 退场模糊 | `10px` |
| `.45 / .45` | 下一段入场的起止进度 | 0.45→0.9 |
| `glow scale(1+p*1.8)` | 光晕扩散倍数 | 最大 2.8 倍 |

## 避坑
- 只动 `transform/opacity/filter`，别在滚动回调里改宽高或读布局属性（会强制重排掉帧）。
- 入场内容初始 `pointer-events:none`，进度过 0.6 再放开，否则看不见的卡片会挡点击。
- 移动端地址栏伸缩会让 100vh 跳动，舞台可用 `100svh` 或接受轻微跳动；本例用 100vh 保兼容。
- `prefers-reduced-motion` 时轨道改回 auto、两段内容静态纵向排布，JS 不绑滚动。
