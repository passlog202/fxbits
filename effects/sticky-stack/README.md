# 粘性堆叠滚动 Sticky Stack

## 原理（三句话）
1. 每张卡 position:sticky 粘在 top:9vh，滚动时依次盖住前一张。
2. JS 看下一张卡离视口顶多近，算进度缩放压暗前卡。
3. rAF 节流，只改 transform 和 filter。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| 粘住位置 | 卡停靠点 | `top:9vh` |
| 缩放幅度 | 前卡退后 | `7%` |

## 避坑
- 父容器不能有 overflow:hidden 否则 sticky 失效；卡太高小屏会溢出，用 vh 控制。
