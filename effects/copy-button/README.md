# 复制反馈按钮 Copy Button

## 原理（三句话）
1. 优先用 navigator.clipboard 异步复制，非安全上下文降级到隐藏 textarea+execCommand。
2. 成功后按钮换绿色渐变，对勾从缩小旋转状态弹入。
3. 1.6 秒后自动恢复，连点会重置计时器不闪烁。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| 恢复时长 | 已复制停留 | `1600ms` |
| 对勾曲线 | 弹入手感 | `cubic-bezier(.34,1.8,.64,1)` |

## 避坑
- clipboard API 只在 HTTPS/localhost 可用，降级路径不能省；按钮宽度固定防文案切换跳动。
