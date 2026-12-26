请给我的页面加一个点阵波纹背景，要求：
- Canvas 绘制，原生 JS 无库，画布 fixed 铺满、z-index:-1；
- 点间距 26px，鼠标 130px 半径内的点变大变亮，距离越近越明显；
- 用 IntersectionObserver 在画布离屏时暂停 requestAnimationFrame；
- 窗口 resize 时重新铺点；
- prefers-reduced-motion 时不绘制；
- 间距、半径、颜色抽成常量放脚本顶部。
