# 数字滚动 Count Up

## 原理（三句话）
1. requestAnimationFrame 按进度 p 从 0 到 1 推进。
2. 缓动 e=1-(1-p)³ 让数字先快后慢，自然停下。
3. tabular-nums 等宽数字，滚动时宽度不抖。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| `TARGET` | 目标数字 | `128000` |
| `DURATION` | 滚动时长 | `1600ms` |

## 避坑
- 别在首屏外就播完，进视口再触发（配合 IntersectionObserver）。
