# 手风琴 Accordion

## 原理（三句话）
1. grid-template-rows 从 0fr 过渡到 1fr，浏览器自动算高度，不用 JS 量。
2. 内层 div overflow:hidden，内容随行高裁剪展开。
3. 箭头 rotate 180°，aria-expanded 同步状态。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| 展开时长 | 开合速度 | `.45s` |
| `SINGLE` | 同时只开一个 | `true` |

## 避坑
- 0fr 技巧需要内层 overflow:hidden 且不能有 min-height；老浏览器不支持时直接展开降级。
