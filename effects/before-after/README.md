# 前后对比滑杆 Before After Slider

## 原理（三句话）
1. 上层用 clip-path:inset 按 --pos 百分比裁剪右侧，下层完整露出。
2. 拖动只改一个 CSS 变量，分隔线和裁剪同步移动。
3. pointer 事件统一鼠标触摸，setPointerCapture 拖出界也不丢。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| `--pos` | 分隔位置 | `50%` |
| 键盘步进 | 方向键调整 | `4%` |

## 避坑
- touch-action:none 防止拖动时页面跟着滚；两层图片尺寸必须完全一致才对得齐。
