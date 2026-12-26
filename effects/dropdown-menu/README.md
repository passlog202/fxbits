# 下拉菜单 Dropdown Menu

## 原理（三句话）
1. 菜单常驻 DOM，靠 .open 类切换 opacity 与 translateY/scale，transform-origin 靠近按钮像从按钮长出来。
2. 关闭态 pointer-events:none，避免看不见的菜单挡点击。
3. Esc、点外部、选中都关闭，并同步 aria-expanded。

## 参数
| 参数 | 作用 | 默认 |
|---|---|---|
| 入场时长 | 展开速度 | `.22s` |
| 菜单最小宽 | 防挤压 | `230px` |

## 避坑
- 菜单靠屏幕右缘时要改 right:0 左对齐会溢出；键盘用户需要 Esc 后焦点回到按钮。
