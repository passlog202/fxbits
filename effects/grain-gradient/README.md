# 噪点渐变背景 Grain Gradient

## 原理（三句话）
1. SVG feTurbulence 生成噪点，feColorMatrix 去色成灰颗粒。
2. 噪点层放大到 200% 并小幅跳动，模拟胶片颗粒闪烁。
3. pointer-events:none，不挡任何点击。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| `baseFrequency` | 颗粒粗细 | `0.85` |
| 噪点透明度 | 质感强弱 | `0.16` |

## 避坑
- 透明度超 .25 会显脏；z-index 别压住弹窗，正式项目放内容之下或弹窗之下。
