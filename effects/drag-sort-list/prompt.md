请给我的页面加「拖拽排序列表」效果，要求：
Pointer Events 拖拽（setPointerCapture、touch-action:none），被拖项跟随指针、相邻项按目标下标提前 transform 让位、松手才改 DOM 顺序；聚焦后 ↑↓ 键可移动，aria-live 播报位置。减动效时无让位过渡。
- 零依赖，参数抽成常量放顶部。
