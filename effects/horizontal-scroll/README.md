# 横向滚动 Horizontal Scroll

## 原理（三句话）
1. 容器 overflow-x:auto 是地基，触摸横滑原生就有。
2. 滚轮事件把 deltaY 转成 scrollLeft，鼠标拖拽用 pointer 捕获算位移。
3. mask 两端渐隐暗示可滚，snap proximity 让卡片停得整齐。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| 卡片宽 | 单卡占位 | `272px` |
| 吸附 | 停靠方式 | `proximity` |

## 避坑
- 滚轮劫持要克制：只在指针悬在卡片墙上时转横移，且减动效时不劫持，让页面正常竖滚。
