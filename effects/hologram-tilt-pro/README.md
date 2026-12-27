# 全息倾斜卡 Pro Hologram Tilt Pro

## 原理（三句话）
1. 指针位置映射为目标倾斜角，requestAnimationFrame 里 lerp 平滑跟随，卡面带透视 3D 旋转。
2. 全息膜由 conic 彩虹扇面叠 linear 彩虹带组成，角度与位置都随倾斜流动，color-dodge 混合发亮。
3. 闪粉噪点层反向视差移动、眩光高光跟随指针，文字层 translateZ 浮起，投影与辉光随倾斜增强。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| `maxTilt`（React） | 最大倾斜角 | `13°` |
| lerp 系数 `.12` | 跟随平滑度，越小越丝滑迟滞 | `.12` |
| `--glow` | 倾斜幅度归一化，驱动膜/闪粉/辉光强度 | `0~1` |
| `perspective:1100px` | 3D 纵深 | `1100px` |

## 避坑
- `mix-blend-mode` 叠三层很吃 GPU，低端机可关掉闪粉层或降卡面尺寸。
- 卡内元素用了 translateZ，父级不能加 `overflow:hidden`，裁剪要放在内层 frame 上。
- `prefers-reduced-motion` 时不绑指针，卡面静止、彩虹膜保持低强度。
