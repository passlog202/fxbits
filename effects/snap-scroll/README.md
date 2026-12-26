# 吸附滚动 Snap Scroll

## 原理（三句话）
1. 容器 scroll-snap-type:y mandatory，每屏 scroll-snap-align:start，浏览器负责吸附。
2. 每屏高 100dvh 适配移动端地址栏伸缩。
3. 减动效降为 proximity 弱吸附，不强行拽人。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| 吸附强度 | mandatory/proximity | `mandatory` |
| 屏高 | 每屏占满 | `100dvh` |

## 避坑
- mandatory 吸附下，屏内内容超高会被困住滚不到——内容必须一屏装得下，装不下就用 proximity。
