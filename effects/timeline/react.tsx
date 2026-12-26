'use client';
import { useEffect, useRef } from 'react';
const EVENTS=[['2026 · 01','立项','一个想法：给新手做复制即用的效果库。'],
 ['2026 · 03','首批 20 个效果','文字、背景、卡片、按钮、滚动、鼠标六类上线。'],
 ['2026 · 06','画廊站发布','在线预览、搜索、一键复制，访问量破万。'],
 ['2026 · 09','开放投稿','第一个外部贡献者合并了他的效果。'],
 ['2026 · 12','效果破百','社区共建，成为新手的第一站。']];
export default function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => { const list = ref.current; if (!list) return;
    const items = [...list.children] as HTMLElement[];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .25 });
    items.forEach(el => io.observe(el));
    return () => io.disconnect(); }, []);
  return (<>
    <style>{`.fx-tl{position:relative;margin:0;padding:0 0 0 34px;list-style:none}
      .fx-tl::before{content:"";position:absolute;left:9px;top:6px;bottom:6px;width:2px;border-radius:2px;
        background:linear-gradient(180deg,#4f7cff,#b45cff,#2fd4c4)}
      .fx-tl li{position:relative;padding:0 0 34px;opacity:0;transform:translateY(22px);
        transition:opacity .65s ease,transform .65s cubic-bezier(.2,.8,.3,1.1)}
      .fx-tl li.in{opacity:1;transform:none}
      .fx-tl li::before{content:"";position:absolute;left:-34px;top:4px;width:14px;height:14px;border-radius:50%;
        background:#0b0e14;border:3px solid #6f9bff;box-shadow:0 0 0 5px rgba(79,124,255,.16),0 0 18px rgba(79,124,255,.65)}
      .fx-tl time{color:#7db4ff;font-weight:800;font-size:14px}
      .fx-tl b{display:block;font-size:19px;margin:5px 0 6px}
      .fx-tl p{margin:0;color:#9aa4b5;line-height:1.7}
      @media (prefers-reduced-motion: reduce){.fx-tl li{opacity:1;transform:none;transition:none}}`}</style>
    <ol ref={ref} className="fx-tl">
      {EVENTS.map(([t, title, text]) => <li key={t}><time>{t}</time><b>{title}</b><p>{text}</p></li>)}
    </ol></>);
}
