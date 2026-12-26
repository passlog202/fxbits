请给我的网页标题加一个渐变流光效果，要求：
- 纯 CSS，不引入任何库；
- 渐变从 #4f7cff 到 #b45cff 再回到 #4f7cff，background-size 设为 200% 100%；
- 用 background-clip:text 让渐变只显示在文字里；
- 用 keyframes 在 4 秒内把 background-position 从 0 移到 200%，无限循环；
- 加 prefers-reduced-motion 媒体查询，用户开启减动效时停掉动画；
- 颜色和速度抽成 CSS 变量，方便我改。
