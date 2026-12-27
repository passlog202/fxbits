'use client';
import { useEffect, useRef } from 'react';

type Item = { ic: string; label: string; bg: string };
const ITEMS: Item[] = [
  { ic: '🚀', label: '起飞', bg: 'linear-gradient(150deg,#2745c9,#7a2ea0)' },
  { ic: '🌌', label: '星河', bg: 'linear-gradient(150deg,#0e2a6e,#0e6e6e)' },
  { ic: '🔥', label: '热浪', bg: 'linear-gradient(150deg,#ff5f3c,#ff2e7e)' },
  { ic: '🌿', label: '森息', bg: 'linear-gradient(150deg,#0e6e4e,#8ac926)' },
  { ic: '🍑', label: '蜜桃', bg: 'linear-gradient(150deg,#ff9e7e,#ff5f9e)' },
  { ic: '⚡', label: '电光', bg: 'linear-gradient(150deg,#ffb340,#ff5f3c)' },
  { ic: '🪐', label: '轨道', bg: 'linear-gradient(150deg,#3a2ea0,#2745c9)' },
  { ic: '❄️', label: '极光', bg: 'linear-gradient(150deg,#0e6e6e,#3cc8ff)' },
];

export default function ImageTrail({ gap = 78, max = 22 }: { gap?: number; max?: number }) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let lastX = -999, lastY = -999, seq = 0;
    const spawn = (x: number, y: number): void => {
      if (layer.childElementCount >= max) return;
      const item = ITEMS[seq++ % ITEMS.length];
      const el = document.createElement('div');
      el.style.cssText =
        `position:fixed;width:118px;height:148px;border-radius:18px;z-index:5;` +
        `display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;` +
        `pointer-events:none;border:1px solid rgba(255,255,255,.35);background:${item.bg};` +
        `box-shadow:0 22px 50px rgba(0,0,0,.55),0 0 26px rgba(120,150,255,.35);` +
        `left:${x - 59}px;top:${y - 74}px;color:#e6e9f0;will-change:transform,opacity;` +
        `font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif`;
      el.innerHTML =
        `<span style="font-size:46px;filter:drop-shadow(0 6px 14px rgba(0,0,0,.4))">${item.ic}</span>` +
        `<b style="font-size:15px;letter-spacing:.15em;text-shadow:0 2px 10px rgba(0,0,0,.5)">${item.label}</b>`;
      layer.appendChild(el);
      const rot = (Math.random() - 0.5) * 36;
      const drift = (Math.random() - 0.5) * 70;
      el.animate(
        [
          { transform: `rotate(${rot * 0.4}deg) scale(.45)`, opacity: 0 },
          { transform: `rotate(${rot}deg) scale(1.06)`, opacity: 1, offset: 0.22 },
          { transform: `rotate(${rot}deg) scale(1) translateY(-14px)`, opacity: 1, offset: 0.55 },
          { transform: `rotate(${rot * 1.25}deg) scale(.88) translate(${drift}px,-84px)`, opacity: 0 },
        ],
        { duration: 1150, easing: 'cubic-bezier(.22,1,.36,1)' },
      ).onfinish = () => el.remove();
    };
    const onMove = (e: PointerEvent): void => {
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      if (dx * dx + dy * dy < gap * gap) return;
      lastX = e.clientX; lastY = e.clientY;
      spawn(e.clientX, e.clientY);
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => {
      removeEventListener('pointermove', onMove);
      layer.replaceChildren();
    };
  }, [gap, max]);

  return <div ref={layerRef} aria-hidden="true" />;
}
