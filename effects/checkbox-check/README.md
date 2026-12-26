# 勾选动画 Checkbox Check

## 原理（三句话）
1. 真 checkbox 藏起来保语义，方框和对勾是它的视觉替身。
2. 对勾用 stroke-dashoffset 从藏到显，像一笔描出来。
3. :checked 兄弟选择器驱动填色，零 JS。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| 描边时长 | 打勾速度 | `.35s` |
| 方框尺寸 | 触控目标 | `28px` |

## 避坑
- 隐藏 input 别用 display:none，会丢键盘焦点；focus-visible 要给替身描边。
