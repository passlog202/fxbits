import { readdirSync, readFileSync, mkdirSync, cpSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const effectsDir = join(root, 'effects');
const dist = join(root, 'dist');
mkdirSync(dist, { recursive: true });
cpSync(effectsDir, join(dist, 'effects'), { recursive: true });

const metas = readdirSync(effectsDir).sort().map(slug =>
  JSON.parse(readFileSync(join(effectsDir, slug, 'meta.json'), 'utf8')));
const cats = [...new Set(metas.map(m => m.category))];
const catZh = {text:'文字',background:'背景',card:'卡片',button:'按钮',scroll:'滚动',cursor:'鼠标',loading:'加载',nav:'导航',image:'图片',form:'表单',feedback:'反馈',layout:'布局'};
const catCount = c => metas.filter(m => m.category === c).length;
const styleZh = {aurora:'极光渐变',glass:'玻璃拟态',cyberpunk:'赛博霓虹',terminal:'终端黑客','kinetic-type':'动态排版',particle:'粒子物理','spatial-3d':'3D空间',minimal:'极简扁平','button-fx':'按钮光效',loader:'加载动效',geometry:'线条几何'};
const styles = Object.keys(styleZh).filter(st => metas.some(m => m.style === st));
const styleCount = st => metas.filter(m => m.style === st).length;

const cards = metas.map(m => `
<article class="card" data-cat="${m.category}" data-style="${m.style}" data-search="${m.nameZh} ${m.nameEn} ${m.tags.join(' ')}">
  <iframe loading="lazy" src="effects/${m.slug}/vanilla.html" title="${m.nameEn}"></iframe>
  <div class="body">
    <h3>${m.nameZh} <span>${m.nameEn}</span></h3>
    <p>${m.descriptionZh}</p>
    <p class="meta">难度 ${'●'.repeat(m.difficulty)}${'○'.repeat(3 - m.difficulty)} · ${styleZh[m.style]||m.style} · 移动端 ${m.mobile}</p>
    <div class="row">
      <button onclick="copyFile('effects/${m.slug}/vanilla.html', this)">复制单文件版</button>
      <button onclick="copyFile('effects/${m.slug}/prompt.md', this)">复制 AI 提示词</button>
      <a href="effects/${m.slug}/vanilla.html" target="_blank" rel="noopener">打开预览</a>
    </div>
  </div>
</article>`).join('\n');

const html = `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>fxbits — 优美高效的前端效果，零构建复制即用</title>
<style>
:root{color-scheme:dark}*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;background:#0b0e14;color:#e6e9f0}
header{padding:56px 20px 8px;text-align:center}
h1{font-size:44px;margin:0;letter-spacing:-.02em}
.sub{color:#9aa4b5;margin:10px 0 24px}
.filters{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;padding:0 16px 24px}
.filters button{background:#161b26;color:#c8d0de;border:1px solid #26304a;border-radius:999px;padding:6px 16px;cursor:pointer}
.filters button.on{background:#4f7cff;color:#fff;border-color:#4f7cff}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:18px;padding:0 20px 60px;max-width:1240px;margin:0 auto}
.card{background:#121722;border:1px solid #222b3f;border-radius:16px;overflow:hidden}
.card iframe{width:100%;height:220px;border:0;display:block;background:#0b0e14}
.body{padding:14px 16px 16px}.body h3{margin:0 0 6px;font-size:17px}
.body h3 span{color:#8b96ab;font-size:13px;font-weight:400}
.body p{margin:0 0 8px;color:#aeb8ca;font-size:14px;line-height:1.55}
.meta{font-size:12px;color:#77839a}
.row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.row button,.row a{background:#1b2334;color:#dbe4f5;border:1px solid #2b3854;border-radius:8px;padding:7px 12px;font-size:13px;cursor:pointer;text-decoration:none}
.row button:hover,.row a:hover{border-color:#4f7cff}
footer{text-align:center;color:#66738c;padding:0 16px 48px;font-size:13px}
@media (prefers-reduced-motion: reduce){*{transition:none!important}}
</style></head><body>
<header><h1>fxbits</h1>
<p class="sub">优美高效的前端效果 · 零构建 · 单文件复制即用 · 中文讲清原理<br>
Beautiful effects, zero build. Copy, paste, understand.</p></header>
<div style="text-align:center;padding:0 16px 14px"><input id="q" type="search" placeholder="搜效果：星空 / button / 卡片" style="width:min(420px,90vw);padding:10px 16px;border-radius:999px;border:1px solid #26304a;background:#121722;color:#e6e9f0"></div>
<nav class="filters" id="catFilters"><button class="on" data-f="all">全部 ${metas.length}</button>${cats.map(c => `<button data-f="${c}">${catZh[c]||c} ${catCount(c)}</button>`).join('')}</nav>
<nav class="filters" id="styleFilters"><button class="on" data-s="all">全部风格</button>${styles.map(st => `<button data-s="${st}">${styleZh[st]} ${styleCount(st)}</button>`).join('')}</nav>
<main class="grid">${cards}</main>
<footer>MIT License · 每个效果都附 React 版与 AI 提示词版，见仓库 effects/ 目录</footer>
<script>
let curFilter='all', curStyle='all';
document.querySelectorAll('#catFilters button').forEach(b => b.onclick = () => {
  document.querySelectorAll('#catFilters button').forEach(x => x.classList.remove('on'));
  b.classList.add('on'); curFilter = b.dataset.f; applyFilter();
});
document.querySelectorAll('#styleFilters button').forEach(b => b.onclick = () => {
  document.querySelectorAll('#styleFilters button').forEach(x => x.classList.remove('on'));
  b.classList.add('on'); curStyle = b.dataset.s; applyFilter();
});
function applyFilter(){const q=document.getElementById('q').value.trim().toLowerCase();
  document.querySelectorAll('.card').forEach(c=>{
    const okCat=(curFilter==='all'||c.dataset.cat===curFilter)&&(curStyle==='all'||c.dataset.style===curStyle);
    const okQ=!q||c.dataset.search.toLowerCase().includes(q);
    c.style.display=(okCat&&okQ)?'':'none';});}
document.getElementById('q').addEventListener('input',applyFilter);
async function copyFile(path, btn) {
  const text = await (await fetch(path)).text();
  await navigator.clipboard.writeText(text);
  const old = btn.textContent; btn.textContent = '已复制 ✓';
  setTimeout(() => btn.textContent = old, 1600);
}
</script></body></html>`;

writeFileSync(join(dist, 'index.html'), html);
console.log(`Built dist/index.html with ${metas.length} effects`);
