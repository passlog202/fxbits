# 底部导航 Bottom Nav

## 原理（三句话）
1. 指示器是绝对定位的胶囊，JS 量选中按钮的 offsetLeft/offsetWidth 后 translateX 滑过去。
2. 按钮文字在胶囊上层（z-index），选中变白、图标上弹。
3. resize 时重新量位置，防胶囊错位。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| 滑动时长 | 指示器速度 | `.38s` |
| 底距 | 离屏底 | `22px` |

## 避坑
- iPhone 底部手势条区域要加 env(safe-area-inset-bottom) 内边距，别贴死。
