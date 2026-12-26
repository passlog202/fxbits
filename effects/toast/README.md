# 通知弹窗 Toast

## 原理（三句话）
1. 通知先以 translateX(120%) 藏在右侧，双 rAF 后加 .in 滑入。
2. 底部进度条用 Web Animations scaleX 线性收缩，与消失计时同步。
3. aria-live=polite 让读屏播报通知，连发自动堆叠。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| `DURATION` | 停留时长 | `3400ms` |
| 滑入曲线 | 轻微过冲 | `cubic-bezier(.2,.9,.25,1.15)` |

## 避坑
- 标题正文用 textContent 赋值防 XSS；移动端宽度别超屏，留 40px 边距。
