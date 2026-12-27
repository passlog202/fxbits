请给我的页面加滚动缩放 Hero 效果，要求：
- 单文件、零外部资源，深色底 #0b0e14；
- 外层 .track 高 300vh，内层 .stage 用 position:sticky;top:0;height:100vh 钉住，
  舞台里叠三层：模糊光晕、Hero 大字（渐变字+drop-shadow 光晕）、下一段标题+三张卡片；
- JS 计算滚动进度 p = scrollY/(文档高-视口高)，scroll 监听 passive + rAF 节流；
- Hero 退场进度 hp=p/0.55 封顶 1：scale 1→3.6、上移 40px、opacity 1→0、blur 0→10px；
- 光晕随 p 放大到 2.8 倍并变淡；下一段入场 np=(p-0.45)/0.45 封顶 1：
  opacity 0→1、translateY 90px→0、scale .92→1，np>0.6 才开启 pointer-events；
- 顶部 3px 渐变进度条随 p 变宽；底部「向下滚动」提示滚动后淡出；
- prefers-reduced-motion 时轨道高度 auto、舞台取消 sticky、两段内容静态纵向显示，
  JS 不绑定滚动处理。
