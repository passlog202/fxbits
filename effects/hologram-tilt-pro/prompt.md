请给我的页面加全息倾斜卡 Pro 效果，要求：
- 单文件、零外部资源，深底 #0b0e14，中文标题，稀有卡式排版：
  金边内框、卡名+HP、主图区、五星+UR 徽章、描述、三条属性条、编号与 HOLO 印章；
- 场景 perspective 1100px，指针位置映射目标倾斜（最大 ±13°/±11°），
  requestAnimationFrame 以 lerp 0.12 平滑跟随，离开回正，静止时停循环；
- 全息膜：conic-gradient 彩虹扇面（中心跟随指针、角度随倾斜转动）
  叠 linear-gradient 彩虹带（位置随指针流动），mix-blend-mode:color-dodge；
- 闪粉噪点层：三组不同间距的 radial-gradient 圆点反向视差移动，overlay 混合；
- 眩光 radial-gradient 高光跟随指针；文字层 translateZ 30~46px 浮起；
  投影横向偏移与辉光强度随倾斜幅度变化；
- prefers-reduced-motion 时不绑指针，卡面静止。
