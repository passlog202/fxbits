# fxbits

**Beautiful effects, zero build. Copy, paste, understand.**
**优美高效的前端效果，零构建，复制就能用，还能看懂原理。**

fxbits is a collection of lightweight frontend effects made for web coding
beginners — especially people building pages with AI tools. Every effect ships
as a single self-contained HTML file: no build tools, no dependencies, no
setup. Copy it, save it, open it, it works.

fxbits 是给 Web coding 新手（尤其用 AI 写网页的人）准备的前端效果库。
每个效果都是一个自包含的单文件 HTML：不用构建工具、不用装依赖、
不用配环境。复制、保存、打开，就能跑。

## Why fxbits / 为什么做这个

Animated component libraries are great, but they assume React, Tailwind and a
build pipeline. Beginners get stuck before the effect ever appears. fxbits
starts from the opposite end: one file first, framework version second.

现有的动效组件库很好，但默认你会 React、Tailwind 和构建工具，
新手往往卡在效果出现之前。fxbits 反过来：先给单文件版，再给框架版。

## Every effect includes / 每个效果五件套

| File | What it is |
|---|---|
| `vanilla.html` | Single-file version. Copy, save, open. 单文件版，复制保存就能跑 |
| `react.tsx` | React component version. React 组件版 |
| `README.md` | How it works, in plain Chinese + parameters. 中文原理 + 参数表 |
| `prompt.md` | A prompt to recreate it with an AI coding tool. AI 提示词版 |
| `meta.json` | Difficulty, size, mobile notes. 难度、体积、移动端标注 |

## Performance budget / 性能预算

- Single-file version ≤ 8 KB gzipped 单文件版 gzip 后不超过 8KB
- Zero dependencies by default 默认零依赖
- `prefers-reduced-motion` respected 支持减动效降级
- Canvas effects pause when off-screen Canvas 类效果离屏自动暂停

## Effects / 效果列表

**128 effects · 12 categories.** 共 128 个效果、12 大类（含 28 个 Pro 炫酷效果，tags 带 `Pro`）：

- **背景 background (20)**：流光渐变背景、极光背景、光束背景、气泡上升、庆祝纸屑、星座连线、点阵波纹、光球漂浮、噪点渐变背景、网格渐变背景、雨幕、网格聚光灯、星空粒子、等高线、波浪线条背景、Shader 极光 Pro、液态金属、等离子光球、点阵地球、代码雨
- **文字 text (17)**：模糊浮现字、数字滚动、故障字、渐变流光字、荧光笔划线、无缝跑马灯、霓虹灯字、描边填充字、逐字浮现、轮换词、乱码解码字、打字机、下划线描绘、波浪字、粒子文字、文字变形、数字逐位滚动
- **卡片 card (15)**：边框流光卡、3D翻转卡、玻璃拟态卡、全息卡、音乐播放卡、定价卡、个人名片卡、聚光卡片、堆叠卡片、数据指标卡、评价卡、3D 倾斜卡、天气卡、拖拽卡片堆、全息倾斜卡 Pro
- **按钮 button (14)**：箭头滑动按钮、回到顶部、复制反馈按钮、下载进度按钮、发光按钮、渐变边框按钮、点赞爱心、磁吸按钮、涟漪按钮、分享展开按钮、流光按钮、弹性开关、弹簧开关 Pro、图标状态按钮
- **导航 nav (12)**：手风琴、底部导航、程序坞、下拉菜单、毛玻璃导航、弹窗入场、分页器、侧边栏折叠、滑动下划线标签、通知弹窗、命令面板、灵动岛
- **加载 loading (9)**：条形加载、三点跳动加载、轨道加载、圆环进度、脉冲扩散、头像占位、骨架屏、输入中气泡、步骤进度微交互
- **滚动 scroll (8)**：横向滚动、视差横幅、阅读进度条、滚动渐入、滚动目录、吸附滚动、粘性堆叠滚动、滚动缩放 Hero
- **表单 form (6)**：勾选动画、浮动标签输入框、验证码输入框、密码强度条、单选卡片、美化滑杆
- **图片 image (5)**：头像堆叠、前后对比滑杆、轮播图、图片悬停放大、图片灯箱
- **鼠标 cursor (9)**：点击粒子迸发、光标光晕、自定义光标、拖尾光标、流体拖尾、图片拖尾、波纹网格、重力小球、液态玻璃透镜
- **布局 layout (8)**：Bento网格、瀑布流、时间轴、光束网络、3D 滚动墙、弹簧布局面板、拖拽排序列表、贝塞尔缓动实验室
- **反馈 feedback (5)**：错误抖动、星级评分、成功打勾、五彩纸屑炮、音频可视化

See the gallery site, or browse [`effects/`](effects/). 画廊站或直接逛 effects 目录。

## Contributing / 投稿

One effect = one pull request. See [CONTRIBUTING.md](CONTRIBUTING.md).
提交一个效果 = 一个 PR，模板见 CONTRIBUTING.md。

## License

MIT. Use them in personal and commercial projects. 个人和商用都可以。
