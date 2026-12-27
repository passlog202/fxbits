'use client';
import type { CSSProperties } from 'react';

type Item = { title: string; sub: string; from: string; to: string };

const ITEMS: Item[] = [
  { title: '极光背景', sub: '渐变光晕缓慢漂移', from: '#2745c9', to: '#7a2ea0' },
  { title: '星座连线', sub: '星点近距自动连线', from: '#0e4d6e', to: '#38bdf8' },
  { title: '点阵地球', sub: '球面点阵拖拽旋转', from: '#14532d', to: '#22c55e' },
  { title: '光束网络', sub: '节点之间光流穿梭', from: '#7c2d12', to: '#f59e0b' },
  { title: '玻璃卡片', sub: '毛玻璃透光质感', from: '#155e75', to: '#2dd4bf' },
  { title: '磁吸按钮', sub: '光标靠近被吸住', from: '#581c87', to: '#c084fc' },
  { title: '流光边框', sub: '高光沿边框巡游', from: '#831843', to: '#f472b6' },
  { title: '打字机', sub: '逐字敲出文案', from: '#1e3a8a', to: '#60a5fa' },
  { title: '翻转卡片', sub: '悬停 3D 翻面', from: '#713f12', to: '#facc15' },
  { title: '波浪文字', sub: '字母依次起伏', from: '#134e4a', to: '#5eead4' },
  { title: '粒子爆发', sub: '点击炸开彩屑', from: '#7f1d1d', to: '#fb7185' },
  { title: '骨架屏', sub: '加载占位微光', from: '#334155', to: '#94a3b8' },
];

const CSS = `
.fx-wall-stage{position:fixed;inset:0;display:grid;place-items:center;
  perspective:1100px;overflow:hidden;background:#0b0e14}
.fx-wall{display:flex;gap:18px;transform:rotateX(16deg) rotateY(-16deg) scale(1.12);
  transform-style:preserve-3d;
  -webkit-mask-image:linear-gradient(transparent,#000 18%,#000 82%,transparent);
  mask-image:linear-gradient(transparent,#000 18%,#000 82%,transparent)}
.fx-col{height:130vh;overflow:hidden}
.fx-track{display:flex;flex-direction:column;gap:18px;padding-bottom:18px;
  animation:fx-roll var(--d) linear infinite;will-change:transform}
.fx-col.rev .fx-track{animation-direction:reverse}
.fx-wall-stage:hover .fx-track{animation-play-state:paused}
@keyframes fx-roll{to{transform:translateY(-50%)}}
.fx-card{width:190px;height:240px;border-radius:18px;padding:18px;flex:none;
  display:flex;flex-direction:column;justify-content:flex-end;gap:6px;color:#fff;
  border:1px solid rgba(255,255,255,.22);
  box-shadow:0 18px 44px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.35);
  font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif}
.fx-card b{font-size:21px;text-shadow:0 2px 14px rgba(0,0,0,.45)}
.fx-card span{color:rgba(255,255,255,.82);font-size:13px;line-height:1.5}
.fx-card i{width:38px;height:38px;border-radius:12px;margin-bottom:auto;
  background:rgba(255,255,255,.22);border:1px solid rgba(255,255,255,.4)}
@media (max-width:640px){.fx-col:nth-child(4){display:none}
  .fx-card{width:150px;height:200px}
  .fx-wall{transform:rotateX(12deg) rotateY(-10deg) scale(1.08)}}
@media (prefers-reduced-motion: reduce){.fx-track{animation:none}}`;

export default function MarqueeWall3d({ columns = 4, perColumn = 4 }:
  { columns?: number; perColumn?: number }) {
  const cols: Item[][] = Array.from({ length: columns }, (_, c) => {
    const start = c * perColumn % ITEMS.length;
    return ITEMS.slice(start).concat(ITEMS.slice(0, start)).slice(0, perColumn);
  });
  return (
    <div className="fx-wall-stage" aria-label="倾斜透视的卡片滚动墙">
      <style>{CSS}</style>
      <div className="fx-wall">
        {cols.map((group, c) => (
          <div key={c} className={'fx-col' + (c % 2 ? ' rev' : '')}>
            <div className="fx-track"
              style={{ '--d': `${26 + c * 5}s` } as CSSProperties}>
              {[0, 1].map((copy) => group.map((it, i) => (
                <div key={`${copy}-${i}`} className="fx-card" style={{
                  background:
                    'radial-gradient(120% 90% at 20% 0%,rgba(255,255,255,.35),transparent 55%),' +
                    `linear-gradient(150deg,${it.from},${it.to})`,
                }}>
                  <i /><b>{it.title}</b><span>{it.sub}</span>
                </div>
              )))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
