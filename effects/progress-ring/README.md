# 圆环进度 Progress Ring

## 原理（三句话）
1. 圆周长 C=2πr，stroke-dasharray 设为 C，dashoffset 控制露出多少。
2. SVG 整体旋转 -90°，进度从顶部开始生长。
3. rAF 缓动同时驱动圆环和中间数字，严格同步。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| `TARGET` | 目标百分比 | `86` |
| `DURATION` | 动画时长 | `1600ms` |

## 避坑
- stroke-linecap:round 让端点圆润；渐变 id 在同页多实例时会冲突，正式用要改唯一 id。
