# 3D翻转卡 Flip Card

## 原理（三句话）
1. 外层 perspective 给 3D 纵深，内层 preserve-3d 保持立体。
2. 正反面绝对定位重叠，背面预先转 180 度。
3. backface-visibility 藏起背对观众的那面。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| `perspective` | 立体感强弱 | `1200px` |
| 翻转时长 | 翻面速度 | `.8s` |

## 避坑
- Safari 需 -webkit-backface-visibility；卡内有链接时别用 button 包裹，改 div+tabindex。
