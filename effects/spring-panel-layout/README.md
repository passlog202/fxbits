# 弹簧布局面板 Spring Panel Layout

## 原理（三句话）
1. 用 FLIP 四步：先记录每个面板的位置宽度（First），切换 class 让布局一步到终态（Last）。
2. 再用 transform 把每个面板「假装」放回旧位置（Invert：translateX + scaleX），下一帧释放 transform 并开过渡（Play）。
3. 全程只动画 transform，浏览器走合成层；过冲贝塞尔让让位带一点弹簧回弹。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| 展开倍数 | wide 面板的 flex | `2.4` |
| 时长/曲线 | 弹簧手感 | `.65s cubic-bezier(.34,1.4,.64,1)` |

## 避坑
- scaleX 期间文字会短暂拉伸，时长别超过 0.7s；文字多的面板可只做 translateX、宽度直接跳变。
- Invert 后必须等两帧再 Play，否则浏览器合并样式、看不到动画。
- 不要改成 transition: width/flex，那是每帧重排，面板一多就掉帧。
