# 下划线描绘 Underline Draw

## 原理（三句话）
1. 伪元素是渐变线，scaleX(0) 隐藏。
2. hover 时 origin 切到左、展开；离开 origin 在右、向右收走。
3. 只动 transform，键盘 focus 同样触发。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| 时长 | 描绘速度 | `.38s` |
| 线高 | 粗细 | `2px` |

## 避坑
- origin 切换是灵魂，写反了方向感就没了；触屏无 hover 不影响点击。
