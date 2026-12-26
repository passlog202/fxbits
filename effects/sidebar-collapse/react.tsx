'use client';
import { useState, type ReactNode } from 'react';
const NAV=[['⌂','概览'],['▦','项目'],['♪','媒体库'],['✉','消息'],['⚙','设置']];
export default function SidebarCollapse({ children }: { children: ReactNode }) {
  const [mini, setMini] = useState(false);
  return (<>
    <style>{`.fx-shell{display:flex;min-height:100vh}
      .fx-side{width:228px;flex:none;padding:20px 14px;box-sizing:border-box;overflow:hidden;
        background:linear-gradient(180deg,#141b2c,#0e1320);border-right:1px solid #24304c;
        transition:width .38s cubic-bezier(.3,.8,.3,1)}
      .fx-side a{display:flex;align-items:center;gap:14px;padding:12px;border-radius:12px;color:#aeb9cf;
        text-decoration:none;white-space:nowrap;margin-bottom:4px}
      .fx-side a b{width:22px;flex:none;text-align:center;font-size:17px}
      .fx-side a.on{background:linear-gradient(90deg,rgba(79,124,255,.28),rgba(180,92,255,.14));color:#fff}
      .fx-side .lbl{transition:opacity .18s}
      .fx-shell.mini .fx-side{width:76px}.fx-shell.mini .lbl{opacity:0}
      @media (max-width:640px){.fx-side{width:76px}.fx-side .lbl{opacity:0}}
      @media (prefers-reduced-motion: reduce){.fx-side,.fx-side .lbl{transition:none}}`}</style>
    <div className={`fx-shell${mini ? ' mini' : ''}`}>
      <aside className="fx-side">
        {NAV.map(([icon, label], i) => <a key={label} href="#" className={i === 0 ? 'on' : ''}
          title={label}><b>{icon}</b><span className="lbl">{label}</span></a>)}
      </aside>
      <main style={{ flex: 1, padding: 34, minWidth: 0 }}>
        <button aria-expanded={!mini} onClick={() => setMini(!mini)}
          style={{ padding:'11px 20px', borderRadius:12, border:'1px solid #33415f', cursor:'pointer',
            background:'#161e30', color:'#e6e9f0', fontWeight:700 }}>{mini ? '展开侧边栏' : '折叠侧边栏'}</button>
        {children}
      </main>
    </div></>);
}
